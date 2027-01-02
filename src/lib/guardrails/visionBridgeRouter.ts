/**
 * Vision Bridge Auto-Router
 * Automatically selects the fastest vision-capable model from available models.
 */

import { getResolvedModelCapabilities } from "@/lib/modelCapabilities";
import { getActiveSyncedCatalog } from "@/lib/db/models/activeSyncedCatalog";
import { PROVIDER_MODELS } from "@omniroute/open-sse/config/providerModels";
import { getRegisteredProviderEffortBaseModelId } from "@omniroute/open-sse/utils/registeredEffortVariants.ts";
import {
  hasStoredConnection,
  hasUsableCredentialsForModel,
  getUsableConnectionsForModel,
  isBlockedNoAuthProvider,
  isUnavailableLocalCliProvider,
} from "./visionBridgeCredentials";
import {
  isVisionBridgeForcedModel,
  VISION_BRIDGE_DEFAULTS,
} from "@/shared/constants/visionBridgeDefaults";
import { resolveProviderId } from "@/shared/constants/providers";
import { getBinaryGatedLocalCliProviderIds } from "@/shared/services/localCliAvailability";
import { describersAfter, pickPreferredDescribers } from "./visionBridgeDescribers";
import {
  isModelLocked,
  getAllModelLockouts,
} from "@omniroute/open-sse/services/accountFallback.ts";

export interface VisionModelCandidate {
  modelId: string;
  fullName: string; // provider/model format
  priority: number; // lower = better (local models first)
  averageLatencyMs: number;
  lastUsedAt: number;
  successRate: number;
  /** Offered for a caption because `PREFERRED_IMAGE_DESCRIBERS` lists it. */
  preferred: boolean;
  /** Place in that list, cheapest first; -1 for a model outside it. */
  position: number;
  /** A preferred model whose last two calls failed. */
  failing: boolean;
  /** False for a provider that needs no account and that the operator never connected. */
  connected: boolean;
  /** Connected, or its local program is installed here. The others come last. */
  ready: boolean;
}

export interface LatencyRecord {
  modelId: string;
  latencyMs: number;
  timestamp: number;
  success: boolean;
  /** The provider refused the image itself, so the failure says nothing about the model. */
  imageRefused?: boolean;
  /** Set when only some accounts could take the call: it counts for the keys of this scope alone. */
  accountScope?: string;
}

export interface VisionBridgeRouterConfig {
  /** Fixed model to use (overrides auto-routing) */
  fixedModel?: string;
  /** Maximum number of fallback attempts */
  maxFallbackAttempts: number;
  /** Cache TTL for selection decisions (ms) */
  selectionCacheTtlMs: number;
  /**
   * Cache TTL for a "no usable candidate" outcome (ms). `0` disables the
   * negative cache and restores the pre-#14161 behaviour of rescanning the
   * whole catalog on every call.
   */
  noCandidateCacheTtlMs: number;
  /** Minimum number of latency samples before trusting average */
  minLatencySamples: number;
  /** Models to exclude from auto-routing */
  excludedModels: string[];
  /**
   * Partition of the selection caches for an API-key-scoped pick (the key's
   * id + policy). A scoped pick must never be served from, or leak into, the
   * unscoped cache, and its cached member is re-validated against the scoped
   * `hasUsableCredentials` before reuse.
   */
  cacheScope?: string;
  /**
   * `"describe"` writes a short caption, so the providers in `PREFERRED_IMAGE_DESCRIBERS` offer
   * only those models. Left unset for a reroute, where the model answers the whole request.
   */
  purpose?: "describe";
}

/**
 * `OMNIROUTE_VISION_BRIDGE_NEGATIVE_CACHE_MS` overrides how long a
 * "no usable candidate" outcome is remembered. Invalid or negative values
 * fall back to the default; `0` disables the negative cache entirely.
 */
function readNoCandidateCacheTtlMs(): number {
  const raw = process.env.OMNIROUTE_VISION_BRIDGE_NEGATIVE_CACHE_MS;
  if (raw == null || raw.trim() === "") return 30_000;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return 30_000;
  return Math.floor(parsed);
}

