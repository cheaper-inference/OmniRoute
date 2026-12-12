import type {
  NewWebhookDelivery,
  QueuedWebhookDelivery,
  WebhookDeliveryQueueRepository,
  WebhookDeliveryRepository,
} from "@/domain/persistence/webhookRepositories";
import { randomUUID } from "node:crypto";

import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import { webhookRepositories } from "./repositories/webhookRepositories";
import { WEBHOOK_FAILURE_THRESHOLD } from "./webhooks";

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
const legacyQueue = webhookRepositories.legacySync.deliveryQueue;

/** Async persistence contract; it never sanitizes errors on its own. */
export function getWebhookDeliveryRepository(): WebhookDeliveryRepository {
  return webhookRepositories.deliveries;
}

/** Async queue contract; lease length, attempt cap and ids stay with this facade. */
export function getWebhookDeliveryQueueRepository(): WebhookDeliveryQueueRepository {
  return webhookRepositories.deliveryQueue;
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

function toStoredDelivery(opts: DeliveryRecord): NewWebhookDelivery {
  // Sanitize the error before persistence so raw stack traces, hostnames or
  // upstream-internal messages never enter the audit log. The audit log is
  // read back via the deliveries API and rendered in the dashboard.
  const sanitizedError = opts.error != null ? sanitizeErrorMessage(opts.error) || null : null;
  return {
    webhookId: opts.webhookId,
    eventType: opts.eventType,
    status: opts.status,
    httpStatus: opts.httpStatus ?? null,
    latencyMs: opts.latencyMs ?? null,
    error: sanitizedError,
    payloadSnapshot: opts.payloadSnapshot ?? null,
  };
}

export function insertDelivery(opts: DeliveryRecord): void {
  legacy.append(toStoredDelivery(opts), MAX_DELIVERIES_PER_WEBHOOK);
}

/** List recent deliveries excluding `payload_snapshot` (default — used by UI). */
export function getDeliveries(webhookId: string, limit: number): WebhookDeliverySafe[] {
  return legacy.listRecent(webhookId, limit);
}

export const MAX_WEBHOOK_ATTEMPTS = 4;
const LEASE_MS = 60_000;

export function enqueueWebhookDeliveries(
  recipients: { webhookId: string; destinationFingerprint: string }[],
  payload: string,
  now: number
): string[] {
  if (recipients.length === 0) return [];

  const entries = recipients.map(({ webhookId, destinationFingerprint }) => ({
    id: randomUUID(),
    webhookId,
    destinationFingerprint,
  }));
  return legacyQueue.enqueue(entries, payload, now);
}

export function getWebhookDeliveryAvailableAt(id: string): number | undefined {
  return legacyQueue.findAvailableAt(id);
}

export function getDueWebhookDeliveryIds(now: number, limit: number): string[] {
  return legacyQueue.listDueIds(now, limit);
}

export function claimWebhookDelivery(id: string, now: number): QueuedWebhookDelivery | undefined {
  return legacyQueue.claim(id, now, now + LEASE_MS, MAX_WEBHOOK_ATTEMPTS + 1);
}

export function retryWebhookDelivery(delivery: QueuedWebhookDelivery, nextAttemptAt: number): void {
  legacyQueue.reschedule(delivery, nextAttemptAt);
}

export function completeWebhookDelivery(
  delivery: QueuedWebhookDelivery,
  result?: Omit<DeliveryRecord, "webhookId">
): void {
  legacyQueue.complete(
    delivery,
    result && {
      delivery: toStoredDelivery({ ...result, webhookId: delivery.webhookId }),
      retainPerWebhook: MAX_DELIVERIES_PER_WEBHOOK,
      httpStatus: result.httpStatus ?? 0,
      success: result.status === "success",
      failureThreshold: WEBHOOK_FAILURE_THRESHOLD,
    }
  );
}
