import amqp, { type Channel, type ChannelModel, type GetMessage } from "amqplib";

export const ORDER_QUEUE = "PizzaOrders";
export const DELIVERABLE_QUEUE = "Deliverable";
export const RABBITMQ_URL = process.env.RABBITMQ_URL ?? "amqp://localhost:5672";
export const ORDER_QUEUE_MAX_PRIORITY = 10;
export const PREMIUM_PRIORITY = ORDER_QUEUE_MAX_PRIORITY;
export const REGULAR_PRIORITY = 0;

let connectionPromise: Promise<ChannelModel> | null = null;
let channelPromise: Promise<Channel> | null = null;

async function getConnection(): Promise<ChannelModel> {
  if (!connectionPromise) {
    connectionPromise = amqp.connect(RABBITMQ_URL);
  }
  return connectionPromise;
}

export async function getChannel(): Promise<Channel> {
  if (!channelPromise) {
    channelPromise = (async () => {
      const connection = await getConnection();
      const channel = await connection.createChannel();
      await channel.assertQueue(ORDER_QUEUE, {
        durable: true,
        arguments: {
          "x-max-priority": ORDER_QUEUE_MAX_PRIORITY,
        },
      });
      await channel.assertQueue(DELIVERABLE_QUEUE, { durable: true });
      return channel;
    })();
  }
  return channelPromise;
}

export async function snapshotQueue<T>(queueName: string): Promise<T[]> {
  const channel = await getChannel();
  const messages: { body: T; message: GetMessage }[] = [];

  while (true) {
    const message = await channel.get(queueName, { noAck: false });
    if (!message) {
      break;
    }

    messages.push({
      body: JSON.parse(message.content.toString()) as T,
      message,
    });
  }

  for (const item of messages) {
    channel.nack(item.message, false, true);
  }

  return messages.map(item => item.body);
}

export async function removeQueueMessageById(
  queueName: string,
  messageId: string,
): Promise<boolean> {
  const channel = await getChannel();
  const keptMessages: { content: Buffer; properties: GetMessage["properties"] }[] =
    [];
  let removed = false;

  while (true) {
    const message = await channel.get(queueName, { noAck: false });
    if (!message) {
      break;
    }

    const parsed = JSON.parse(message.content.toString()) as { id?: string };
    if (!removed && parsed.id === messageId) {
      removed = true;
      channel.ack(message);
      continue;
    }

    keptMessages.push({
      content: Buffer.from(message.content),
      properties: message.properties,
    });
    channel.ack(message);
  }

  for (const message of keptMessages) {
    channel.sendToQueue(queueName, message.content, {
      ...message.properties,
      persistent: true,
    });
  }

  return removed;
}
