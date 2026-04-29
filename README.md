# Rabbit Pizza Queue

Bun + React application that sends pizza requests to RabbitMQ.

## Architecture

- React frontend renders pizza option buttons.
- Clicking a button calls `POST /api/orders`, which adds a message to `PizzaOrders`.
- `Oven` worker consumes `PizzaOrders`, cooks each pizza for 120 seconds, then publishes to `Deliverable`.

RabbitMQ must be running locally on `localhost:5672`.

## Run

```bash
bun install
```

Start the web app:

```bash
bun run dev
```

Start the oven worker in a second terminal:

```bash
bun run oven
```

Optional for local testing speed:

```bash
COOKING_TIME_MS=2000 bun run oven
```
