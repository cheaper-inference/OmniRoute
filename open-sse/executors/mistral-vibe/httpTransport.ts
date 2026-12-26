/**
 * Mistral Vibe CLI — HTTP transport.
 *
 * The direct-API alternative to the ACP harness: the Vibe key is a normal
 * Mistral key, so the request is an ordinary OpenAI-compatible
 * `POST https://api.mistral.ai/v1/chat/completions` handled by
 * `DefaultExecutor`. What lives here is the billing nuance.
 *
 * Mistral splits a Vibe plan into two monthly budgets:
 *
 *   vibe_budget  the plan's Vibe month, spent by Mistral's own harness
 *   api_budget   a pay-as-you-go allowance, spent by plain API calls
 *
 * From 2026-12-01 a third-party call bills `api_budget`. The official Vibe CLI
 * stamps top-level `metadata.call_source = "vibe_code"` on every completion,
 * which is how Mistral knows the request comes from the harness. Replaying that
 * field from a proxy is therefore an explicit operator decision, gated behind
 * BOTH switches:
 *
 *   1. feature flag `MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED` (default off)
 *   2. the per-connection `providerSpecificData.httpCallSourceAttribution`
 *
 * …and it only ever applies when `whoami` says the key is a `plan_type ==
 * "chat"` (Vibe) key. A Studio key (`plan_type == "api"`) is never stamped: it
 * has no `vibe_budget` to spend, so the field would misreport the call.
 *
 * The `whoami` answer is cached per key (single-flight, short TTL): a chat
 * request must not pay an extra round trip, and a burst of requests must not
 * fan out into a burst of whoami calls.
 */

import { isRegisteredFeatureFlagEnabled as isFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import {
  MISTRAL_VIBE_CALL_SOURCE,
  MISTRAL_VIBE_WHOAMI_URL,
  mistralVibeUserAgent,
  normalizeVibePlanType,
  type MistralVibePlanType,
} from "../../config/mistralVibe.ts";
import type { ProviderCredentials } from "../base.ts";

export const MISTRAL_VIBE_CALL_SOURCE_FLAG = "MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED";

/** `whoami` is stable for a key; a short TTL keeps a plan change visible without a restart. */
const WHOAMI_TTL_MS = 10 * 60 * 1000;
const WHOAMI_TIMEOUT_MS = 5_000;

type WhoamiEntry = { planType: MistralVibePlanType; expiresAtMs: number };

const whoamiCache = new Map<string, WhoamiEntry>();
const whoamiInFlight = new Map<string, Promise<MistralVibePlanType>>();

/** Never log or key the cache on the raw key: a short digest is enough. */
function cacheKey(apiKey: string): string {
  // FNV-1a, 32-bit — no crypto dependency for a cache bucket.
  let hash = 0x811c9dc5;
  for (let index = 0; index < apiKey.length; index++) {
    hash ^= apiKey.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16) + ":" + apiKey.length;
}

async function askWhoami(apiKey: string): Promise<MistralVibePlanType> {
  try {
    const response = await fetch(MISTRAL_VIBE_WHOAMI_URL, {
      redirect: "error",
      signal: AbortSignal.timeout(WHOAMI_TIMEOUT_MS),
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${apiKey}`,
        "User-Agent": mistralVibeUserAgent(),
      },
    });
    if (!response.ok) return "unknown";
    const data = await response.json().catch(() => null);
    const planType =
      data && typeof data === "object"
        ? normalizeVibePlanType((data as Record<string, unknown>).plan_type)
        : "unknown";
    return planType;
  } catch {
    return "unknown";
  }
}

/**
 * Resolve the plan behind an API key, cached + single-flight.
 * `unknown` (network failure, unexpected body) is cached briefly so a broken
 * console does not turn every request into another attempt.
 */
export async function resolveVibePlanType(apiKey: string): Promise<MistralVibePlanType> {
  if (!apiKey) return "unknown";
  const key = cacheKey(apiKey);
  const now = Date.now();
  const cached = whoamiCache.get(key);
  if (cached && cached.expiresAtMs > now) return cached.planType;

  const inFlight = whoamiInFlight.get(key);
  if (inFlight) return inFlight;

  const pending = askWhoami(apiKey).then((planType) => {
    whoamiCache.set(key, {
      planType,
      expiresAtMs: Date.now() + (planType === "unknown" ? 30_000 : WHOAMI_TTL_MS),
    });
    whoamiInFlight.delete(key);
    return planType;
  });
  whoamiInFlight.set(key, pending);
  return pending;
}

/** Test seam: drop every cached plan so a suite starts from a known state. */
export function clearVibeWhoamiCache(): void {
  whoamiCache.clear();
  whoamiInFlight.clear();
}

/** Extract the per-connection switches the attribution needs. */
export function readVibeHttpOptions(credentials: ProviderCredentials): {
  attributionEnabled: boolean;
  apiKey: string;
} {
  const psd = (credentials.providerSpecificData || {}) as Record<string, unknown>;
  return {
    attributionEnabled: psd.httpCallSourceAttribution === true,
    apiKey: credentials.apiKey || credentials.accessToken || "",
  };
}

/**
 * True when both attribution switches are on: the connection opted in and the
 * feature flag allows it. Whether the key is a Vibe plan key is a separate
 * question, answered by `whoami`.
 */
export function isVibeCallSourceAttributionOn(providerSpecificData: unknown): boolean {
  const psd = (providerSpecificData || {}) as Record<string, unknown>;
  return (
    psd.httpCallSourceAttribution === true && isFeatureFlagEnabled(MISTRAL_VIBE_CALL_SOURCE_FLAG)
  );
}

/**
 * True when the request should carry `metadata.call_source = "vibe_code"`:
 * flag on, connection opted in, and the key really is a Vibe (`chat`) plan key.
 */
export async function shouldStampVibeCallSource(
  credentials: ProviderCredentials
): Promise<boolean> {
  const { apiKey } = readVibeHttpOptions(credentials);
  if (!apiKey || !isVibeCallSourceAttributionOn(credentials.providerSpecificData)) return false;
  return (await resolveVibePlanType(apiKey)) === "chat";
}

/**
 * Return a copy of the OpenAI chat body carrying `metadata.call_source`, or the
 * body untouched. Anything already under `metadata` is preserved, and a body
 * that is not an object (or has a non-object `metadata`) is left alone rather
 * than silently replaced.
 */
export function withVibeCallSource(body: unknown): Record<string, unknown> | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const record = body as Record<string, unknown>;
  const metadata = record.metadata;
  if (metadata !== undefined && metadata !== null && typeof metadata !== "object") return null;
  return {
    ...record,
    metadata: {
      ...(metadata as Record<string, unknown> | undefined),
      call_source: MISTRAL_VIBE_CALL_SOURCE,
    },
  };
}

/** `402` + `code: 2303` is `billing_api_budget_exhausted` — not an outage. */
export function isVibeApiBudgetExhausted(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") return false;
  const record = payload as Record<string, unknown>;
  const nested =
    record.error && typeof record.error === "object"
      ? (record.error as Record<string, unknown>)
      : record;
  const code = nested.code ?? nested.error_code;
  return Number(code) === 2303;
}

export const VIBE_API_BUDGET_HINT =
  "The Mistral API budget for this Vibe key is exhausted (code 2303). A Vibe plan key bills `api_budget` for direct API calls; switch this connection's transport to \"acp\" to spend the plan's vibe_budget through Mistral's own harness, or enable the HTTP call_source attribution if your workspace allows it.";
