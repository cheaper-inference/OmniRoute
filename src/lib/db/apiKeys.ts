import { parseApiKeyBanReason } from "@/shared/constants/apiKeyBanReasons";
/**
 * db/apiKeys.js — API key management.
 */

import {
  parseApiKeyCodexServiceMode,
  type ApiKeyCodexServiceMode,
} from "../../shared/constants/codexServiceMode";
import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import { skipDuringVacuum } from "@omniroute/open-sse/utils/activeVacuum.ts";
import type { CompressionEngineId } from "@omniroute/open-sse/services/compression/types.ts";
import { v4 as uuidv4 } from "uuid";
import { getDbInstance } from "./core";
import { backupDbFile } from "./backup";
import { registerDbStateResetter } from "./stateReset";
import { invalidateReasoningRoutingRuleCache } from "./reasoningRoutingRules";
import {
  checkKeyModelAccess,
  createListingGroupAccess,
  getKeyGroupsForApiKey,
  keyHasGroupModelRules,
} from "./apiKeyGroups";
import { deleteOverridesForKey } from "./budgetRules";
import { sqliteBudgetCounterStore } from "./budgetCounters";
import { deleteServedResponsesForKey } from "./responsesServedStores";
import { ensureApiKeyFallbackColumns } from "./apiKeyColumnFallbacks";
import { SYNTHETIC_ENV_API_KEY_ID } from "@/shared/constants/apiKeyIdentities";
import { timingSafeCompare } from "@/shared/utils/timingSafeCompare";
import {
  appendUsageLimitUpdates,
  hasUsageLimitUpdate,
  parseApiKeyUsageLimitFields,
} from "./apiKeyUsageLimitFields";
import { setNoLog } from "../compliance/noLog";
import { resolveModelAlias } from "@omniroute/open-sse/services/modelDeprecation.ts";
import {
  getProviderModelAliasesForCanonicalId,
  resolveProviderModelAlias,
} from "@omniroute/open-sse/services/modelCanonicalization.ts";
import { stripNoThinkingAlias } from "@omniroute/open-sse/utils/noThinkingAlias.ts";
import { getProviderAlias, resolveProviderId } from "@/shared/constants/providers";
import { isReservedProviderPrefix } from "@/shared/constants/reservedProviderPrefixes";
import { evaluateModelAccess, type ModelAccessLookups } from "@/domain/modelAccessPolicy";
import { getProviderNodePrefixSync } from "./providers/nodePrefix";
import { isSelfLoopBearer, selfLoopKeyOverrides } from "./apiKeys/selfLoopKey";
import {
  isLaunchSessionToken,
  LAUNCH_ANONYMOUS_API_KEY_ID,
  launchParentCredentialFingerprint,
  launchSessionMetadata,
  resolveLaunchSessionToken,
} from "./launchSessions";
import { isRequireApiKeyEnabled } from "@/shared/utils/featureFlags";
import {
  backfillApiKeySecretsAtRest,
  decryptApiKeySecret,
  encryptApiKeySecret,
} from "./apiKeys/secretAtRest";
import {
  findPublishedModel,
  isDeniedUnderCanonicalProvider,
  isPublishedModelHidden,
} from "./apiKeys/publishedModelLookup";
import {
  CLAUDE_CODE_PROVIDER_PREFIXES,
  preferClaudeCodeForUnprefixedClaudeModels,
  stripExtendedContextSuffix,
  isPotentialUnprefixedClaudeCodeModel,
  addModelCandidate,
  addProviderAliasScopedCandidates,
  modelPatternMatches,
  matchesWildcardPattern,
} from "./apiKeys/modelPermissions";
import { ALL_COMBOS_ACCESS_RULE } from "@/shared/constants/comboAccess";
import {
  parseAllowedModels,
  parseAllowedCombos,
  parseNoLog,
  parseAutoResolve,
  parseDisableNonPublicModels,
  parseAllowUsageCommand,
  parseIsActive,
  parseAccessSchedule,
  parseRateLimits,
  parseAllowedConnections,
  parseAllowedQuotas,
  parseStringList,
  parseNullableTimestamp,
  parseIsBanned,
  parseStreamDefaultMode,
  parseCacheDefaultMode,
  parseChaosModeEnabled,
  parseCompressionEnabled,
  parseAllowAutoCombos,
  parseAllowCcDiscoveryAliases,
  parseCatalogScope,
  parseForcedModel,
  parseModelAccessMode,
} from "./apiKeys/rowParsers";
import {
  clearModelPermissionCache,
  getCachedModelPermission,
  setCachedModelPermission,
  evictModelPermissionCache,
} from "./apiKeys/modelPermissionCache";
import type { ModelAccessMode } from "./apiKeys/modelAccessMode";
import {
  normalizeApiKeyPermissionsUpdate,
  type ApiKeyPermissionsUpdate,
} from "./apiKeys/permissionsUpdate";
import { getModelCatalogCacheVersion, invalidateModelCatalogCache } from "./cacheInvalidation";
import { KeyTemplateError } from "./keyTemplates/errors.ts";
import type { KeyTemplatePolicy } from "@/shared/types/keyTemplates";
import type { AccessSchedule, RateLimitRule } from "./apiKeys/types";
import {
  appendCompressionEnginesUpdate,
  parseCompressionEngines,
} from "./apiKeys/compressionEngines";
import { projectApiKey } from "./apiKeys/projection";
import {
  SYSTEM_API_KEY_SOURCE,
  generateSystemApiKeySecret,
  isSystemApiKeySecret,
} from "./apiKeys/systemKey";
import { getRequiredApiKeyId } from "@/shared/utils/requiredApiKeyContext";
import { registerRequiredApiKeyMetadataFn } from "@/shared/utils/requiredApiKeyBridge";

// ──────────────── Performance Optimizations ────────────────

// Schema check memoization - only run once
let _schemaChecked = false;

type JsonRecord = Record<string, unknown>;

interface CacheEntry<TValue> {
  timestamp: number;
  value: TValue;
}

interface CreateApiKeyOptions {
  modelAccessMode?: ModelAccessMode;
  allowedModels?: string[];
  allowedCombos?: string[];
  allowedConnections?: string[];
  preferredConnections?: string[];
  expiresAt?: string | null;
}

export type { AccessSchedule, RateLimitRule } from "./apiKeys/types";

interface ApiKeyMetadata {
  id: string;
  name: string;
  machineId: string | null;
  modelAccessMode: ModelAccessMode;
  allowedModels: string[];
  blockedModels: string[];
  allowedCombos: string[];
  allowedConnections: string[];
  preferredConnections: string[];
  allowedQuotas: string[];
  noLog: boolean;
  autoResolve: boolean;
  isActive: boolean;
  accessSchedule: AccessSchedule | null;
  maxRequestsPerDay: number | null;
  maxRequestsPerMinute: number | null;
  throttleDelayMs: number | null;
  rateLimits: RateLimitRule[] | null;
  maxSessions: number;
  revokedAt: string | null;
  expiresAt: string | null;
  ipAllowlist: string[];
  scopes: string[];
  isBanned: boolean;
  keyHash: string | null;
  proxyId: string | null;
  allowedEndpoints: string[];
  streamDefaultMode: "legacy" | "json";
  codexServiceMode: ApiKeyCodexServiceMode;
  cacheDefaultMode: "legacy" | "bypass";
  disableNonPublicModels: boolean;
  allowUsageCommand: boolean;
  usageLimitEnabled: boolean;
  dailyUsageLimitUsd: number | null;
  weeklyUsageLimitUsd: number | null;
  fiveHourUsageLimitUsd: number | null;
  chaosModeEnabled: boolean;
  compressionEnabled: boolean;
  compressionEngines: CompressionEngineId[] | null;
  allowAutoCombos: boolean;
  allowCcDiscoveryAliases: boolean;
  catalogScope: "all" | "combos" | "models";
  forcedModel: string | null;
  /** Set only for an `olx_` launch-session bearer (the rest is the parent key's metadata). */
  launchSession?: import("./launchSessions").LaunchSessionIdentity;
}

interface ApiKeyRow extends JsonRecord {
  id?: unknown;
  name?: unknown;
  key?: unknown;
  machine_id?: unknown;
  machineId?: unknown;
  allowed_models?: unknown;
  allowedModels?: unknown;
  model_access_mode?: unknown;
  modelAccessMode?: unknown;
  blocked_models?: unknown;
  blockedModels?: unknown;
  allowed_combos?: unknown;
  allowedCombos?: unknown;
  allowed_connections?: unknown;
  allowedConnections?: unknown;
  preferred_connections?: unknown;
  preferredConnections?: unknown;
  allowed_quotas?: unknown;
  allowedQuotas?: unknown;
  no_log?: unknown;
  noLog?: unknown;
  auto_resolve?: unknown;
  autoResolve?: unknown;
  is_active?: unknown;
  isActive?: unknown;
  access_schedule?: unknown;
  accessSchedule?: unknown;
  rate_limits?: unknown;
  rateLimits?: unknown;
  proxy_id?: unknown;
  stream_default_mode?: unknown;
  streamDefaultMode?: unknown;
  codex_service_mode?: unknown;
  codexServiceMode?: unknown;
  cache_default_mode?: unknown;
  cacheDefaultMode?: unknown;
  allow_usage_command?: unknown;
  allowUsageCommand?: unknown;
  usage_limit_enabled?: unknown;
  usageLimitEnabled?: unknown;
  daily_usage_limit_usd?: unknown;
  dailyUsageLimitUsd?: unknown;
  weekly_usage_limit_usd?: unknown;
  weeklyUsageLimitUsd?: unknown;
  five_hour_usage_limit_usd?: unknown;
  fiveHourUsageLimitUsd?: unknown;
  chaos_mode_enabled?: unknown;
  chaosModeEnabled?: unknown;
  compression_enabled?: unknown;
  compressionEnabled?: unknown;
  allow_auto_combos?: unknown;
  allowAutoCombos?: unknown;
  allow_cc_discovery_aliases?: unknown;
  allowCcDiscoveryAliases?: unknown;
  catalog_scope?: unknown;
  catalogScope?: unknown;
  forced_model?: unknown;
  forcedModel?: unknown;
}

interface StatementLike<TRow = unknown> {
  all: (...params: unknown[]) => TRow[];
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes?: number };
}

interface ApiKeysDbLike {
  prepare: <TRow = unknown>(sql: string) => StatementLike<TRow>;
  exec: (sql: string) => void;
}

interface ApiKeysStatements {
  getAllKeys: StatementLike<ApiKeyRow>;
  getKeyById: StatementLike<ApiKeyRow>;
  validateKey: StatementLike<JsonRecord>;
  getKeyMetadata: StatementLike<ApiKeyRow>;
  insertKey: StatementLike;
  deleteKey: StatementLike;
}

/**
 * `bypassCache` reads the row from SQLite and leaves this process's cache (and the Redis
 * copy) alone: nothing is read from it and nothing is written to it. For callers that
 * must see a revoke made by another process (the cache is only cleared locally).
 */
