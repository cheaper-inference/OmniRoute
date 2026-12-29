import { randomUUID } from "crypto";

import { resolveAntigravityModelId } from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import { resolveModelAlias } from "@/shared/constants/modelSpecs";
import {
  ANTIGRAVITY_LEASE_DEFAULT_WIDTH,
  asAntigravityConfigRecord,
  normalizeAntigravityLeaseWidthArgument,
  ownAntigravityConfigValue,
  readAntigravityLeaseWidth,
  __resetAntigravityLeaseWidthWarningsForTests,
} from "@/sse/services/antigravityLeaseWidth.ts";

export { ANTIGRAVITY_LEASE_MAX_WIDTH } from "@/sse/services/antigravityLeaseWidth.ts";

/**
 * Process-local Antigravity account lease (re-land of @Ardem2025's #10011).
 *
 * The account selected for a request is reserved for the whole streaming
 * lifecycle of that request, so a concurrent retry — or the credential handoff
 * inside `getProviderCredentialsWithQuotaPreflight` — cannot re-pick an account
 * that is already committed to an in-flight upstream stream.
 *
 * Scope is (connection, canonical upstream model), NOT the whole account: an
 * Antigravity account can serve two different upstream models at once, and
 * fencing the whole account would needlessly serialize unrelated traffic. Two
 * catalog ids that resolve to the SAME callable upstream id (e.g. the
 * `gemini-3.7-flash-{high,medium,low}` tiers, all `gemini-3.7-flash-tiered`)
 * therefore share one lease.
 *
 * Each (connection, model) pair allows ONE in-flight request by default.
 * `providerSpecificData.antigravityLeaseWidth` can raise that per connection -
 * a number for every model, or an object keyed by family such as
 * `{ gemini: 2, default: 1 }` - because the upstream accepts overlapping
 * requests and the official client runs several agents at once. The default
 * stays 1, so an unconfigured connection behaves exactly as before.
 *
 * The map is process-local. Under a cluster/load balancer each worker keeps its
 * own leases, so the effective upstream concurrency is width times the worker
 * count, not width; size the knob for the deployment's worker count. Leases are
 * still released only by the response lifecycle, never by elapsed time, so a
 * path that drops its credentials without releasing keeps its slot for the
 * process lifetime - that is unchanged from the single-slot behaviour.
 *
 * This is a concurrency reservation only. It is deliberately orthogonal to
 * quota accounting (`selectAntigravityQuotaWindowNames` /
 * `antigravityQuotaFamily.ts`) and never reads or writes quota state.
 */
export type AntigravityLease = {
  id: string;
  connectionId: string;
  exactModel: string;
  acquiredAtMs: number;
  /**
   * Bounded `Retry-After` hint for a POOL_BUSY response — NOT an expiry. A lease
   * is released by its response lifecycle, never by elapsed time, so nothing in
   * this module ever compares this against the clock to free a lease.
   */
  retryHintAtMs: number;
};

export type LeaseAcquireResult =
  | { kind: "acquired"; lease: AntigravityLease }
  | { kind: "busy"; retryHintAtMs: number; width: number };

export type LeaseAvailability = { available: true } | { available: false; retryHintAtMs: number };

/** Bounded POOL_BUSY `Retry-After` hint (ms). */
export const ANTIGRAVITY_LEASE_RETRY_HINT_MS = 30_000;

type LeaseSlots = { slots: Map<string, AntigravityLease> };

const leasesByKey = new Map<string, LeaseSlots>();
const keysByLeaseId = new Map<string, string>();

/**
 * Model family used for per-family widths: the leading token of the canonical
 * upstream id (`gemini-4-neon-xhigh` -> `gemini`, `claude-sonnet-5-5-high` -> `claude`).
 * This is deliberately NOT the catalog `modelFamily()` grouping: the lease is
 * keyed on the callable upstream id, so the width key has to come from the same
 * string or an alias and its canonical form would resolve to different widths.
 */
function leaseFamily(exactModel: unknown): string {
  // canonicalizeAntigravityExactModel does NOT always return a string: the alias
  // tables are plain objects, so a requested id of "constructor" or "__proto__"
  // resolves to an inherited member (e.g. the Object constructor). Guard here
  // rather than trusting the canonicaliser's return type.
  return typeof exactModel === "string" ? exactModel.split("-", 1)[0] : "";
}

/**
 * Resolve how many requests may hold a lease for one (connection, model) pair.
 *
 * `providerSpecificData.antigravityLeaseWidth` accepts either a number (applies
 * to every model on the connection) or an object keyed by family with an
 * optional `default` (`{ gemini: 2, default: 1 }`). Unset, unparsable or
 * out-of-range values all fall back to 1, which is the historical behaviour.
 *
 * The width applies per (connection, canonical upstream model), so a family
 * override multiplies by the number of distinct models in flight as well as by
 * the number of worker processes. A family key that is present but unusable
 * fails closed to 1 rather than widening into the default.
 */
