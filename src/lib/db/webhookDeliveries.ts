import { randomUUID } from "node:crypto";

import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import { getDbInstance } from "./core";
import { disableWebhooksWithHighFailures, recordWebhookDelivery } from "./webhooks";

export interface WebhookDelivery {
  id: number;
  webhook_id: string;
  event_type: string;
  status: string;
  http_status: number | null;
  latency_ms: number | null;
  error: string | null;
  payload_snapshot: string | null;
  created_at: string;
}

/** Safe projection for the deliveries list API — excludes `payload_snapshot`
 *  by default so audit-list responses never leak the captured request body. */
export type WebhookDeliverySafe = Omit<WebhookDelivery, "payload_snapshot">;

const MAX_DELIVERIES_PER_WEBHOOK = 100;

interface DeliveryRecord {
  webhookId: string;
  eventType: string;
  status: string;
  httpStatus?: number | null;
  latencyMs?: number | null;
  error?: string | null;
  payloadSnapshot?: string | null;
}

export function insertDelivery(opts: DeliveryRecord): void {
  const db = getDbInstance();
  const insertStmt = db.prepare(
    `INSERT INTO webhook_deliveries
       (webhook_id, event_type, status, http_status, latency_ms, error, payload_snapshot)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  const rotateStmt = db.prepare(
    `DELETE FROM webhook_deliveries
     WHERE webhook_id = ?
       AND id NOT IN (
         SELECT id FROM webhook_deliveries
         WHERE webhook_id = ?
         ORDER BY created_at DESC, id DESC
         LIMIT ?
       )`
  );
  // Sanitize the error before persistence so raw stack traces, hostnames or
  // upstream-internal messages never enter the audit log. The audit log is
  // read back via the deliveries API and rendered in the dashboard.
  const sanitizedError = opts.error != null ? sanitizeErrorMessage(opts.error) || null : null;
  db.transaction(() => {
    insertStmt.run(
      opts.webhookId,
      opts.eventType,
      opts.status,
      opts.httpStatus ?? null,
      opts.latencyMs ?? null,
      sanitizedError,
      opts.payloadSnapshot ?? null
    );
    rotateStmt.run(opts.webhookId, opts.webhookId, MAX_DELIVERIES_PER_WEBHOOK);
  })();
}

/** List recent deliveries excluding `payload_snapshot` (default — used by UI). */
export function getDeliveries(webhookId: string, limit: number): WebhookDeliverySafe[] {
  const db = getDbInstance();
  return db
    .prepare(
      `SELECT id, webhook_id, event_type, status, http_status, latency_ms, error, created_at
       FROM webhook_deliveries
       WHERE webhook_id = ?
       ORDER BY created_at DESC, id DESC
       LIMIT ?`
    )
    .all(webhookId, limit) as WebhookDeliverySafe[];
}

export const MAX_WEBHOOK_ATTEMPTS = 4;
const LEASE_MS = 60_000;

interface QueuedWebhookDelivery {
  id: string;
  webhookId: string;
  destinationFingerprint: string;
  payload: string;
  attempts: number;
  availableAt: number;
}

function flushSqlJsQueue(db: ReturnType<typeof getDbInstance>): void {
  // The single-process WASM fallback normally saves on a debounce. Flush before
  // sending so a process exit cannot erase the attempt or reuse its budget.
  if (db.driver === "sql.js") db.checkpoint();
}

export function enqueueWebhookDeliveries(
  recipients: { webhookId: string; destinationFingerprint: string }[],
  payload: string,
  now: number
): string[] {
  if (recipients.length === 0) return [];

  const db = getDbInstance();
  const insert = db.prepare(
    `INSERT INTO webhook_delivery_queue (id, webhook_id, destination_fingerprint, payload, available_at)
     SELECT ?, id, ?, ?, ? FROM webhooks WHERE id = ? AND enabled = 1`
  );
  const ids = db.transaction(() => {
    const queued: string[] = [];
    for (const { webhookId, destinationFingerprint } of recipients) {
      const id = randomUUID();
      const { changes } = insert.run(id, destinationFingerprint, payload, now, webhookId);
      if (changes) queued.push(id);
    }
    return queued;
  })();
  flushSqlJsQueue(db);
  return ids;
}

export function getWebhookDeliveryAvailableAt(id: string): number | undefined {
  return getDbInstance()
    .prepare<{ available_at: number }>(
      "SELECT available_at FROM webhook_delivery_queue WHERE id = ?"
    )
    .get(id)?.available_at;
}

export function getDueWebhookDeliveryIds(now: number, limit: number): string[] {
  return getDbInstance()
    .prepare<{ id: string }>(
      `SELECT id FROM webhook_delivery_queue
       WHERE available_at <= ? ORDER BY available_at, id LIMIT ?`
    )
    .all(now, limit)
    .map(({ id }) => id);
}

export function claimWebhookDelivery(id: string, now: number): QueuedWebhookDelivery | undefined {
  const db = getDbInstance();
  // Moving availability and reserving an attempt are one SQLite write. A
  // crashed claim becomes visible again, even when it used the final attempt.
  const claim = db.prepare<QueuedWebhookDelivery>(
    `UPDATE webhook_delivery_queue
     SET attempts = MIN(attempts + 1, ?), available_at = ?
     WHERE id = ? AND available_at <= ?
     RETURNING id, webhook_id AS webhookId, destination_fingerprint AS destinationFingerprint,
       payload, attempts, available_at AS availableAt`
  );
  const params = [MAX_WEBHOOK_ATTEMPTS + 1, now + LEASE_MS, id, now];
  if (db.driver !== "sql.js") return claim.get(...params);

  const delivery = db.transaction(() => claim.get(...params))();
  if (delivery) flushSqlJsQueue(db);
  return delivery;
}

export function retryWebhookDelivery(delivery: QueuedWebhookDelivery, nextAttemptAt: number): void {
  const db = getDbInstance();
  db.prepare(
    "UPDATE webhook_delivery_queue SET available_at = ? WHERE id = ? AND available_at = ?"
  ).run(nextAttemptAt, delivery.id, delivery.availableAt);
  flushSqlJsQueue(db);
}

export function completeWebhookDelivery(
  delivery: QueuedWebhookDelivery,
  result?: Omit<DeliveryRecord, "webhookId">
): void {
  const db = getDbInstance();
  db.transaction(() => {
    const { changes } = db
      .prepare("DELETE FROM webhook_delivery_queue WHERE id = ? AND available_at = ?")
      .run(delivery.id, delivery.availableAt);
    if (!changes || !result) return;

    insertDelivery({ ...result, webhookId: delivery.webhookId });
    recordWebhookDelivery(delivery.webhookId, result.httpStatus ?? 0, result.status === "success");
    disableWebhooksWithHighFailures();
  })();
  flushSqlJsQueue(db);
}
