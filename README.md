# Rabbit Pizza Queue

A demonstration of RabbitMQ messaging patterns using a pizza shop simulation built with Bun and React.

## Architecture

- The React frontend displays pizza options and sends orders via a POST request to `/api/orders`.
- The backend API (built with Bun) receives the order and publishes it to the `PizzaOrders` queue in RabbitMQ.
- The `Oven` worker (a Bun script) consumes messages from `PizzaOrders`, simulates cooking (default 120 seconds), and then publishes the completed order to the `Deliverable` queue.
- RabbitMQ must be running locally on port 5672.

## How to Run

1. Install dependencies:
    ```bash
    bun install
    ```

2. Start the web application:
    ```bash
    bun run dev
    ```

3. In a separate terminal, start the oven worker:
    ```bash
    bun run oven
    ```

4. For faster testing (reduced cooking time):
    ```bash
    COOKING_TIME_MS=2000 bun run oven
    ```

## Business Logic

This simulation models a pizza kitchen where:
- Customers place orders for pizzas at any time.
- The kitchen must process orders in the order they are received (FIFO) but with the ability to prioritize premium orders.
- Each pizza requires a fixed cooking time, so orders are placed in a queue until they can be processed.
- To avoid duplicate cooking, the system ensures each order is processed exactly once.
- Premium orders are given higher priority and can jump ahead of regular orders.

## Queues

The system uses two RabbitMQ queues:
- `PizzaOrders`: Holds incoming pizza orders. Orders are processed by the oven worker.
- `Deliverable`: Holds completed pizzas ready for pickup.

## Delivery Guarantees

- **At-least-once**: RabbitMQ ensures that messages are delivered at least once. The API confirms when an order is successfully queued.
- **Exactly-once**: The application achieves exactly-once processing by using idempotency checks. Each order is checked against a database record before being queued to prevent duplicates.

## Message Ordering

- The `PizzaOrders` queue maintains first-in, first-out (FIFO) ordering for standard orders.
- Premium orders are assigned a higher priority in RabbitMQ's priority queue feature, allowing them to bypass waiting regular orders.

## Consumer Patterns

The oven worker implements the **Competing Consumers** pattern. Multiple instances of the worker can be run to process orders concurrently, increasing throughput.

## Retry Policies

- Messages are not automatically acknowledged. If the worker fails to process a message (or crashes), the message is returned to the queue for retry.
- Failed processing attempts are retried until a maximum retry limit is reached.
- After exceeding the retry limit, the message is moved to a dead-letter queue (or "parking lot") for manual inspection.

## Schema evolution

- Protobuf or JSON schema are used to define the structure of the order messages. This allows for backward and forward compatibility as the application evolves.
- The API and worker can handle changes to the message schema without breaking existing functionality, ensuring smooth updates and feature additions.

## Idempotency

- The API generates an idempotency key for each order request. If the same request is received again (e.g., due to a network retry), the API checks if the order has already been processed and avoids re-queuing it.
- The oven worker also checks the idempotency key before processing a message to ensure that each order is cooked only once, even if the message is redelivered.
- Retry counts are stored persistently and survive worker restarts.

## Monitoring

The React frontend provides basic metrics:
- **PizzaOrders depth**: The current number of orders waiting in the queue.
- **Consumer lag**: The age of the oldest unprocessed order in the queue.
- **Processing latency**: The time elapsed from when an order is queued until it is completed by the worker.

## Next steps

- Retry policies with exponential backoff and jittering
- Better idempotency
- Better monitoring with tools like Grafana (Throughput metrics, error rates, P95 latency...)
- Deploy app to production with AWS tools