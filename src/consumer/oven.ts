import {
  DELIVERABLE_QUEUE,
  getChannel,
  ORDER_PARKING_LOT_QUEUE,
  ORDER_QUEUE,
} from "../producer/rabbitmq";
import { hasOrderBeenProcessed, markOrderProcessed } from "../shared/idempotency";

const COOKING_TIME_MS = Number(process.env.COOKING_TIME_MS ?? 120_000);
const MAX_RETRY_ATTEMPTS = Number(process.env.ORDER_MAX_RETRY_ATTEMPTS ?? 3);

type PizzaOrder = {
  id: string;
  pizzaId: string;
  pizzaName: string;
  requestedAt: string;
};

async function startOven() {
  const channel = await getChannel();
  await channel.prefetch(1);

  console.log(
    `Oven is ready. Waiting for pizzas in "${ORDER_QUEUE}" queue on amqp://localhost:5672...`,
  );

  await channel.consume(ORDER_QUEUE, async message => {
    if (!message) {
      return;
    }

    const order = JSON.parse(message.content.toString()) as PizzaOrder;
    if (hasOrderBeenProcessed(order.id)) {
      console.log(
        `Skipping duplicate order ${order.id} (${order.pizzaName}) because it was already processed.`,
      );
      channel.ack(message);
      return;
    }

    try {
      console.log(`Starting ${order.pizzaName} (${order.id})`);

      await Bun.sleep(COOKING_TIME_MS);

      const deliverableOrder = {
        ...order,
        cookedAt: new Date().toISOString(),
        status: "deliverable",
      };

      channel.sendToQueue(
        DELIVERABLE_QUEUE,
        Buffer.from(JSON.stringify(deliverableOrder)),
        {
          persistent: true,
          messageId: `${order.id}:deliverable`,
        },
      );
      markOrderProcessed(order.id);
      channel.ack(message);

      console.log(
        `${order.pizzaName} (${order.id}) cooked in ${COOKING_TIME_MS / 1000}s and moved to "${DELIVERABLE_QUEUE}".`,
      );
    } catch (error) {
      const xDeathHeader = message.properties.headers?.["x-death"];
      const retryCount =
        Array.isArray(xDeathHeader) && xDeathHeader.length > 0
          ? Number((xDeathHeader[0] as { count?: number }).count ?? 0)
          : 0;
      const nextAttempt = retryCount + 1;

      if (nextAttempt > MAX_RETRY_ATTEMPTS) {
        channel.sendToQueue(ORDER_PARKING_LOT_QUEUE, message.content, {
          persistent: true,
          messageId: message.properties.messageId ?? order.id,
          headers: {
            ...message.properties.headers,
            "x-final-error":
              error instanceof Error ? error.message : "Unknown oven error",
            "x-finalized-at": new Date().toISOString(),
          },
        });
        channel.ack(message);
        console.error(
          `Order ${order.id} exceeded ${MAX_RETRY_ATTEMPTS} retries and was moved to "${ORDER_PARKING_LOT_QUEUE}".`,
        );
        return;
      }

      console.error(
        `Failed processing ${order.id}. Sending to retry (${nextAttempt}/${MAX_RETRY_ATTEMPTS}).`,
        error,
      );
      channel.nack(message, false, false);
    }
  });
}

startOven().catch(error => {
  console.error("Oven failed to start:", error);
  process.exit(1);
});
