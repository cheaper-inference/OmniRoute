/**
 * radar.ts — Radar client local DB module
 *
 * Provides local cache + settings storage for the OmniRoute Radar client.
 * Opt-out delegates removal of remote votes to the Radar feedback client.
 *
 * Tables (migration 136):
 *   - radar_feed_cache: single-row signed feed cache
 *   - radar_settings:   opt-in and the legacy encrypted key column
 *
 * Tables (migration 142):
 *   - radar_referrals_cache: single-row signed referrals feed cache
 *     (`GET /v1/referrals/latest` — a separate, always-current artifact from
 *     the catalog feed, see `src/lib/radar/referralsSync.ts`).
 *
 * Tables (migration 153):
 *   - radar_local_model_state: operator-owned display/enabled overrides and
 *     deletion tombstones, keyed by provider + model ID. Persistence lives in
 *     `repositories/sqliteRadarLocalModelStateRepository.ts`; the exports below
 *     are synchronous compatibility facades.
 *
 * Tables (migration 144):
 *   - radar_offers_cache: single-row signed live offers feed cache.
 *
 * Tables (migration 145):
 *   - radar_intel_cache: single-row signed Intel feed cache with a legacy identity column.
 *
 * The supporter key is encrypted at rest with AES-256-GCM using the same
 * `encrypt()`/`decrypt()` helpers from `./encryption.ts` that protect
 * provider connection credentials.
 */

import type {
  RadarLocalMergeState,
  RadarLocalModelOverridePatch,
  RadarLocalModelState,
  RadarLocalModelStateRepository,
} from "@/domain/persistence/radarLocalModelStateRepository";
import { clearPromotionFeedback } from "@/lib/radar/promotionsFeedback";
import { getDbInstance } from "./core";
import { decrypt } from "./encryption";
import { clearRadarStar } from "./radarStar";
import { clearRadarVoterId, readRadarVoterId } from "./radarVoterId";
import { radarRepositories } from "./repositories/radarRepositories";

export { clearRadarStar };
export {
  beginRadarStarVerification,
  clearRadarStarPass,
  getRadarStarState,
  setRadarStarGithubToken,
  setRadarStarUnlocked,
  type RadarStarState,
} from "./radarStar";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface RadarCache {
  version: string;
  /** Date the feed's data was built, from the feed itself. Null when unknown. */
  generatedAt: string | null;
  tier: string;
  payload: string;
  signature: string;
  fetchedAt: string;
}

export interface RadarSettings {
  optIn: boolean;
  supporterKey: string | null;
  updatedAt: string;
}

export interface RadarStarGateState {
  mode: "off" | "enforce" | null;
  enforceAfter: string | null;
  lastGateResult: "ok" | "star_required" | null;
}

export interface RadarReferralsCache {
  generatedAt: string;
  tier: string;
  payload: string;
  signature: string;
  fetchedAt: string;
}

export interface RadarOffersCache {
  version: string;
  tier: string;
  payload: string;
  signature: string;
  fetchedAt: string;
}

export interface RadarIntelCache {
  version: string;
  tier: string;
  payload: string;
  signature: string;
  supporterIdentity: string;
  fetchedAt: string;
}

export type {
  RadarLocalMergeState,
  RadarLocalModelOverridePatch,
  RadarLocalModelState,
} from "@/domain/persistence/radarLocalModelStateRepository";

// ---------------------------------------------------------------------------
// radar_feed_cache
// ---------------------------------------------------------------------------

/**
 * Read the cached Radar feed. Returns null when no feed has been cached yet.
 */
export function getRadarCache(): RadarCache | null {
  const db = getDbInstance();
  const row = db
    .prepare(
      "SELECT version, generated_at AS generatedAt, tier, payload, signature, " +
        "fetched_at AS fetchedAt FROM radar_feed_cache WHERE id = 1"
    )
    .get() as RadarCache | undefined;

  return row ?? null;
}

/**
 * Upsert the Radar feed cache (single row).  Replaces any existing entry.
 * If `fetchedAt` is omitted, the current ISO timestamp is used.
 */
export function setRadarCache(entry: {
  version: string;
  generatedAt?: string | null;
  tier: string;
  payload: string;
  signature: string;
  fetchedAt?: string;
}): void {
  const db = getDbInstance();
  const fetchedAt = entry.fetchedAt ?? new Date().toISOString();

  db.prepare(
    `INSERT INTO radar_feed_cache (id, version, generated_at, tier, payload, signature, fetched_at)
     VALUES (1, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       version      = excluded.version,
       generated_at = excluded.generated_at,
       tier         = excluded.tier,
       payload      = excluded.payload,
       signature    = excluded.signature,
       fetched_at   = excluded.fetched_at`
  ).run(
    entry.version,
    entry.generatedAt ?? null,
    entry.tier,
    entry.payload,
    entry.signature,
    fetchedAt
  );
}