const DEFAULT_ROUTER_CONFIG: VisionBridgeRouterConfig = {
  maxFallbackAttempts: 3,
  selectionCacheTtlMs: 60_000, // 1 minute
  noCandidateCacheTtlMs: readNoCandidateCacheTtlMs(),
  minLatencySamples: 5,
  excludedModels: [],
};

// In-memory latency tracker (would be Redis in production)
const latencyStore = new Map<string, LatencyRecord[]>();
type SelectionEntry = { modelId: string; expiresAt: number };
type SelectionFlight = { deps: VisionBridgeRouterDeps; result: Promise<string | null> };
let selectionCache = new Map<string, SelectionEntry>();
/**
 * Keys that recently resolved to "no vision-capable model has usable
 * credentials". `getVisionCapableModels` walks every provider in
 * PROVIDER_MODELS and issues a credential lookup per candidate, so without
 * this an install with images and no usable describer repeats that scan on
 * the request path for every image of every request.
 */
let noCandidateCache = new Map<string, number>();
let pendingSelections = new Map<string, Set<SelectionFlight>>();

function sameSelectionChecks(a: VisionBridgeRouterDeps, b: VisionBridgeRouterDeps): boolean {
  return (
    a.hasUsableCredentials === b.hasUsableCredentials &&
    a.getActiveSyncedCatalog === b.getActiveSyncedCatalog &&
    a.isModelLocked === b.isModelLocked &&
    a.isBlockedNoAuthProvider === b.isBlockedNoAuthProvider &&
    a.isUnavailableLocalCliProvider === b.isUnavailableLocalCliProvider
  );
}

/**
 * Record a latency measurement for a model.
 */
export function recordLatency(
  modelId: string,
  latencyMs: number,
  success: boolean,
  { imageRefused = false, accountScope }: Pick<LatencyRecord, "imageRefused" | "accountScope"> = {}
): void {
  const records = latencyStore.get(modelId) || [];
  records.push({
    modelId,
    latencyMs,
    timestamp: Date.now(),
    success,
    imageRefused,
    accountScope,
  });

  // Keep only last 100 records per model
  if (records.length > 100) {
    records.splice(0, records.length - 100);
  }

  latencyStore.set(modelId, records);
}

/**
 * The calls that tell this caller something about the model. What happens on the accounts of one
 * key says nothing to the others: its failures would send their images to a dearer model, and its
 * successes would hide the failures they see.
 */
function callsSeenBy(modelId: string, scope: string | undefined): LatencyRecord[] {
  const records = latencyStore.get(modelId) || [];
  return records.filter((r) => !r.accountScope || r.accountScope === scope);
}

/**
 * Calculate average latency for a model, considering only recent records.
 */
function calculateAverageLatency(
  modelId: string,
  scope: string | undefined,
  windowMs: number = 300_000
): number {
  const records = callsSeenBy(modelId, scope);
  const cutoff = Date.now() - windowMs;
  const recentRecords = records.filter((r) => r.timestamp > cutoff && r.success);

  if (recentRecords.length === 0) {
    return Infinity; // No data = assume slow
  }

  const sum = recentRecords.reduce((acc, r) => acc + r.latencyMs, 0);
  return sum / recentRecords.length;
}

/**
 * Calculate success rate for a model.
 */
function calculateSuccessRate(modelId: string, scope: string | undefined): number {
  const records = callsSeenBy(modelId, scope);
  if (records.length === 0) return 1.0; // No data = assume good

  const recentRecords = records.slice(-50); // Last 50 attempts
  const successes = recentRecords.filter((r) => r.success).length;
  return successes / recentRecords.length;
}

/**
 * True when the model's last two calls failed, both in the last five minutes. Refused images do not
 * count: two broken ones from one client would move the images of everyone else.
 */
function keepsFailing(
  modelId: string,
  scope: string | undefined,
  windowMs: number = 300_000
): boolean {
  const cutoff = Date.now() - windowMs;
  const calls = callsSeenBy(modelId, scope).filter((r) => !r.imageRefused);
  const lastTwo = calls.slice(-2);
  return lastTwo.length === 2 && lastTwo.every((r) => !r.success && r.timestamp > cutoff);
}

