// Proxy scope pool rotation & alive-pool resolution (#6365).
//
// Extracted from ../proxies.ts (#7046 file-size follow-up): this module holds the
// rotation-strategy bookkeeping (cursor persistence, strategy normalization) and the
// read-only alive-pool resolution used by the registry proxy resolvers. It has no
// dependency back on ../proxies.ts — mutators that also need to bump the registry
// generation counter (addProxyToScopePool, removeProxyFromScopePool,
// setScopeRotationStrategy) stay in ../proxies.ts and import the pure helpers here.
import { randomInt } from "crypto";
import { getDbInstance } from "../core";
import { decryptSecretColumn } from "../secretColumns";
import { pickByLatency } from "../proxyLatency";
import {
  hasProxyRefusals,
  isProxyAvoided,
  proxyEgressKey,
} from "@omniroute/open-sse/utils/proxyRefusalMemory.ts";
import { isEgressBucketedLockScope } from "@omniroute/open-sse/config/providerErrorRules.ts";
import { maybeEmitPoolExhausted } from "@/lib/proxyEvents/proxyTransitionBridge";
import {
  isOperatorEgressEnabled,
  isProxySkipRecentlyFailedEnabled,
  isProxyPoolSharedEgressOrderEnabled,
} from "@/shared/utils/featureFlags";
import { getCachedProxyHealth } from "@/lib/proxyHealth";
import { getRecentEgressIpForProxy, getRecentEgressIpsForProxy } from "../proxyLogs";
import { egressKeyForAddresses, normalizeEgressAddress } from "@/shared/network/egressAddress";
import { readOperatorEgressForMember } from "../proxyOperatorEgress";
import { syncRotatingEgressExemptions } from "./rotatingEgress";
import type { JsonRecord, ProxyScope, ProxyRotationStrategy } from "./types";
import { PROXY_ROTATION_STRATEGIES, DEFAULT_PROXY_ROTATION_STRATEGY } from "./types";
import {
  mapAssignmentRow,
  toRegistryProxyResolution,
  normalizeScope,
  normalizeAssignmentScopeId,
} from "./mappers";

// Rotation state keys off the SAME normalized scope_id as assignments so a global
// pool ('__global__') and a per-scope pool share one deterministic cursor row.
export function normalizeRotationScopeId(scope: ProxyScope, scopeId?: string | null): string {
  return normalizeAssignmentScopeId(scope, scopeId) ?? "";
}

export function clearRotationState(
  db: ReturnType<typeof getDbInstance>,
  scope: string,
  normalizedScopeId: string | null
) {
  db.prepare("DELETE FROM proxy_scope_rotation WHERE scope = ? AND scope_id IS ?").run(
    scope,
    normalizedScopeId ?? ""
  );
}

export function resetRotationCursor(
  db: ReturnType<typeof getDbInstance>,
  scope: string,
  normalizedScopeId: string | null
) {
  db.prepare(
    "UPDATE proxy_scope_rotation SET cursor = 0, rotated_at = NULL, updated_at = ? WHERE scope = ? AND scope_id IS ?"
  ).run(new Date().toISOString(), scope, normalizedScopeId ?? "");
}

export function normalizeRotationStrategy(strategy: unknown): ProxyRotationStrategy {
  return PROXY_ROTATION_STRATEGIES.includes(strategy as ProxyRotationStrategy)
    ? (strategy as ProxyRotationStrategy)
    : DEFAULT_PROXY_ROTATION_STRATEGY;
}

/**
 * List a scope's pool members in rotation order (position ASC). Includes every
 * assigned proxy regardless of alive status — callers that only want serviceable
 * members should filter by proxy status themselves.
 */
export async function getScopeProxyPool(scope: string, scopeId?: string | null) {
  const normalizedScope = normalizeScope(scope);
  const normalizedScopeId = normalizeAssignmentScopeId(normalizedScope, scopeId);
  const db = getDbInstance();
  return db
    .prepare(
      "SELECT id, proxy_id, scope, scope_id, position, created_at, updated_at FROM proxy_assignments WHERE scope = ? AND scope_id IS ? ORDER BY position ASC, datetime(created_at) ASC, id ASC"
    )
    .all(normalizedScope, normalizedScopeId)
    .map(mapAssignmentRow);
}

/** Read a scope's rotation strategy (#6365). Defaults to `round-robin`. */
export async function getScopeRotationStrategy(
  scope: string,
  scopeId?: string | null
): Promise<ProxyRotationStrategy> {
  const normalizedScope = normalizeScope(scope);
  const rotationScopeId = normalizeRotationScopeId(normalizedScope, scopeId);
  const db = getDbInstance();
  const row = db
    .prepare("SELECT strategy FROM proxy_scope_rotation WHERE scope = ? AND scope_id IS ?")
    .get(normalizedScope, rotationScopeId) as { strategy?: string } | undefined;
  return normalizeRotationStrategy(row?.strategy);
}

