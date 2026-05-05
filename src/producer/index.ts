import { serve } from "bun";
import index from "../app/index.html";
import {
  DELIVERABLE_QUEUE,
  getChannel,
  ORDER_QUEUE,
  PREMIUM_PRIORITY,
  REGULAR_PRIORITY,
  removeQueueMessageById,
  snapshotQueue,
} from "./rabbitmq";
import {
  lookupOrClaimApiIdempotencyKey,
  saveApiIdempotentResponse,
} from "../shared/idempotency";

const pizzas = [
  { id: "margherita", name: "Margherita" },
  { id: "pepperoni", name: "Pepperoni" },
  { id: "hawaiian", name: "Hawaiian" },
  { id: "veggie", name: "Veggie Supreme" },
  { id: "quattro-formaggi", name: "Quattro Formaggi" },
];

const server = serve({
  routes: {
    "/api/pizzas": {
      GET: () => Response.json({ pizzas }),
    },
    "/api/orders": {
      POST: async req => {
        const body = await req.json();
        const idempotencyKey = req.headers.get("Idempotency-Key")?.trim();
        if (!idempotencyKey) {
          return Response.json(
            { error: "Idempotency-Key header is required." },
            { status: 400 },
          );
        }

        const idempotencyLookup = lookupOrClaimApiIdempotencyKey(idempotencyKey);
        if (idempotencyLookup.status === "complete") {
          return Response.json(idempotencyLookup.response);
        }
        if (idempotencyLookup.status === "pending") {
          return Response.json(
            {
              error:
                "This idempotency key is currently being processed. Retry shortly with the same key.",
            },
            { status: 409 },
          );
        }

        const pizzaId = body?.pizzaId;
        const isPremium = body?.isPremium === true;
        const selectedPizza = pizzas.find(pizza => pizza.id === pizzaId);
        if (!selectedPizza) {
          return Response.json(
            { error: "Invalid pizza selection." },
            { status: 400 },
          );
        }

        const order = {
          id: crypto.randomUUID(),
          pizzaId: selectedPizza.id,
          pizzaName: selectedPizza.name,
          isPremium,
          requestedAt: new Date().toISOString(),
        };

        const channel = await getChannel();
        const priority = isPremium ? PREMIUM_PRIORITY : REGULAR_PRIORITY;
        channel.sendToQueue(ORDER_QUEUE, Buffer.from(JSON.stringify(order)), {
          persistent: true,
          priority,
          messageId: order.id,
        });

        const responseBody = {
          message: `${selectedPizza.name} added to ${ORDER_QUEUE}.`,
          order,
        };
        saveApiIdempotentResponse(idempotencyKey, responseBody);

        return Response.json(responseBody);
      },
    },
    "/api/queues": {
      GET: async () => {
        const queued = await snapshotQueue<{
          id: string;
          pizzaName: string;
          isPremium?: boolean;
          requestedAt: string;
        }>(ORDER_QUEUE);
        const oldestRequestedAt = queued.reduce<string | null>((oldest, order) => {
          if (!oldest) {
            return order.requestedAt;
          }
          return new Date(order.requestedAt).getTime() < new Date(oldest).getTime()
            ? order.requestedAt
            : oldest;
        }, null);
        const consumerLagSeconds = oldestRequestedAt
          ? Math.max(
              Math.floor((Date.now() - new Date(oldestRequestedAt).getTime()) / 1000),
              0,
            )
          : 0;

        const deliverable = await snapshotQueue<{
          id: string;
          pizzaName: string;
          isPremium?: boolean;
          requestedAt: string;
          cookedAt: string;
          status: "deliverable";
        }>(DELIVERABLE_QUEUE);

        return Response.json({
          queued,
          deliverable,
          consumerLagSeconds,
        });
      },
    },
    "/api/deliverable/:id": {
      DELETE: async req => {
        const removed = await removeQueueMessageById(
          DELIVERABLE_QUEUE,
          req.params.id,
        );

        if (!removed) {
          return Response.json(
            { error: "Deliverable item not found." },
            { status: 404 },
          );
        }

        return Response.json({ message: "Deliverable item removed." });
      },
    },
    "/*": index,
  },
  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`Pizza server running at ${server.url}`);
