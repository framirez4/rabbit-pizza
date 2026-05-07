import {
  DELIVERABLE_QUEUE,
  getChannel,
  ORDER_PARKING_LOT_QUEUE,
  ORDER_QUEUE,
} from "../producer/rabbitmq";
import { hasOrderBeenProcessed, incrementStartCount, markOrderProcessed, upsertOrderAttempt } from "../shared/idempotency";
import { z } from "zod";

const COOKING_TIME_MS = Number(process.env.COOKING_TIME_MS ?? 120_000);
const MAX_RETRY_ATTEMPTS = Number(process.env.ORDER_MAX_RETRY_ATTEMPTS ?? 3);
const BURN_CHANCE = Number(process.env.ORDER_BURN_CHANCE ?? 0.3);

const PizzaOrder = z.object({
  id: z.string(),
  pizzaId: z.string(),
  pizzaName: z.string(),
  requestedAt: z.string(),
});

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

    // Parse order
    const parsedOrder = PizzaOrder.safeParse(JSON.parse(message.content.toString()));
    if (!parsedOrder.success) {
      console.error(`Invalid order: ${parsedOrder.error}`);
      channel.ack(message);
      return;
    }
    const order = parsedOrder.data;

    // If hasOrderBeenProcessed(order.id) is true, ack and return
    if (hasOrderBeenProcessed(order.id)) {
      console.log(
        `Skipping duplicate order ${order.id} (${order.pizzaName}) because it was already processed.`,
      );
      channel.ack(message);
      return;
    }

    // Upsert row for order_id if missing and increment `start_count` immediately by 1 when processing begins.
    upsertOrderAttempt(order.id);
    const startCount = incrementStartCount(order.id);
    console.log(`Start count: ${startCount}`);
    try {
      console.log(`Starting ${order.pizzaName} (${order.id})`);
      // If the order has exceeded the maximum number of retries, throw an error.
      if (startCount >= MAX_RETRY_ATTEMPTS) {
        throw new Error(`Order ${order.id} exceeded ${MAX_RETRY_ATTEMPTS} retries.`);
      }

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
      const nextAttempt = startCount + 1;
      // Guard against poison pills and crash loops
      // If startCount > MAX_RETRY_ATTEMPTS, publish to parking lot with metadata, ack original message and return
      if (nextAttempt >= MAX_RETRY_ATTEMPTS) {
        channel.sendToQueue(ORDER_PARKING_LOT_QUEUE, message.content, {
          persistent: true,
          priority: message.properties.priority,
          messageId: message.properties.messageId ?? order.id,
          headers: {
            ...message.properties.headers,
            "x-order-id": order.id,
            "x-retry-count": nextAttempt,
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
  },
    { noAck: false } // CRITICAL: We don't want to ack the message until we've processed it.
  );
}

startOven().catch(error => {
  console.error("Oven failed to start:", error);
  process.exit(1);
});
