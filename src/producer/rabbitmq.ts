import amqp, { type Channel, type ChannelModel, type GetMessage } from "amqplib";

export const ORDER_QUEUE = "PizzaOrders";
export const DELIVERABLE_QUEUE = "Deliverable";
export const ORDER_RETRY_QUEUE = "PizzaOrders.Retry";
export const ORDER_PARKING_LOT_QUEUE = "PizzaOrders.ParkingLot";
export const ORDER_RETRY_EXCHANGE = "PizzaOrders.RetryExchange";
export const RABBITMQ_URL = process.env.RABBITMQ_URL ?? "amqp://localhost:5672";
export const ORDER_QUEUE_MAX_PRIORITY = 10;
export const PREMIUM_PRIORITY = ORDER_QUEUE_MAX_PRIORITY;
export const REGULAR_PRIORITY = 0;
export const ORDER_RETRY_DELAY_MS = Number(process.env.ORDER_RETRY_DELAY_MS ?? 5000);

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
      await channel.assertExchange(ORDER_RETRY_EXCHANGE, "direct", {
        durable: true,
      });
      await channel.assertQueue(ORDER_QUEUE, {
        durable: true,
        arguments: {
          "x-max-priority": ORDER_QUEUE_MAX_PRIORITY,
          "x-dead-letter-exchange": ORDER_RETRY_EXCHANGE,
          "x-dead-letter-routing-key": ORDER_RETRY_QUEUE,
        },
      });
      await channel.assertQueue(ORDER_RETRY_QUEUE, {
        durable: true,
        arguments: {
          "x-message-ttl": ORDER_RETRY_DELAY_MS,
          "x-dead-letter-exchange": "",
          "x-dead-letter-routing-key": ORDER_QUEUE,
        },
      });
      await channel.bindQueue(
        ORDER_RETRY_QUEUE,
        ORDER_RETRY_EXCHANGE,
        ORDER_RETRY_QUEUE,
      );
      await channel.assertQueue(ORDER_PARKING_LOT_QUEUE, { durable: true });
      await channel.assertQueue(DELIVERABLE_QUEUE, { durable: true });
      return channel;
    })();
  }
  return channelPromise;
}

export async function snapshotQueue<T, S extends {decode: (input: Buffer | Uint8Array) => any}>(queueName: string, schema: S): Promise<T[]> {
  const channel = await getChannel();
  const messages: { body: T; message: GetMessage }[] = [];

  while (true) {
    const message = await channel.get(queueName, { noAck: false });
    if (!message) {
      break;
    }
    
    messages.push({
      body: schema.decode(message.content) as T,
      message,
    }); 
  }

  for (const item of messages) {
    channel.nack(item.message, false, true);
  }

  return messages.map(item => item.body);
}

export async function removeQueueMessageById<T>(
  queueName: string,
  messageId: string,
  schema: T & { decode: (input: Buffer | Uint8Array) => any },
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

    const parsed = schema.decode(message.content);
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
