import "./styles/index.css";
import { useEffect, useMemo, useState } from "react";

type Pizza = {
  id: string;
  name: string;
};

type Order = {
  id: string;
  pizzaName: string;
  requestedAt: string;
  isPremium?: boolean;
  cookedAt?: string;
  status?: "deliverable";
};

export function App() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [queuedOrders, setQueuedOrders] = useState<Order[]>([]);
  const [deliverableOrders, setDeliverableOrders] = useState<Order[]>([]);
  const [consumerLagSeconds, setConsumerLagSeconds] = useState(0);
  const [pendingOrders, setPendingOrders] = useState<Order[]>([]);
  const [premiumSelected, setPremiumSelected] = useState(false);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [removingDeliverableId, setRemovingDeliverableId] = useState<string | null>(
    null,
  );
  const [statusMessage, setStatusMessage] = useState("Loading pizza menu...");

  const loadQueues = async () => {
    const response = await fetch("/api/queues");
    const data = await response.json();
    const nextQueued = data.queued as Order[];
    const nextDeliverable = data.deliverable as Order[];
    setQueuedOrders(nextQueued);
    setDeliverableOrders(nextDeliverable);
    setConsumerLagSeconds(Number(data.consumerLagSeconds) || 0);
    setPendingOrders(current =>
      current.filter(order => {
        const isDelivered = nextDeliverable.some(item => item.id === order.id);
        return !isDelivered;
      }),
    );
  };

  useEffect(() => {
    const loadPizzas = async () => {
      const response = await fetch("/api/pizzas");
      const data = await response.json();
      setPizzas(data.pizzas as Pizza[]);
      setStatusMessage("Choose a pizza. The oven cooks each one in 120 seconds.");
      await loadQueues();
    };

    loadPizzas().catch(() => {
      setStatusMessage("Could not load pizza options.");
    });

    const intervalId = setInterval(() => {
      loadQueues().catch(() => {
        setStatusMessage("Could not refresh queues.");
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const queuePizza = async (pizzaId: string) => {
    setSubmittingId(pizzaId);
    const idempotencyKey = crypto.randomUUID();
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({ pizzaId, isPremium: premiumSelected }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Failed to queue pizza.");
      }
      const newOrder = data.order as Order;
      setPendingOrders(current => [...current, newOrder]);
      await fetch("/api/queues")
        .then(response => response.json())
        .then(data => {
          const nextQueued = data.queued as Order[];
          const nextDeliverable = data.deliverable as Order[];
          setQueuedOrders(nextQueued);
          setDeliverableOrders(nextDeliverable);
          setPendingOrders(current =>
            current.filter(order => {
              const isDelivered = nextDeliverable.some(
                item => item.id === order.id,
              );
              return !isDelivered;
            }),
          );
        });
      setStatusMessage(
        `${data.order.pizzaName}${data.order.isPremium ? " (premium)" : ""} has been queued. Oven will move it to Deliverable in 120s.`,
      );
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : "Queue failed.");
    } finally {
      setSubmittingId(null);
    }
  };

  const removeDeliverable = async (order: Order) => {
    setRemovingDeliverableId(order.id);
    try {
      const response = await fetch(`/api/deliverable/${order.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Failed to remove deliverable item.");
      }
      await loadQueues();
      setStatusMessage(`${order.pizzaName} removed from Deliverable queue.`);
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Failed to remove deliverable.",
      );
    } finally {
      setRemovingDeliverableId(null);
    }
  };

  const queuedDisplayOrders = [
    ...queuedOrders,
    ...pendingOrders.filter(
      pending =>
        !queuedOrders.some(queued => queued.id === pending.id) &&
        !deliverableOrders.some(deliverable => deliverable.id === pending.id),
    ),
  ];

  const formatProcessingLatency = (order: Order): string | null => {
    if (!order.cookedAt) {
      return null;
    }
    const publishTimestamp = new Date(order.requestedAt).getTime();
    const processTimestamp = new Date(order.cookedAt).getTime();
    if (Number.isNaN(publishTimestamp) || Number.isNaN(processTimestamp)) {
      return null;
    }
    const latencyMs = Math.max(processTimestamp - publishTimestamp, 0);
    return `${(latencyMs / 1000).toFixed(1)}s`;
  };

  const lastProcessingLatency = useMemo(() => {
    const order = deliverableOrders.at(-1);
    if (!order) {
      return 0;
    }
    return formatProcessingLatency(order);
  }, [deliverableOrders])

  return (
    <div className="app-layout">
      <aside className="metrics-frame" aria-label="Queue metrics">
        <h2>Queue Metrics</h2>
        <div className="metric-card">
          <span className="metric-label">PizzaOrders depth</span>
          <strong className="metric-value">{queuedDisplayOrders.length}</strong>
        </div>
        <div className="metric-card">
          <span className="metric-label">Consumer lag</span>
          <strong className="metric-value">{consumerLagSeconds}s</strong>
        </div>
        <div className="metric-card">
          <span className="metric-label">Last processing latency</span>
          <strong className="metric-value">{lastProcessingLatency}s</strong>
        </div>
      </aside>

      <div className="app">
        <h1>Pizza Queue</h1>
        <p className="status">{statusMessage}</p>
        <label className="premium-toggle">
          <input
            type="checkbox"
            checked={premiumSelected}
            onChange={event => setPremiumSelected(event.target.checked)}
          />
          Premium orders
        </label>
        <section className="pizza-grid">
          {pizzas.map(pizza => (
            <button
              key={pizza.id}
              type="button"
              className="pizza-button"
              onClick={() => queuePizza(pizza.id)}
              disabled={submittingId === pizza.id}
            >
              {submittingId === pizza.id ? "Queueing..." : pizza.name}
            </button>
          ))}
        </section>

        <section className="queue-columns">
          <article className="orders">
            <h2>PizzaOrders ({queuedDisplayOrders.length})</h2>
            {queuedDisplayOrders.length === 0 ? (
              <p>No pizzas queued.</p>
            ) : (
              <ul>
                {queuedDisplayOrders.map(order => (
                  <li key={order.id}>
                    <strong>{order.pizzaName}</strong>
                    {order.isPremium ? " [premium]" : ""} - {order.id}
                    {pendingOrders.some(pending => pending.id === order.id)
                      ? " (cooking)"
                      : ""}
                  </li>
                ))}
              </ul>
            )}
          </article>

          <article className="orders">
            <h2>Deliverable</h2>
            {deliverableOrders.length === 0 ? (
              <p>No deliverable pizzas yet.</p>
            ) : (
              <ul>
                {deliverableOrders.map(order => {
                  const latency = formatProcessingLatency(order);
                  return (
                    <li key={order.id}>
                      <button
                        type="button"
                        className="deliverable-button"
                        onClick={() => removeDeliverable(order)}
                        disabled={removingDeliverableId === order.id}
                        title="Click to remove from Deliverable queue"
                      >
                        <strong>{order.pizzaName}</strong>
                        {order.isPremium ? " [premium]" : ""} - {order.id}
                        {latency ? ` (Processing latency: ${latency})` : ""}
                        {removingDeliverableId === order.id ? " (removing)" : ""}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </article>
        </section>
      </div>
    </div>
  );
}

export default App;
