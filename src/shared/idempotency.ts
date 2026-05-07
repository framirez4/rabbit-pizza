import { Database } from "bun:sqlite";

const db = new Database("pizza-idempotency.sqlite", { create: true });

db.run(`
  CREATE TABLE IF NOT EXISTS api_idempotency (
    idempotency_key TEXT PRIMARY KEY,
    response_json TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

db.run(`
  CREATE TABLE IF NOT EXISTS processed_orders (
    order_id TEXT PRIMARY KEY,
    processed_at TEXT NOT NULL
  );
`);

db.run(`
  CREATE TABLE IF NOT EXISTS order_processing_attempts (
    order_id TEXT PRIMARY KEY,
    start_count INTEGER NOT NULL DEFAULT 0,
    last_started_at TEXT NOT NULL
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

const upsertOrderAttemptStatement = db.query<{ changes: number }, [string, string]>(
  "INSERT OR IGNORE INTO order_processing_attempts (order_id, start_count, last_started_at) VALUES (?, 0, ?)",
);

const incrementStartCountStatement = db.query<{ start_count: number }, [string, string]>(
  "UPDATE order_processing_attempts SET start_count = start_count + 1, last_started_at = ? WHERE order_id = ? RETURNING start_count",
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

export function upsertOrderAttempt(orderId: string): void {
  upsertOrderAttemptStatement.run(orderId, new Date().toISOString());
}

export function incrementStartCount(orderId: string): number {
  const result = incrementStartCountStatement.get(new Date().toISOString(), orderId);
  return result?.start_count ?? 0;
}