// Read the rotation row for a scope, creating a default one lazily so the
// round-robin cursor has somewhere to live. Best-effort: any write failure leaves
// the caller on the default strategy with an ephemeral cursor.
function getOrCreateRotationRow(
  db: ReturnType<typeof getDbInstance>,
  normalizedScope: string,
  rotationScopeId: string
): {
  strategy: ProxyRotationStrategy;
  cursor: number;
  stickyWindowMinutes: number;
  rotatedAt: string | null;
} {
  const row = db
    .prepare(
      "SELECT strategy, cursor, sticky_window_minutes, rotated_at FROM proxy_scope_rotation WHERE scope = ? AND scope_id IS ?"
    )
    .get(normalizedScope, rotationScopeId) as
    | {
        strategy?: string;
        cursor?: number;
        sticky_window_minutes?: number;
        rotated_at?: string | null;
      }
    | undefined;

  if (row) {
    return {
      strategy: normalizeRotationStrategy(row.strategy),
      cursor: Number(row.cursor) || 0,
      stickyWindowMinutes: Number(row.sticky_window_minutes) || 30,
      rotatedAt: typeof row.rotated_at === "string" ? row.rotated_at : null,
    };
  }

  const now = new Date().toISOString();
  db.prepare(
    "INSERT OR IGNORE INTO proxy_scope_rotation (scope, scope_id, strategy, cursor, updated_at) VALUES (?, ?, ?, 0, ?)"
  ).run(normalizedScope, rotationScopeId, DEFAULT_PROXY_ROTATION_STRATEGY, now);
  return {
    strategy: DEFAULT_PROXY_ROTATION_STRATEGY,
    cursor: 0,
    stickyWindowMinutes: 30,
    rotatedAt: null,
  };
}

// Indexes of the members not currently set aside by the proxy refusal memory, or null to
// keep the plain behavior: nothing set aside, every member set aside (an all-failed pool
// keeps today's selection and its #6246 fail-closed contract), or PROXY_SKIP_RECENTLY_FAILED
// off. The flag is read last, only when skipping would actually change the pick.
// With an egress-bucketed provider scope, a refusal on one entry also sets aside
// the entries sharing one of its observed egress addresses for that scope; other
// scopes and a null provider keep the entry-level behavior. The scope gate is
// isEgressBucketedLockScope (case-insensitive, the same gate as
// buildHotEgressPredicate). Model and endpoint stay reserved and are never compared.
function eligibleMemberIndexes(
  candidates: unknown[],
  provider?: string | null,
  nowMs: number = Date.now()
): number[] | null {
  if (!hasProxyRefusals()) return null;
  const addressScope = addressScopeFor(provider, candidates, nowMs);
  const eligible: number[] = [];
  candidates.forEach((row, index) => {
    if (!isProxyAvoided(proxyEgressKey(row), nowMs) && !addressScope.isShared(row))
      eligible.push(index);
  });
  if (eligible.length === 0 || eligible.length === candidates.length) return null;
  return isProxySkipRecentlyFailedEnabled() ? eligible : null;
}

// A rotating endpoint (rotating_egress = 1) hands out a new exit address per connection,
// so the address it was last observed on says nothing about the next request: it never
// counts as sharing a refused neighbor's address. Rows without the column are not rotating.
function isRotatingEgressRow(row: unknown): boolean {
  return Number((row as Record<string, unknown> | null)?.rotating_egress) === 1;
}

// Observed egress keys (an exact address, or the range an exit rotates inside) seeded
// only from members the refusal memory already sets aside; matches
// buildHotEgressPredicate's seed discipline. Only scopes in the egress-bucketed lock
// set expand: a refusal for one bucketed scope never sets aside members picked for
// another scope.
function addressScopeFor(
  provider: string | null | undefined,
  candidates: unknown[],
  nowMs: number
): { isShared: (row: unknown) => boolean; isAvoidedKey: (key: string | null) => boolean } {
  const none = {
    isShared: () => false,
    isAvoidedKey: (key: string | null) => isProxyAvoided(key, nowMs),
  };
  if (provider == null) return none;
  if (!isEgressBucketedLockScope(provider)) return none;
  const hot = new Set<string>();
  for (const row of candidates) {
    if (!isProxyAvoided(proxyEgressKey(row), nowMs)) continue;
    for (const key of readEgressKeysForMember(row, nowMs).keys) hot.add(key);
  }
  if (hot.size === 0) return none;
  const byKey = new Map<string, unknown>();
  for (const row of candidates) {
    const key = proxyEgressKey(row);
    if (key !== null) byKey.set(key, row);
  }
  return {
    isShared: (row: unknown) => {
      if (isRotatingEgressRow(row)) return false;
      for (const key of readEgressKeysForMember(row, nowMs).keys) {
        if (hot.has(key)) return true;
      }
      return false;
    },
    isAvoidedKey: (key: string | null) => {
      if (isProxyAvoided(key, nowMs)) return true;
      if (key === null) return false;
      const row = byKey.get(key);
      if (row === undefined || isRotatingEgressRow(row)) return false;
      for (const key of readEgressKeysForMember(row, nowMs).keys) {
        if (hot.has(key)) return true;
      }
      return false;
    },
  };
}

// True once the sticky window elapsed (or never started): the held member is due
// for rotation. Shared by the pre-rank bypass (held member served untouched) and
// the sticky branch below (advance on expiry) — same `state`, no extra DB read.
function isStickyExpired(state: {
  stickyWindowMinutes: number;
  rotatedAt: string | null;
}): boolean {
  const lastRotated = state.rotatedAt ? Date.parse(state.rotatedAt) : NaN;
  return (
    !Number.isFinite(lastRotated) || Date.now() - lastRotated >= state.stickyWindowMinutes * 60_000
  );
}