export interface ApiKeyLookupOptions {
  bypassCache?: boolean;
}

// LRU cache for API key validation (valid keys only)
const _keyValidationCache = new Map<string, { timestamp: number }>();
const _keyMetadataCache = new Map<string, CacheEntry<ApiKeyMetadata>>();
// Keys with no row at all: hash -> time seen. Own map, so a flood of bad keys cannot evict valid entries.
const _unknownKeyCache = new Map<string, number>();
const _lastUsedUpdateCache = new Map<string, number>();
const CACHE_TTL = 60 * 1000; // 1 minute TTL
const UNKNOWN_KEY_TTL = 30 * 1000;
const LAST_USED_UPDATE_TTL = 5 * 60 * 1000;
const MAX_CACHE_SIZE = 1000;
const EXCLUSIVE_LEASE_SCOPE = "lease:exclusive";

export class ApiKeyPolicyInvariantError extends Error {
  constructor(
    message: string,
    readonly code = "LEASE_KEY_POLICY_INVALID"
  ) {
    super(message);
  }
}

function assertSystemApiKeyScopes(scopes: readonly string[]): void {
  if (scopes.length > 0) {
    throw new ApiKeyPolicyInvariantError(
      "System API keys use inference-only permissions",
      "SYSTEM_KEY_POLICY_INVALID"
    );
  }
}

function assertExclusiveLeaseKeyPolicy(
  scopes: readonly string[],
  allowedConnections: readonly string[]
): void {
  if (scopes.includes(EXCLUSIVE_LEASE_SCOPE) && allowedConnections.length === 0) {
    throw new ApiKeyPolicyInvariantError("lease:exclusive requires explicit allowedConnections");
  }
}

// Prepared statements cache
let _stmtGetAllKeys: ApiKeysStatements["getAllKeys"] | null = null;
let _stmtGetKeyById: ApiKeysStatements["getKeyById"] | null = null;
let _stmtValidateKey: ApiKeysStatements["validateKey"] | null = null;
let _stmtGetKeyMetadata: ApiKeysStatements["getKeyMetadata"] | null = null;
let _stmtInsertKey: ApiKeysStatements["insertKey"] | null = null;
let _stmtDeleteKey: ApiKeysStatements["deleteKey"] | null = null;

/**
 * Clear all caches (called on key create/update/delete)
 */
function invalidateCaches() {
  _keyValidationCache.clear();
  _keyMetadataCache.clear();
  _unknownKeyCache.clear();
  clearModelPermissionCache();
  _lastUsedUpdateCache.clear();
}

function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" ? (value as JsonRecord) : {};
}

function isConfiguredEnvApiKey(key: string): boolean {
  const envKey = process.env.OMNIROUTE_API_KEY || process.env.ROUTER_API_KEY;
  return Boolean(envKey && timingSafeCompare(key, envKey));
}

function isRedisAuthCacheEnabled(): boolean {
  return process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE !== "1" && process.env.NODE_ENV !== "test";
}

async function deleteRedisAuthCacheEntry(keyHash: unknown): Promise<void> {
  if (!isRedisAuthCacheEnabled() || typeof keyHash !== "string" || keyHash.trim() === "") return;

  try {
    const { getRedisClient, isRedisConfigured } = await import("@/shared/utils/rateLimiter");
    if (!isRedisConfigured()) return;
    const redis = await getRedisClient();
    await redis.del(`auth:api_key:${keyHash}`);
  } catch {
    // Redis is an optimization for auth caching; SQLite remains authoritative.
  }
}

async function deleteRedisAuthCacheEntries(...keyHashes: unknown[]): Promise<void> {
  await Promise.all(keyHashes.map((keyHash) => deleteRedisAuthCacheEntry(keyHash)));
}

async function deleteRedisAuthCacheForKeyId(db: ApiKeysDbLike, id: string): Promise<void> {
  if (!isRedisAuthCacheEnabled()) return;

  const row = db
    .prepare<{ key_hash: string | null }>("SELECT key_hash FROM api_keys WHERE id = ?")
    .get(id);
  await deleteRedisAuthCacheEntry(row?.key_hash);
}

function markApiKeyUsed(db: ApiKeysDbLike, id: unknown, now: number): void {
  if (typeof id !== "string" || id.trim() === "") return;

  const lastUpdate = _lastUsedUpdateCache.get(id);
  if (lastUpdate && now - lastUpdate < LAST_USED_UPDATE_TTL) return;

  // Throttled only after a write, so a use skipped during a VACUUM is recorded by the next check.
  skipDuringVacuum(() => {
    db.prepare("UPDATE api_keys SET last_used_at = @lastUsedAt WHERE id = @id").run({
      id,
      lastUsedAt: new Date(now).toISOString(),
    });
    _lastUsedUpdateCache.set(id, now);
  });
}

function evictIfNeeded<TKey, TValue>(cache: Map<TKey, TValue>) {
  if (cache.size > MAX_CACHE_SIZE) {
    const entriesToRemove = Math.floor(MAX_CACHE_SIZE * 0.2);
    let i = 0;
    for (const key of cache.keys()) {
      if (i++ >= entriesToRemove) break;
      cache.delete(key);
    }
  }
}

function addProviderModelAliasCandidates(
  candidates: Set<string>,
  providerOrAlias: string,
  providerScopedModel: string
): void {
  const canonicalModel =
    resolveProviderModelAlias(providerOrAlias, providerScopedModel) || providerScopedModel;
  const modelForms = new Set<string>([providerScopedModel]);
  if (canonicalModel !== providerScopedModel) modelForms.add(canonicalModel);
  for (const alias of getProviderModelAliasesForCanonicalId(providerOrAlias, canonicalModel)) {
    modelForms.add(alias);
  }
  for (const form of modelForms) {
    addModelCandidate(candidates, `${providerOrAlias}/${form}`);
    addProviderAliasScopedCandidates(
      candidates,
      providerOrAlias,
      form,
      resolveProviderId,
      getProviderAlias
    );
  }
}

async function getModelPermissionCandidates(modelId: string): Promise<string[]> {
  const candidates = new Set<string>();
  addModelCandidate(candidates, modelId);

  const cleanModelId = stripExtendedContextSuffix(modelId.trim());
  if (!cleanModelId) return Array.from(candidates);

  if (cleanModelId.includes("/")) {
    const firstSlash = cleanModelId.indexOf("/");
    const providerOrAlias = cleanModelId.slice(0, firstSlash);
    const providerScopedModel = cleanModelId.slice(firstSlash + 1);
    if (CLAUDE_CODE_PROVIDER_PREFIXES.has(providerOrAlias) && providerScopedModel) {
      addModelCandidate(candidates, providerScopedModel);
      addModelCandidate(candidates, `cc/${providerScopedModel}`);
      addModelCandidate(candidates, `claude/${providerScopedModel}`);
    }
    if (providerScopedModel) {
      addProviderModelAliasCandidates(candidates, providerOrAlias, providerScopedModel);
    }
    return Array.from(candidates);
  }

  if (
    isPotentialUnprefixedClaudeCodeModel(cleanModelId) &&
    (await preferClaudeCodeForUnprefixedClaudeModels())
  ) {
    addModelCandidate(candidates, `cc/${cleanModelId}`);
    addModelCandidate(candidates, `claude/${cleanModelId}`);
  }

  return Array.from(candidates);
}

export async function isModelBlockedByPatterns(
  blockedModels: string[] | null | undefined,
  modelId: string
): Promise<boolean> {
  if (!blockedModels?.length) return false;
  const candidates = await getModelPermissionCandidates(modelId);
  return blockedModels.some((pattern) => modelPatternMatches(pattern, candidates));
}

async function getPublishedModelLookupTarget(
  modelId: string
): Promise<{ providerId: string; modelId: string } | null> {
  const cleanModelId = stripExtendedContextSuffix(modelId.trim());
  if (!cleanModelId) return null;

  if (cleanModelId.includes("/")) {
    const firstSlash = cleanModelId.indexOf("/");
    const providerOrAlias = cleanModelId.slice(0, firstSlash);
    const providerScopedModel = cleanModelId.slice(firstSlash + 1);
    if (!providerScopedModel) return null;
    const providerId = CLAUDE_CODE_PROVIDER_PREFIXES.has(providerOrAlias)
      ? "claude"
      : providerOrAlias;
    return { providerId, modelId: providerScopedModel };
  }

  if (
    isPotentialUnprefixedClaudeCodeModel(cleanModelId) &&
    (await preferClaudeCodeForUnprefixedClaudeModels())
  ) {
    return { providerId: "claude", modelId: cleanModelId };
  }

  return null;
}

function ensureApiKeysColumns(db: ApiKeysDbLike) {
  if (_schemaChecked) return;

  try {
    ensureApiKeyFallbackColumns(db);
    // Legacy rows (plaintext secret, key_hash NULL) are hashed and encrypted in place here,
    // before the first lookup, so the hash-only auth below keeps accepting them.
    backfillApiKeySecretsAtRest(db);
    _schemaChecked = true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[DB] Failed to verify api_keys schema:", message);
  }
}

/**
 * Hash-only lookup for the auth hot path — the plaintext column is never matched or
 * decrypted. A miss re-runs the legacy backfill once (cheap: it selects only rows that
 * still lack a hash or sit in plaintext) so a row written by an older writer or a restore
 * after module init still resolves on its first use.
 */
function lookupByKeyHash<TRow>(
  db: ApiKeysDbLike,
  statement: StatementLike<TRow>,
  hashedKey: string
): TRow | undefined {
  const row = statement.get(hashedKey);
  if (row) return row;
  return backfillApiKeySecretsAtRest(db) > 0 ? statement.get(hashedKey) : undefined;
}

