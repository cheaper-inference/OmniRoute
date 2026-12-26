import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

import {
  claimWebhookDelivery,
  completeWebhookDelivery,
  enqueueWebhookDeliveries,
  getDueWebhookDeliveryIds,
  getWebhookDeliveryAvailableAt,
  MAX_WEBHOOK_ATTEMPTS,
  retryWebhookDelivery,
} from "../db/webhookDeliveries";
import { getEnabledWebhooks, getWebhook, type Webhook } from "../db/webhooks";
import { getServerLifecyclePhase } from "../serverLifecycle";
import { isOptInWebhookEvent, type WebhookEvent } from "./eventDescriptions";
import { buildDiscordPayload } from "./integrations/discord";
import { buildSlackPayload } from "./integrations/slack";
import { buildTelegramPayload, buildTelegramUrl } from "./integrations/telegram";
import { decryptMetadata } from "./metadata";
import {
  postWebhook,
  signedWebhookHeaders,
  webhookRetryDelay,
  type WebhookAttemptResult,
  type WebhookPayload,
} from "./transport";

const POLL_INTERVAL_MS = 1000;
const DELIVERY_CONCURRENCY = 8;

function isSubscribed(webhook: Webhook, event: WebhookEvent): boolean {
  return (
    webhook.events.includes(event) || (!isOptInWebhookEvent(event) && webhook.events.includes("*"))
  );
}

function destinationFingerprint(webhook: Webhook): string {
  // Bind queued payloads to the original endpoint and credentials without
  // copying URLs or secrets into the queue.
  return createHash("sha256")
    .update(JSON.stringify([webhook.url, webhook.kind, webhook.secret, webhook.metadata_encrypted]))
    .digest("hex");
}

export function enqueueWebhookEvent(event: WebhookEvent, data: object): string[] {
  const recipients = getEnabledWebhooks()
    .filter((webhook) => isSubscribed(webhook, event))
    .map((webhook) => ({
      webhookId: webhook.id,
      destinationFingerprint: destinationFingerprint(webhook),
    }));
  if (recipients.length === 0) return [];

  const now = Date.now();
  const payload = { event, timestamp: new Date(now).toISOString(), data };
  return enqueueWebhookDeliveries(recipients, JSON.stringify(payload), now);
}

function deliveryFailure(error: string): WebhookAttemptResult {
  return { success: false, status: 0, retryable: false, error };
}

async function postQueuedWebhook(
  ...args: Parameters<typeof postWebhook>
): Promise<WebhookAttemptResult> {
  const result = await postWebhook(...args);
  // Underlying transport errors can include credentials from integration URLs.
  return result.status === 0 ? { ...result, error: "Webhook transport failed" } : result;
}

function sendWebhook(
  webhook: Webhook,
  id: string,
  payload: WebhookPayload,
  body: string
): Promise<WebhookAttemptResult> {
  const headers = { "X-Webhook-Id": id };
  const { event, data } = payload;
  switch (webhook.kind) {
    case "slack":
      return postQueuedWebhook(
        webhook.url,
        JSON.stringify(buildSlackPayload(event, data)),
        headers
      );
    case "discord":
      return postQueuedWebhook(
        webhook.url,
        JSON.stringify(buildDiscordPayload(event, data)),
        headers
      );
    case "telegram": {
      const botToken = decryptMetadata(webhook.metadata_encrypted)?.botToken;
      if (!botToken) {
        return Promise.resolve(deliveryFailure("Missing Telegram botToken in metadata"));
      }
      const chatPayload = buildTelegramPayload(event, data, webhook.url);
      return postQueuedWebhook(buildTelegramUrl(botToken), JSON.stringify(chatPayload), headers);
    }
    default:
      // Fail closed: a payload the owner meant to be signed is not sent unsigned.
      if (webhook.secretUnreadable) {
        console.warn(
          `[WEBHOOKS] Skipped delivery for webhook ${webhook.id}: its stored secret cannot be decrypted`
        );
        return Promise.resolve(deliveryFailure("Webhook secret cannot be decrypted"));
      }
      return postQueuedWebhook(webhook.url, body, {
        ...headers,
        ...signedWebhookHeaders(payload, body, webhook.secret),
      });
  }
}

async function attemptWebhook(
  webhook: Webhook,
  id: string,
  payload: WebhookPayload,
  body: string
): Promise<WebhookAttemptResult> {
  try {
    return await sendWebhook(webhook, id, payload, body);
  } catch {
    return deliveryFailure("Could not build webhook request");
  }
}

async function processWebhookDelivery(id: string): Promise<void> {
  const start = Date.now();
  const delivery = claimWebhookDelivery(id, start);
  if (!delivery) return;

  const payload = JSON.parse(delivery.payload) as WebhookPayload;
  const webhook = getWebhook(delivery.webhookId);
  if (
    !webhook?.enabled ||
    !isSubscribed(webhook, payload.event) ||
    destinationFingerprint(webhook) !== delivery.destinationFingerprint
  ) {
    completeWebhookDelivery(delivery);
    return;
  }

  const result =
    delivery.attempts > MAX_WEBHOOK_ATTEMPTS
      ? deliveryFailure("Final webhook attempt was interrupted")
      : await attemptWebhook(webhook, id, payload, delivery.payload);

  if (result.retryable && delivery.attempts < MAX_WEBHOOK_ATTEMPTS) {
    retryWebhookDelivery(delivery, Date.now() + webhookRetryDelay(delivery.attempts));
    return;
  }

  completeWebhookDelivery(delivery, {
    eventType: payload.event,
    status: result.success ? "success" : "failed",
    httpStatus: result.status || null,
    latencyMs: Date.now() - start,
    error: result.error ?? (result.retryable ? "Max retries exceeded" : null),
    payloadSnapshot: webhook.kind === "custom" ? delivery.payload.slice(0, 2000) : null,
  });
}

export async function waitForWebhookDelivery(id: string): Promise<void> {
  for (;;) {
    const availableAt = getWebhookDeliveryAvailableAt(id);
    if (availableAt === undefined) return;
    const waitMs = availableAt - Date.now();
    if (waitMs > 0) await delay(Math.min(waitMs, POLL_INTERVAL_MS));
    else await processWebhookDelivery(id);
  }
}

let activeTick: Promise<void> | undefined;
let worker: ReturnType<typeof setInterval> | undefined;

async function deliverDueWebhooks(): Promise<void> {
  while (getServerLifecyclePhase() !== "stopping") {
    const ids = getDueWebhookDeliveryIds(Date.now(), DELIVERY_CONCURRENCY);
    const results = await Promise.allSettled(ids.map(processWebhookDelivery));
    if (results.some(({ status }) => status === "rejected")) {
      console.warn("[WEBHOOKS] Could not process a queued delivery");
      return;
    }
    if (ids.length < DELIVERY_CONCURRENCY) return;
  }
}

export async function runWebhookDeliveryTick(): Promise<void> {
  if (getServerLifecyclePhase() === "stopping") return;
  activeTick ??= deliverDueWebhooks().finally(() => {
    activeTick = undefined;
  });
  return activeTick;
}

export function startWebhookDeliveryWorker(): void {
  if (getServerLifecyclePhase() === "stopping") return;

  function tick() {
    void runWebhookDeliveryTick().catch(() => {
      console.warn("[WEBHOOKS] Could not read the delivery queue");
    });
  }

  if (!worker) {
    worker = setInterval(tick, POLL_INTERVAL_MS);
    worker.unref();
  }
  tick();
}

export async function stopWebhookDeliveryWorker(): Promise<void> {
  clearInterval(worker);
  worker = undefined;
  await activeTick;
}