// First eligible index at or after `start`, going round the pool.
function firstEligibleFrom(start: number, eligible: number[], size: number): number {
  for (let step = 0; step < size; step++) {
    const index = (start + step) % size;
    if (eligible.includes(index)) return index;
  }
  return start;
}

/** Health signals read from short-lived process memory, injectable for tests. */
export interface PoolRankSignals {
  isAvoided: (key: string | null) => boolean;
  probeHealth: (url: string) => boolean | null;
  sharesHotEgress?: (candidate: unknown) => boolean;
}

const DEFAULT_POOL_RANK_SIGNALS: PoolRankSignals = {
  isAvoided: isProxyAvoided,
  probeHealth: getCachedProxyHealth,
};

// Relay entries carry the relay URL in `host` and no dispatcher: not rankable.
const RELAY_TYPES = new Set(["vercel", "deno", "cloudflare"]);
// Same scheme defaults as proxyConfigToUrl() so the rebuilt URL hits the probe cache key.
const DEFAULT_PORTS: Record<string, string> = { http: "8080", https: "443", socks5: "1080" };

function isRankableProxyType(type: string): boolean {
  return !RELAY_TYPES.has(type) && type in DEFAULT_PORTS;
}

function probePortForType(record: Record<string, unknown>, type: string): string {
  const parsed = Number(record.port);
  if (record.port && Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535) {
    return String(parsed);
  }
  return DEFAULT_PORTS[type];
}

function probeAuthPart(record: Record<string, unknown>): string {
  const username = typeof record.username === "string" ? record.username : "";
  const password = typeof record.password === "string" ? record.password : "";
  if (!username && !password) return "";
  return `${encodeURIComponent(username)}:${encodeURIComponent(password)}@`;
}

function probeFamilyMarker(record: Record<string, unknown>): string {
  const family = typeof record.family === "string" ? record.family : "";
  return family === "ipv4" || family === "ipv6" ? `?family=${family}` : "";
}

function bracketIpv6Host(host: string): string {
  return host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
}

// Rebuild the probe URL for a pool row the way the dispatcher builds it
// (`proxyConfigToUrl`, read-only replica): scheme + encoded auth + host + port,
// with the `?family=` marker when set. Null when the row cannot egress.
function candidateProbeUrl(row: unknown): string | null {
  if (!row || typeof row !== "object" || Array.isArray(row)) return null;
  const record = row as Record<string, unknown>;
  const host = typeof record.host === "string" ? record.host : "";
  if (!host) return null;
  const type = String(record.type || "http").toLowerCase();
  if (!isRankableProxyType(type)) return null;
  const port = probePortForType(record, type);
  const auth = probeAuthPart(record);
  const marker = probeFamilyMarker(record);
  return `${type}://${auth}${bracketIpv6Host(host)}:${port}${marker}`;
}

/**
 * Normalize an observed egress address for pool ranking: a whole IPv4 address
 * (`203.0.113.7`), an IPv4-mapped IPv6 form demapped to IPv4
 * (`::ffff:203.0.113.7`), or an IPv6 /64 prefix (`v6:2001:db8:1:0`) — members
 * behind one shared /64 consume one quota. Anything else (zone ids
 * `fe80::1%eth0`, unparseable input) gives null so the caller falls back to
 * today's order instead of guessing.
 *
 * Thin alias over the shared normalizer (same verdicts: `ipVersion` matches
 * `node:net#isIP` per #11122) so both this module and the operator-egress
 * store normalize identically without a server-only import cycle.
 */
export function normalizeEgressAddressForRanking(ip: unknown): string | null {
  return normalizeEgressAddress(ip);
}

// Short-lived cache of the last observed egress address per pool entry point
// (same 30 s / 200-entry regime as the pool observation panel): keeps repeated
// picks from re-reading the journal row by row.
const HOT_EGRESS_CACHE_TTL_MS = 30_000;
const HOT_EGRESS_CACHE_MAX_ENTRIES = 200;

const hotEgressCache = new Map<string, { at: number; value: MemberEgressObservation }>();

function readHotEgressCache(
  key: string,
  nowMs: number
): { hit: boolean; value: MemberEgressObservation | null } {
  const hit = hotEgressCache.get(key);
  if (!hit || nowMs - hit.at >= HOT_EGRESS_CACHE_TTL_MS) return { hit: false, value: null };
  return { hit: true, value: hit.value };
}

function writeHotEgressCache(key: string, value: MemberEgressObservation, nowMs: number): void {
  if (!hotEgressCache.has(key) && hotEgressCache.size >= HOT_EGRESS_CACHE_MAX_ENTRIES) {
    const oldest = hotEgressCache.keys().next().value;
    if (oldest !== undefined) hotEgressCache.delete(oldest);
  }
  hotEgressCache.set(key, { at: nowMs, value });
}

/** Test-only: forget the cached egress observations. */
export function __resetHotEgressCacheForTesting(): void {
  hotEgressCache.clear();
}

