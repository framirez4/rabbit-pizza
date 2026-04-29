import { DELIVERABLE_QUEUE, getChannel, ORDER_QUEUE } from "../producer/rabbitmq";

const COOKING_TIME_MS = Number(process.env.COOKING_TIME_MS ?? 120_000);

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
      { persistent: true },
    );
    channel.ack(message);

    console.log(
      `${order.pizzaName} (${order.id}) cooked in ${COOKING_TIME_MS / 1000}s and moved to "${DELIVERABLE_QUEUE}".`,
    );
  });
}

startOven().catch(error => {
  console.error("Oven failed to start:", error);
  process.exit(1);
});