/**
 * Injectable dependencies for the router's credential-usability check.
 * Defaults to the real `hasUsableCredentialsForModel` (DB-backed). Tests can
 * inject a pure stub here instead of mocking the `@/lib/db/providers` module
 * boundary — this project's Node native test runner (`node:test`) has no
 * supported ESM module-mocking mechanism, so DI is the only way to exercise
 * the credential-exclusion branch under `npm run test:unit`.
 */
export interface VisionBridgeRouterDeps {
  hasUsableCredentials?: (model: string) => Promise<boolean | null>;
  getActiveSyncedCatalog?: (provider: string) => Promise<VisionModelCatalog>;
  /**
   * (#12111) Per-connection model-lockout check, defaulting to the real
   * `accountFallback.isModelLocked`. Injectable for the same reason as
   * `hasUsableCredentials`: `node:test` has no supported ESM module-mocking.
   */
  isModelLocked?: (provider: string, connectionId: string, model: string) => boolean;
  /**
   * Blocked no-auth provider check, defaulting to
   * `isBlockedNoAuthProvider`. Injectable for the same reason as
   * `hasUsableCredentials`: `node:test` has no supported ESM module-mocking.
   */
  isBlockedNoAuthProvider?: (provider: string) => Promise<boolean>;
  /**
   * Host-availability check for binary-gated local-CLI providers (`zcode`,
   * `auggie`), defaulting to `isUnavailableLocalCliProvider`. Injectable for
   * deterministic unit tests.
   */
  isUnavailableLocalCliProvider?: (provider: string) => boolean;
}

export interface VisionModelCatalog {
  authoritative: boolean;
  models: Array<{ id: string }>;
}

type CatalogAwareRegistryModel = {
  id: string;
  liveCatalogIds?: readonly string[];
};

async function readActiveCatalog(
  providerAlias: string,
  deps: VisionBridgeRouterDeps
): Promise<VisionModelCatalog> {
  const readCatalog = deps.getActiveSyncedCatalog ?? getActiveSyncedCatalog;
  try {
    return await readCatalog(providerAlias);
  } catch {
    return { authoritative: false, models: [] };
  }
}

function createCatalogModelPredicate(
  providerAlias: string,
  catalog: VisionModelCatalog
): (model: CatalogAwareRegistryModel) => boolean {
  if (!catalog.authoritative) return () => true;

  const liveIds = new Set(catalog.models.map((entry) => entry.id));
  return (model) => {
    if (liveIds.has(model.id) || model.liveCatalogIds?.some((id) => liveIds.has(id))) {
      return true;
    }

    const effortBaseModelId = getRegisteredProviderEffortBaseModelId(providerAlias, model.id);
    return effortBaseModelId !== null && liveIds.has(effortBaseModelId);
  };
}

/**
 * connectionIds worth probing for a `(providerAlias, modelId)` lockout check:
 * the provider's DB-known usable connections, plus any connectionId that
 * already has an active lockout entry for this provider (#12111) — a 404
 * lock (`accountFallback.lockModel`) can target a connectionId the DB-backed
 * lookup does not surface (e.g. it predates a reconnect, or the credential
 * check path a caller injected does not go through the same DB rows), and
 * missing it would silently fail the exclusion open.
 */
function collectLockoutConnectionIds(providerAlias: string): string[] {
  const canonicalProvider = resolveProviderId(providerAlias);
  return getAllModelLockouts()
    .filter((entry) => entry.provider === canonicalProvider)
    .map((entry) => entry.connectionId);
}

/**
 * (#12111) True unless `modelId` is locked (a post-404 model lockout, see
 * `accountFallback.lockModel`) on every connection that could actually serve
 * it. `isModelLocked` is scoped per provider+connection+model, so a single
 * locked connection must not exclude a model that's still reachable through
 * another connection on the same provider — mirrors
 * `isConnectionEligibleForModel` in
 * open-sse/services/autoCombo/resilienceCandidateFilter.ts. Fails open (never
 * excludes) when nothing is known about the provider's connections, matching
 * `hasUsableCredentialsForModel`'s existing fail-open contract — this check
 * only narrows an already-credentialed candidate, it never widens the pool.
 */
