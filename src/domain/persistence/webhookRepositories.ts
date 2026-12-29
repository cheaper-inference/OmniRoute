// ── Webhook subscriptions ───────────────────────────────────────────────────

export type WebhookKind = "slack" | "telegram" | "discord" | "custom";

export interface Webhook {
  id: string;
  url: string;
  events: string[];
  secret: string | null;
  /** Set only when a stored secret could not be decrypted (`secret` is then null). */
  secretUnreadable?: true;
  enabled: boolean;
  description: string;
  created_at: string;
  last_triggered_at: string | null;
  last_status: number | null;
  failure_count: number;
  kind: WebhookKind;
  metadata_encrypted: string | null;
}

/** A new subscription with every value already chosen by the caller. */
export interface NewWebhook {
  id: string;
  url: string;
  events: string[];
  secret: string;
  enabled: boolean;
  description: string;
  kind: WebhookKind;
  metadataEncrypted: string | null;
}

/** Columns a partial update may set; undefined fields are left untouched. */
export interface WebhookChanges {
  url?: string;
  events?: string[];
  secret?: string;
  enabled?: boolean;
  description?: string;
  kind?: WebhookKind;
  metadataEncrypted?: string | null;
}

export interface WebhookPage {
  webhooks: Webhook[];
  /** Count of every stored webhook, independent of the page. */
  total: number;
}

/** Persistence only; the DB facade owns ids, secrets and default values. */
export interface WebhookRepository {
  /** Newest first. Without a limit every row is returned and the offset is ignored. */
  list(page?: { limit?: number; offset?: number }): Promise<WebhookPage>;
  findById(id: string): Promise<Webhook | null>;
  listEnabled(): Promise<Webhook[]>;
  insert(webhook: NewWebhook): Promise<void>;
  /** Writes only the defined fields; does nothing when none are defined. */
  update(id: string, changes: WebhookChanges): Promise<void>;
  /** Stored delivery rows go with the webhook through the schema's ON DELETE CASCADE. */
  deleteById(id: string): Promise<boolean>;
  /** Stamps the attempt; success resets the failure streak, failure extends it. */
  recordDeliveryResult(id: string, status: number, success: boolean): Promise<void>;
  /** Disables enabled webhooks whose failure streak reached the threshold; returns how many. */
  disableFailing(threshold: number): Promise<number>;
}

// ── Webhook delivery history ────────────────────────────────────────────────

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

export interface NewWebhookDelivery {
  webhookId: string;
  eventType: string;
  status: string;
  httpStatus: number | null;
  latencyMs: number | null;
  /** Already sanitized by the caller. */
  error: string | null;
  payloadSnapshot: string | null;
}

export interface WebhookDeliveryRepository {
  /**
   * Inserts the delivery and, in the same transaction, drops that webhook's rows beyond the
   * newest `retainPerWebhook` (newest = created_at, then id, descending).
   */
  append(delivery: NewWebhookDelivery, retainPerWebhook: number): Promise<void>;
  /** Newest first, without `payload_snapshot`. */
  listRecent(webhookId: string, limit: number): Promise<WebhookDeliverySafe[]>;
}

// ── Durable webhook delivery queue ──────────────────────────────────────────

export interface QueuedWebhookDelivery {
  id: string;
  webhookId: string;
  destinationFingerprint: string;
  payload: string;
  attempts: number;
  availableAt: number;
}

/** One queue row to create; the caller chooses the id. */
export interface NewQueuedWebhookDelivery {
  id: string;
  webhookId: string;
  destinationFingerprint: string;
}

/** What a finished attempt records, with every value already chosen by the caller. */
export interface WebhookDeliveryOutcome {
  /** Already sanitized; appended with the same rotation as WebhookDeliveryRepository.append. */
  delivery: NewWebhookDelivery;
  retainPerWebhook: number;
  /** Passed to WebhookRepository.recordDeliveryResult. */
  httpStatus: number;
  success: boolean;
  /** Passed to WebhookRepository.disableFailing. */
  failureThreshold: number;
}

export interface WebhookDeliveryQueueRepository {
  /**
   * In one transaction, queues each entry whose webhook still exists and is enabled, all
   * available at `availableAt`. Returns the ids that were queued, in input order.
   */
  enqueue(
    entries: NewQueuedWebhookDelivery[],
    payload: string,
    availableAt: number
  ): Promise<string[]>;
  findAvailableAt(id: string): Promise<number | undefined>;
  /** Ids available at or before `now`, oldest availability first, then id. */
  listDueIds(now: number, limit: number): Promise<string[]>;
  /**
   * If the row is available at or before `now`, in one write moves its availability to
   * `leaseUntil` and raises attempts by one (never above `attemptCap`); returns the claimed row.
   */
  claim(
    id: string,
    now: number,
    leaseUntil: number,
    attemptCap: number
  ): Promise<QueuedWebhookDelivery | undefined>;
  /** Reschedules the row only while it still carries the availability it was claimed with. */
  reschedule(delivery: QueuedWebhookDelivery, nextAttemptAt: number): Promise<void>;
  /**
   * Removes the row only while it still carries the availability it was claimed with. When it
   * was removed and an outcome is given, records the outcome in the same transaction.
   */
  complete(delivery: QueuedWebhookDelivery, outcome?: WebhookDeliveryOutcome): Promise<void>;
}
