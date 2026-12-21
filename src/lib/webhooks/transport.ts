import { createHmac } from "node:crypto";

import { OutboundUrlGuardError } from "@/shared/network/outboundUrlGuard";
import { fetchWebhookUrl, type WebhookFetchOptions } from "@/shared/network/webhookFetch";

import type { WebhookEvent } from "./eventDescriptions";

export interface WebhookPayload {
  event: WebhookEvent;
  timestamp: string;
  data: Record<string, unknown>;
}

/** DNS and fetch overrides used by tests to avoid external network access. */
export type WebhookDeliveryOptions = Pick<WebhookFetchOptions, "lookup" | "fetchImpl">;

interface DeliveryResult {
  success: boolean;
  status: number;
  error?: string;
}

export interface WebhookAttemptResult extends DeliveryResult {
  retryable: boolean;
}

export function webhookRetryDelay(attempt: number): number {
  return 2 ** (attempt - 1) * 1000;
}

export async function postWebhook(
  url: string,
  body: string,
  headers: Record<string, string>,
  options?: WebhookDeliveryOptions
): Promise<WebhookAttemptResult> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error("Webhook request timed out"));
    }, 10_000);
  });
  try {
    const { response } = await Promise.race([
      fetchWebhookUrl(
        url,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": "OmniRoute-Webhook/1.0",
            ...headers,
          },
          body,
        },
        { ...options, signal: controller.signal }
      ),
      deadline,
    ]);
    void response.body?.cancel().catch(() => undefined);
    return { success: response.ok, status: response.status, retryable: response.status >= 500 };
  } catch (error) {
    return {
      success: false,
      status: 0,
      retryable: !(error instanceof OutboundUrlGuardError),
      error: error instanceof Error ? error.message || "Network error" : "Network error",
    };
  } finally {
    clearTimeout(timer);
  }
}

export function signedWebhookHeaders(
  payload: WebhookPayload,
  body: string,
  secret?: string | null
): Record<string, string> {
  const headers: Record<string, string> = {
    "X-Webhook-Event": payload.event,
    "X-Webhook-Timestamp": payload.timestamp,
  };
  if (secret) {
    headers["X-Webhook-Signature"] =
      `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  }
  return headers;
}

export async function deliverWebhook(
  url: string,
  payload: WebhookPayload,
  secret?: string | null,
  maxRetries = 3,
  options?: WebhookDeliveryOptions
): Promise<DeliveryResult> {
  const body = JSON.stringify(payload);
  const headers = signedWebhookHeaders(payload, body, secret);

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const { retryable, ...result } = await postWebhook(url, body, headers, options);
    if (!retryable) return result;
    if (attempt === maxRetries) {
      return { ...result, error: result.error ?? "Max retries exceeded" };
    }
    await new Promise((resolve) => setTimeout(resolve, webhookRetryDelay(attempt + 1)));
  }
  return { success: false, status: 0, error: "Max retries exceeded" };
}