// Key a (host, port) couple exactly the way the journal reader does: trimmed,
// unbracketed, lower-cased host plus the validated port. Anything unusable maps
// to null so the reader below falls back to today's behavior.
function hotEgressCacheKey(row: unknown): string | null {
  if (!row || typeof row !== "object" || Array.isArray(row)) return null;
  const record = row as Record<string, unknown>;
  const host = typeof record.host === "string" ? record.host.trim() : "";
  if (!host) return null;
  const unbracketed =
    host.startsWith("[") && host.endsWith("]") && host.length > 2 ? host.slice(1, -1).trim() : host;
  if (!unbracketed) return null;
  const port = Number(record.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
  return `${unbracketed.toLowerCase()}:${port}`;
}

// Observation window for the shared-egress ranking signal: an entry that
// showed several distinct egress addresses within the window is read under
// the key those addresses share (one address, or the range they stay inside).
const EGRESS_RANKING_WINDOW_MS = 30 * 60_000;

// Read ceiling for the ranking signal: the journal reader returns at most this
// many distinct addresses per member and the sample is not ordered, so a
// window holding more addresses than that cannot be shown to stay inside one
// range.
const EGRESS_RANKING_ADDRESS_LIMIT = 10;

/**
 * What the journal showed for one pool member inside the ranking window.
 * Read-only: the observation is shared by reference through the cache, so the
 * whole observation is frozen — a consumer must never mutate it.
 */
type MemberEgressObservation = {
  /** Distinct normalized addresses observed in the window (frozen). */
  readonly addresses: readonly string[];
  /** The key the member is ranked under: exact address, range key, or null. */
  readonly key: string | null;
};

const EMPTY_EGRESS_OBSERVATION: MemberEgressObservation = Object.freeze({
  addresses: Object.freeze([]),
  key: null,
});

/**
 * What the journal showed for one pool member inside the ranking window: the
 * distinct normalized addresses it was seen on, and the key it is ranked
 * under. Best-effort by design: a cold probe cache yields no observation and
 * the caller keeps today's order.
 */
function readMemberEgressObservation(row: unknown, nowMs: number): MemberEgressObservation {
  const record = row as Record<string, unknown>;
  const host = typeof record.host === "string" ? record.host : "";
  const port = Number(record.port);
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535) {
    return EMPTY_EGRESS_OBSERVATION;
  }
  const key = hotEgressCacheKey(row);
  if (key === null) return EMPTY_EGRESS_OBSERVATION;
  const cached = readHotEgressCache(key, nowMs);
  if (cached.hit && cached.value !== null) return cached.value;
  let observation: MemberEgressObservation = EMPTY_EGRESS_OBSERVATION;
  try {
    const sinceIso = new Date(nowMs - EGRESS_RANKING_WINDOW_MS).toISOString();
    const observed = getRecentEgressIpsForProxy(host, port, sinceIso, EGRESS_RANKING_ADDRESS_LIMIT);
    const distinct = new Set<string>();
    for (const ip of observed) {
      const normalized = normalizeEgressAddressForRanking(ip);
      if (normalized !== null) distinct.add(normalized);
    }
    observation = Object.freeze({
      // Frozen: the cache shares the observation by reference, a consumer that
      // mutated the array would corrupt it for every other reader.
      addresses: Object.freeze([...distinct]),
      // The query is cut at the read ceiling (DISTINCT … LIMIT, no ORDER BY):
      // when it returned as many rows as the ceiling, the window may hold
      // more addresses than we read, so the member cannot be shown to stay
      // inside one range — it reads unknown. The count is the number of rows
      // the query returned, not the number of normalized keys: one IPv6 /64
      // key stands for several rows.
      key: egressKeyForAddresses(distinct, {
        truncated: observed.length >= EGRESS_RANKING_ADDRESS_LIMIT,
      }),
    });
  } catch {
    observation = EMPTY_EGRESS_OBSERVATION;
  }
  writeHotEgressCache(key, observation, nowMs);
  return observation;
}

/** Egress keys of one pool member: the exact addresses observed plus, for an
 *  exit rotating inside one range, that range's key. `freshest` is the most
 *  recent observation across both sources. */
export type EgressKeySet = {
  keys: Set<string>;
  freshest: { address: string; at: string } | null;
};

/**
 * Every observed egress key for a pool entry point. Flag off: the journal
 * single address or empty, with zero operator DB read — byte-identical to the
 * base behavior. Flag on: the union of the fresh operator rows (direct read,
 * never cached) and the journal key, which is the single observed address or,
 * when the journal window stays inside one range, that range's key; a journal
 * window crossing two ranges never contributes. `freshest` is the most recent
 * observation across both sources — a 20 h operator row loses to a 2 min
 * probe, and wins when the probe is the older one.
 */
