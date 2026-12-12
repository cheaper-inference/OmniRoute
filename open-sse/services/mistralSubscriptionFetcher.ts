/**
 * mistralSubscriptionFetcher.ts — org plan label for the Mistral Vibe fingerprint.
 *
 * The Vibe CLI reports its org's plan in the request `metadata.user_plan`
 * (capture: "Team"). OmniRoute resolves the same label from Mistral's billing
 * endpoint with the connection's own key:
 *
 *   GET https://api.mistral.ai/v1/billing/subscription
 *   Authorization: Bearer <connection api key>
 *
 * Confirmed working with plain Bearer API-key auth (no DashboardContextAuth
 * header needed, despite the docs' security note). Response shape:
 *   { enterprise: boolean, payg_enabled: boolean,
 *     plan_name: "FREE" | "INDIVIDUAL" | "EDU" | "TEAM", vibe_payg_enabled: boolean }
 * `plan_name` arrives UPPERCASE; the Vibe wire label is its title case
 * (TEAM -> "Team", FREE -> "Free" are capture-verified; INDIVIDUAL -> "Individual"
 * and EDU -> "Edu" are best-effort).
 *
 * Failure semantics (graceful, never blocks the request path): any non-2xx —
 * including a 401/403 permission denial such as {"detail": "Permission denied"}
 * (observed on the sibling budget endpoint; the subscription endpoint accepts
 * plain Bearer keys) — is "no plan data available": `user_plan` stays omitted,
 * exactly like Vibe's own NO_PLAN_DATA sentinel (exclude_none). The response
 * body is never read on the error path and never logged; only the status code
 * plus a short reason tag ("permission_denied" for 401/403) is logged at
 * debug level. The unread error body is canceled so the socket returns to the
 * pool. Failures are negative-cached briefly (5 min) so a denied endpoint is
 * not hammered; successful labels are refreshed at most once per hour.
 *
 * Egress discipline: the executor only runs this lookup when the connection's
 * effective upstream IS the genuine Mistral API (isOfficialMistralApiUrl) —
 * a relay connection (custom baseUrl) never sees the side-call at all, so its
 * key is never sent to api.mistral.ai. And the fetch goes through the
 * executor's dispatcher-aware transport (the same egress path as the main
 * dispatch: proxy dispatcher, TLS/stealth, pooling, connect-time guard),
 * passed via the injectable fetchImpl seam; the default global fetch is only
 * for standalone/test callers without a dispatcher context.
 *
 * Persistence: a resolved label is stored in
 * provider_connections.provider_specific_data (key `mistralUserPlan`) through
 * the registered connection store — open-sse patches the connection without
 * importing src/lib/db (boundary ratchet, see registeredConnectionStore.ts).
 *
 * applyFingerprint is synchronous, so the fingerprint's metadata injection
 * only reads the in-memory map here (getMistralUserPlanLabel); the async
 * refresh is hooked fire-and-forget in the executor. Not part of quotaMonitor
 * scheduling — the broader quota feature is a separate future PR.
 */

import { getRegisteredConnectionStore } from "../utils/registeredConnectionStore.ts";
import { sanitizeErrorMessage } from "../utils/error.ts";
import { logger } from "../utils/logger.ts";

/** Persisted providerSpecificData key carrying the resolved label. */
export const MISTRAL_VIBE_USER_PLAN_PERSIST_KEY = "mistralUserPlan";

export const MISTRAL_SUBSCRIPTION_URL = "https://api.mistral.ai/v1/billing/subscription";

/** Successful labels are re-fetched at most once per hour. */
export const MISTRAL_PLAN_REFRESH_TTL_MS = 60 * 60 * 1000;
/** No-data answers are retried no sooner than 5 minutes. */
export const MISTRAL_PLAN_NEGATIVE_TTL_MS = 5 * 60 * 1000;
export const MISTRAL_SUBSCRIPTION_TIMEOUT_MS = 10_000;

const log = logger("MISTRAL_BILLING");

type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

