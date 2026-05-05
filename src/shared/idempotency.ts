import { Database } from "bun:sqlite";

const db = new Database("pizza-idempotency.sqlite", { create: true });

db.exec(`
  CREATE TABLE IF NOT EXISTS api_idempotency (
    idempotency_key TEXT PRIMARY KEY,
    response_json TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS processed_orders (
    order_id TEXT PRIMARY KEY,
    processed_at TEXT NOT NULL
  );
`);

const selectApiRowStatement = db.query<
  { response_json: string | null },
  [string]
>("SELECT response_json FROM api_idempotency WHERE idempotency_key = ?");

const insertApiClaimStatement = db.query<{ lastInsertRowid: number}, [string, string, string]>(
  "INSERT OR IGNORE INTO api_idempotency (idempotency_key, response_json, created_at, updated_at) VALUES (?, NULL, ?, ?)",
);

const saveApiResponseStatement = db.query<{ lastInsertRowid: number}, [string, string, string]>(
  "UPDATE api_idempotency SET response_json = ?, updated_at = ? WHERE idempotency_key = ?",
);

const hasProcessedOrderStatement = db.query<{ c: number }, [string]>(
  "SELECT COUNT(1) AS c FROM processed_orders WHERE order_id = ?",
);

const markOrderProcessedStatement = db.query<{ lastInsertRowid: number}, [string, string]>(
  "INSERT OR REPLACE INTO processed_orders (order_id, processed_at) VALUES (?, ?)",
);

type ApiIdempotencyLookup =
  | { status: "claimed" }
  | { status: "complete"; response: unknown }
  | { status: "pending" };

export function lookupOrClaimApiIdempotencyKey(
  idempotencyKey: string,
): ApiIdempotencyLookup {
  const existingRow = selectApiRowStatement.get(idempotencyKey);
  if (existingRow?.response_json) {
    return { status: "complete", response: JSON.parse(existingRow.response_json) };
  }
  if (existingRow) {
    return { status: "pending" };
  }

  const nowIso = new Date().toISOString();
  const result = insertApiClaimStatement.run(idempotencyKey, nowIso, nowIso);
  if (result.changes === 1) {
    return { status: "claimed" };
  }

  const row = selectApiRowStatement.get(idempotencyKey);
  if (row?.response_json) {
    return { status: "complete", response: JSON.parse(row.response_json) };
  }
  return { status: "pending" };
}

export function saveApiIdempotentResponse(
  idempotencyKey: string,
  responseBody: unknown,
): void {
  saveApiResponseStatement.run(
    JSON.stringify(responseBody),
    new Date().toISOString(),
    idempotencyKey,
  );
}

export function hasOrderBeenProcessed(orderId: string): boolean {
  const row = hasProcessedOrderStatement.get(orderId);
  return (row?.c ?? 0) > 0;
}

export function markOrderProcessed(orderId: string): void {
  markOrderProcessedStatement.run(orderId, new Date().toISOString());
}