export function readEgressKeysForMember(row: unknown, nowMs: number = Date.now()): EgressKeySet {
  const observation = readMemberEgressObservation(row, nowMs);
  // The journal's freshest observation stays an exact address: it is what the
  // observation screen shows. A member rotating inside one range has no
  // single address, so it has no journal freshest (as before).
  const single = observation.addresses.length === 1 ? observation.addresses[0] : null;
  const journalFreshest =
    single !== null ? { address: single, at: journalFreshestAt(row, nowMs) } : null;
  if (!isOperatorEgressEnabled()) {
    return {
      keys: observation.key !== null ? new Set([observation.key]) : new Set(),
      freshest: journalFreshest,
    };
  }
  const record = row as Record<string, unknown>;
  const host = typeof record.host === "string" ? record.host : "";
  const port = Number(record.port);
  const operator = readOperatorEgressForMemberSafe(host, port, nowMs);
  const keys = new Set<string>(operator.addresses);
  if (observation.key !== null) keys.add(observation.key);
  let freshest = operator.freshest;
  if (
    journalFreshest !== null &&
    (freshest === null || Date.parse(journalFreshest.at) > Date.parse(freshest.at))
  ) {
    freshest = journalFreshest;
  }
  return { keys, freshest };
}

function journalFreshestAt(row: unknown, nowMs: number): string {
  try {
    const record = row as Record<string, unknown>;
    const host = typeof record.host === "string" ? record.host : "";
    const port = Number(record.port);
    if (!host || !Number.isInteger(port) || port < 1 || port > 65535) {
      return new Date(nowMs).toISOString();
    }
    const recent = getRecentEgressIpForProxy(host, port);
    if (recent?.at) return recent.at;
  } catch {
    // Best-effort: fall through to nowMs.
  }
  return new Date(nowMs).toISOString();
}

function readOperatorEgressForMemberSafe(
  host: string,
  port: number,
  nowMs: number
): { addresses: Set<string>; freshest: { address: string; at: string } | null } {
  try {
    return readOperatorEgressForMember(host, port, nowMs);
  } catch {
    return { addresses: new Set(), freshest: null };
  }
}

/**
 * Predicate over pool candidates sharing a recently refused egress address,
 * for a provider whose quota is bucketed by egress address. Seeded only from
 * members the refusal memory currently sets aside (a refused member's observed
 * address is the hot one); an empty hot set, a provider outside the list, or
 * any read failure yields a predicate that is false for every candidate, so
 * the pool keeps today's order (order only, never exclude).
 */
export function buildHotEgressPredicate(
  provider: string | null | undefined,
  candidates: unknown[],
  signals?: Partial<PoolRankSignals>,
  nowMs: number = Date.now()
): (candidate: unknown) => boolean {
  const none = () => false;
  if (!isProxySkipRecentlyFailedEnabled()) return none;
  if (!isProxyPoolSharedEgressOrderEnabled()) return none;
  if (!isEgressBucketedLockScope(provider)) return none;
  if (!hasProxyRefusals()) return none;
  const isAvoided = signals?.isAvoided ?? DEFAULT_POOL_RANK_SIGNALS.isAvoided;
  const hot = new Set<string>();
  for (const row of candidates) {
    if (!isAvoided(proxyEgressKey(row))) continue;
    // Avoided members seed from the journal AND the fresh operator rows:
    // either source can name the refused key. The journal contributes when
    // its window stays inside one range (one address, or one range key).
    for (const key of readEgressKeysForMember(row, nowMs).keys) hot.add(key);
  }
  if (hot.size === 0) return none;
  return (candidate: unknown) => {
    if (isRotatingEgressRow(candidate)) return false;
    for (const key of readEgressKeysForMember(candidate, nowMs).keys) {
      if (hot.has(key)) return true;
    }
    return false;
  };
}

/**
 * Order pool candidates by crossed short-memory health signals without removing
 * anyone: a member just set aside ranks last, then a member sharing a recently
 * refused egress address (per-address-quota providers only), then a member
 * whose last cached probe verdict was negative. Unknown (no signal,
 * unreconstructible URL) keeps the current position order. Stable: health ties
 * keep their relative order, so an all-clear or all-set-aside pool returns its
 * input order unchanged.
 */
export function rankPoolCandidates<T>(candidates: T[], signals?: Partial<PoolRankSignals>): T[] {
  if (candidates.length < 2) return [...candidates];
  const { isAvoided, probeHealth, sharesHotEgress } = {
    ...DEFAULT_POOL_RANK_SIGNALS,
    isAvoided: signals?.isAvoided ?? DEFAULT_POOL_RANK_SIGNALS.isAvoided,
    probeHealth: signals?.probeHealth ?? DEFAULT_POOL_RANK_SIGNALS.probeHealth,
    sharesHotEgress: signals?.sharesHotEgress ?? DEFAULT_POOL_RANK_SIGNALS.sharesHotEgress,
  };
  const scored = candidates.map((candidate, index) => {
    if (isAvoided(proxyEgressKey(candidate))) return { candidate, index, score: 3 };
    if (sharesHotEgress?.(candidate) === true) return { candidate, index, score: 2 };
    const url = candidateProbeUrl(candidate);
    if (url !== null && probeHealth(url) === false) return { candidate, index, score: 1 };
    return { candidate, index, score: 0 };
  });
  if (scored.every((entry) => entry.score === scored[0].score)) return [...candidates];
  return scored
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .map((entry) => entry.candidate);
}

type RotationPickState = {
  strategy: ProxyRotationStrategy;
  cursor: number;
  stickyWindowMinutes: number;
  rotatedAt: string | null;
};

