import type { WebhookDeliveryRepository } from "@/domain/persistence/webhookRepositories";
import { randomUUID } from "node:crypto";

import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import { getDbInstance } from "./core";
import { webhookRepositories } from "./repositories/webhookRepositories";
import { disableWebhooksWithHighFailures, recordWebhookDelivery } from "./webhooks";

export type {
  WebhookDelivery,
  WebhookDeliverySafe,
} from "@/domain/persistence/webhookRepositories";
import type { WebhookDeliverySafe } from "@/domain/persistence/webhookRepositories";

/**
 * Rows live behind WebhookDeliveryRepository; this facade owns error sanitizing and the
 * per-webhook retention cap, and keeps every export synchronous (SQLite-only legacy access).
 */
const legacy = webhookRepositories.legacySync.deliveries;

/** Async persistence contract; it never sanitizes errors on its own. */
export function getWebhookDeliveryRepository(): WebhookDeliveryRepository {
  return webhookRepositories.deliveries;
}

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
  // Sanitize the error before persistence so raw stack traces, hostnames or
  // upstream-internal messages never enter the audit log. The audit log is
  // read back via the deliveries API and rendered in the dashboard.
  const sanitizedError = opts.error != null ? sanitizeErrorMessage(opts.error) || null : null;
  legacy.append(
    {
      webhookId: opts.webhookId,
      eventType: opts.eventType,
      status: opts.status,
      httpStatus: opts.httpStatus ?? null,
      latencyMs: opts.latencyMs ?? null,
      error: sanitizedError,
      payloadSnapshot: opts.payloadSnapshot ?? null,
    },
    MAX_DELIVERIES_PER_WEBHOOK
  );
}

/** List recent deliveries excluding `payload_snapshot` (default — used by UI). */
export function getDeliveries(webhookId: string, limit: number): WebhookDeliverySafe[] {
  return legacy.listRecent(webhookId, limit);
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
