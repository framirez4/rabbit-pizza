import {
  DELIVERABLE_QUEUE,
  getChannel,
  ORDER_PARKING_LOT_QUEUE,
  ORDER_QUEUE,
} from "../producer/rabbitmq";
import { hasOrderBeenProcessed, markOrderProcessed } from "../shared/idempotency";

const COOKING_TIME_MS = Number(process.env.COOKING_TIME_MS ?? 120_000);
const MAX_RETRY_ATTEMPTS = Number(process.env.ORDER_MAX_RETRY_ATTEMPTS ?? 3);
const BURN_CHANCE = Number(process.env.ORDER_BURN_CHANCE ?? 0.3);

type PizzaOrder = {
  id: string;
  pizzaId: string;
  pizzaName: string;
  requestedAt: string;
};

type XDeathEntry = {
  queue?: string;
  reason?: string;
  count?: number;
};

function getRetryCountFromXDeath(headers: unknown): number {
  if (!headers || typeof headers !== "object") {
    return 0;
  }

  const xDeath = (headers as { "x-death"?: unknown })["x-death"];
  if (!Array.isArray(xDeath)) {
    return 0;
  }

  // Count only explicit rejections from ORDER_QUEUE (processing failures).
  return xDeath.reduce((total, entry) => {
    const typedEntry = entry as XDeathEntry;
    if (typedEntry.queue !== ORDER_QUEUE || typedEntry.reason !== "rejected") {
      return total;
    }
    return total + Number(typedEntry.count ?? 0);
  }, 0);
}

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

      // If the order has not exceeded the maximum number of retries, sleep for the cooking time.
      await Bun.sleep(COOKING_TIME_MS);

      // If the order has burnt, throw an error.
      if (Math.random() < BURN_CHANCE) {
        throw new Error(`Pizza burnt in oven (random=${BURN_CHANCE * 100}%)`);
      }

      // If the order is successful, send it to the deliverable queue.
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
      const retryCount = getRetryCountFromXDeath(message.properties.headers);
      const nextAttempt = retryCount + 1;

      if (nextAttempt > MAX_RETRY_ATTEMPTS) {
        channel.sendToQueue(ORDER_PARKING_LOT_QUEUE, message.content, {
          persistent: true,
          priority: message.properties.priority,
          messageId: message.properties.messageId ?? order.id,
          headers: {
            ...message.properties.headers,
            "x-order-id": order.id,
            "x-retry-count": retryCount,
            "x-max-retry-attempts": MAX_RETRY_ATTEMPTS,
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