// A held sticky member is served untouched (replaced for this pick only when set
// aside): no extra write, no ranking. Returns undefined when not held.
function pickHeldStickyMember<T>(
  state: RotationPickState,
  candidates: T[],
  provider?: string | null,
  nowMs: number = Date.now()
): T | undefined {
  if (state.strategy !== "sticky" || isStickyExpired(state)) return undefined;
  const idx = ((state.cursor % candidates.length) + candidates.length) % candidates.length;
  const eligible = eligibleMemberIndexes(candidates, provider, nowMs);
  return candidates[eligible ? firstEligibleFrom(idx, eligible, candidates.length) : idx];
}

// Order by crossed short-memory health signals (PROXY_SKIP_RECENTLY_FAILED, default on):
// stops re-serving at the head a proxy that just failed, without removing anyone.
// For providers whose quota is bucketed by egress address, a member sharing the
// refused member's observed address ranks just below healthy members (order only,
// never excluded).
// NOTE: ranking changes which member the persisted cursor lands on. After a
// set-aside, the next pick serves the healthiest member at-or-after the cursor
// (not the cursor member itself when it was set aside) — the cursor then
// advances past the member served, preserving rotation without re-serving the
// failed head first.
function rankCandidatesForPick<T>(candidates: T[], provider?: string | null): T[] {
  if (!isProxySkipRecentlyFailedEnabled()) return [...candidates];
  if (provider == null) return rankPoolCandidates(candidates);
  return rankPoolCandidates(candidates, {
    sharesHotEgress: buildHotEgressPredicate(provider, candidates),
  });
}

function pickRandomCandidate<T>(ranked: T[], eligible: number[] | null): T {
  // crypto.randomInt (unbiased, uniform in [0, length)) instead of Math.random —
  // CodeQL js/insecure-randomness flags Math.random flowing into the selected proxy's
  // credentials (a "security context"). Load-balancing selection is not a secret, but
  // crypto.randomInt silences the alert at the source and is unbiased (#6365 follow-up).
  if (eligible) return ranked[eligible[randomInt(eligible.length)]];
  return ranked[randomInt(ranked.length)];
}

function pickLatencyCandidate<T>(
  db: ReturnType<typeof getDbInstance>,
  ranked: T[],
  eligible: number[] | null
): T {
  return pickByLatency(db, eligible ? eligible.map((index) => ranked[index]) : ranked);
}

function pickStickyCandidate<T>(
  db: ReturnType<typeof getDbInstance>,
  state: RotationPickState,
  normalizedScope: string,
  rotationScopeId: string,
  ranked: T[],
  eligible: number[] | null
): T {
  const expired = isStickyExpired(state);
  let cursor = state.cursor;
  if (expired) {
    cursor = state.cursor + 1;
    db.prepare(
      "UPDATE proxy_scope_rotation SET cursor = ?, rotated_at = ?, updated_at = ? WHERE scope = ? AND scope_id IS ?"
    ).run(
      cursor,
      new Date().toISOString(),
      new Date().toISOString(),
      normalizedScope,
      rotationScopeId
    );
  }
  const idx = ((cursor % ranked.length) + ranked.length) % ranked.length;
  // A held member set aside is replaced for this pick only: no extra write.
  return ranked[eligible ? firstEligibleFrom(idx, eligible, ranked.length) : idx];
}

// Identity of a member for the session hash: the registry id, else its egress key, else its
// position. An id survives a pool reorder, so reordering never remaps conversations.
function sessionMemberIdentity(row: unknown, index: number): string {
  const id = (row as Record<string, unknown> | null)?.id;
  if (id !== undefined && id !== null && String(id) !== "") return String(id);
  return proxyEgressKey(row) ?? String(index);
}

/**
 * 53-bit non-cryptographic string hash (cyrb53). Rendezvous selection only needs an even,
 * deterministic spread over a handful of pool members, not a cryptographic digest, and the
 * value never leaves the process.
 */