async function isModelUsableGivenLockouts(
  providerAlias: string,
  modelId: string,
  deps: VisionBridgeRouterDeps
): Promise<boolean> {
  const checkLocked = deps.isModelLocked ?? isModelLocked;
  const dbConnections = await getUsableConnectionsForModel(`${providerAlias}/${modelId}`);
  if (dbConnections === null) return true; // indeterminate credential store — fail open

  const candidateIds = new Set(dbConnections.map((conn) => conn.id));
  for (const id of collectLockoutConnectionIds(providerAlias)) candidateIds.add(id);
  if (candidateIds.size === 0) return true; // nothing known about this provider's connections

  for (const id of candidateIds) {
    if (!checkLocked(providerAlias, id, modelId)) return true;
  }
  return false;
}

/**
 * A fixed model is selectable unless its credential check is a confirmed `false`
 * or every known connection for it is locked out (a model-scoped 400 or a 404 lock).
 * A bare id without a provider prefix has no lockout scope, so only the credential
 * check applies.
 */
async function isFixedModelSelectable(
  fixedModel: string,
  usable: boolean | null,
  deps: VisionBridgeRouterDeps
): Promise<boolean> {
  if (usable === false) return false;
  const separator = fixedModel.indexOf("/");
  if (separator < 1) return true;
  return isModelUsableGivenLockouts(
    fixedModel.slice(0, separator),
    fixedModel.slice(separator + 1),
    deps
  );
}

async function cachedModelRemainsAvailable(
  fullModelId: string,
  deps: VisionBridgeRouterDeps
): Promise<boolean> {
  const separator = fullModelId.indexOf("/");
  if (separator < 1) return false;

  const providerAlias = fullModelId.slice(0, separator);
  const modelId = fullModelId.slice(separator + 1);
  const registryModel = PROVIDER_MODELS[providerAlias]?.find((model) => model.id === modelId);
  if (!registryModel) return false;

  // A pick cached before the operator blocked the provider must not keep
  // serving it for the cache TTL: dispatch refuses a blocked no-auth provider
  // outright, and getUsableConnectionsForModel's definitive empty set for one
  // reads as "nothing known — usable" to the lockout check below. So
  // revalidate blocked status here, mirroring the fresh-scan skip in
  // getVisionCapableModels.
  const isBlockedNoAuth = deps.isBlockedNoAuthProvider ?? isBlockedNoAuthProvider;
  if (await isBlockedNoAuth(providerAlias)) return false;

  const isUnavailableLocalCli = deps.isUnavailableLocalCliProvider ?? isUnavailableLocalCliProvider;
  if (isUnavailableLocalCli(providerAlias)) return false;

  if (!(await isModelUsableGivenLockouts(providerAlias, modelId, deps))) return false;

  const catalog = await readActiveCatalog(providerAlias, deps);
  return createCatalogModelPredicate(providerAlias, catalog)(registryModel);
}

/** Callers skip a provider whose program is missing first, so a true here means it is installed. */
function runsLocalProgram(providerAlias: string): boolean {
  return getBinaryGatedLocalCliProviderIds().includes(resolveProviderId(providerAlias));
}

/**
 * Get all vision-capable models from the registry that also have a usable
 * active connection on this instance.
 *
 * Without this credential check, a model with no working connection (e.g. the
 * default `VISION_BRIDGE_DEFAULTS.model` on an instance with no `openai`
 * provider connected) could win selection, fail the describe call, and leave
 * the guardrail's describe-failure fallback to forward the raw image to a
 * non-vision backend, which rejects it with an opaque upstream error.
 */