/**
 * True only for the genuine Mistral API origin (`https://api.mistral.ai`).
 * Compared on the URL-normalized origin, so a non-default port
 * (`https://api.mistral.ai:8443`) is rejected while the explicit default port
 * (`https://api.mistral.ai:443`) stays valid. The executor's billing side-call
 * is gated on this: a connection whose effective upstream is anything else —
 * a relay via a custom baseUrl, a mirror, any other host — must never have its
 * credential sent to the real api.mistral.ai, so the lookup is skipped
 * entirely (no plan data, user_plan omitted).
 */
export function isOfficialMistralApiUrl(url: string): boolean {
  try {
    return new URL(url).origin === "https://api.mistral.ai";
  } catch {
    return false;
  }
}

/** Capture-verified labels (Free/Team); the other two are best-effort. */
const KNOWN_PLAN_LABELS: Readonly<Record<string, string>> = Object.freeze({
  FREE: "Free",
  INDIVIDUAL: "Individual",
  EDU: "Edu",
  TEAM: "Team",
});

/**
 * Map the subscription endpoint's UPPERCASE `plan_name` to the Vibe
 * `user_plan` display label (title case). Unknown non-empty plan names get a
 * generic title-case; anything else resolves to null (omit the field).
 */
export function mapMistralPlanNameToVibeUserPlan(planName: unknown): string | null {
  if (typeof planName !== "string") return null;
  const normalized = planName.trim();
  if (!normalized) return null;
  const known = KNOWN_PLAN_LABELS[normalized.toUpperCase()];
  if (known) return known;
  const lower = normalized.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/** Parse the subscription endpoint's JSON payload into the user_plan label. */
export function parseMistralSubscriptionPlan(payload: unknown): string | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
  return mapMistralPlanNameToVibeUserPlan((payload as Record<string, unknown>).plan_name);
}

interface PlanCacheEntry {
  /** Resolved label; null = looked up, no plan data available. */
  label: string | null;
  fetchedAt: number;
}

const PLAN_CACHE_LIMIT = 10_000;
const planCache = new Map<string, PlanCacheEntry>();
const planInFlight = new Map<string, Promise<string | null>>();

function setBoundedPlanEntry(connectionId: string, entry: PlanCacheEntry): void {
  if (!planCache.has(connectionId) && planCache.size >= PLAN_CACHE_LIMIT) {
    const oldest = planCache.keys().next().value as string | undefined;
    if (oldest !== undefined) planCache.delete(oldest);
  }
  planCache.set(connectionId, entry);
}

/**
 * The label the fingerprint's `metadata.user_plan` should carry for a
 * connection, or null to omit the field (wire-legal, exclude_none). Sync read
 * of the in-memory map; a stale-but-present label wins over omission — the TTL
 * only gates the async re-fetch.
 */
export function getMistralUserPlanLabel(connectionId: string | null | undefined): string | null {
  if (!connectionId) return null;
  const entry = planCache.get(connectionId);
  return entry?.label ?? null;
}

/**
 * Seed the in-memory map from the connection's persisted
 * providerSpecificData.mistralUserPlan so a restart serves the stored label
 * immediately; fetchedAt = 0 makes the next hook trigger a fresh lookup.
 */
export function warmMistralUserPlanFromConnectionData(
  connectionId: string | null | undefined,
  providerSpecificData: Record<string, unknown> | null | undefined
): void {
  if (!connectionId) return;
  const persisted = providerSpecificData?.[MISTRAL_VIBE_USER_PLAN_PERSIST_KEY];
  if (typeof persisted !== "string" || !persisted.trim()) return;
  if (planCache.has(connectionId)) return;
  setBoundedPlanEntry(connectionId, { label: persisted.trim(), fetchedAt: 0 });
}

export interface RefreshMistralSubscriptionPlanOptions {
  /** DB connection id — cache key, never the secret. */
  connectionId: string | null | undefined;
  /** The connection's effective API key; never logged, never persisted. */
  apiKey: string | null | undefined;
  /**
   * Fetch implementation. The executor passes its dispatcher-aware transport
   * (same egress path as the main dispatch — proxy dispatcher, TLS/stealth,
   * pooling, connect-time guard). Standalone/test callers keep the default
   * global fetch. Injectable test seam.
   */
  fetchImpl?: FetchLike;
  /** Test seam: override the now() used by the TTL guards. */
  now?: () => number;
}

function reasonTagForStatus(status: number): string {
  if (status === 401 || status === 403) return "permission_denied";
  return `http_${status}`;
}