function rendezvousScore(text: string): number {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/**
 * `session` strategy: rendezvous (highest-random-weight) hash of the session key over the
 * allowed members (every member when `eligible` is null). Each member scores
 * rendezvousScore(sessionKey NUL identity); the highest score wins, ties go to the earlier
 * member. The pick depends on neither the position nor the cursor and writes nothing; a
 * member set aside moves only the conversations it was serving, and they return to it once
 * it is eligible again.
 */
export function pickSessionCandidate<T>(
  candidates: T[],
  eligible: number[] | null,
  sessionKey: string
): T {
  const allowed = eligible ?? candidates.map((_, index) => index);
  let best = allowed[0];
  let bestScore = -1;
  for (const index of allowed) {
    const score = rendezvousScore(
      `${sessionKey}\u0000${sessionMemberIdentity(candidates[index], index)}`
    );
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  }
  return candidates[best];
}

// round-robin (default): pick at the current cursor, then advance it monotonically,
// past any member skipped so the next pick starts after the one actually served.
function pickRoundRobinCandidate<T>(
  db: ReturnType<typeof getDbInstance>,
  state: RotationPickState,
  normalizedScope: string,
  rotationScopeId: string,
  ranked: T[],
  eligible: number[] | null
): T {
  const idx = ((state.cursor % ranked.length) + ranked.length) % ranked.length;
  const served = eligible ? firstEligibleFrom(idx, eligible, ranked.length) : idx;
  const skipped = (served - idx + ranked.length) % ranked.length;
  db.prepare(
    "UPDATE proxy_scope_rotation SET cursor = ?, updated_at = ? WHERE scope = ? AND scope_id IS ?"
  ).run(state.cursor + skipped + 1, new Date().toISOString(), normalizedScope, rotationScopeId);
  return ranked[served];
}

/**
 * Pick one member from an already-alive candidate list according to the scope's
 * rotation strategy. Assumes `candidates` is non-empty and ordered by position.
 * Round-robin uses (and persists) a monotonic cursor; random uses crypto.randomInt;
 * sticky holds the current member until its window elapses, then advances.
 * Members that just failed (see proxyRefusalMemory) are skipped while another member is
 * eligible; the cursor then advances past the member actually served. `session` with a
 * session key hashes the key over the eligible members (`bySession`); without one it falls
 * through to round-robin.
 */
function pickFromCandidates<T>(
  db: ReturnType<typeof getDbInstance>,
  normalizedScope: string,
  rotationScopeId: string,
  candidates: T[],
  provider?: string | null,
  sessionKey?: string | null
): { picked: T; bySession: boolean } {
  // Pool-exhausted check first: a single-member pool set aside is exhausted
  // too, and this runs before the length-1 early return below. Flag-gated
  // inside (zero cost when off), rebound window shared with the bridge. The
  // check shares the selection predicate: a pool whose every address is set
  // aside emits like an all-set-aside legacy pool.
  const nowMs = Date.now();
  const addressScope = addressScopeFor(provider, candidates, nowMs);
  maybeEmitPoolExhausted(
    normalizedScope,
    candidates,
    (row) => proxyEgressKey(row),
    (key) => addressScope.isAvoidedKey(key)
  );
  if (candidates.length === 1) return { picked: candidates[0], bySession: false };

  const state = getOrCreateRotationRow(db, normalizedScope, rotationScopeId);

  if (state.strategy === "session" && sessionKey) {
    const eligible = eligibleMemberIndexes(candidates, provider, nowMs);
    return { picked: pickSessionCandidate(candidates, eligible, sessionKey), bySession: true };
  }

  const held = pickHeldStickyMember(state, candidates, provider, nowMs);
  if (held !== undefined) return { picked: held, bySession: false };

  // Sticky past its window and every other strategy rank normally; a held sticky
  // member returns above, untouched. The eligible-skip below still applies on the
  // ranked list, so a set-aside member stays skipped while another is eligible and
  // the cursor advances past the member actually served.
  const ranked = rankCandidatesForPick(candidates, provider);
  const eligible = eligibleMemberIndexes(ranked, provider, nowMs);

  return {
    picked: pickByStrategy(db, state, normalizedScope, rotationScopeId, ranked, eligible),
    bySession: false,
  };
}

function pickByStrategy<T>(
  db: ReturnType<typeof getDbInstance>,
  state: RotationPickState,
  normalizedScope: string,
  rotationScopeId: string,
  ranked: T[],
  eligible: number[] | null
): T {
  if (state.strategy === "random") return pickRandomCandidate(ranked, eligible);
  if (state.strategy === "latency") return pickLatencyCandidate(db, ranked, eligible);
  if (state.strategy === "sticky") {
    return pickStickyCandidate(db, state, normalizedScope, rotationScopeId, ranked, eligible);
  }
  return pickRoundRobinCandidate(db, state, normalizedScope, rotationScopeId, ranked, eligible);
}

// Fetch the alive, position-ordered candidate rows for a (scope, scope_id) pool.
// `scope_id` is matched with `IS` (NULL-safe); pass the query-level scope_id
// (connection id / provider / '__global__' / combo id) — global callers pass null
// to match the historical "any global row" behavior.
function fetchAlivePoolRows(
  db: ReturnType<typeof getDbInstance>,
  scope: string,
  scopeIdFilter: string | null,
  matchAnyScopeId: boolean
): JsonRecord[] {
  const baseSelect =
    "SELECT p.id, p.name, p.type, p.host, p.port, p.username, p.password, p.notes, p.family, p.rotating_egress, a.position AS __pos, a.id AS __aid " +
    "FROM proxy_assignments a JOIN proxy_registry p ON p.id = a.proxy_id WHERE a.scope = ? ";
  const order = " ORDER BY a.position ASC, a.id ASC";
  const rows = matchAnyScopeId
    ? (db.prepare(`${baseSelect}AND ${PROXY_ALIVE_PREDICATE}${order}`).all(scope) as JsonRecord[])
    : (db
        .prepare(`${baseSelect}AND a.scope_id IS ? AND ${PROXY_ALIVE_PREDICATE}${order}`)
        .all(scope, scopeIdFilter) as JsonRecord[]);
  // Every pool consumer (dispatch, probe URL, status view) gets the plaintext password.
  return rows.map((row) => ({ ...row, password: decryptSecretColumn(row.password) ?? "" }));
}

// Read-only view of a scope pool's alive candidate rows (same joined source as the
// selection path above): registry fields joined to assignments, alive-predicate
// applied, position order. Lets a read-only status screen rank the same rows the
// selector ranks, without embedding SQL in a route (Hard Rule #5).
export function getScopePoolEgressRows(scope: string, scopeIdFilter: string | null): JsonRecord[] {
  const db = getDbInstance();
  if (scope === "provider") scopeIdFilter = normalizeAssignmentScopeId("provider", scopeIdFilter);
  return fetchAlivePoolRows(db, scope, scopeIdFilter, scopeIdFilter === null);
}

// A proxy is "alive" for resolution unless it has been explicitly marked dead
// (by an operator or a health check). Conservative: active/null/unknown stay
// usable so a working proxy is never stranded; only known-dead states are
// excluded so a dead proxy stops being handed out (every request would
// otherwise pay the timeout or leak out the host IP).
export const PROXY_ALIVE_PREDICATE =
  "(p.status IS NULL OR LOWER(p.status) NOT IN ('inactive','error','disabled','dead','down'))";

// Resolve one scope's alive pool to a single proxy via its rotation strategy.
// Returns the standard registry resolution shape, or null when the pool is empty
// or every member is dead (preserving the #6246 fail-closed contract — a dead
// pool never falls through to direct egress; the caller's guard blocks it).
function resolveScopePoolInternal(
  db: ReturnType<typeof getDbInstance>,
  scope: ProxyScope,
  levelId: string | null,
  options: {
    rotationScopeId: string;
    matchAnyScopeId?: boolean;
    scopeIdFilter?: string | null;
    sessionKey?: string | null;
  }
): ReturnType<typeof toRegistryProxyResolution> | null {
  syncRotatingEgressExemptions();
  const rows = fetchAlivePoolRows(
    db,
    scope,
    options.scopeIdFilter ?? null,
    options.matchAnyScopeId === true
  );
  if (rows.length === 0) return null;
  const { picked, bySession } = pickFromCandidates(
    db,
    scope,
    options.rotationScopeId,
    rows,
    resolvePoolProvider(db, scope, levelId, options),
    options.sessionKey
  );
  const resolution = toRegistryProxyResolution(picked, scope, levelId);
  // Tagged only when a session key chose the member: every other result keeps today's shape.
  return bySession
    ? Object.assign(resolution, { rotationStrategy: "session" as const })
    : resolution;
}

// Which provider a pool pick serves, for the egress-aware ranking signal only.
// Provider scope already knows it; an account pool resolves its connection's
// provider with one bounded row (only reached when the signal guards already
// passed); combo and global pools serve several providers, so they abstain.
function resolvePoolProvider(
  db: ReturnType<typeof getDbInstance>,
  scope: ProxyScope,
  levelId: string | null,
  options: { rotationScopeId: string; matchAnyScopeId?: boolean; scopeIdFilter?: string | null }
): string | null {
  if (scope === "provider") return levelId;
  if (scope !== "account" || !options.scopeIdFilter) return null;
  if (
    !isProxySkipRecentlyFailedEnabled() ||
    !isProxyPoolSharedEgressOrderEnabled() ||
    !hasProxyRefusals()
  )
    return null;
  try {
    const row = db
      .prepare("SELECT provider FROM provider_connections WHERE id = ?")
      .get(options.scopeIdFilter) as { provider?: string } | undefined;
    return typeof row?.provider === "string" && row.provider ? row.provider : null;
  } catch {
    return null;
  }
}

export async function resolveProxyForConnectionFromRegistry(connectionId: string) {
  try {
    const db = getDbInstance();

    const account = resolveScopePoolInternal(db, "account", connectionId, {
      rotationScopeId: connectionId,
      scopeIdFilter: connectionId,
    });
    if (account) return account;

    const connection = db
      .prepare("SELECT provider FROM provider_connections WHERE id = ?")
      .get(connectionId) as { provider?: string } | undefined;

    if (connection?.provider) {
      const providerId = normalizeAssignmentScopeId("provider", connection.provider)!;
      const provider = resolveScopePoolInternal(db, "provider", providerId, {
        rotationScopeId: providerId,
        scopeIdFilter: providerId,
      });
      if (provider) return provider;
    }

    const global = resolveScopePoolInternal(db, "global", null, {
      rotationScopeId: normalizeRotationScopeId("global", null),
      matchAnyScopeId: true,
    });
    if (global) return global;

    return null;
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes("no such table")) return null;
    throw error;
  }
}

export async function resolveProxyForScopeFromRegistry(
  scope: string,
  scopeId?: string | null,
  options?: { sessionKey?: string | null }
) {
  try {
    const db = getDbInstance();
    const normalizedScope = normalizeScope(scope);
    const sessionKey = options?.sessionKey ?? null;

    if (normalizedScope === "global") {
      return resolveScopePoolInternal(db, "global", null, {
        rotationScopeId: normalizeRotationScopeId("global", null),
        matchAnyScopeId: true,
        sessionKey,
      });
    }

    const normalizedScopeId = normalizeAssignmentScopeId(normalizedScope, scopeId);
    if (!normalizedScopeId) return null;

    return resolveScopePoolInternal(db, normalizedScope, normalizedScopeId, {
      rotationScopeId: normalizeRotationScopeId(normalizedScope, normalizedScopeId),
      scopeIdFilter: normalizedScopeId,
      sessionKey,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes("no such table")) return null;
    throw error;
  }
}