async function getVisionCapableModels(
  deps: VisionBridgeRouterDeps,
  { purpose, cacheScope }: Pick<VisionBridgeRouterConfig, "purpose" | "cacheScope">
): Promise<VisionModelCandidate[]> {
  const checkCreds = deps.hasUsableCredentials ?? hasUsableCredentialsForModel;
  const isBlockedNoAuth = deps.isBlockedNoAuthProvider ?? isBlockedNoAuthProvider;
  const isUnavailableLocalCli = deps.isUnavailableLocalCliProvider ?? isUnavailableLocalCliProvider;
  let describerConnected = false;
  const candidatesByProvider = await Promise.all(
    Object.entries(PROVIDER_MODELS).map(async ([providerAlias, models]) => {
      if (!Array.isArray(models)) return [];
      // Dispatch refuses a blocked no-auth provider before any credential
      // path, so it can never serve the describe call. Skip it before the
      // per-model fan-out — no credential lookups, no candidates.
      if (await isBlockedNoAuth(providerAlias)) return [];
      // Skip binary-gated local-CLI providers (e.g. zcode/auggie) when their
      // binary/runtime is not installed on this host (#18753, #25171).
      if (isUnavailableLocalCli(providerAlias)) return [];
      const visionModels = models.filter((model) => {
        if (!model?.id) return false;
        const fullModelId = `${providerAlias}/${model.id}`;
        return (
          getResolvedModelCapabilities(fullModelId).supportsVision === true &&
          !isVisionBridgeForcedModel(fullModelId)
        );
      });
      if (visionModels.length === 0) return [];

      const credentialedModels = (
        await Promise.all(
          visionModels.map(async (model) =>
            (await checkCreds(`${providerAlias}/${model.id}`)) === false ? null : model
          )
        )
      ).filter((model): model is (typeof visionModels)[number] => model !== null);
      if (credentialedModels.length === 0) return [];

      const catalog = await readActiveCatalog(providerAlias, deps);
      const availableModels = credentialedModels.filter(
        createCatalogModelPredicate(providerAlias, catalog)
      );

      // An API key or account without any preferred describer keeps the models it has.
      const describers =
        purpose === "describe" ? pickPreferredDescribers(providerAlias, availableModels) : [];
      const preferred = describers.length > 0;
      describerConnected ||= preferred;

      // (#12111) A healthy provider connection does not mean every model on
      // it is servable: chatCore.ts locks one specific model for 120s on a
      // 404 while leaving the connection active, so the credential check
      // above never sees it. Drop only the models locked on every usable
      // connection for this provider.
      const usableModels = (
        await Promise.all(
          (preferred ? describers : availableModels).map(async (model) =>
            (await isModelUsableGivenLockouts(providerAlias, model.id, deps)) ? model : null
          )
        )
      ).filter((model): model is (typeof availableModels)[number] => model !== null);
      if (usableModels.length === 0) return [];

      const connected = await hasStoredConnection(providerAlias);
      const ready = connected || runsLocalProgram(providerAlias);

      return usableModels.map((model): VisionModelCandidate => {
        const fullModelId = `${providerAlias}/${model.id}`;

        let priority = 100;
        if (providerAlias === "openai" || providerAlias === "anthropic") {
          priority = 50;
        } else if (providerAlias === "vertex" || providerAlias === "gemini") {
          priority = 55;
        } else if (providerAlias.startsWith("opencode-")) {
          priority = 95;
        } else {
          priority = 75;
        }

        return {
          modelId: model.id,
          fullName: fullModelId,
          priority,
          averageLatencyMs: calculateAverageLatency(fullModelId, cacheScope),
          lastUsedAt: 0,
          successRate: calculateSuccessRate(fullModelId, cacheScope),
          preferred,
          position: describers.indexOf(model),
          failing: preferred && keepsFailing(fullModelId, cacheScope),
          connected,
          ready,
        };
      });
    })
  );

  // With a preferred describer's provider connected, the image stays with the providers the
  // operator set up, also while that provider cannot take the call.
  const candidates = candidatesByProvider.flat();
  return describerConnected ? candidates.filter((candidate) => candidate.connected) : candidates;
}

/**
 * Lower is better: the priority decides, then the latency.
 *
 * Preferred describers go by their place in the list instead, so a dearer one that answered faster
 * never takes over. The list is short, so a failing one is not dropped: it waits behind Gemini and
 * Vertex, ahead of everyone else, and gets its place back within five minutes.
 */
function scoreOf(c: VisionModelCandidate): number {
  if (c.preferred) return (c.failing ? 70 : c.priority) * 1000 + c.position;
  // Above any score a ready provider can get: nobody set this one up, so it may not work at all.
  const last = c.ready ? 0 : 1_000_000;
  return last + c.priority * 1000 + (c.averageLatencyMs === Infinity ? 10000 : c.averageLatencyMs);
}

/**
 * Select the best vision model based on latency, priority, and success rate.
 */