/**
 * Fetch the connection's subscription plan and cache its Vibe label.
 * Fire-and-forget safe: coalesced per connection, TTL-throttled, and every
 * failure path resolves to null without throwing. A resolved label is also
 * persisted to the connection's provider_specific_data through the
 * registered connection store (best-effort, never blocks).
 */
export async function refreshMistralSubscriptionPlan(
  options: RefreshMistralSubscriptionPlanOptions
): Promise<string | null> {
  const connectionId = options.connectionId ?? null;
  const apiKey = options.apiKey?.trim() || null;
  const now = options.now ?? Date.now;
  if (!connectionId || !apiKey) return null;

  const cached = planCache.get(connectionId);
  if (cached) {
    const age = now() - cached.fetchedAt;
    if (cached.label !== null && age < MISTRAL_PLAN_REFRESH_TTL_MS) return cached.label;
    if (cached.label === null && age < MISTRAL_PLAN_NEGATIVE_TTL_MS) return null;
  }

  const existing = planInFlight.get(connectionId);
  if (existing) return existing;

  const inFlight = (async (): Promise<string | null> => {
    // Yield once before doing anything: planInFlight.set(...) below runs in
    // the caller's synchronous frame, and without this yield a fetchImpl that
    // throws synchronously settles the promise BEFORE the registration — the
    // finally's delete would then miss the entry and leave the settled promise
    // in the map forever, blocking every later lookup for this connection.
    // With the yield, registration always precedes any settle, so both
    // synchronous throws and async failures stay retryable after the
    // negative TTL.
    await Promise.resolve();
    // Everything up to and including the transport call sits inside the try, so
    // this async function can never reject (the caller fire-and-forgets it).
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const fetchImpl = options.fetchImpl ?? fetch;
      const controller = new AbortController();
      timer = setTimeout(() => controller.abort(), MISTRAL_SUBSCRIPTION_TIMEOUT_MS);
      const response = await fetchImpl(MISTRAL_SUBSCRIPTION_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/json",
        },
        signal: controller.signal,
      });
      if (!response.ok) {
        // Any non-2xx (e.g. a 401/403 permission denial) means no plan data: the
        // response body is never read and never logged — status + reason tag
        // only. Mirrors Vibe's own NO_PLAN_DATA omission semantics. The unread
        // body is canceled so the socket returns to the pool; a failed
        // cancellation (e.g. the body already errored) is swallowed so the
        // never-reject contract holds.
        void response.body?.cancel().catch(() => undefined);
        log.debug("subscription lookup unavailable", {
          connectionId,
          status: response.status,
          reason: reasonTagForStatus(response.status),
        });
        setBoundedPlanEntry(connectionId, { label: null, fetchedAt: now() });
        return null;
      }
      const payload: unknown = await response.json().catch(() => null);
      const label = parseMistralSubscriptionPlan(payload);
      if (label === null) {
        log.debug("subscription response carried no usable plan_name", { connectionId });
        setBoundedPlanEntry(connectionId, { label: null, fetchedAt: now() });
        return null;
      }
      setBoundedPlanEntry(connectionId, { label, fetchedAt: now() });
      const store = getRegisteredConnectionStore();
      if (store) {
        // Best-effort persistence; a failure here never breaks the request.
        void store
          .mergeConnectionProviderSpecificData(connectionId, {
            [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: label,
          })
          .catch((error: unknown) => {
            log.debug("persisting the mistral plan label failed", {
              connectionId,
              reason: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
            });
          });
      }
      return label;
    } catch (error) {
      // Network error or abort: negative-cache briefly, never throw.
      log.debug("subscription lookup failed", {
        connectionId,
        reason: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
      });
      setBoundedPlanEntry(connectionId, { label: null, fetchedAt: now() });
      return null;
    } finally {
      if (timer !== undefined) clearTimeout(timer);
      planInFlight.delete(connectionId);
    }
  })();

  planInFlight.set(connectionId, inFlight);
  return inFlight;
}

/** Test seam: drop the in-memory cache and any in-flight lookup. */
export function resetMistralSubscriptionPlanCache(): void {
  planCache.clear();
  planInFlight.clear();
}
