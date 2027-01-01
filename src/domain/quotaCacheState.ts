/**
 * Quota Cache — shared state + #14359 healthy override (dependency-free leaf).
 *
 * Split out of `quotaCache.ts` so modules that `quotaCache.ts` itself imports
 * (transitively: `open-sse/services/usage.ts` → `usage/openrouter.ts` →
 * `openrouterQuotaFetcher.ts` → `quotaPreflight.ts`) can read the healthy
 * override without importing `quotaCache.ts` back. That back-edge closed an
 * ESM init cycle which, in the esbuild MCP bundle (async `__esm` initializers),
 * deadlocked module evaluation ("unsettled top-level await"). Keep this file
 * free of runtime imports.
 *
 * @module domain/quotaCacheState
 */

import type { ClaudeQuotaMetadata } from "@omniroute/open-sse/services/usage/quota.ts";
import type { QuotaBurnMetrics } from "./quotaBurnMetrics.ts";
import { bumpAvailabilityCacheVersion } from "../lib/db/stateReset";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface QuotaInfo {
  remainingPercentage: number;
  resetAt: string | null;
  // Codex observations are dated per window: refreshing a sibling scope must not renew this one.
  observedAt?: number;
  // #10095 — upstream explicitly told us it did NOT report this window's
  // fraction (e.g. a fresh Antigravity account or a newly-launched
  // -tiered model id Google hasn't wired quota telemetry for yet).
  // `undefined`/`true` means the value is a real, upstream-reported
  // percentage; `false` means "unknown", so callers must not treat the
  // defaulted-to-0 `remainingPercentage` as genuine exhaustion.
  fractionReported?: boolean;
  displayName?: string;
  windowSeconds?: number | null;
  claudeQuota?: ClaudeQuotaMetadata;
  /** GitHub Copilot AI Credits consumed (telemetry for the local credit cutoff). */
  creditsUsed?: number;
}

export interface QuotaCacheEntry {
  connectionId: string;
  provider: string;
  quotas: Record<string, QuotaInfo>;
  modelQuotas: Record<string, QuotaInfo>;
  fetchedAt: number;
  exhausted: boolean;
  nextResetAt: string | null;
  windowDurationMs?: number | null; // T08: optional rolling window duration
  burnMetrics?: QuotaBurnMetrics;
  codexOwnerEpoch?: string; // opaque durable identity, never credential material
  /** When the latest attested-complete reading was recorded (see isCompleteUsageReading). */
  completeAt?: number;
  /** When the background refresh last got no usable reading; `fetchedAt` stays unchanged. */
  checkedAt?: number;
}

// #14359 — a park is trusted at most EXHAUSTED_MAX_PARK_MS past its observation; a far weekly-window reset must not block for days.
export const EXHAUSTED_MAX_PARK_MS = 30 * 60 * 1000;

export const ACTIVE_TTL_MS = 5 * 60 * 1000; // 5 minutes for active accounts

// sub2api-43 — opt-in (QUOTA_STALE_SAMPLE_RELEASE, default off): an exhausted window with no future
// reset time, last observed over STALE_NO_RESET_RELEASE_MS ago, reads as unknown, not as reached. A
// paused account gets no fresh quota headers, so one old sample would otherwise pause it forever.
const STALE_NO_RESET_RELEASE_MS = 2 * 60 * 60 * 1000;
export function isStaleSampleWithoutReset(
  remainingPercentage: number,
  observedAt: number,
  resetAt: string | null,
  now: number
) {
  return (
    remainingPercentage <= 0 &&
    resetAt === null &&
    now - observedAt >= STALE_NO_RESET_RELEASE_MS &&
    /^(1|true|on)$/i.test(process.env.QUOTA_STALE_SAMPLE_RELEASE?.trim() ?? "")
  );
}

export function parseDate(value: string): number | null {
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? null : ms;
}

// ─── State ──────────────────────────────────────────────────────────────────
//
// #8065 — Next.js `output: "standalone"` builds can load this module from
// independent webpack chunks (e.g. the instrumentation-hook-started
// `providerLimitsSyncScheduler` write path vs an API-route/SSE-handler read
// path such as `auth.ts::evaluateQuotaLimitPolicy()`) — each gets its OWN
// top-level module state, so a bare module-scope `Map` silently splits the
// cache in two. Anchor all mutable state on `globalThis` so every chunk
// shares one instance. Mirrors the identical fix already applied for
// `src/lib/pricingSync.ts` (commit de9d748dac, #6325) and the same pattern in
// `src/lib/credentialHealth/cache.ts`.

interface QuotaCacheState {
  cache: Map<string, QuotaCacheEntry>;
  refreshingSet: Set<string>;
  // #14359 — connectionId → epoch ms the healthy override stands the predicates down; shared state per #8065.
  healthyUntil: Map<string, number>;
  refreshTimer: ReturnType<typeof setInterval> | null;
  tickRunning: boolean;
}

declare global {
  var __omnirouteQuotaCacheState: QuotaCacheState | undefined;
}

export function getQuotaCacheState(): QuotaCacheState {
  if (!globalThis.__omnirouteQuotaCacheState) {
    globalThis.__omnirouteQuotaCacheState = {
      cache: new Map(),
      refreshingSet: new Set(),
      healthyUntil: new Map(),
      refreshTimer: null,
      tickRunning: false,
    };
  }
  return globalThis.__omnirouteQuotaCacheState;
}

// ─── #14359 healthy override ────────────────────────────────────────────────

// #14359 — arm the healthy override for one park window (chat success hook).
export function markQuotaHealthy(connectionId: string): void {
  getQuotaCacheState().healthyUntil.set(connectionId, Date.now() + EXHAUSTED_MAX_PARK_MS);
  bumpAvailabilityCacheVersion();
}

// #14359 — clear the healthy override (a genuine 429 re-parks immediately).
export function unmarkQuotaHealthy(connectionId: string): void {
  getQuotaCacheState().healthyUntil.delete(connectionId);
  bumpAvailabilityCacheVersion();
}

// #14359 — true while the healthy override for this connection is armed.
export function isQuotaHealthy(connectionId: string): boolean {
  const until = getQuotaCacheState().healthyUntil.get(connectionId);
  return until !== undefined && until > Date.now();
}

export function isStaleCodexReading(
  provider: string,
  prior: QuotaCacheEntry | null,
  observedAt?: number
): boolean {
  return (
    provider === "codex" &&
    observedAt !== undefined &&
    prior !== null &&
    // fetchedAt covers entries with no windows, such as a 429 exhaustion mark.
    (prior.fetchedAt > observedAt ||
      (prior.completeAt ?? 0) > observedAt ||
      Object.values(prior.quotas).some((quota) => (quota.observedAt ?? 0) > observedAt))
  );
}