function selectBestModel(
  candidates: VisionModelCandidate[],
  config: VisionBridgeRouterConfig
): VisionModelCandidate | null {
  const filtered = candidates.filter((c) => {
    // Exclude explicitly excluded models
    if (config.excludedModels.includes(c.fullName)) return false;
    if (config.excludedModels.includes(c.modelId)) return false;

    // Exclude models with poor success rate (< 50%)
    if (!c.preferred && c.successRate < 0.5) return false;

    return true;
  });

  if (filtered.length === 0) return null;

  filtered.sort((a, b) => scoreOf(a) - scoreOf(b));

  return filtered[0];
}

/**
 * (#12237) `auto` / `auto/*` ids are VIRTUAL combos: there is no provider
 * row for "auto", so the credential check always reports `false` for them.
 * Member-level credentials are enforced downstream when the combo
 * dispatches (mirrors the reroute guard in visionBridge.ts), so a virtual
 * combo must not be discarded by the #8430 short-circuit — otherwise the
 * combo silently falls through to auto-selection and never rotates. It is
 * still subject to the pool check in `getBestVisionModel`: when the ENTIRE
 * vision pool is unusable there is nothing the combo could dispatch to, and
 * returning the combo id would let a raw image reach a text-only backend
 * (#8430).
 *
 * Returns the combo id when `fixedModel` is virtual, `undefined` otherwise.
 */
function resolveVirtualCombo(fixedModel: string | undefined): string | undefined {
  return fixedModel === "auto" || fixedModel?.startsWith("auto/") ? fixedModel : undefined;
}

/**
 * Resolve a live selection-cache entry for `cacheKey`.
 *
 * Returns the id to hand back: the cached member for a concrete target, or
 * `virtualCombo` once the cached member proves it still has usable
 * credentials (the cache never re-validates credentials, and the caller
 * exempts virtual combos from that check). A missing or expired entry yields
 * `null`; an entry whose member is no longer available or usable is dropped
 * so the pool is rescanned.
 */
async function resolveCachedSelection(
  cacheKey: string,
  virtualCombo: string | undefined,
  deps: VisionBridgeRouterDeps,
  scoped = false,
  cache = selectionCache
): Promise<string | null> {
  const cached = cache.get(cacheKey);
  if (!cached || cached.expiresAt <= Date.now()) return null;

  if (await cachedModelRemainsAvailable(cached.modelId, deps)) {
    const checkCreds = deps.hasUsableCredentials ?? hasUsableCredentialsForModel;
    if (!virtualCombo && !scoped) return cached.modelId;
    if ((await checkCreds(cached.modelId)) !== false) return virtualCombo ?? cached.modelId;
  }
  if (cache.get(cacheKey) === cached) cache.delete(cacheKey);
  return null;
}

function getVisionSelectionCacheKey(config: VisionBridgeRouterConfig): string {
  // Check selection cache — key includes excluded models to prevent cache pollution
  // across different configurations
  const baseCacheKey =
    config.excludedModels.length > 0
      ? `excl:${[...config.excludedModels].sort().join(",")}`
      : "default";
  const purposeKey = config.purpose ? `${config.purpose}|${baseCacheKey}` : baseCacheKey;
  return config.cacheScope ? `scope:${config.cacheScope}|${purposeKey}` : purposeKey;
}

function hasRecentNoCandidate(cacheKey: string, negative: Map<string, number>): boolean {
  // A recent scan already proved nothing here is usable. Re-running it costs a
  // full PROVIDER_MODELS walk plus a credential lookup per candidate, all on
  // the request path, and it cannot succeed until credentials or provider
  // blocks change.
  const noCandidateUntil = negative.get(cacheKey);
  if (noCandidateUntil === undefined) return false;
  if (noCandidateUntil > Date.now()) return true;
  negative.delete(cacheKey);
  return false;
}

function getVisionSelectionFlightKey(config: VisionBridgeRouterConfig): string | null {
  // A zero negative TTL explicitly asks to rescan on every call.
  const numbers = [
    config.noCandidateCacheTtlMs,
    config.selectionCacheTtlMs,
    config.minLatencySamples,
    config.maxFallbackAttempts,
  ];
  if (config.noCandidateCacheTtlMs === 0 || !numbers.every(Number.isFinite)) return null;
  return JSON.stringify([
    config.cacheScope ?? null,
    config.purpose ?? null,
    config.fixedModel ?? null,
    [...config.excludedModels].sort(),
    ...numbers,
  ]);
}