/** Record a successful check of the cached catalog version. */
export function touchRadarCacheFetchedAt(fetchedAt: string): void {
  getDbInstance().prepare("UPDATE radar_feed_cache SET fetched_at = ? WHERE id = 1").run(fetchedAt);
}

// ---------------------------------------------------------------------------
// radar_settings
// ---------------------------------------------------------------------------

/**
 * Read the Radar settings, including the legacy supporter key column.
 * The settings row is seeded by migration 134, so this always returns a row.
 */
export function getRadarSettings(): RadarSettings {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT opt_in, supporter_key_encrypted, updated_at FROM radar_settings WHERE id = 1")
    .get() as { opt_in: number; supporter_key_encrypted: string | null; updated_at: string };

  return {
    optIn: row.opt_in === 1,
    supporterKey: decrypt(row.supporter_key_encrypted) ?? null,
    updatedAt: row.updated_at,
  };
}

/**
 * Set the Radar opt-in state.
 */
export function setRadarOptIn(optIn: boolean): void {
  const db = getDbInstance();
  db.transaction(() => {
    db.prepare(
      "UPDATE radar_settings SET opt_in = ?, updated_at = datetime('now') WHERE id = 1"
    ).run(optIn ? 1 : 0);
    if (!optIn) {
      clearRadarFeedCaches();
      clearRadarStar();
    }
  })();
}

/** Clear the signed feeds and voter ID while preserving local Radar model state. */
export function clearRadarFeedCaches(): void {
  const db = getDbInstance();
  db.transaction(() => {
    db.prepare("DELETE FROM radar_feed_cache WHERE id = 1").run();
    db.prepare("DELETE FROM radar_referrals_cache WHERE id = 1").run();
    db.prepare("DELETE FROM radar_offers_cache WHERE id = 1").run();
    db.prepare("DELETE FROM radar_promotions_cache WHERE id = 1").run();
    clearRadarIntelCache();
    const voterId = readRadarVoterId();
    if (voterId) {
      void clearPromotionFeedback(voterId).catch(() => {});
      clearRadarVoterId();
    }
  })();
}

export function getRadarStarGateState(): RadarStarGateState {
  return getDbInstance()
    .prepare<RadarStarGateState>(
      `
      SELECT star_gate_mode AS mode, star_gate_enforce_after AS enforceAfter,
        star_last_gate_result AS lastGateResult FROM radar_settings WHERE id = 1
    `
    )
    .get()!;
}

export function setRadarStarGateFromHealth(
  gate: { mode: "off" | "enforce"; enforceAfter: string | null } | null
): void {
  getDbInstance()
    .prepare(
      `
      UPDATE radar_settings SET star_gate_mode = ?, star_gate_enforce_after = ? WHERE id = 1
    `
    )
    .run(gate?.mode ?? null, gate?.enforceAfter ?? null);
}

export function setRadarStarLastGateResult(result: "ok" | "star_required"): void {
  getDbInstance()
    .prepare("UPDATE radar_settings SET star_last_gate_result = ? WHERE id = 1")
    .run(result);
}

// ---------------------------------------------------------------------------
// radar_referrals_cache
// ---------------------------------------------------------------------------

/**
 * Read the cached Radar referrals feed (`GET /v1/referrals/latest`).
 * Returns null when no referrals feed has been cached yet — separate from,
 * and never falling back to, the catalog's `radar_feed_cache`.
 */
export function getRadarReferralsCache(): RadarReferralsCache | null {
  const db = getDbInstance();
  const row = db
    .prepare(
      "SELECT generated_at AS generatedAt, tier, payload, signature, fetched_at AS fetchedAt " +
        "FROM radar_referrals_cache WHERE id = 1"
    )
    .get() as RadarReferralsCache | undefined;

  return row ?? null;
}

/**
 * Upsert the Radar referrals feed cache (single row). Replaces any existing
 * entry. If `fetchedAt` is omitted, the current ISO timestamp is used.
 */
export function setRadarReferralsCache(entry: {
  generatedAt: string;
  tier: string;
  payload: string;
  signature: string;
  fetchedAt?: string;
}): void {
  const db = getDbInstance();
  const fetchedAt = entry.fetchedAt ?? new Date().toISOString();

  db.prepare(
    `INSERT INTO radar_referrals_cache (id, generated_at, tier, payload, signature, fetched_at)
     VALUES (1, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       generated_at = excluded.generated_at,
       tier         = excluded.tier,
       payload      = excluded.payload,
       signature    = excluded.signature,
       fetched_at   = excluded.fetched_at`
  ).run(entry.generatedAt, entry.tier, entry.payload, entry.signature, fetchedAt);
}

// ---------------------------------------------------------------------------
// radar_offers_cache
// ---------------------------------------------------------------------------