export function resolveAntigravityLeaseWidth(
  providerSpecificData: unknown,
  requestedModel?: string | null
): number {
  const config = asAntigravityConfigRecord(providerSpecificData);
  if (!config) return ANTIGRAVITY_LEASE_DEFAULT_WIDTH;
  const raw = ownAntigravityConfigValue(config, "antigravityLeaseWidth");

  const byFamily = asAntigravityConfigRecord(raw);
  if (byFamily) {
    if (
      requestedModel !== null &&
      requestedModel !== undefined &&
      typeof requestedModel !== "string"
    ) {
      return ANTIGRAVITY_LEASE_DEFAULT_WIDTH; // hostile caller input
    }
    const family = leaseFamily(canonicalizeAntigravityExactModel(requestedModel));
    const familyValue = ownAntigravityConfigValue(byFamily, family);
    if (familyValue !== undefined) {
      // A present-but-unusable family value fails closed to 1 instead of falling
      // through to the default: a mistyped 0 must not widen concurrency.
      return (
        readAntigravityLeaseWidth(familyValue, `family ${family}`) ??
        ANTIGRAVITY_LEASE_DEFAULT_WIDTH
      );
    }
    const defaultValue = ownAntigravityConfigValue(byFamily, "default");
    if (defaultValue !== undefined) {
      return readAntigravityLeaseWidth(defaultValue, "default") ?? ANTIGRAVITY_LEASE_DEFAULT_WIDTH;
    }
    // No key matched and there is no default. This is deliberately NOT a
    // warning: a gemini-only map on a connection that also serves claude is a
    // legitimate configuration, and a typo such as "gemni" is indistinguishable
    // from it. The diagnosable signal is the saturated width reported in the
    // 503, so write `default` when the intent is "every other family stays 1".
    return ANTIGRAVITY_LEASE_DEFAULT_WIDTH;
  }
  return readAntigravityLeaseWidth(raw, "all models") ?? ANTIGRAVITY_LEASE_DEFAULT_WIDTH;
}

function busyRetryHint(slots: Map<string, AntigravityLease>): number {
  let hint = 0;
  for (const lease of slots.values()) hint = Math.max(hint, lease.retryHintAtMs);
  return hint;
}

/** The single admission rule; availability and acquire must never disagree. */
function admission(entry: LeaseSlots | undefined, limit: number): LeaseAvailability {
  if (!entry || entry.slots.size < limit) return { available: true };
  return { available: false, retryHintAtMs: busyRetryHint(entry.slots) };
}

/**
 * Collapse a requested model id onto the callable upstream id, so every catalog
 * alias of one upstream model contends for the same lease.
 */
export function canonicalizeAntigravityExactModel(model: string | null | undefined): string {
  const requested = typeof model === "string" ? model.trim().toLowerCase() : "";
  if (!requested) return "";
  const unprefixed = requested.replace(/^(?:antigravity|agy)\//, "");
  // The Antigravity alias table is authoritative when it knows the requested id
  // verbatim: `gemini-3.1-pro-high` is callable only as `gemini-pro-agent`, and the
  // generic catalog alias would otherwise collapse it onto plain `gemini-3.1-pro`.
  const upstream = resolveAntigravityModelId(unprefixed);
  if (upstream !== unprefixed) return upstream;
  const canonical = resolveModelAlias(unprefixed);
  return resolveAntigravityModelId(canonical) || canonical;
}

function leaseKey(connectionId: string, exactModel: string): string {
  return `antigravity::${connectionId}::${exactModel}`;
}

/** Read-only probe: unlike acquire it never changes lease state. */
export function getAntigravityLeaseAvailability({
  connectionId,
  requestedModel,
  width,
}: {
  connectionId: string;
  requestedModel: string | null | undefined;
  width?: number;
}): LeaseAvailability {
  const entry = leasesByKey.get(
    leaseKey(connectionId, canonicalizeAntigravityExactModel(requestedModel))
  );
  return admission(entry, normalizeAntigravityLeaseWidthArgument(width));
}

export function tryAcquireAntigravityLease({
  connectionId,
  requestedModel,
  requestId,
  now = Date.now(),
  width,
}: {
  connectionId: string;
  requestedModel: string | null | undefined;
  requestId?: string | null;
  now?: number;
  width?: number;
}): LeaseAcquireResult {
  const exactModel = canonicalizeAntigravityExactModel(requestedModel);
  const key = leaseKey(connectionId, exactModel);
  const entry = leasesByKey.get(key);
  const limit = normalizeAntigravityLeaseWidthArgument(width);
  const verdict = admission(entry, limit);
  if (verdict.available === false) {
    return { kind: "busy", retryHintAtMs: verdict.retryHintAtMs, width: limit };
  }

  const lease: AntigravityLease = {
    id: `${requestId || "request"}:${randomUUID()}`,
    connectionId,
    exactModel,
    acquiredAtMs: now,
    retryHintAtMs: now + ANTIGRAVITY_LEASE_RETRY_HINT_MS,
  };
  // Every acquire brings its own resolved width, so a config edit takes effect
  // on the next request without any per-entry width state to keep in sync.
  const slots: LeaseSlots = entry ?? { slots: new Map() };
  slots.slots.set(lease.id, lease);
  leasesByKey.set(key, slots);
  keysByLeaseId.set(lease.id, key);
  return { kind: "acquired", lease };
}

/**
 * Release by lease id. The id fences a late `finally`: a stale id cannot free a
 * newer lease that has since claimed the same (connection, model) slot.
 */
export function releaseAntigravityLease(leaseId: string | null | undefined): boolean {
  if (!leaseId) return false;
  const key = keysByLeaseId.get(leaseId);
  if (key === undefined) return false;
  keysByLeaseId.delete(leaseId);
  const entry = leasesByKey.get(key);
  if (!entry) return false;
  const released = entry.slots.delete(leaseId);
  if (entry.slots.size === 0) leasesByKey.delete(key);
  return released;
}

export function __resetAntigravityRoutingStateForTests(): void {
  leasesByKey.clear();
  keysByLeaseId.clear();
  __resetAntigravityLeaseWidthWarningsForTests();
}

/** Test-only ledger probe: release must forget the id, not just the slot. */
export function __leaseLedgerSizeForTests(): number {
  return keysByLeaseId.size;
}