function joinOrStartVisionSelection(
  flights: Map<string, Set<SelectionFlight>>,
  key: string,
  deps: VisionBridgeRouterDeps,
  scan: () => Promise<string | null>
): { flight: SelectionFlight; release?: () => void } {
  let group = flights.get(key);
  const existing = group && [...group].find((flight) => sameSelectionChecks(flight.deps, deps));
  if (existing) return { flight: existing };

  if (!group) flights.set(key, (group = new Set()));
  const flight = { deps, result: Promise.resolve().then(scan) };
  group.add(flight);
  return {
    flight,
    release: () => {
      group.delete(flight);
      if (group.size === 0) flights.delete(key);
    },
  };
}

function getVisionSelectionCredentialCheck(
  deps: VisionBridgeRouterDeps
): NonNullable<VisionBridgeRouterDeps["hasUsableCredentials"]> {
  return deps.hasUsableCredentials ?? hasUsableCredentialsForModel;
}

function finishVisionSelection(
  member: string | null,
  virtualCombo: string | undefined,
  flights: Map<string, Set<SelectionFlight>>,
  config: Partial<VisionBridgeRouterConfig>,
  deps: VisionBridgeRouterDeps,
  onNoMember?: () => Promise<string | null>
): string | null | Promise<string | null> {
  if (flights !== pendingSelections) return getBestVisionModel(config, deps);
  if (member !== null) return virtualCombo ?? member;
  return onNoMember ? onNoMember() : null;
}

/**
 * Get the best vision model for image description.
 * Respects fixed model override if configured, but validates it has usable
 * credentials before short-circuiting — a fixedModel that is confirmed
 * unreachable on this instance falls through to auto-selection.
 * Returns `null` when no vision-capable candidate has usable credentials.
 */
export async function getBestVisionModel(
  config: Partial<VisionBridgeRouterConfig> = {},
  deps: VisionBridgeRouterDeps = {}
): Promise<string | null> {
  const fullConfig = { ...DEFAULT_ROUTER_CONFIG, ...config };
  fullConfig.excludedModels = [...fullConfig.excludedModels];
  deps = {
    hasUsableCredentials: deps.hasUsableCredentials,
    getActiveSyncedCatalog: deps.getActiveSyncedCatalog,
    isModelLocked: deps.isModelLocked,
    isBlockedNoAuthProvider: deps.isBlockedNoAuthProvider,
    isUnavailableLocalCliProvider: deps.isUnavailableLocalCliProvider,
  };
  const positive = selectionCache;
  const negative = noCandidateCache;
  const flights = pendingSelections;
  const virtualCombo = resolveVirtualCombo(fullConfig.fixedModel);

  // If fixed model is configured, validate it has usable credentials first.
  // (#8430) An unreachable fixedModel (e.g. the default `VISION_BRIDGE_DEFAULTS.model`
  // on an instance with no OpenAI connection/key) must not short-circuit the
  // credential check — fall through to auto-selection instead.
  // (#12237) A virtual combo is exempt here and goes through the pool
  // selection below instead; see `resolveVirtualCombo`.
  if (fullConfig.fixedModel && !virtualCombo) {
    const checkCreds = getVisionSelectionCredentialCheck(deps);
    const usable = await checkCreds(fullConfig.fixedModel);
    // Only skip credential validation when the check is indeterminate (null).
    // A confirmed `false` means fall through to auto-selection.
    if (await isFixedModelSelectable(fullConfig.fixedModel, usable, deps)) {
      return finishVisionSelection(fullConfig.fixedModel, undefined, flights, config, deps);
    }
  }

  const cacheKey = getVisionSelectionCacheKey(fullConfig);
  const cachedPick = await resolveCachedSelection(
    cacheKey,
    virtualCombo,
    deps,
    Boolean(fullConfig.cacheScope),
    positive
  );
  if (flights !== pendingSelections) return getBestVisionModel(config, deps);
  if (cachedPick) return cachedPick;

  if (hasRecentNoCandidate(cacheKey, negative)) return null;

  // Return the concrete member of a virtual combo so a follower rechecks exactly
  // its own choice even if a different flight finishes under the same cache key.
  const scan = () => selectAndCacheVisionModel(fullConfig, deps, cacheKey, positive, negative);
  const finish = async (result: Promise<string | null>): Promise<string | null> => {
    const member = await result;
    return finishVisionSelection(member, virtualCombo, flights, config, deps);
  };

  const key = getVisionSelectionFlightKey(fullConfig);
  if (key === null) return finish(scan());
  const { flight, release } = joinOrStartVisionSelection(flights, key, deps, scan);
  if (release) {
    try {
      return await finish(flight.result);
    } finally {
      release();
    }
  }

  const shared = await flight.result;
  if (flights !== pendingSelections) return getBestVisionModel(config, deps);
  if (shared === null) return null;
  // A follower never inherits a permission to a model solely from the leader.
  const check = getVisionSelectionCredentialCheck(deps);
  const available = await cachedModelRemainsAvailable(shared, deps);
  const permitted = available && (await check(shared)) !== false;
  return finishVisionSelection(permitted ? shared : null, virtualCombo, flights, config, deps, () =>
    finish(scan())
  );
}