export function getRadarOffersCache(): RadarOffersCache | null {
  const row = getDbInstance()
    .prepare(
      "SELECT version, tier, payload, signature, fetched_at AS fetchedAt " +
        "FROM radar_offers_cache WHERE id = 1"
    )
    .get() as RadarOffersCache | undefined;

  return row ?? null;
}

export function setRadarOffersCache(entry: {
  version: string;
  tier: "live";
  payload: string;
  signature: string;
  fetchedAt?: string;
}): void {
  const fetchedAt = entry.fetchedAt ?? new Date().toISOString();
  getDbInstance()
    .prepare(
      `INSERT INTO radar_offers_cache (id, version, tier, payload, signature, fetched_at)
       VALUES (1, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         version = excluded.version,
         tier = excluded.tier,
         payload = excluded.payload,
         signature = excluded.signature,
         fetched_at = excluded.fetched_at`
    )
    .run(entry.version, entry.tier, entry.payload, entry.signature, fetchedAt);
}

/** Record a successful check of the cached Offers version. */
export function touchRadarOffersCacheFetchedAt(fetchedAt: string): void {
  getDbInstance()
    .prepare("UPDATE radar_offers_cache SET fetched_at = ? WHERE id = 1")
    .run(fetchedAt);
}

// ---------------------------------------------------------------------------
// radar_intel_cache
// ---------------------------------------------------------------------------

export function getRadarIntelCache(): RadarIntelCache | null {
  const row = getDbInstance()
    .prepare(
      "SELECT version, tier, payload, signature, supporter_identity AS supporterIdentity, " +
        "fetched_at AS fetchedAt FROM radar_intel_cache WHERE id = 1"
    )
    .get() as RadarIntelCache | undefined;
  return row ?? null;
}

export function setRadarIntelCache(entry: {
  version: string;
  tier: "live";
  payload: string;
  signature: string;
  supporterIdentity: string;
  fetchedAt?: string;
}): void {
  const fetchedAt = entry.fetchedAt ?? new Date().toISOString();
  getDbInstance()
    .prepare(
      `INSERT INTO radar_intel_cache
         (id, version, tier, payload, signature, supporter_identity, fetched_at)
       VALUES (1, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         version = excluded.version,
         tier = excluded.tier,
         payload = excluded.payload,
         signature = excluded.signature,
         supporter_identity = excluded.supporter_identity,
         fetched_at = excluded.fetched_at`
    )
    .run(
      entry.version,
      entry.tier,
      entry.payload,
      entry.signature,
      entry.supporterIdentity,
      fetchedAt
    );
}

/** Drop the local Intel copy when the upstream feed is unpublished. */
export function clearRadarIntelCache(): void {
  getDbInstance().prepare("DELETE FROM radar_intel_cache WHERE id = 1").run();
}

/** Record a successful check of the cached Intel version. */
export function touchRadarIntelCacheFetchedAt(fetchedAt: string): void {
  getDbInstance()
    .prepare("UPDATE radar_intel_cache SET fetched_at = ? WHERE id = 1")
    .run(fetchedAt);
}

// ---------------------------------------------------------------------------
// radar_local_model_state
// ---------------------------------------------------------------------------
//
// Persistence lives behind RadarLocalModelStateRepository. These exports stay
// synchronous (SQLite-only legacy access) because the management route and the
// Radar catalog merge call them synchronously.

const localModelState = radarRepositories.legacySync.localModelState;

/** Async persistence contract for operator-owned local model state. */
export function getRadarLocalModelStateRepository(): RadarLocalModelStateRepository {
  return radarRepositories.localModelState;
}

/** List every persisted override/tombstone for UI editing and restore controls. */
export function listRadarLocalModelState(): RadarLocalModelState[] {
  return localModelState.list();
}

/**
 * Merge a validated partial override into the existing row. `null` clears a
 * field; `undefined` preserves it. Tombstone state is never changed here.
 */
export function setRadarLocalModelOverride(
  provider: unknown,
  modelId: unknown,
  patch: RadarLocalModelOverridePatch
): boolean {
  return localModelState.setOverride(provider, modelId, patch);
}

/** Clear both editable fields while preserving an independent tombstone. */
export function clearRadarLocalModelOverride(provider: unknown, modelId: unknown): boolean {
  return localModelState.clearOverride(provider, modelId);
}

/** Hide or restore one model without modifying its editable local fields. */
export function setRadarModelTombstone(
  provider: unknown,
  modelId: unknown,
  tombstoned: boolean
): boolean {
  return localModelState.setTombstone(provider, modelId, tombstoned);
}

/** Convert persisted rows into the exact read-time merge structures. */
export function getRadarLocalMergeState(): RadarLocalMergeState {
  return localModelState.getMergeState();
}