let _stmtDb: ApiKeysDbLike | null = null;
function getPreparedStatements(db: ApiKeysDbLike): ApiKeysStatements {
  ensureApiKeysColumns(db);

  if (
    !_stmtGetAllKeys ||
    !_stmtGetKeyById ||
    !_stmtValidateKey ||
    !_stmtGetKeyMetadata ||
    !_stmtInsertKey ||
    !_stmtDeleteKey ||
    _stmtDb !== db
  ) {
    _stmtDb = db;
    _stmtGetAllKeys = db.prepare<ApiKeyRow>("SELECT * FROM api_keys ORDER BY created_at");
    _stmtGetKeyById = db.prepare<ApiKeyRow>("SELECT * FROM api_keys WHERE id = ?");
    _stmtValidateKey = db.prepare<JsonRecord>(
      "SELECT id, source, expires_at, revoked_at, is_active, is_banned FROM api_keys WHERE key_hash = ?"
    );
    _stmtGetKeyMetadata = db.prepare<ApiKeyRow>(
      "SELECT id, source, name, machine_id, model_access_mode, allowed_models, blocked_models, allowed_combos, allowed_connections, preferred_connections, allowed_quotas, no_log, auto_resolve, is_active, access_schedule, max_requests_per_day, max_requests_per_minute, throttle_delay_ms, max_sessions, revoked_at, expires_at, ip_allowlist, scopes, rate_limits, is_banned, key_hash, allowed_endpoints, stream_default_mode, cache_default_mode, codex_service_mode, disable_non_public_models, allow_usage_command, usage_limit_enabled, daily_usage_limit_usd, weekly_usage_limit_usd, five_hour_usage_limit_usd, chaos_mode_enabled, compression_enabled, compression_engines, allow_auto_combos, allow_cc_discovery_aliases, catalog_scope, forced_model, proxy_id FROM api_keys WHERE key_hash = ?"
    );
    _stmtInsertKey = db.prepare(
      "INSERT INTO api_keys (id, name, key, machine_id, model_access_mode, allowed_models, allowed_combos, allowed_connections, preferred_connections, no_log, created_at, key_prefix, key_hash, scopes, expires_at, source) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    _stmtDeleteKey = db.prepare("DELETE FROM api_keys WHERE id = ?");
  }

  if (
    !_stmtGetAllKeys ||
    !_stmtGetKeyById ||
    !_stmtValidateKey ||
    !_stmtGetKeyMetadata ||
    !_stmtInsertKey ||
    !_stmtDeleteKey
  ) {
    throw new Error("Failed to initialize API key prepared statements");
  }

  return {
    getAllKeys: _stmtGetAllKeys,
    getKeyById: _stmtGetKeyById,
    validateKey: _stmtValidateKey,
    getKeyMetadata: _stmtGetKeyMetadata,
    insertKey: _stmtInsertKey,
    deleteKey: _stmtDeleteKey,
  };
}

export async function getApiKeys(limit?: number, offset?: number) {
  const db = getDbInstance() as ApiKeysDbLike;
  let rows: ApiKeyRow[];
  if (limit !== undefined) {
    const sql = "SELECT * FROM api_keys ORDER BY created_at LIMIT ? OFFSET ?";
    rows = db.prepare(sql).all(limit, offset ?? 0) as ApiKeyRow[];
  } else {
    rows = getPreparedStatements(db).getAllKeys.all();
  }
  return rows.map(projectApiKey);
}

/** Keys eligible for client-facing selectors and configuration exports. */
export async function getClientApiKeys() {
  return (await getApiKeys()).filter((key) => key.source !== SYSTEM_API_KEY_SOURCE);
}

/** Keep keyless local features available when only server-owned keys exist. */
export function getPresentableApiKeysCount(): number {
  const db = getDbInstance() as ApiKeysDbLike;
  const row = db
    .prepare<{ cnt: number }>("SELECT count(*) as cnt FROM api_keys WHERE source IS NOT ?")
    .get(SYSTEM_API_KEY_SOURCE);
  return row?.cnt ?? 0;
}

export function getApiKeysCount(): number {
  const db = getDbInstance() as ApiKeysDbLike;
  const row = db.prepare("SELECT count(*) as cnt FROM api_keys").get() as { cnt: number };
  return row.cnt;
}

/** Derived lease-only membership from existing key policy, not a second pool store. */
export async function getExclusiveLeaseConnectionIds(): Promise<Set<string>> {
  ensureApiKeysColumns(getDbInstance() as ApiKeysDbLike);
  const rows = (getDbInstance() as ApiKeysDbLike)
    .prepare<ApiKeyRow>(
      `SELECT allowed_connections FROM api_keys
       WHERE is_active != 0 AND is_banned != 1 AND revoked_at IS NULL
       AND (expires_at IS NULL OR expires_at > ?) AND scopes LIKE ?`
    )
    .all(new Date().toISOString(), `%"${EXCLUSIVE_LEASE_SCOPE}"%`);
  return new Set(rows.flatMap((row) => parseAllowedConnections(row.allowed_connections)));
}

/** Same reading of `expires_at` as key validation: a value that is not a date never expires. */
function isPastTimestamp(value: string | null | undefined): boolean {
  return Boolean(value) && Date.parse(String(value)) <= Date.now();
}

/** The first of `keys` whose own policy allows `model`; null without a model or a match. */
async function findKeyAllowingModel(
  keys: Array<{ key?: string }>,
  model: string | null | undefined
): Promise<string | null> {
  if (!model) return null;
  for (const { key } of keys) {
    if (key && (await isModelAllowedForKey(key, model))) return key;
  }
  return null;
}

/**
 * Select an API key for internal OmniRoute operations (combo health checks,
 * cloud-sync verify pings, etc.).
 *
 * Naive selection of `getApiKeys()[0]` is unsafe because the first row is
 * whatever happened to be inserted first — usually a regular `self:usage`
 * key with a restricted model allowlist. Internal probes that reuse that
 * key to call `/v1/chat/completions` then hit
 *   Model "X" is not allowed for this API key
 * from `shared/utils/apiKeyPolicy.ts` even when the upstream combo path is
 * healthy. Likewise, cloud-sync verify pings flip to "disconnected"
 * because the arbitrary key is rejected upstream.
 *
 * Selection rules (first match wins):
 *   1. Active, non-revoked key whose `scopes` includes "manage"
 *      (management keys are by policy not subject to model allowlists).
 *   2. Active, non-revoked key with empty allowedModels (allow-all).
 *   3. Active, non-revoked key with the most recent `lastUsedAt`. With a
 *      `model`, the keys that allow it come first. Not for the Agent Bridge,
 *      which goes straight to rule 4.
 *   4. First active, non-revoked key (legacy fallback — preserves prior
 *      behavior when no key matches the better rules above).
 *
 * The selector is deliberately conservative: it never promotes a revoked, expired,
 * inactive, banned, or hard-lease key, and it never widens a key's allowedModels.
 */
export async function pickApiKeyForInternalUse(
  purpose:
    | "combo-health-check"
    | "cloud-sync-verify"
    | "agent-bridge"
    | "internal-probe" = "internal-probe",
  model?: string | null
): Promise<string | null> {
  try {
    const keys = (await getClientApiKeys()) as Array<{
      key?: string;
      isActive?: boolean;
      revokedAt?: string | null;
      expiresAt?: string | null;
      isBanned?: boolean;
      scopes?: string[];
      modelAccessMode?: ModelAccessMode;
      allowedModels?: string[];
      lastUsedAt?: string | number | null;
    }>;

    const isUsable = (k: (typeof keys)[number]) =>
      Boolean(k.key) &&
      k.isActive !== false &&
      !k.revokedAt &&
      !isPastTimestamp(k.expiresAt) &&
      k.isBanned !== true &&
      !k.scopes?.includes(EXCLUSIVE_LEASE_SCOPE);

    // 1. Management-scoped key (preferred for any internal probe).
    const manageKey = keys.find(
      (k) => isUsable(k) && Array.isArray(k.scopes) && k.scopes.includes("manage")
    );
    if (manageKey?.key) return manageKey.key;

    // 2. Allow-all key (empty allowedModels means no model restrictions).
    const allowAllKey = keys.find(
      (k) =>
        isUsable(k) &&
        k.modelAccessMode !== "restricted" &&
        Array.isArray(k.allowedModels) &&
        k.allowedModels.length === 0
    );
    if (allowAllKey?.key) return allowAllKey.key;

    // The Agent Bridge keeps the first usable key: last use does not decide there.
    if (purpose === "agent-bridge") return keys.find(isUsable)?.key ?? null;

    // 3. Most recently used (proxy for "the user actually wants this one
    //    working right now").
    //    `lastUsedAt` is the ISO string that markApiKeyUsed writes. A number bound to the TEXT
    //    column comes back as "<ms>.0", so read an epoch text first and then a date string.
    const usedAtMs = (k: (typeof keys)[number]) => {
      const epoch = Number(k.lastUsedAt);
      const ms = Number.isFinite(epoch) ? epoch : Date.parse(String(k.lastUsedAt));
      return Number.isFinite(ms) ? ms : 0;
    };
    const byRecency = [...keys].filter(isUsable).sort((a, b) => usedAtMs(b) - usedAtMs(a));
    const fittingKey = await findKeyAllowingModel(byRecency, model);
    if (fittingKey) return fittingKey;
    if (byRecency[0]?.key) return byRecency[0].key;

    // 4. Legacy fallback: first active key. Keeps the function working
    //    for setups with no managed/allow-all/recently-used key.
    const firstActive = keys.find(isUsable);
    return firstActive?.key ?? null;
  } catch {
    return null;
  }
}

export async function getApiKeyById(id: string, options: { readOnly?: boolean } = {}) {
  const db = getDbInstance() as ApiKeysDbLike;
  // Import retries must not trigger the first-use legacy secret backfill (on any row).
  // The import domain has already ensured the schema before entering its transaction.
  const row = options.readOnly
    ? db.prepare<ApiKeyRow>("SELECT * FROM api_keys WHERE id = ?").get(id)
    : getPreparedStatements(db).getKeyById.get(id);
  return row ? projectApiKey(row) : null;
}

async function hashKey(key: string): Promise<string> {
  if (!key || typeof key !== "string") return "";
  // Fast SHA-256 fingerprint on purpose, NOT password hashing: API keys are high-entropy
  // random tokens validated on every request. The rationale and the single CodeQL sink live
  // in open-sse/utils/opaqueTokenFingerprint.ts.
  return opaqueTokenFingerprint(key);
}

export async function createApiKey(
  name: string,
  machineId: string,
  scopes: string[] = [],
  options: CreateApiKeyOptions = {}
) {
  return createStoredApiKey(name, machineId, scopes, options, "manual");
}

/**
 * Provision a key for an in-process required-key binding and return its identity.
 *
 * @public
 */
export async function createSystemApiKey(
  name: string,
  machineId: string,
  scopes: string[] = [],
  options: CreateApiKeyOptions = {}
) {
  assertSystemApiKeyScopes(scopes);
  const { id } = await createStoredApiKey(name, machineId, [], options, SYSTEM_API_KEY_SOURCE);
  return { id, name };
}

async function createStoredApiKey(
  name: string,
  machineId: string,
  scopes: string[],
  options: CreateApiKeyOptions,
  source: "manual" | typeof SYSTEM_API_KEY_SOURCE
) {
  if (!machineId) {
    throw new Error("machineId is required");
  }
  const allowedConnections = options.allowedConnections ?? [];
  const preferredConnections = options.preferredConnections ?? [];
  const modelAccess = normalizeApiKeyPermissionsUpdate({
    modelAccessMode: options.modelAccessMode,
    allowedModels: options.allowedModels,
  });
  const modelAccessMode = modelAccess.modelAccessMode ?? "all";
  const allowedModels = modelAccess.allowedModels ?? [];
  const allowedCombos = options.allowedCombos ?? [ALL_COMBOS_ACCESS_RULE];
  assertExclusiveLeaseKeyPolicy(scopes, allowedConnections);

  const db = getDbInstance() as ApiKeysDbLike;
  const now = new Date().toISOString();

  const { generateApiKeyWithMachine } = await import("@/shared/utils/apiKey");
  const key =
    source === SYSTEM_API_KEY_SOURCE
      ? generateSystemApiKeySecret()
      : generateApiKeyWithMachine(machineId).key;

  const apiKey = {
    id: uuidv4(),
    name: name,
    key,
    machineId: machineId,
    modelAccessMode,
    allowedModels,
    allowedCombos,
    allowedConnections,
    preferredConnections,
    noLog: false,
    allowUsageCommand: false,
    createdAt: now,
    expiresAt: options.expiresAt ?? null,
    scopes,
  };

  const stmt = getPreparedStatements(db);
  const keyHash = await hashKey(apiKey.key);
  _unknownKeyCache.delete(keyHash);
  // The secret is stored through the enc:v1: envelope (reversible for the admin reveal and
  // the operator export); auth matches key_hash only. See apiKeys/secretAtRest.ts.
  stmt.insertKey.run(
    apiKey.id,
    apiKey.name,
    encryptApiKeySecret(apiKey.key),
    apiKey.machineId,
    apiKey.modelAccessMode,
    JSON.stringify(apiKey.allowedModels),
    JSON.stringify(apiKey.allowedCombos),
    JSON.stringify(allowedConnections),
    JSON.stringify(preferredConnections),
    0,
    apiKey.createdAt,
    apiKey.key.slice(0, 12),
    keyHash,
    JSON.stringify(scopes),
    apiKey.expiresAt,
    source
  );
  setNoLog(apiKey.id, false);

  backupDbFile("pre-write");

  const { logAuditEvent } = await import("@/lib/compliance");
  logAuditEvent({
    action: "apiKey.create",
    target: apiKey.id,
    details: { name },
  });
  return apiKey;
}

export interface CreateApiKeyFromPolicyOptions {
  /** Absolute expiry used by the legacy create body instead of `policy.expiry`. */
  absoluteExpiresAt?: string | null;
  /** Reject blocking stale references (template/policy creation). */
  enforceReferences?: boolean;
  /** Audit provenance only; never re-applied over the policy. */
  templateRef?: { id: string; revision: number };
}

/**
 * Creates a key with its complete policy and every related row in one transaction:
 * on any failure no key row (and no secret) exists. The secret is generated here and
 * returned once; it is never stored in a template or a policy.
 */
export async function createApiKeyFromPolicy(
  name: string,
  machineId: string,
  policy: KeyTemplatePolicy,
  options: CreateApiKeyFromPolicyOptions = {}
) {
  if (!machineId) throw new Error("machineId is required");
  assertExclusiveLeaseKeyPolicy(policy.key.scopes, policy.key.allowedConnections);
  const db = getDbInstance() as ApiKeysDbLike;
  getPreparedStatements(db);
  if (policy.related.domainBudget) {
    // Lazily adds the budget columns the domain-state module owns.
    const { loadBudget } = await import("./domainState");
    loadBudget("");
  }
  if (policy.related.tokenLimits.length > 0) {
    const { listTokenLimits } = await import("./tokenLimits");
    listTokenLimits("");
  }
  const core = await import("./keyTemplates/policyCore.ts");
  const { generateApiKeyWithMachine } = await import("@/shared/utils/apiKey");
  const { key } = generateApiKeyWithMachine(machineId);
  const id = uuidv4();
  const now = Date.now();
  const createdAt = new Date(now).toISOString();
  const rows = core.templatePolicyToRows(policy, now);
  if (options.absoluteExpiresAt !== undefined)
    rows.keyColumns.expires_at = options.absoluteExpiresAt;
  const identity = {
    id,
    name,
    machineId,
    secret: encryptApiKeySecret(key),
    hash: await hashKey(key),
    prefix: key.slice(0, 12),
    createdAt,
  };
  core.runImmediate(db, () => {
    if (options.enforceReferences) {
      const blocking = core.collectReferenceIssues(db, policy).filter((issue) => issue.blocking);
      if (blocking.length > 0) {
        throw new KeyTemplateError(
          422,
          "REFERENCE_INVALID",
          "The policy references settings that no longer exist; edit them before creating the key",
          { issues: blocking }
        );
      }
    }
    core.insertKeyPolicyRows(db, identity, rows);
  });
  clearApiKeyCaches();
  if (policy.related.reasoningRules.length > 0) invalidateReasoningRoutingRuleCache();
  invalidateModelCatalogCache();
  setNoLog(id, policy.key.noLog === true);
  const { logAuditEvent } = await import("@/lib/compliance");
  logAuditEvent({
    action: "apiKey.create",
    target: id,
    details: {
      name,
      source: options.templateRef ? "template" : "policy",
      scopes: policy.key.scopes,
      ...(options.templateRef && {
        templateId: options.templateRef.id,
        templateRevision: options.templateRef.revision,
      }),
    },
  });
  backupDbFile("pre-write");
  return {
    id,
    name,
    key,
    machineId,
    createdAt,
    expiresAt: (rows.keyColumns.expires_at as string | null) ?? null,
  };
}

export async function regenerateApiKey(id: string) {
  const db = getDbInstance() as ApiKeysDbLike;
  const stmt = getPreparedStatements(db);
  const row = stmt.getKeyById.get(id) as ApiKeyRow | undefined;
  if (!row || row.source === SYSTEM_API_KEY_SOURCE) return null;

  const { generateApiKeyWithMachine } = await import("@/shared/utils/apiKey");
  const machineId = (row.machine_id || row.machineId || "0000000000000000") as string;
  const { key: newKey } = generateApiKeyWithMachine(machineId);
  const newHash = await hashKey(newKey);
  const newPrefix = newKey.slice(0, 12);

  // Update in DB
  const updateStmt = db.prepare(
    "UPDATE api_keys SET key = ?, key_hash = ?, key_prefix = ? WHERE id = ? AND source IS NOT ?"
  );
  if (
    !updateStmt.run(encryptApiKeySecret(newKey), newHash, newPrefix, id, SYSTEM_API_KEY_SOURCE)
      .changes
  ) {
    return null;
  }

  // Invalidate all caches
  clearApiKeyCaches();

  await deleteRedisAuthCacheEntries(row.key_hash, newHash);

  const { logAuditEvent } = await import("@/lib/compliance");
  logAuditEvent({
    action: "apiKey.regenerate",
    target: id,
    details: { name: String(row.name || "") },
  });

  return { id, key: newKey };
}

/** The status a key has now, so an update can tell a real change from a value sent back as it was. */
function readKeyStatus(db: ApiKeysDbLike, id: string) {
  const row = db
    .prepare<{ is_active: unknown; is_banned: unknown }>(
      "SELECT is_active, is_banned FROM api_keys WHERE id = ?"
    )
    .get(id);
  return { isActive: parseIsActive(row?.is_active), isBanned: parseIsBanned(row?.is_banned) };
}

export async function updateApiKeyPermissions(
  id: string,
  update: string[] | ApiKeyPermissionsUpdate
) {
  const db = getDbInstance() as ApiKeysDbLike;
  getPreparedStatements(db);

  const normalized = normalizeApiKeyPermissionsUpdate(update);
  const shouldInvalidateModelCatalog =
    normalized.modelAccessMode !== undefined ||
    normalized.allowedModels !== undefined ||
    normalized.blockedModels !== undefined ||
    normalized.allowedCombos !== undefined ||
    normalized.allowedConnections !== undefined ||
    normalized.preferredConnections !== undefined ||
    normalized.allowedQuotas !== undefined ||
    normalized.disableNonPublicModels !== undefined ||
    normalized.allowAutoCombos !== undefined ||
    normalized.allowCcDiscoveryAliases !== undefined ||
    normalized.catalogScope !== undefined ||
    normalized.forcedModel !== undefined;

  if (
    normalized.name === undefined &&
    normalized.modelAccessMode === undefined &&
    normalized.allowedModels === undefined &&
    normalized.blockedModels === undefined &&
    normalized.allowedCombos === undefined &&
    normalized.allowedConnections === undefined &&
    normalized.preferredConnections === undefined &&
    (normalized as Record<string, unknown>).allowedQuotas === undefined &&
    normalized.noLog === undefined &&
    normalized.autoResolve === undefined &&
    normalized.isActive === undefined &&
    normalized.accessSchedule === undefined &&
    normalized.maxRequestsPerDay === undefined &&
    normalized.maxRequestsPerMinute === undefined &&
    normalized.throttleDelayMs === undefined &&
    normalized.rateLimits === undefined &&
    normalized.isBanned === undefined &&
    normalized.expiresAt === undefined &&
    (normalized as Record<string, unknown>).maxSessions === undefined &&
    (normalized as Record<string, unknown>).scopes === undefined &&
    (normalized as Record<string, unknown>).proxyId === undefined &&
    (normalized as Record<string, unknown>).allowedEndpoints === undefined &&
    (normalized as Record<string, unknown>).streamDefaultMode === undefined &&
    normalized.codexServiceMode === undefined &&
    (normalized as Record<string, unknown>).cacheDefaultMode === undefined &&
    normalized.disableNonPublicModels === undefined &&
    normalized.allowUsageCommand === undefined &&
    normalized.chaosModeEnabled === undefined &&
    normalized.compressionEnabled === undefined &&
    normalized.compressionEngines === undefined &&
    normalized.allowAutoCombos === undefined &&
    normalized.allowCcDiscoveryAliases === undefined &&
    normalized.catalogScope === undefined &&
    normalized.forcedModel === undefined &&
    !hasUsageLimitUpdate(normalized as Record<string, unknown>)
  ) {
    return false;
  }

  const updates: string[] = [];
  const params: {
    id: string;
    name?: string;
    modelAccessMode?: ModelAccessMode;
    allowedModels?: string;
    blockedModels?: string;
    allowedCombos?: string;
    allowedConnections?: string;
    preferredConnections?: string;
    allowedQuotas?: string;
    noLog?: number;
    autoResolve?: number;
    isActive?: number;
    accessSchedule?: string | null;
    maxRequestsPerDay?: number | null;
    maxRequestsPerMinute?: number | null;
    throttleDelayMs?: number | null;
    rateLimits?: string | null;
    isBanned?: number;
    banTime?: string;
    banReason?: string | null;
    maxSessions?: number;
    expiresAt?: string | null;
    scopes?: string;
    proxyId?: string | null;
    streamDefaultMode?: "legacy" | "json";
    codexServiceMode?: ApiKeyCodexServiceMode;
    cacheDefaultMode?: "legacy" | "bypass";
    disableNonPublicModels?: number;
    allowUsageCommand?: number;
    usageLimitEnabled?: number;
    dailyUsageLimitUsd?: number | null;
    weeklyUsageLimitUsd?: number | null;
    fiveHourUsageLimitUsd?: number | null;
    chaosModeEnabled?: number;
    compressionEnabled?: number;
    compressionEngines?: string | null;
    allowAutoCombos?: number;
    allowCcDiscoveryAliases?: number;
    catalogScope?: string;
    forcedModel?: string | null;
  } = { id };

  if (normalized.name !== undefined) {
    updates.push("name = @name");
    params.name = normalized.name;
  }

  if (normalized.modelAccessMode !== undefined) {
    updates.push("model_access_mode = @modelAccessMode");
    params.modelAccessMode = normalized.modelAccessMode;
  }
  if (normalized.allowedModels !== undefined) {
    updates.push("allowed_models = @allowedModels");
    params.allowedModels = JSON.stringify(normalized.allowedModels);
  }

  if (normalized.blockedModels !== undefined) {
    // Deny-list patterns always take precedence over allowed_models.
    updates.push("blocked_models = @blockedModels");
    params.blockedModels = JSON.stringify(normalized.blockedModels || []);
  }

  if (normalized.allowedCombos !== undefined) {
    // Empty array denies all combos; combo/* explicitly allows all combos.
    updates.push("allowed_combos = @allowedCombos");
    params.allowedCombos = JSON.stringify(normalized.allowedCombos || []);
  }

  if (normalized.allowedConnections !== undefined) {
    // Empty array means all connections are allowed
    updates.push("allowed_connections = @allowedConnections");
    params.allowedConnections = JSON.stringify(normalized.allowedConnections || []);
  }

  if (normalized.preferredConnections !== undefined) {
    // Ordered preference only; access/health/quota gates still define eligibility.
    updates.push("preferred_connections = @preferredConnections");
    params.preferredConnections = JSON.stringify(normalized.preferredConnections || []);
  }

  const allowedQuotasUpdate = (normalized as Record<string, unknown>).allowedQuotas;
  if (allowedQuotasUpdate !== undefined) {
    // Empty array means no quota-pool restriction; non-empty restricts to listed pools
    updates.push("allowed_quotas = @allowedQuotas");
    const nextQuotas: string[] = Array.isArray(allowedQuotasUpdate)
      ? (allowedQuotasUpdate as unknown[]).filter((s): s is string => typeof s === "string")
      : [];
    params.allowedQuotas = JSON.stringify(nextQuotas);
  }

  if (normalized.noLog !== undefined) {
    updates.push("no_log = @noLog");
    params.noLog = normalized.noLog ? 1 : 0;
  }

  if (normalized.autoResolve !== undefined) {
    updates.push("auto_resolve = @autoResolve");
    params.autoResolve = normalized.autoResolve ? 1 : 0;
  }

  if (normalized.isActive !== undefined) {
    updates.push("is_active = @isActive");
    params.isActive = normalized.isActive ? 1 : 0;
  }

  if (normalized.accessSchedule !== undefined) {
    updates.push("access_schedule = @accessSchedule");
    params.accessSchedule =
      normalized.accessSchedule !== null ? JSON.stringify(normalized.accessSchedule) : null;
  }

  if (normalized.maxRequestsPerDay !== undefined) {
    updates.push("max_requests_per_day = @maxRequestsPerDay");
    params.maxRequestsPerDay = normalized.maxRequestsPerDay;
  }

  if (normalized.maxRequestsPerMinute !== undefined) {
    updates.push("max_requests_per_minute = @maxRequestsPerMinute");
    params.maxRequestsPerMinute = normalized.maxRequestsPerMinute;
  }

  if (normalized.throttleDelayMs !== undefined) {
    updates.push("throttle_delay_ms = @throttleDelayMs");
    params.throttleDelayMs = normalized.throttleDelayMs;
  }

  if (normalized.rateLimits !== undefined) {
    updates.push("rate_limits = @rateLimits");
    params.rateLimits =
      normalized.rateLimits !== null ? JSON.stringify(normalized.rateLimits) : null;
  }

  if (normalized.isBanned !== undefined) {
    updates.push("is_banned = @isBanned");
    params.isBanned = normalized.isBanned ? 1 : 0;
    params.banTime = new Date().toISOString();
    updates.push(
      "banned_at = CASE WHEN @isBanned = 0 THEN NULL WHEN is_banned = 1 THEN banned_at ELSE @banTime END"
    );
    params.banReason = parseApiKeyBanReason(normalized.banReason);
    updates.push(
      `ban_reason = CASE
        WHEN @isBanned = 0 THEN NULL
        WHEN @banReason IS NOT NULL THEN @banReason
        WHEN is_banned = 1 THEN ban_reason
        ELSE NULL END`
    );
  }

  if (normalized.expiresAt !== undefined) {
    updates.push("expires_at = @expiresAt");
    params.expiresAt = normalized.expiresAt;
  }

  if (normalized.disableNonPublicModels !== undefined) {
    updates.push("disable_non_public_models = @disableNonPublicModels");
    params.disableNonPublicModels = normalized.disableNonPublicModels ? 1 : 0;
  }

  if (normalized.allowUsageCommand !== undefined) {
    updates.push("allow_usage_command = @allowUsageCommand");
    params.allowUsageCommand = normalized.allowUsageCommand ? 1 : 0;
  }

  if (normalized.chaosModeEnabled !== undefined) {
    updates.push("chaos_mode_enabled = @chaosModeEnabled");
    params.chaosModeEnabled = normalized.chaosModeEnabled ? 1 : 0;
  }

  if (normalized.compressionEnabled !== undefined) {
    updates.push("compression_enabled = @compressionEnabled");
    params.compressionEnabled = normalized.compressionEnabled ? 1 : 0;
  }

  if (normalized.allowAutoCombos !== undefined) {
    updates.push("allow_auto_combos = @allowAutoCombos");
    params.allowAutoCombos = normalized.allowAutoCombos ? 1 : 0;
  }

  if (normalized.allowCcDiscoveryAliases !== undefined) {
    updates.push("allow_cc_discovery_aliases = @allowCcDiscoveryAliases");
    params.allowCcDiscoveryAliases = normalized.allowCcDiscoveryAliases ? 1 : 0;
  }

  if (normalized.catalogScope !== undefined) {
    updates.push("catalog_scope = @catalogScope");
    params.catalogScope = normalized.catalogScope;
  }

  if (normalized.forcedModel !== undefined) {
    updates.push("forced_model = @forcedModel");
    params.forcedModel = parseForcedModel(normalized.forcedModel);
  }

  appendUsageLimitUpdates(normalized as Record<string, unknown>, updates, params);
  appendCompressionEnginesUpdate(normalized.compressionEngines, updates, params);

  const maxSessionsUpdate = (normalized as Record<string, unknown>).maxSessions;
  if (maxSessionsUpdate !== undefined) {
    updates.push("max_sessions = @maxSessions");
    params.maxSessions = typeof maxSessionsUpdate === "number" ? Math.max(0, maxSessionsUpdate) : 0;
  }

  const proxyIdUpdate = (normalized as Record<string, unknown>).proxyId;
  if (proxyIdUpdate !== undefined) {
    updates.push("proxy_id = @proxyId");
    params.proxyId =
      typeof proxyIdUpdate === "string" && proxyIdUpdate.trim() !== "" ? proxyIdUpdate : null;
  }

  const allowedEndpointsUpdate = (normalized as Record<string, unknown>).allowedEndpoints;
  if (allowedEndpointsUpdate !== undefined) {
    updates.push("allowed_endpoints = @allowedEndpoints");
    const nextEndpoints: string[] = Array.isArray(allowedEndpointsUpdate)
      ? (allowedEndpointsUpdate as unknown[]).filter((s): s is string => typeof s === "string")
      : [];
    (params as Record<string, unknown>).allowedEndpoints = JSON.stringify(nextEndpoints);
  }

  const streamDefaultModeUpdate = (normalized as Record<string, unknown>).streamDefaultMode;
  if (streamDefaultModeUpdate !== undefined) {
    updates.push("stream_default_mode = @streamDefaultMode");
    params.streamDefaultMode = parseStreamDefaultMode(streamDefaultModeUpdate);
  }

  if (normalized.codexServiceMode !== undefined) {
    updates.push("codex_service_mode = @codexServiceMode");
    params.codexServiceMode = parseApiKeyCodexServiceMode(normalized.codexServiceMode);
  }
  const cacheDefaultModeUpdate = (normalized as Record<string, unknown>).cacheDefaultMode;
  if (cacheDefaultModeUpdate !== undefined) {
    updates.push("cache_default_mode = @cacheDefaultMode");
    params.cacheDefaultMode = parseCacheDefaultMode(cacheDefaultModeUpdate);
  }

  const scopesUpdate = (normalized as Record<string, unknown>).scopes;
  const nextScopes: string[] = Array.isArray(scopesUpdate)
    ? (scopesUpdate as unknown[]).filter((s): s is string => typeof s === "string")
    : [];
  // Capture previous scopes BEFORE the UPDATE so we can compare for the audit
  // event below. We only fetch when the caller is actually changing scopes —
  // a privileged change ("manage" grants management API surface access) that
  // must always leave an audit trail per OWASP A09 / SOC2 CC7.2.
  //
  // The previous-scopes SELECT and the row UPDATE are wrapped in a single
  // transaction so a concurrent writer cannot slip in between and make the
  // audit log lie about what changed. SQLite is single-writer in practice,
  // but the transaction also gives us atomicity if the underlying driver
  // ever swaps to a backend that allows multiple writers (sqljsAdapter /
  // nodeSqliteAdapter fall-back per v3.8.1 db driver cascade).
  let previousScopes: string[] = [];
  let previousStatus: ReturnType<typeof readKeyStatus>;
  let changedRows = 0;
  if (scopesUpdate !== undefined) {
    updates.push("scopes = @scopes");
    params.scopes = JSON.stringify(nextScopes);

    // SELECT-then-UPDATE wrapped in an explicit transaction so a concurrent
    // writer can't slip between the read and the write and make the audit
    // log lie about what changed. `exec("BEGIN"/"COMMIT")` works across all
    // driver backends (better-sqlite3 / node:sqlite / sql.js) wired by the
    // v3.8.1 db driver cascade — none of them expose `db.transaction()` via
    // ApiKeysDbLike, which is intentionally minimal.
    db.exec("BEGIN IMMEDIATE");
    try {
      const prevRow = db
        .prepare<{ scopes: string | null; allowed_connections: string | null; source: string }>(
          "SELECT scopes, allowed_connections, source FROM api_keys WHERE id = ?"
        )
        .get(id);
      if (!prevRow) {
        db.exec("ROLLBACK");
        return false;
      }
      if (prevRow.source === SYSTEM_API_KEY_SOURCE) assertSystemApiKeyScopes(nextScopes);
      previousScopes = parseStringList(prevRow.scopes);
      const nextAllowedConnections =
        normalized.allowedConnections === undefined
          ? parseAllowedConnections(prevRow.allowed_connections)
          : normalized.allowedConnections;
      assertExclusiveLeaseKeyPolicy(nextScopes, nextAllowedConnections);
      previousStatus = readKeyStatus(db, id);
      const upd = db
        .prepare(`UPDATE api_keys SET ${updates.join(", ")} WHERE id = @id`)
        .run(params);
      changedRows = upd.changes ?? 0;
      db.exec("COMMIT");
    } catch (err) {
      // Guard the ROLLBACK: if it throws (e.g. transaction already ended
      // due to an implicit commit, or backend in a bad state), the original
      // error from the try block is the actionable one — don't shadow it.
      try {
        db.exec("ROLLBACK");
      } catch {
        // swallow: original error is more important
      }
      throw err;
    }
  } else if (normalized.allowedConnections !== undefined) {
    db.exec("BEGIN IMMEDIATE");
    try {
      const row = db
        .prepare<{ scopes: string | null }>("SELECT scopes FROM api_keys WHERE id = ?")
        .get(id);
      if (!row) {
        db.exec("ROLLBACK");
        return false;
      }
      assertExclusiveLeaseKeyPolicy(parseStringList(row.scopes), normalized.allowedConnections);
      previousStatus = readKeyStatus(db, id);
      const upd = db
        .prepare(`UPDATE api_keys SET ${updates.join(", ")} WHERE id = @id`)
        .run(params);
      changedRows = upd.changes ?? 0;
      db.exec("COMMIT");
    } catch (err) {
      try {
        db.exec("ROLLBACK");
      } catch {
        // Preserve the mutation failure if rollback also fails.
      }
      throw err;
    }
  } else {
    previousStatus = readKeyStatus(db, id);
    const upd = db.prepare(`UPDATE api_keys SET ${updates.join(", ")} WHERE id = @id`).run(params);
    changedRows = upd.changes ?? 0;
  }

  if (changedRows === 0) return false;

  const { logAuditEvent } = await import("@/lib/compliance");

  // The key editor sends both flags on every save, so only a real change is an event.
  if (normalized.isBanned !== undefined && normalized.isBanned !== previousStatus.isBanned) {
    logAuditEvent({
      action: normalized.isBanned ? "apiKey.ban" : "apiKey.unban",
      target: id,
    });
  }

  if (normalized.isActive !== undefined && normalized.isActive !== previousStatus.isActive) {
    logAuditEvent({
      action: normalized.isActive ? "apiKey.activate" : "apiKey.deactivate",
      target: id,
    });
  }

  if (scopesUpdate !== undefined) {
    // Compare prev vs next scope sets and emit a dedicated audit event when
    // the privileged "manage" scope is granted or revoked. Other scope
    // mutations also emit a generic "apiKey.scopes.update" so the audit log
    // captures the full change history (action + details).
    const hadManage = previousScopes.includes("manage");
    const hasManage = nextScopes.includes("manage");
    if (!hadManage && hasManage) {
      logAuditEvent({
        action: "apiKey.scopes.grant",
        target: id,
        details: { scopes: nextScopes, previous: previousScopes },
      });
    } else if (hadManage && !hasManage) {
      logAuditEvent({
        action: "apiKey.scopes.revoke",
        target: id,
        details: { scopes: nextScopes, previous: previousScopes },
      });
    } else if (
      previousScopes.length !== nextScopes.length ||
      previousScopes.some((s) => !nextScopes.includes(s)) ||
      nextScopes.some((s) => !previousScopes.includes(s))
    ) {
      logAuditEvent({
        action: "apiKey.scopes.update",
        target: id,
        details: { scopes: nextScopes, previous: previousScopes },
      });
    }
  }

  if (normalized.noLog !== undefined) {
    setNoLog(id, normalized.noLog);
    if (normalized.noLog) deleteServedResponsesForKey(id);
  }

  // Invalidate per-key policy and filtered model-catalog caches after the atomic write.
  invalidateCaches();
  if (shouldInvalidateModelCatalog) invalidateModelCatalogCache();

  await deleteRedisAuthCacheForKeyId(db, id);

  backupDbFile("pre-write");
  return true;
}

export async function deleteApiKey(id: string) {
  const db = getDbInstance() as ApiKeysDbLike;
  const stmt = getPreparedStatements(db);
  const row = stmt.getKeyById.get(id) as ApiKeyRow | undefined;
  const result = stmt.deleteKey.run(id);

  if (result.changes === 0) return false;

  db.prepare("DELETE FROM domain_budgets WHERE api_key_id = ?").run(id);
  db.prepare("DELETE FROM domain_cost_history WHERE api_key_id = ?").run(id);
  deleteServedResponsesForKey(id);
  deleteOverridesForKey(id);
  sqliteBudgetCounterStore.deleteSubject("key", id);
  setNoLog(id, false);

  // Invalidate caches since a key was removed
  invalidateCaches();
  invalidateReasoningRoutingRuleCache();
  await deleteRedisAuthCacheEntry(row?.key_hash);

  backupDbFile("pre-write");

  const { logAuditEvent } = await import("@/lib/compliance");
  logAuditEvent({
    action: "apiKey.delete",
    target: id,
    details: { name: String(row?.name || "") },
  });
  return true;
}

/**
 * Revoke an API key by id. Logical, not destructive: the row stays so it can
 * be audited, but validateApiKey() rejects it immediately after caches expire
 * (or sooner because invalidateCaches() runs here).
 */
export async function revokeApiKey(id: string): Promise<boolean> {
  const db = getDbInstance() as ApiKeysDbLike;
  getPreparedStatements(db);

  const result = db
    .prepare(
      "UPDATE api_keys SET revoked_at = COALESCE(revoked_at, @ts), is_active = 0 WHERE id = @id"
    )
    .run({ id, ts: new Date().toISOString() });

  if ((result.changes ?? 0) === 0) return false;

  invalidateCaches();
  await deleteRedisAuthCacheForKeyId(db, id);
  backupDbFile("pre-write");
  return true;
}

/**
 * Set or clear the expiry of an API key. Pass null to remove the expiry.
 */
export async function setApiKeyExpiry(id: string, expiresAt: string | null): Promise<boolean> {
  const db = getDbInstance() as ApiKeysDbLike;
  getPreparedStatements(db);

  const result = db
    .prepare("UPDATE api_keys SET expires_at = @expiresAt WHERE id = @id")
    .run({ id, expiresAt });

  if ((result.changes ?? 0) === 0) return false;

  invalidateCaches();
  await deleteRedisAuthCacheForKeyId(db, id);
  backupDbFile("pre-write");
  return true;
}

/**
 * Validate API key with lifecycle gates and caching.
 *
 * A key is valid only when ALL of the following are true:
 *   - the row exists,
 *   - is_active = 1,
 *   - revoked_at IS NULL,
 *   - expires_at IS NULL OR expires_at > now.
 *
 * Cache TTL is short (CACHE_TTL) and the metadata cache is also invalidated
 * by revokeApiKey/updateApiKeyPermissions/deleteApiKey, so a revoke takes
 * effect within at most CACHE_TTL even without an explicit clear in the
 * caller.
 */
export async function validateApiKey(
  key: string | null | undefined,
  options: ApiKeyLookupOptions = {}
) {
  return (await getPresentedApiKeyStatus(key, options)) === "valid";
}

type PresentedApiKeyStatus = "valid" | "invalid" | "system";

/** Keep server credentials distinct from stale client keys in keyless mode. */
export async function getPresentedApiKeyStatus(
  key: string | null | undefined,
  options: ApiKeyLookupOptions = {}
): Promise<PresentedApiKeyStatus> {
  if (!key || typeof key !== "string") return "invalid";
  if (isSystemApiKeySecret(key)) return "system";
  if (isConfiguredEnvApiKey(key) || isSelfLoopBearer(key)) return "valid";
  if (isLaunchSessionToken(key)) {
    return (await validateLaunchSessionKey(key, options)) ? "valid" : "invalid";
  }

  return validateApiKeyHash(await hashKey(key), options);
}

/** The lifecycle-gated lookup behind validateApiKey, by stored key hash. */
async function validateApiKeyHash(
  hashedKey: string,
  options: ApiKeyLookupOptions = {}
): Promise<PresentedApiKeyStatus> {
  const now = Date.now();
  const cacheKey = hashedKey;

  const cached = options.bypassCache ? undefined : _keyValidationCache.get(cacheKey);
  if (cached && now - cached.timestamp < CACHE_TTL) {
    return "valid";
  }

  const unknownAt = options.bypassCache ? undefined : _unknownKeyCache.get(cacheKey);
  if (unknownAt !== undefined && now - unknownAt < UNKNOWN_KEY_TTL) return "invalid";

  // A Redis hit never authorizes on its own (GHSA-66vh-35g3-78qv): eviction on regenerate/revoke
  // is best-effort and a late SET can resurrect an evicted entry, so the entry could keep a
  // retired credential valid for its whole TTL. SQLite is the source of truth for identity and
  // lifecycle; the lookup below is a single indexed read.

  const db = getDbInstance() as ApiKeysDbLike;
  const stmt = getPreparedStatements(db);
  const row = lookupByKeyHash(db, stmt.validateKey, hashedKey);

  if (!row) {
    if (!options.bypassCache) {
      evictIfNeeded(_unknownKeyCache);
      _unknownKeyCache.set(cacheKey, now);
    }
    return "invalid";
  }

  if (row.source === SYSTEM_API_KEY_SOURCE) return "system";

  const isBanned = parseIsBanned(row.is_banned ?? row.isBanned);
  if (isBanned) return "invalid";

  const isActive = parseIsActive(row.is_active ?? row.isActive);
  if (!isActive) return "invalid";

  const revokedAt = row.revoked_at ?? row.revokedAt;
  if (typeof revokedAt === "string" && revokedAt.trim() !== "") return "invalid";

  const expiresAt = row.expires_at ?? row.expiresAt;
  if (typeof expiresAt === "string" && expiresAt.trim() !== "") {
    const expiresMs = Date.parse(expiresAt);
    if (Number.isFinite(expiresMs) && expiresMs <= now) return "invalid";
  }

  if (options.bypassCache) {
    // last_used_at is bookkeeping: a write lock held by another process must not fail
    // a check whose reads succeeded (the Live WS heartbeat would close a valid client).
    try {
      markApiKeyUsed(db, row.id, now);
    } catch {
      // retried on the next lookup: the throttle entry is only set after a write
    }
    return "valid";
  }

  evictIfNeeded(_keyValidationCache);
  _keyValidationCache.set(cacheKey, { timestamp: now });

  if (isRedisAuthCacheEnabled()) {
    // Update Redis cache for fast validation
    try {
      const { getRedisClient, isRedisConfigured } = await import("@/shared/utils/rateLimiter");
      if (isRedisConfigured()) {
        const redis = await getRedisClient();
        const redisKey = `auth:api_key:${hashedKey}`;
        await redis.set(
          redisKey,
          JSON.stringify({
            id: row.id,
            isBanned: parseIsBanned(row.is_banned),
            isActive: parseIsActive(row.is_active),
            expiresAt: row.expires_at,
            revokedAt: row.revoked_at,
          }),
          "EX",
          3600 // 1 hour cache
        );
      }
    } catch {
      // Redis cache update failures do not block successful SQLite validation.
    }
  }

  markApiKeyUsed(db, row.id, now);

  return "valid";
}

/** Stored key hash of a DB-backed parent key, or null when the row is gone. */
function launchParentKeyHash(parentKeyId: string): string | null {
  const db = getDbInstance() as ApiKeysDbLike;
  getPreparedStatements(db);
  const row = db.prepare<JsonRecord>("SELECT key_hash FROM api_keys WHERE id = ?").get(parentKeyId);
  const hash = row?.key_hash;
  return typeof hash === "string" && hash !== "" ? hash : null;
}

function configuredEnvApiKey(): string | null {
  return process.env.OMNIROUTE_API_KEY || process.env.ROUTER_API_KEY || null;
}

/** Same parent secret as at mint: a regenerated key or changed env key kills the session. */
function launchParentCredentialMatches(
  session: { parentCredentialHash: string | null },
  currentHash: string | null
): boolean {
  return Boolean(
    currentHash &&
    session.parentCredentialHash &&
    timingSafeCompare(currentHash, session.parentCredentialHash)
  );
}

/**
 * The anonymous launch posture: REQUIRE_API_KEY off and NO credential surface at all (no API
 * key, password, OIDC or INITIAL_PASSWORD), the same condition that opens `/v1/models` to
 * loopback (`hasNoCredentialSurface`, catalogRequest.ts). Re-checked on every use, so creating
 * a key or a password ends every anonymous session. Fails closed.
 */
export async function isLaunchAnonymousPostureOpen(): Promise<boolean> {
  if (isRequireApiKeyEnabled()) return false;
  if (process.env.INITIAL_PASSWORD) return false;
  try {
    if (getPresentableApiKeysCount() > 0) return false;
    const [{ getSettings }, { hasConfiguredOidc, hasConfiguredPassword }] = await Promise.all([
      import("./settings"),
      import("@/shared/utils/credentialSurface"),
    ]);
    const settings = (await getSettings()) as Record<string, unknown>;
    return !hasConfiguredPassword(settings) && !hasConfiguredOidc(settings);
  } catch {
    return false;
  }
}

/**
 * An `olx_` session is valid while the session itself is active AND its parent still is, with
 * the same secret it was minted from: a revoked, expired, banned, deleted or regenerated parent
 * key kills every session minted from it. An anonymous session (no parent) only lives in the
 * anonymous posture (isLaunchAnonymousPostureOpen). The session row is read on every call (no
 * cache), so a DELETE takes effect on the next request.
 */
async function validateLaunchSessionKey(
  key: string,
  options: ApiKeyLookupOptions
): Promise<boolean> {
  const session = resolveLaunchSessionToken(key);
  if (!session) return false;
  return (await resolveLaunchParent(session, options)) !== null;
}

/** The parent's stored key hash ("" marker for the env key / anonymous), or null if invalid. */
async function resolveLaunchParent(
  session: NonNullable<ReturnType<typeof resolveLaunchSessionToken>>,
  options: ApiKeyLookupOptions
): Promise<{ kind: "anonymous" } | { kind: "env" } | { kind: "key"; hash: string } | null> {
  if (session.parentKeyId === null) {
    return (await isLaunchAnonymousPostureOpen()) ? { kind: "anonymous" } : null;
  }
  if (session.parentKeyId === SYNTHETIC_ENV_API_KEY_ID) {
    const envKey = configuredEnvApiKey();
    const current = envKey ? launchParentCredentialFingerprint(envKey) : null;
    return launchParentCredentialMatches(session, current) ? { kind: "env" } : null;
  }
  const parentHash = launchParentKeyHash(session.parentKeyId);
  if (!launchParentCredentialMatches(session, parentHash)) return null;
  return (await validateApiKeyHash(parentHash as string, options)) === "valid"
    ? { kind: "key", hash: parentHash as string }
    : null;
}

async function getLaunchSessionKeyMetadata(
  key: string,
  options: ApiKeyLookupOptions
): Promise<ApiKeyMetadata | null> {
  const session = resolveLaunchSessionToken(key);
  if (!session) return null;
  const parentRef = await resolveLaunchParent(session, options);
  if (!parentRef) return null;
  let parent: ApiKeyMetadata | null;
  if (parentRef.kind === "anonymous") {
    parent = { ...syntheticEnvKeyMetadata(), id: LAUNCH_ANONYMOUS_API_KEY_ID, name: "Launch" };
  } else if (parentRef.kind === "env") {
    parent = syntheticEnvKeyMetadata();
  } else {
    parent = await getApiKeyMetadataByHash(parentRef.hash, options);
  }
  return parent ? launchSessionMetadata(parent, session) : null;
}

/**
 * Get API key metadata with caching for performance
 */
export async function getApiKeyMetadata(
  key: string | null | undefined,
  options: ApiKeyLookupOptions = {}
): Promise<ApiKeyMetadata | null> {
  if (!key || typeof key !== "string" || isSystemApiKeySecret(key)) return null;

  // persistent env-var key support (persistent passthrough keys) (#1350)
  if (isConfiguredEnvApiKey(key) || isSelfLoopBearer(key)) {
    return { ...syntheticEnvKeyMetadata(), ...selfLoopKeyOverrides(key) };
  }

  // `olx_` launch-session bearer: the parent key's metadata, narrowed (architecture 3.3).
  if (isLaunchSessionToken(key)) return getLaunchSessionKeyMetadata(key, options);

  return getApiKeyMetadataByHash(await hashKey(key), options);
}

/** Fresh policy for the exact key identity selected by an in-process binding. */
export function getRequiredApiKeyMetadata(key: string, apiKeyId: string) {
  if (
    !isSystemApiKeySecret(key) &&
    (isConfiguredEnvApiKey(key) || isSelfLoopBearer(key) || isLaunchSessionToken(key))
  ) {
    return getApiKeyMetadata(key, { bypassCache: true });
  }
  return getApiKeyMetadataByHash(opaqueTokenFingerprint(key), { bypassCache: true }, apiKeyId);
}

/**
 * Pass as the resolver of a required-key binding owned by a server feature.
 *
 * @public
 */
export async function resolveSystemApiKey(apiKeyId: string) {
  const db = getDbInstance() as ApiKeysDbLike;
  const row = getPreparedStatements(db).getKeyById.get(apiKeyId);
  if (row?.source !== SYSTEM_API_KEY_SOURCE) return null;
  const apiKey = decryptApiKeySecret(row.key);
  if (typeof apiKey !== "string" || !apiKey) return null;
  const apiKeyInfo = await getRequiredApiKeyMetadata(apiKey, apiKeyId);
  return apiKeyInfo?.id === apiKeyId ? { apiKey, apiKeyInfo } : null;
}

function syntheticEnvKeyMetadata(): ApiKeyMetadata {
  // ─── Env-key management-scope bypass ──────────────────────────────────
  // The deployment-time env key (`OMNIROUTE_API_KEY` / `ROUTER_API_KEY`)
  // is granted the "manage" scope unconditionally. This is intentional:
  //
  //   1. The env key never exists in the SQLite `api_keys` table, so the
  //      DB-backed scopes column does not apply. We synthesize the
  //      metadata record here.
  //   2. The operator who set the env var is presumed to be the deployment
  //      owner; rotating (or unsetting) the env var is the only way to
  //      rotate this privilege. There is no UI to change it.
  //   3. Management API access via the env key still passes through
  //      `requireManagementAuth` → `hasManageScope`, so policy decisions
  //      remain centralised in `src/server/authz/*`.
  //   4. Requests authenticated by the env key are tagged with
  //      `id: "env-key"` for downstream audit-log emitters, making it
  //      possible to distinguish env-key activity from user-created keys
  //      that happen to also hold "manage".
  //
  // DO NOT remove "manage" from this list — that would break the
  // deployment-time bootstrap path that operators rely on for headless
  // / CI / first-boot scenarios. If you need to disable env-key access,
  // unset the env var instead.
  return {
    id: SYNTHETIC_ENV_API_KEY_ID,
    name: "Environment Key",
    machineId: "server-env",
    modelAccessMode: "all",
    allowedModels: [],
    blockedModels: [],
    allowedCombos: [ALL_COMBOS_ACCESS_RULE],
    allowedConnections: [],
    preferredConnections: [],
    allowedQuotas: [],
    noLog: false,
    autoResolve: true,
    isActive: true,
    accessSchedule: null,
    rateLimits: null,
    maxRequestsPerDay: null,
    maxRequestsPerMinute: null,
    throttleDelayMs: null,
    maxSessions: 0,
    revokedAt: null,
    expiresAt: null,
    ipAllowlist: [],
    isBanned: false,
    keyHash: null,
    scopes: ["manage"],
    proxyId: null,
    allowedEndpoints: [],
    streamDefaultMode: "legacy",
    codexServiceMode: "inherit",
    cacheDefaultMode: "legacy",
    disableNonPublicModels: false,
    allowUsageCommand: false,
    usageLimitEnabled: false,
    dailyUsageLimitUsd: null,
    weeklyUsageLimitUsd: null,
    fiveHourUsageLimitUsd: null,
    chaosModeEnabled: false,
    compressionEnabled: true,
    compressionEngines: null,
    allowAutoCombos: true,
    allowCcDiscoveryAliases: true,
    catalogScope: "all",
    forcedModel: null,
  };
}

/** The metadata lookup behind getApiKeyMetadata, by stored key hash. */
async function getApiKeyMetadataByHash(
  hashedKey: string,
  options: ApiKeyLookupOptions = {},
  requiredKeyId?: string
): Promise<ApiKeyMetadata | null> {
  const now = Date.now();
  const cached = options.bypassCache ? undefined : _keyMetadataCache.get(hashedKey);
  if (cached && now - cached.timestamp < CACHE_TTL) {
    return cached.value;
  }

  const db = getDbInstance() as ApiKeysDbLike;
  const stmt = getPreparedStatements(db);
  const row = lookupByKeyHash(db, stmt.getKeyMetadata, hashedKey);

  if (!row) return null;
  const systemKey = row.source === SYSTEM_API_KEY_SOURCE;
  if (systemKey && (row.id !== requiredKeyId || parseStringList(row.scopes).length > 0))
    return null;

  const record = toRecord(row) as ApiKeyRow;
  const metadataId = typeof record.id === "string" ? record.id : "";
  const metadataName = typeof record.name === "string" ? record.name : "";
  const machineIdRaw = record.machine_id ?? record.machineId;
  const metadataMachineId = typeof machineIdRaw === "string" ? machineIdRaw : null;

  const rawMaxRPD = record.max_requests_per_day ?? record.maxRequestsPerDay;
  const rawMaxRPM = record.max_requests_per_minute ?? record.maxRequestsPerMinute;
  const rawThrottleDelayMs = record.throttle_delay_ms ?? (record as JsonRecord).throttleDelayMs;

  const rawMaxSessions = record.max_sessions ?? record.maxSessions;

  const rawAllowedModels = record.allowed_models ?? record.allowedModels;
  const metadata: ApiKeyMetadata = {
    id: metadataId,
    name: metadataName,
    machineId: metadataMachineId,
    modelAccessMode: parseModelAccessMode(
      record.model_access_mode ?? record.modelAccessMode,
      rawAllowedModels
    ),
    allowedModels: parseAllowedModels(rawAllowedModels),
    blockedModels: parseAllowedModels(record.blocked_models ?? record.blockedModels),
    allowedCombos: parseAllowedCombos(record.allowed_combos ?? record.allowedCombos),
    allowedConnections: parseAllowedConnections(
      record.allowed_connections ?? record.allowedConnections
    ),
    preferredConnections: parseAllowedConnections(
      record.preferred_connections ?? record.preferredConnections
    ),
    allowedQuotas: parseAllowedQuotas(
      (record as JsonRecord).allowed_quotas ?? (record as JsonRecord).allowedQuotas
    ),
    noLog: parseNoLog(record.no_log ?? record.noLog),
    autoResolve: parseAutoResolve(record.auto_resolve ?? record.autoResolve),
    isActive: parseIsActive(record.is_active ?? record.isActive),
    accessSchedule: parseAccessSchedule(record.access_schedule ?? record.accessSchedule),
    rateLimits: parseRateLimits(record.rate_limits ?? (record as JsonRecord).rateLimits),
    maxRequestsPerDay: typeof rawMaxRPD === "number" && rawMaxRPD > 0 ? rawMaxRPD : null,
    maxRequestsPerMinute: typeof rawMaxRPM === "number" && rawMaxRPM > 0 ? rawMaxRPM : null,
    throttleDelayMs:
      typeof rawThrottleDelayMs === "number" && rawThrottleDelayMs > 0 ? rawThrottleDelayMs : null,
    // T08: max concurrent sessions; 0 = unlimited (default & backward-compatible)
    maxSessions: typeof rawMaxSessions === "number" && rawMaxSessions > 0 ? rawMaxSessions : 0,
    revokedAt: parseNullableTimestamp(record.revoked_at ?? (record as JsonRecord).revokedAt),
    expiresAt: parseNullableTimestamp(record.expires_at ?? (record as JsonRecord).expiresAt),
    ipAllowlist: parseStringList(record.ip_allowlist ?? (record as JsonRecord).ipAllowlist),
    scopes: parseStringList((record as JsonRecord).scopes),
    isBanned: parseIsBanned(record.is_banned ?? (record as JsonRecord).isBanned),
    keyHash: systemKey ? null : ((record.key_hash ?? record.keyHash) as string | null),
    proxyId:
      typeof record.proxy_id === "string" && record.proxy_id.trim() !== "" ? record.proxy_id : null,
    allowedEndpoints: parseStringList(
      (record as JsonRecord).allowed_endpoints ?? (record as JsonRecord).allowedEndpoints
    ),
    streamDefaultMode: parseStreamDefaultMode(
      (record as JsonRecord).stream_default_mode ?? (record as JsonRecord).streamDefaultMode
    ),
    codexServiceMode: parseApiKeyCodexServiceMode(
      record.codex_service_mode ?? record.codexServiceMode
    ),
    cacheDefaultMode: parseCacheDefaultMode(
      (record as JsonRecord).cache_default_mode ?? (record as JsonRecord).cacheDefaultMode
    ),
    disableNonPublicModels: parseDisableNonPublicModels(
      (record as JsonRecord).disable_non_public_models ??
        (record as JsonRecord).disableNonPublicModels
    ),
    allowUsageCommand: parseAllowUsageCommand(
      (record as JsonRecord).allow_usage_command ?? (record as JsonRecord).allowUsageCommand
    ),
    chaosModeEnabled: parseChaosModeEnabled(
      (record as JsonRecord).chaos_mode_enabled ?? (record as JsonRecord).chaosModeEnabled
    ),
    compressionEnabled: parseCompressionEnabled(
      (record as JsonRecord).compression_enabled ?? (record as JsonRecord).compressionEnabled
    ),
    compressionEngines: parseCompressionEngines(
      record.compression_engines ?? record.compressionEngines
    ),
    allowAutoCombos: parseAllowAutoCombos(
      (record as JsonRecord).allow_auto_combos ?? (record as JsonRecord).allowAutoCombos
    ),
    allowCcDiscoveryAliases: parseAllowCcDiscoveryAliases(
      (record as JsonRecord).allow_cc_discovery_aliases ??
        (record as JsonRecord).allowCcDiscoveryAliases
    ),
    catalogScope: parseCatalogScope(
      (record as JsonRecord).catalog_scope ?? (record as JsonRecord).catalogScope
    ),
    forcedModel: parseForcedModel(record.forced_model ?? record.forcedModel),
    ...parseApiKeyUsageLimitFields(record as JsonRecord),
  };

  if (!metadata.id) {
    return null;
  }

  setNoLog(metadata.id, metadata.noLog === true);

  // Cache the result
  if (!systemKey && !options.bypassCache) {
    evictIfNeeded(_keyMetadataCache);
    _keyMetadataCache.set(hashedKey, { value: metadata, timestamp: now });
  }

  return metadata;
}

async function getModelPolicyMetadata(key: string, requiredKeyId?: string) {
  if (!requiredKeyId) return getApiKeyMetadata(key);
  const metadata = await getRequiredApiKeyMetadata(key, requiredKeyId);
  return metadata?.id === requiredKeyId ? metadata : null;
}

const MODEL_ACCESS_LOOKUPS = {
  getCandidates: getModelPermissionCandidates,
  resolveAlias: resolveModelAlias,
  getPublishedTarget: getPublishedModelLookupTarget,
  findPublishedModel,
  isPublishedModelHidden,
  checkGroupAccess: checkKeyModelAccess,
  // A node whose prefix shadows a built-in provider is routed to that provider,
  // so its prefix form names a different model (cf. blockedModelForms, #12899).
  getProviderNodePrefix: (providerId: string) => {
    const prefix = getProviderNodePrefixSync(providerId);
    return prefix && !isReservedProviderPrefix(prefix) ? prefix : null;
  },
  isDeniedUnderCanonicalProvider,
};

/**
 * The isModelAllowedForKey decision from key metadata already loaded for the request
 * (no raw key, no cache): for callers that hold the admitted key's apiKeyInfo.
 */
export async function isModelAllowedForKeyInfo(
  keyInfo: Parameters<typeof evaluateModelAccess>[0],
  modelId: string | null | undefined
): Promise<boolean> {
  const id = modelId ? stripNoThinkingAlias(modelId) : null;
  if (!id) return false;
  return (await evaluateModelAccess(keyInfo, { modelId: id }, MODEL_ACCESS_LOOKUPS)).allowed;
}

/**
 * Whether the key's groups admit a model, apart from the key's own lists. A key whose groups
 * carry no model rule passes. Any evaluation failure denies.
 */
export async function isModelAllowedByKeyGroups(
  keyId: string | null | undefined,
  modelId: string | null | undefined,
  resolvedModelId?: string | null
): Promise<boolean> {
  if (!keyId) return true;
  const target = modelId ? stripNoThinkingAlias(modelId) : null;
  if (!target) return false;
  try {
    if (!keyHasGroupModelRules(keyId)) return true;
    const { allowed } = await evaluateModelAccess(
      { id: keyId, modelAccessMode: "all" },
      { modelId: target, resolvedModelId },
      MODEL_ACCESS_LOOKUPS
    );
    return allowed;
  } catch {
    return false;
  }
}

/**
 * Check if a model is allowed for a given API key
 * @param {string} key - The API key
 * @param {string} modelId - The model ID to check
 * @returns {boolean} - true if allowed, false if not
 */
export async function isModelAllowedForKey(
  key: string | null | undefined,
  modelId: string | null | undefined,
  resolvedModelId?: string | null,
  scopedKeyId?: string
): Promise<boolean> {
  return decideModelForKey(MODEL_ACCESS_LOOKUPS, key, modelId, resolvedModelId, scopedKeyId);
}

/**
 * An `isModelAllowedForKey` for one model listing (#24671): same decision, with the key's groups
 * read once instead of two to six times per model. Create one per listing, never keep it.
 */
export function createListingModelAccess(): typeof isModelAllowedForKey {
  const checkGroupAccess = createListingGroupAccess();
  const lookups: ModelAccessLookups = {
    ...MODEL_ACCESS_LOOKUPS,
    checkGroupAccess,
    isDeniedUnderCanonicalProvider: (keyId, provider, modelId) =>
      isDeniedUnderCanonicalProvider(keyId, provider, modelId, checkGroupAccess),
  };
  return (key, modelId, resolvedModelId, scopedKeyId) =>
    decideModelForKey(lookups, key, modelId, resolvedModelId, scopedKeyId);
}

async function decideModelForKey(
  lookups: ModelAccessLookups,
  key: string | null | undefined,
  modelId: string | null | undefined,
  resolvedModelId?: string | null,
  scopedKeyId?: string
): Promise<boolean> {
  // If no key provided, allow (request may be using different auth method like JWT)
  // If no modelId provided, deny (invalid request)
  if (!key) return true;
  if (!modelId) return false;
  // `no-think/<provider>/<model>` is stripped before the chat handler's key check, so
  // judge it as the real model. The catalog then lists exactly the variants that dispatch.
  modelId = stripNoThinkingAlias(modelId);
  if (!modelId) return false;

  const requiredKeyId = scopedKeyId ?? getRequiredApiKeyId();
  // Create cache key
  const cacheKey = resolvedModelId
    ? JSON.stringify([key, modelId, resolvedModelId])
    : `${key}:${modelId}`;
  const now = Date.now();
  const catalogGeneration = getModelCatalogCacheVersion();
  const cacheable =
    !requiredKeyId &&
    !isPotentialUnprefixedClaudeCodeModel(modelId) &&
    !(typeof resolvedModelId === "string" && isPotentialUnprefixedClaudeCodeModel(resolvedModelId));

  // Check permission cache
  const cached = getCachedModelPermission(cacheKey, now, catalogGeneration);
  if (cacheable && cached !== undefined) {
    return cached;
  }

  const metadata = await getModelPolicyMetadata(key, requiredKeyId);
  if (!metadata) return false;

  const decision = await evaluateModelAccess(metadata, { modelId, resolvedModelId }, lookups);

  // Preserve the cache boundary: early block/publication denials were never cached.
  if (cacheable && decision.reason === "permissions") {
    evictModelPermissionCache();
    setCachedModelPermission(cacheKey, decision.allowed, now, catalogGeneration);
  }

  return decision.allowed;
}

/**
 * Clear prepared statements cache (called on database reset/restore)
 * Prepared statements are bound to a specific database connection,
 * so they must be cleared when the connection is reset.
 */
function clearPreparedStatementCache() {
  _stmtGetAllKeys = null;
  _stmtGetKeyById = null;
  _stmtValidateKey = null;
  _stmtGetKeyMetadata = null;
  _stmtInsertKey = null;
  _stmtDeleteKey = null;
  _schemaChecked = false; // Also reset schema check for new connection
}

/**
 * Clear all caches (exported for testing/debugging)
 */
export function clearApiKeyCaches() {
  invalidateCaches();
}

/**
 * Reset all cached state for database connection reset/restore.
 * Called by backup.ts when the database is restored.
 */
export function resetApiKeyState() {
  clearPreparedStatementCache();
  clearApiKeyCaches();
}

registerDbStateResetter(resetApiKeyState);

registerRequiredApiKeyMetadataFn((apiKey, apiKeyId) => getRequiredApiKeyMetadata(apiKey, apiKeyId));
