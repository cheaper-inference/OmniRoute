import { registerRefreshFailureNotifier } from "@omniroute/open-sse/utils/registeredRefreshFailureNotifier.ts";
import type { WebhookEvent } from "./webhooks/eventDescriptions";

export type { WebhookEvent };
export { decryptMetadata, encryptMetadata } from "./webhooks/metadata";
export { deliverWebhook } from "./webhooks/transport";
export type { WebhookDeliveryOptions, WebhookPayload } from "./webhooks/transport";

/** Fire-and-forget producer for request and refresh paths. */
export function notifyWebhookEvent(event: WebhookEvent, data: object): void {
  void import("./webhooks/webhookQueue")
    .then(({ enqueueWebhookEvent, startWebhookDeliveryWorker }) => {
      if (enqueueWebhookEvent(event, data).length > 0) startWebhookDeliveryWorker();
    })
    .catch(() => {
      console.warn("[WEBHOOKS] Could not enqueue event delivery");
    });
}

/** Enqueue and wait for the deliveries associated with this event. */
export async function dispatchEvent(event: WebhookEvent, data: object): Promise<void> {
  const { enqueueWebhookEvent, waitForWebhookDelivery } = await import("./webhooks/webhookQueue");
  const ids = enqueueWebhookEvent(event, data);
  await Promise.allSettled(ids.map(waitForWebhookDelivery));
}

// Lets open-sse/services/tokenRefresh.ts raise the opt-in refresh alert without importing src/.
registerRefreshFailureNotifier((provider, connectionId) =>
  notifyWebhookEvent("token.refresh_failed", {
    provider,
    connectionId,
    errorClass: "refresh_failed",
  })
);