async function selectAndCacheVisionModel(
  config: VisionBridgeRouterConfig,
  deps: VisionBridgeRouterDeps,
  cacheKey: string,
  positive: Map<string, SelectionEntry>,
  negative: Map<string, number>
): Promise<string | null> {
  // Get all vision-capable candidates
  const candidates = await getVisionCapableModels(deps, config);

  // Select best model
  const best = selectBestModel(candidates, config);

  if (!best) {
    // No vision-capable candidate has usable credentials on this instance
    if (config.noCandidateCacheTtlMs > 0) {
      negative.set(cacheKey, Date.now() + config.noCandidateCacheTtlMs);
    }
    return null;
  }

  // A usable candidate appeared, so any remembered failure is stale.
  negative.delete(cacheKey);

  // Cache the selection
  positive.set(cacheKey, {
    modelId: best.fullName,
    expiresAt: Date.now() + config.selectionCacheTtlMs,
  });

  return best.fullName;
}

/**
 * Get fallback models for retry logic.
 */
export async function getFallbackModels(
  excludeModel: string,
  config: Partial<VisionBridgeRouterConfig> = {},
  deps: VisionBridgeRouterDeps = {}
): Promise<string[]> {
  const fullConfig = { ...DEFAULT_ROUTER_CONFIG, ...config };
  const all = await getVisionCapableModels(deps, fullConfig);
  const listed = fullConfig.purpose === "describe" ? describersAfter(excludeModel, all) : null;

  const filtered = (listed ?? all).filter(
    (c) =>
      c.fullName !== excludeModel &&
      !fullConfig.excludedModels.includes(c.fullName) &&
      (c.preferred || c.successRate >= 0.5)
  );

  if (!listed) {
    // The default goes first: it answers without reasoning, while the flagships reason first and
    // can spend the describe call's short token limit before writing. The rest sort by score.
    const rank = (c: VisionModelCandidate) => (c.fullName === VISION_BRIDGE_DEFAULTS.model ? 0 : 1);
    filtered.sort((a, b) => rank(a) - rank(b) || scoreOf(a) - scoreOf(b));
  }

  return filtered.slice(0, fullConfig.maxFallbackAttempts - 1).map((c) => c.fullName);
}

/**
 * Clear the selection cache (e.g., after config change).
 */
export function clearSelectionCache(): void {
  // An older asynchronous scan may still finish. Its writes belong to its own generation.
  selectionCache = new Map();
  noCandidateCache = new Map();
  pendingSelections = new Map();
}

/**
 * Get latency statistics for debugging.
 */
export function getLatencyStats(): Record<
  string,
  { avg: number; samples: number; successRate: number }
> {
  const stats: Record<string, { avg: number; samples: number; successRate: number }> = {};

  for (const [modelId, records] of latencyStore.entries()) {
    const recentRecords = records.filter((r) => r.timestamp > Date.now() - 300_000);
    if (recentRecords.length === 0) continue;

    const avg = recentRecords.reduce((acc, r) => acc + r.latencyMs, 0) / recentRecords.length;
    const successRate = recentRecords.filter((r) => r.success).length / recentRecords.length;

    stats[modelId] = {
      avg: Math.round(avg),
      samples: recentRecords.length,
      successRate: Math.round(successRate * 100) / 100,
    };
  }

  return stats;
}
