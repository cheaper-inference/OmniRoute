import { isKimiApiProviderBlocked } from "@omniroute/open-sse/config/kimiProvider.ts";
import { GPT_6_3_ASTRA } from "@omniroute/open-sse/config/gpt62Models.ts";
import { createCatalogConnectionExclusionFilter } from "@/lib/providerModels/copilotCatalogRejections";
import { PROVIDER_MODELS, PROVIDER_ID_TO_ALIAS } from "@/shared/constants/models";
import { isOpenAICompatibleProvider, NOAUTH_PROVIDERS } from "@/shared/constants/providers";
import { getUnavailableLocalCliProviderKeys } from "@/shared/services/localCliAvailability";
import { getCombos } from "@/lib/db/combos";
import { createHiddenModelLookup } from "@/lib/hiddenModelLookup";
import { getSettings } from "@/lib/db/settings";
import { getUserDatabaseSettings } from "@/lib/db/databaseSettings";
import { extractAliasBackedModels } from "./aliasBackedModels";
import { codexAstraSyncedFields, shouldHideCodexAstra } from "./catalogCodexAstra";
import { loadCatalogConnections } from "./catalogConnections";
import { upsertDecisionCatalogModel } from "./catalogDecisionModels";
import {
  buildSyncedModelIdsByCanonicalProvider,
  shouldSuppressStaticModelForExclusiveListing,
} from "./catalogSyncedCoverage";
import { buildSyncedCapabilities, mergeSyncedCapabilities } from "./syncedCapabilities";
import {
  CODEX_LIVE_ENDPOINT,
  type CodexLiveTarget,
  CODEX_LIVE_SIGNALING_ENDPOINT,
  resolveCodexLiveModel,
} from "@omniroute/open-sse/config/codexLiveRegistry";
import { getAllEmbeddingModels } from "@omniroute/open-sse/config/embeddingRegistry";
import {
  getAllImageModels,
  isChatCapableImageModel,
  isRegisteredImageModel,
  parseImageModel,
} from "@omniroute/open-sse/config/imageRegistry";
import { aiHordeImageCatalog } from "@omniroute/open-sse/services/aihordeImageCatalog";
import { getAllRerankModels } from "@omniroute/open-sse/config/rerankRegistry";
import {
  getAllAudioModels,
  getSpeechProviderForConnection,
} from "@omniroute/open-sse/config/audioRegistry";
import { isCustomSpeechModel, SPEECH_ENDPOINT } from "@omniroute/open-sse/config/customSpeechModel";
import { getAllModerationModels } from "@omniroute/open-sse/config/moderationRegistry";
import { getAllVideoModels } from "@omniroute/open-sse/config/videoRegistry";
import { getAllMusicModels } from "@omniroute/open-sse/config/musicRegistry";
import {
  appendDecisionsCatalogModels,
  filterGeminiDecisionsForKeyScope,
  getGeminiDecisionsEligibility,
  type GeminiDecisionEligibilityEntry,
} from "./decisionsCatalog";
import { getAllSystemOneModels } from "@omniroute/open-sse/config/systemOneRegistry.ts";
import {
  getRegistryModelThinkingEfforts,
  getRegistryThinkingEfforts,
  providerUsesAuthoritativeLiveCatalog,
  REGISTRY,
} from "@omniroute/open-sse/config/providerRegistry";
import { CODEX_NATIVE_UNPREFIXED_MODELS } from "@omniroute/open-sse/services/model";
import { resolveNestedComboTargets } from "@omniroute/open-sse/services/combo";
import { expandProviderWildcardsInCollection } from "@omniroute/open-sse/services/combo/providerWildcard";
import {
  prepareBuiltinAutoComboInputs,
  isPaidTierAutoId,
} from "@omniroute/open-sse/services/autoCombo/builtinCatalog";
import { getAdvertisedAutoIds, materializeAdvertisedAutoCombo } from "./autoCatalogIds";
import {
  getSyncedAvailableModelsByConnection,
  SYNCED_AVAILABLE_MODELS_MALFORMED,
  type SyncedAvailableModel,
  getAllCustomModels,
  getSelectableModelAliases,
  getHiddenModelsByProvider,
} from "@/lib/db/models";
import {
  getAllActiveSyncedModels,
  type ActiveSyncedCatalog,
} from "@/lib/db/models/activeSyncedCatalog";
import { isAliasTargetMissingFromLiveCatalog } from "./catalogAliasTargets";
import { getCachedProviderNodes } from "@/lib/db/readCache";
import { getCompatibleFallbackModels } from "@/lib/providers/managedAvailableModels";
import {
  isDiscoveryImportedCustomSource,
  providerUsesCuratedModelsOnly,
  providerIsCursor,
  providerUsesExclusiveSyncedListing,
} from "@/lib/providers/modelListingCapability";
import { ensureCursorAutoCatalogEntry } from "@/lib/providerModels/cursorAutoCatalog";
import { mergeCustomModelMetadata } from "@/lib/providers/modelMetadataPrecedence";
import { getOpenRouterCatalog } from "@/lib/catalog/openrouterCatalog";
import { hasEligibleConnectionForModel } from "@/domain/connectionModelRules";
import {
  INTERNAL_PROXY_ERROR,
  getCanonicalModelMetadata,
  getCatalogDiagnosticsHeaders,
  type CatalogEnrichmentSnapshot,
} from "@/lib/modelMetadataRegistry";
import { createModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilityResolutionSnapshot";
import {
  getModelsDevPricing,
  getSyncedCapability,
  peekCachedReasoningEfforts,
  upsertSyncedCapabilities,
} from "@/lib/modelsDevSync";
import type { ModelCapabilityEntry } from "@/lib/modelsDevSync";
import { getModelSpec } from "@/shared/constants/modelSpecs";
import { classifyModelSupportedEndpoints } from "@/shared/constants/modelSupportedEndpoints";
import {
  getModelsCatalogPrefixMode,
  isModelsDevEffortTiersEnabled,
  isSystemOneGeminiBackendEnabled,
} from "@/shared/utils/featureFlags";
import {
  isProviderNodePrefixReserved,
  selectCompatibleNodeForPrefix,
} from "@/lib/providerNodePrefixes";
import {
  applyCatalogPostFilters,
  dropEffortTierRows,
  finalizeCatalogResponse,
  syntheticVariantListingIds,
} from "./catalogResponse";
import {
  forgetLaunchSessionForRequest,
  launchAnonymousRemoteRejection,
  LaunchSessionChangedError,
  launchViewFromKeyMetadata,
} from "./catalogLaunchView";
import { catalogMetadataLookup } from "./catalogResponse";
import {
  isNoAuthProviderBlocked,
  isNoAuthProviderKey,
  isNoAuthRawProviderPrefix,
  normalizeBlockedProviderSet,
} from "@/shared/utils/noAuthProviders";
import type { ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import {
  getSourcedTokenLimit,
  getTokenLimit,
  hasContextLengthEnvOverride,
} from "@omniroute/open-sse/services/contextManager";
import { resolveCatalogSsoRequest } from "./catalogSsoRequest";
import type { ComboModelStep } from "@/lib/combos/steps";
import {
  type CustomModelEntry,
  type ComboCatalogTarget,
  type ComboTargetCatalogMetadata,
  isPositiveFiniteNumber,
  parseJsonStringArray,
  intersectKnownStringArrays,
  minKnownNumber,
  maybeOmitCatalogModelName,
  getThinkingCapabilityFields,
  mergeComboCapabilities,
  hasRoutableComboConnection,
  selectComboLimitPool,
  visionDerivedModalities,
  fallbackCatalogInputModalities,
  getConnectionScopedEffortTiers,
  type ConnectionScopedReasoningCatalog,
  memoizeTargetMetadata,
  pickSyncedCatalogName,
} from "./catalogHelpers";
import {
  qualifyOpenRouterModelId,
  normalizeOpenRouterModalities,
  getOpenRouterModelType,
  isOpenRouterFreeModel,
  getOpenRouterDisplayName,
  openRouterCapabilityEntry,
} from "./catalogOpenrouter";
import { getVisionCapabilityFields, getCustomVisionCapabilityFields } from "./catalogVision";
import {
  buildAliasMaps,
  prefixRoutesToProvider,
  resolveCanonicalProviderId as resolveCanonicalProviderIdFromMaps,
  getProviderPrefixes as getProviderPrefixesFromMaps,
  getComboTargetModelId as getComboTargetModelIdFromMaps,
} from "./catalogProviderMaps";
import {
  customOverlayEndpointFields,
  indexNodeApiTypes,
  nodeModelEndpoints,
  overlayEndpoints,
} from "./catalogNodeModality";
import { createComboPricingTargetResolver } from "./catalogPricing";
import { collectTextOnlyTransportProviders } from "./catalogTextOnlyTransport";
import {
  extractCatalogApiKey,
  getModelCatalogAuthRejection,
  isCcDiscoveryModelCatalogClient,
} from "./catalogRequest";
import { incrementCcDiscoveryHitCount } from "@/lib/db/ccDiscoveryMetrics";
import { isCatalogModelServed, isUnifiedChatSourceModelSelectable } from "./catalogModelPolicy";
import { decideHidePaid } from "./catalogPaidFilter";
import { findCatalogRegistryModel } from "./catalogRegistryLookup";
import { isHiddenUnderAnyKey, specialtyRelativeIdResolver } from "./catalogSpecialtyVisibility";
import { isModelExposureAllowed } from "@/shared/utils/modelExposureList";
import {
  isForeignProviderNodePrefix,
  resolveProviderNodePrefix,
} from "@/shared/utils/modelIdPrefix";
import { stripStoredModelPrefix } from "@/lib/providerModels/modelIdNormalization";
import { isCodexDiscoveryModelExcluded } from "@/shared/services/codexDiscoveryPolicy";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";

// Public API of this module is preserved after the catalog helper extraction:
// `isVisionModelId` (vision-detection-consistency.test.ts) and
// `getCustomVisionCapabilityFields` (llm-selector-custom-vision-models.test.ts)
// are still importable from here.
export { isVisionModelId } from "@/shared/constants/visionModels";
export { getCustomVisionCapabilityFields };

// The response cache (coalescing, short-TTL memoization and stale-while-revalidate)
// lives in ./catalogCache. Re-exported here because the existing tests import the
// hooks from this module, and CATALOG_STALE_WHILE_REVALIDATE_MS is part of the
// documented behavior of this endpoint.
import {
  CATALOG_CACHE_TTL_MS_DEFAULT,
  getModelCatalogCacheVersion,
  resolveCachedCatalogResponse,
  type BackgroundRefreshScheduler,
  __resetCatalogBuilderRunsForTest as resetCatalogResponseCacheForTest,
} from "./catalogCache";

export {
  CATALOG_STALE_WHILE_REVALIDATE_MS,
  __getCatalogBuilderRunsForTest,
  __expireCatalogCacheForTest,
  __setCatalogCacheEntryForTest,
  __flushCatalogBackgroundRefreshForTest,
  __forceCatalogInFlightRejectionForTest,
} from "./catalogCache";
export type { CachedCatalog, BackgroundRefreshScheduler } from "./catalogCache";
import { readCatalogBuildSettings, type CatalogSettingsRead } from "./catalogSettingsRead";
export { __setCatalogSettingsReaderForTest } from "./catalogSettingsRead";

/**
 * Per-call options for {@link getUnifiedModelsResponse}.
 *
 * Restored in #11551: `/v1/models` passes Next's `after()` so the stale-while-
 * revalidate rebuild is deferred until after the response flush. #9199 had removed
 * the injection point while the route kept passing it, so the argument was silently
 * dropped and the refresh ran on a plain `setTimeout`.
 */
export type CatalogResponseOptions = {
  scheduleBackgroundRefresh?: BackgroundRefreshScheduler;
  /** Management-only build that keeps operator-hidden models (`/api/models/catalog`). */
  revealHidden?: boolean;
  /** Management/lookup callers keep provider rows even when `exposeCombosOnly` is on. */
  ignoreExposeCombosOnly?: boolean;
};

/** Build-time switches forwarded from {@link getUnifiedModelsResponse} to the catalog builder. */
type CatalogBuildFlags = {
  /** Keep operator-hidden model rows (management catalog only, #16749). */
  revealHidden?: boolean;
  /** Advertise only combos (`settings.exposeCombosOnly`). */
  combosOnly?: boolean;
};

const BUILTIN_AUTO_YIELD_INTERVAL = 2;

function yieldCatalogBuildTurn(): Promise<void> {
  return new Promise((resolve) => setImmediate(resolve));
}

const CODEX_LIVE_CATALOG_FIELDS = {
  type: "realtime",
  api_format: CODEX_LIVE_ENDPOINT,
  supported_endpoints: [CODEX_LIVE_ENDPOINT],
  endpoint: CODEX_LIVE_SIGNALING_ENDPOINT,
};

/** `exposeCombosOnly` trims the public catalog; management/lookup callers opt out. */
function resolveCombosOnly(
  settings: Record<string, unknown> | null | undefined,
  options: CatalogResponseOptions
): boolean {
  return settings?.exposeCombosOnly === true && options.ignoreExposeCombosOnly !== true;
}

function resolveCatalogCacheVisibility(settings: Record<string, unknown> | null | undefined) {
  return {
    // #10831: a disabled router and hideAutoCombos both suppress auto/*, so they
    // share one cache dimension.
    hideAutoCombos: settings?.hideAutoCombos === true || settings?.autoRoutingEnabled === false,
    hideNoThinkVariants: settings?.hideNoThinkVariants === true,
    leanCatalog: settings?.leanCatalog === true,
    providerInName: settings?.catalogProviderInName === true,
  };
}

/** Requests already retried once after LaunchSessionChangedError (never retried twice). */
const launchRetriedRequests = new WeakSet<Request>();

/**
 * True, once per request, when `err` reports a launch session that changed under the build:
 * marks the request as retried and forgets its memoized session so the retry re-resolves it.
 */
function claimLaunchSessionRetry(err: unknown, request: Request): boolean {
  if (!(err instanceof LaunchSessionChangedError) || launchRetriedRequests.has(request)) {
    return false;
  }
  launchRetriedRequests.add(request);
  forgetLaunchSessionForRequest(request);
  return true;
}

/**
 * Model id whose token limit fills a missing `context_length`: the routed model of a
 * `no-think/` alias, else the entry's root, else the last segment of its id.
 */
function contextFallbackModelId(model: any): string | undefined {
  return (
    catalogMetadataLookup(model)?.model ||
    model.root ||
    (typeof model.id === "string" ? model.id.split("/").pop() : undefined)
  );
}

/**
 * Build unified OpenAI-compatible model catalog response.
 * Reused by `/api/v1/models` and `/api/v1` to avoid semantic drift (T09).
 *
 * `options.scheduleBackgroundRefresh` is the App Router's injection point for the
 * stale-while-revalidate rebuild (#8728): the route passes Next's `after()` so the
 * rebuild starts only once the stale body has been flushed. Omitted by non-route
 * callers, which fall back to the cache module's own default.
 */
export async function getUnifiedModelsResponse(
  request: Request,
  corsHeaders: Record<string, string> = {},
  options: CatalogResponseOptions = {}
) {
  const authorizedRequest = await resolveCatalogSsoRequest(request);
  if (authorizedRequest instanceof Response) return authorizedRequest;
  request = authorizedRequest;
  const diagnosticHeaders = getCatalogDiagnosticsHeaders({ request });

  // #6408 fast path: reject unauthorized callers first (auth state is per-request
  // and MUST NOT be cached), then coalesce identical concurrent requests + short-
  // TTL memoize the serialized JSON body.
  let settingsForAuth: Record<string, any> = {};
  try {
    try {
      settingsForAuth = await getSettings();
    } catch {}
    // #9147: yield before auth check to allow event loop tick
    await yieldCatalogBuildTurn();
    const authRejection = await getModelCatalogAuthRejection(request, settingsForAuth, {
      ...corsHeaders,
      ...diagnosticHeaders,
    });
    if (authRejection) return authRejection;
    const launchRejection = launchAnonymousRemoteRejection(request, {
      ...corsHeaders,
      ...diagnosticHeaders,
    });
    if (launchRejection) return launchRejection;
  } catch {
    // Fall through to full builder on auth-check failure; core handles errors.
  }

  // Best-effort cc-discovery usage metric — count every authorized GET /v1/models
  // hit from a Claude Code client, cache hit or not. Never blocks/slows the
  // request (incrementCcDiscoveryHitCount already swallows its own errors).
  if (isCcDiscoveryModelCatalogClient(request)) {
    incrementCcDiscoveryHitCount();
  }

  const buildFlags: CatalogBuildFlags = {
    combosOnly: resolveCombosOnly(settingsForAuth, options),
    revealHidden: options.revealHidden === true,
  };
  try {
    return await resolveCachedCatalogResponse(
      request,
      { corsHeaders, diagnosticHeaders },
      (req) => buildCatalogPayload(req, buildFlags),
      {
        ...resolveCatalogCacheVisibility(settingsForAuth),
        exposeCombosOnly: buildFlags.combosOnly,
        scheduleBackgroundRefresh: options.scheduleBackgroundRefresh,
        revealHidden: buildFlags.revealHidden,
      }
    );
  } catch (err) {
    // A launch session changed (revoked, expired, re-viewed) while a build keyed on its
    // parent's entry ran: that build was discarded. Retry once from the top, so the auth
    // gate sees the current session (a revoked token gets its 401) and any joiner (the
    // parent, another session) gets a clean build instead of a 500.
    if (claimLaunchSessionRetry(err, request)) {
      return getUnifiedModelsResponse(request, corsHeaders, options);
    }
    // Hard rule #12: never put a raw err.message/err.stack in a response body.
    // Route it through the shared sanitizer instead — same status/type/code as
    // before, minus the stack-trace/path leak.
    const message = err instanceof Error ? err.message : String(err);
    return Response.json(
      buildErrorBody(500, message, undefined, {
        type: "server_error",
        code: INTERNAL_PROXY_ERROR,
      }),
      { status: 500, headers: { ...corsHeaders, ...diagnosticHeaders } }
    );
  }
}

async function buildCatalogPayload(
  request: Request,
  flags: CatalogBuildFlags = {}
): Promise<{ body: string; headers: Record<string, string>; status: number; cacheTTL: number }> {
  const read = await readCatalogBuildSettings();
  const built = await buildUnifiedModelsResponseCore(request, flags, read);
  const body = await built.text();
  const headers: Record<string, string> = {};
  built.headers.forEach((value, key) => {
    headers[key] = value;
  });
  // A build from unreadable settings is not shared: cacheTTL 0 keeps it out of the cache.
  const cacheTTL = read.settingsLoaded ? getCatalogCacheTtlMs() : 0;
  return { body, headers, status: built.status, cacheTTL };
}

function getCatalogCacheTtlMs(): number {
  try {
    // The full database-settings view also calculates dbstat, WAL and schema.
    return getUserDatabaseSettings().cache?.modelCatalogCacheTtlMs ?? CATALOG_CACHE_TTL_MS_DEFAULT;
  } catch {
    return CATALOG_CACHE_TTL_MS_DEFAULT;
  }
}

function createCatalogBuildYielder(): () => Promise<void> {
  // #9147: this builder walks connections + model registries at catalog scale with no
  // event-loop yield, so a large deployment pins the single Node.js thread for the
  // whole build (reporter: 183 connections / 2000+ models → 10.1s stall that blocks the
  // dashboard WS heartbeat). Yield every `catYIELD_EVERY` items across the hot loops.
  const catYIELD_EVERY = 5;
  let catYieldCount = 0;
  // Call it at the TOP of each loop body so `continue`-skipped entries count too.
  return async () => {
    if (++catYieldCount % catYIELD_EVERY === 0) await yieldCatalogBuildTurn();
  };
}

function getRequestedCatalogPrefix(request: Request) {
  const prefix = new URL(request.url).searchParams.get("prefix");
  return prefix === "alias" || prefix === "canonical" || prefix === "dual" ? prefix : null;
}

type CatalogPrefix = ReturnType<typeof getRequestedCatalogPrefix>;

type CatalogBuildContext = {
  combos: Awaited<ReturnType<typeof getCombos>>;
  timestamp: number;
  buildQuotaComboMetadata: (
    combo: CatalogBuildContext["combos"][number]
  ) => Record<string, unknown>;
  leanCatalog: boolean;
  postFilterContext: Parameters<typeof applyCatalogPostFilters>[2];
  capabilityResolutionSnapshot: ReturnType<typeof createModelCapabilityResolutionSnapshot>;
  providerNodeIdByPrefix: Record<string, string>;
  aliasToProviderId: Record<string, string>;
  textOnlyTransportProviders: Set<string>;
};

type CatalogBase = CatalogBuildContext & {
  models: Array<Record<string, unknown>>;
  autoRowCount: number;
  modelsWithoutShadowing: Array<Record<string, unknown>> | undefined;
  qoderImageEligibility: Array<{ id: string; modelIds: string[] }>;
  codexLiveConnectionIds: Map<string, Set<string>>;
  geminiDecisionsEligibility: GeminiDecisionEligibilityEntry[];
};

function getQoderImageEligibility(
  connections: Awaited<ReturnType<typeof loadCatalogConnections>>["connections"],
  models: CatalogBase["models"]
): CatalogBase["qoderImageEligibility"] {
  if (connections.length === 0) return [];
  const modelIds = models.flatMap(({ owned_by, type, id }) =>
    owned_by === "qoder" && type === "image" && typeof id === "string" ? [id] : []
  );
  return connections.map((connection) => ({
    id: connection.id,
    modelIds: modelIds.filter((modelId) => hasEligibleConnectionForModel([connection], modelId)),
  }));
}

function getCodexLiveConnectionIds(
  connections: Awaited<ReturnType<typeof loadCatalogConnections>>["connections"],
  explicitlyConfigured: boolean,
  target: CodexLiveTarget,
  byConnection: Awaited<ReturnType<typeof getSyncedAvailableModelsByConnection>>
): Set<string> {
  const codexOAuthConnections = connections.filter(({ codexLiveEligible }) => codexLiveEligible);
  if (byConnection[SYNCED_AVAILABLE_MODELS_MALFORMED]) return new Set();
  const advertising = codexOAuthConnections.filter(({ id }) =>
    byConnection[id]?.some(
      (model) =>
        model.supportedInApi !== false && resolveCodexLiveModel("codex", model.id)?.id === target.id
    )
  );
  // A positive account catalog narrows admission; a manual model can be
  // listed when no active account reports membership for this separate service.
  const candidates =
    !advertising.length && explicitlyConfigured ? codexOAuthConnections : advertising;
  return new Set(
    candidates
      .filter(
        (connection) =>
          hasEligibleConnectionForModel([connection], target.id) &&
          hasEligibleConnectionForModel([connection], target.alias)
      )
      .map(({ id }) => id)
  );
}

type CatalogWarmupOptions = { refreshAiHorde?: boolean };

function prepareCatalogBuild(
  requestedPrefix: CatalogPrefix,
  settings: Record<string, unknown>,
  revealHidden: boolean,
  options: { includeModels: true } & CatalogWarmupOptions
): Promise<CatalogBase>;
function prepareCatalogBuild(
  requestedPrefix: CatalogPrefix,
  settings: Record<string, unknown>,
  revealHidden: boolean,
  options: { includeModels: false }
): Promise<CatalogBuildContext>;
async function prepareCatalogBuild(
  requestedPrefix: CatalogPrefix,
  settings: Record<string, unknown>,
  revealHidden: boolean,
  options: { includeModels: boolean } & CatalogWarmupOptions
): Promise<CatalogBuildContext | CatalogBase> {
  const maybeYieldCatalogBuild = createCatalogBuildYielder();
  // #9147/#12172: bulk-load the hidden-model map once per modality.
  const hiddenModelsByModality = new Map<string, ReturnType<typeof createHiddenModelLookup>>();
  const getHiddenModelsForModality = (modality: string) => {
    let m = hiddenModelsByModality.get(modality);
    if (!m) {
      m = createHiddenModelLookup(getHiddenModelsByProvider(modality), providerNodes, modality);
      hiddenModelsByModality.set(modality, m);
    }
    return m;
  };
  await yieldCatalogBuildTurn();

  const capabilityResolutionSnapshot = createModelCapabilityResolutionSnapshot();
  const { aliasToProviderId, providerIdToAlias } = buildAliasMaps();
  // Lean catalog defaults to canonical ids; an explicit ?prefix= still wins.
  const leanCatalog = settings.leanCatalog === true;
  const prefixMode = requestedPrefix ?? (leanCatalog ? "canonical" : getModelsCatalogPrefixMode());
  const includeAlias = prefixMode !== "canonical";
  const includeCanonical = prefixMode !== "alias";
  // No-auth providers never get a canonical row (see the canonical branches below), so in
  // lean mode their alias row is the only routable listing and must stay. Scoped to
  // leanCatalog: an explicit ?prefix=canonical / MODELS_CATALOG_PREFIX_MODE=canonical keeps its
  // pre-lean behavior (#11632) and must not gain extra alias rows.
  const noAuthAliasOnly = (
    canonicalProviderId: string,
    alias: string,
    providerId?: string
  ): boolean =>
    leanCatalog && !includeAlias && isNoAuthProviderKey(canonicalProviderId, providerId, alias);
  const modelsDevEffortTiers = isModelsDevEffortTiersEnabled(); // #15944, default off
  const resolveCanonicalProviderId = (aliasOrProviderId: string, fallbackProviderId?: string) =>
    resolveCanonicalProviderIdFromMaps(aliasToProviderId, aliasOrProviderId, fallbackProviderId);
  const aliasMaps = { aliasToProviderId, providerIdToAlias };
  // Issue #96: Allow blocking specific providers from the models list
  const blockedProviders = normalizeBlockedProviderSet(settings.blockedProviders);
  // #6316: Opt-in filter — hide paid-only models via `isFreeModel()`. Only applied to
  // PROVIDER_MODELS + OpenRouter loops (where pricing metadata / :free suffix / catalog
  // membership is available). Modality registries (embedding/image/rerank/audio/
  // moderation/video/music) represent local capabilities without pricing, so they are
  // exempt. Combos + auto/* + synced/custom/alias-backed rows also stay unfiltered —
  // extending v1 scope to those requires per-entry pricing lookup not available today.
  const hidePaid = settings.hidePaidModels === true;
  // #9418: Opt-in filter — skip the entire auto/* synthesis loop when the operator
  // does not want built-in virtual combos advertised in the catalog. User-defined
  // combos are unaffected; routing still works for ids sent explicitly.
  // #10831: also drop them when auto routing is switched off. Unlike
  // hideAutoCombos — which only unadvertises ids that still route when sent
  // explicitly — a disabled router rejects every auto/* id with a 400, so
  // listing them offers the client a choice that cannot succeed.
  const hideAuto =
    settings.hideAutoCombos === true || settings.autoRoutingEnabled === false || leanCatalog;
  const shouldHidePaid = (
    providerKey: string,
    modelId: string,
    pricing?: unknown,
    isFree?: boolean
  ): boolean => decideHidePaid(hidePaid, providerKey, modelId, pricing, isFree, aliasToProviderId);
  // #11481: opt-in explicit model exposure allow/deny list — same call sites
  // as shouldHidePaid above (mirrored into the auto/* combo candidate pool
  // via open-sse/services/autoCombo/modelExposureFilter.ts, per #6512's
  // catalog-only-filter-leaks-into-combo-routing lesson). Independent of
  // hidePaidModels — operator curation, not a cost signal.
  const exposureSettings = {
    modelVisibilityAllowlist: settings.modelVisibilityAllowlist,
    modelVisibilityDenylist: settings.modelVisibilityDenylist,
  };
  const shouldHideByExposure = (providerKey: string, modelId: string): boolean =>
    !isModelExposureAllowed(
      aliasToProviderId[providerKey] || providerKey,
      modelId,
      exposureSettings
    );

  const { connections, totalConnectionCount } = await loadCatalogConnections(
    providerIdToAlias,
    options.includeModels
  );

  // Get provider nodes (for compatible providers with custom prefixes)
  let providerNodes = [];
  try {
    providerNodes = await getCachedProviderNodes();
  } catch (e) {
    console.log("Could not fetch provider nodes");
  }

  // Build map of provider node ID to prefix and type for compatible providers
  const providerIdToPrefix: Record<string, string> = {};
  const providerNodeIdByPrefix: Record<string, string> = {};
  const nodeIdToProviderType: Record<string, string> = {};
  const nodeApiTypes = indexNodeApiTypes(providerNodes);
  for (const node of providerNodes) {
    const resolvedPrefix = resolveProviderNodePrefix(
      node as { prefix?: unknown; name?: unknown } | null
    );
    if (resolvedPrefix) {
      providerIdToPrefix[node.id] = resolvedPrefix;
    }
    if (node.type) {
      nodeIdToProviderType[node.id] = node.type;
    }
  }
  for (const prefix of new Set(Object.values(providerIdToPrefix))) {
    if (isProviderNodePrefixReserved(prefix)) continue;
    const winner = selectCompatibleNodeForPrefix(providerNodes, prefix);
    if (winner?.id) providerNodeIdByPrefix[prefix] = winner.id;
  }

  // #8327: `resolveCanonicalProviderId`/`canonicalProviderId` only know the static
  // AI_PROVIDERS/PROVIDER_MODELS alias maps, so a compatible-provider node (whose raw
  // `id` is an internal UUID, never present in those static maps) falls through every
  // lookup and returns the raw UUID verbatim. That UUID is still required for the
  // internal registry/connection/hidden-model lookups that key off `canonicalProviderId`
  // (getConnectionsForProvider, getModelIsHidden, etc. are keyed by the raw node id, not
  // the prefix) — so `canonicalProviderId` itself must stay untouched. What must NOT leak
  // is the raw UUID in the *public* `owned_by` field: resolve it to the operator's
  // configured prefix there, and only there.
  const resolvePublicOwnerId = (providerId: string, canonicalProviderId: string): string =>
    providerIdToPrefix[providerId] || canonicalProviderId;

  // #11300: the visibility toggle on a provider's dashboard page persists the
  // hidden-model row under whatever key the route's `[id]` param happened to be
  // (a node UUID, an alias like `cc`/`gh`/`cx`, or a canonical provider id) —
  // see `PATCH /api/provider-models`. The catalog loops below each key their own
  // lookup differently (raw connection provider, canonical id, or alias), so a
  // single-key lookup missed the override whenever the write key and the read key
  // diverged. Check every key a model could plausibly have been hidden under:
  // the raw key passed in, its resolved canonical provider id, that canonical id's
  // alias, and the compatible-provider-node prefix for either.
  const isModelHiddenStrict = (
    providerKey: string | null | undefined,
    modelId: string,
    canonicalProviderId?: string | null,
    modality: string = "chat"
  ): boolean => {
    if (!providerKey || !modelId) return false;
    const canonical = canonicalProviderId || resolveCanonicalProviderId(providerKey);
    const alias = providerIdToAlias[canonical] || providerIdToAlias[providerKey] || undefined;
    const prefix = providerIdToPrefix[providerKey] || providerIdToPrefix[canonical];
    const nodePrefix = [providerKey, canonical].includes(providerNodeIdByPrefix[prefix])
      ? prefix
      : undefined;
    const keysToCheck = [providerKey, canonical, alias, nodePrefix].filter((k): k is string =>
      Boolean(k)
    );
    return isHiddenUnderAnyKey(keysToCheck, modelId, modality, getHiddenModelsForModality);
  };
  // `revealHidden` (management catalog only) keeps hidden model rows; combos still drop hidden targets.
  const isModelHiddenBulk: typeof isModelHiddenStrict = (...args) =>
    !revealHidden && isModelHiddenStrict(...args);

  // Get combos
  let combos = [];
  await yieldCatalogBuildTurn();
  try {
    combos = await getCombos();
    // Match inference before nested resolution and metadata lookup; keep saved wildcards intact.
    combos = await expandProviderWildcardsInCollection(combos);
  } catch (e) {
    console.log("Could not fetch combos");
  }

  // Build set of active provider aliases
  const activeAliases = new Set();
  const connectionsByProvider = new Map<string, typeof connections>();
  const registerConnectionKey = (
    key: string | null | undefined,
    connection: (typeof connections)[number]
  ) => {
    if (!key) return;
    const existing = connectionsByProvider.get(key) || [];
    existing.push(connection);
    connectionsByProvider.set(key, existing);
  };
  for (const conn of connections) {
    const alias = providerIdToAlias[conn.provider] || conn.provider;
    activeAliases.add(alias);
    activeAliases.add(conn.provider);
    registerConnectionKey(alias, conn);
    registerConnectionKey(conn.provider, conn);
  }

  // noAuth providers have no DB rows; settings.blockedProviders disables them.
  // #18753: local-CLI providers (auggie, zcode) whose binary is absent on this host are not
  // advertised; resolved once per build. An explicit connection row (added above) keeps them.
  const unavailableLocalCli = getUnavailableLocalCliProviderKeys();
  const isLocalCliUnavailable = (...keys: Array<string | null | undefined>) =>
    keys.some((key) => key != null && unavailableLocalCli.has(key));
  for (const p of Object.values(NOAUTH_PROVIDERS)) {
    if (isNoAuthProviderBlocked(blockedProviders, p.id, "alias" in p ? p.alias : null)) continue;
    if (isLocalCliUnavailable(p.id, "alias" in p ? p.alias : null)) continue;
    activeAliases.add(p.id);
    if ("alias" in p && typeof p.alias === "string") activeAliases.add(p.alias);
  }

  // #9147 follow-up: this is called ~1-3x per model at catalog scale (providerSupportsModel,
  // isExcludedByProviderConnections). Connections do not change mid-build, so memoize per
  // unique (unordered) key-set instead of rescanning connectionsByProvider on every call —
  // otherwise the O(models) hot loop regains an O(connections) cost per model and blows the
  // single-stretch event-loop budget this file's own yield mechanism is meant to protect.
  const connectionsForProviderCache = new Map<string, typeof connections>();
  const getConnectionsForProvider = (...keys: Array<string | null | undefined>) => {
    const cacheKey = keys
      .filter((k): k is string => Boolean(k))
      .sort()
      .join("\u0000");
    const cached = connectionsForProviderCache.get(cacheKey);
    if (cached) return cached;
    const seen = new Set<string>();
    const collected: typeof connections = [];
    for (const key of keys) {
      if (!key) continue;
      for (const connection of connectionsByProvider.get(key) || []) {
        if (!connection?.id || seen.has(connection.id)) continue;
        seen.add(connection.id);
        collected.push(connection);
      }
    }
    connectionsForProviderCache.set(cacheKey, collected);
    return collected;
  };

  // Health-check exclusions (provider_specific_data.excludedModels) are enforced
  // at request time in getProviderCredentials(); mirror the same rule in the
  // catalog so ghost models do not appear as available. A model is hidden when
  // the provider HAS connections but NONE of them is eligible for it.
  const isExcludedByProviderConnections = await createCatalogConnectionExclusionFilter(
    aliasToProviderId,
    providerIdToAlias,
    getConnectionsForProvider
  );

  const providerSupportsModel = (providerKey: string, modelId: string) => {
    const providerId = aliasToProviderId[providerKey] || providerKey;
    const alias = providerIdToAlias[providerId] || providerKey;
    // The chat, media and decision lists all ask here: a model leaves them on its shutdown date.
    if (!isCatalogModelServed(providerId, modelId, getConnectionsForProvider)) return false;
    // noAuth providers have no connection rows — treat every model as eligible. (#2798)
    const isNoAuth = isNoAuthProviderKey(providerId, providerKey, alias);
    if (
      isNoAuth &&
      !isNoAuthProviderBlocked(blockedProviders, providerId, providerKey, alias) &&
      !isLocalCliUnavailable(providerId, providerKey, alias)
    )
      return true;
    return hasEligibleConnectionForModel(
      getConnectionsForProvider(providerKey, providerId, alias),
      modelId
    );
  };

  const getRegistryModel = (providerId: string, modelId: string) => {
    const alias = providerIdToAlias[providerId] || PROVIDER_ID_TO_ALIAS[providerId] || providerId;
    const providerModels = PROVIDER_MODELS[alias] || PROVIDER_MODELS[providerId] || [];
    return findCatalogRegistryModel(providerModels, alias, modelId);
  };

  // prefixRoutesToProvider is imported directly from catalogProviderMaps.ts (no
  // map dependency — pure parseModel() probe), used both here and at the two
  // includeCanonical prefix-collision checks below.
  const getProviderPrefixes = (providerId: string, rawProvider: string) =>
    getProviderPrefixesFromMaps(aliasMaps, providerId, rawProvider);

  const getComboTargetModelId = (target: ComboCatalogTarget) => {
    const resolved = getComboTargetModelIdFromMaps(aliasMaps, target, providerNodeIdByPrefix);
    if (!resolved) return null;
    const nodeId = providerNodeIdByPrefix[resolved.providerId];
    return nodeId ? { ...resolved, providerId: nodeId } : resolved;
  };

  const resolvedComboTargets = combos.flatMap(
    (combo) =>
      resolveNestedComboTargets(
        combo as Parameters<typeof resolveNestedComboTargets>[0],
        combos as Parameters<typeof resolveNestedComboTargets>[1]
      ) as ComboCatalogTarget[]
  );
  const comboProviderIds = new Set(
    resolvedComboTargets.flatMap((target) => {
      const resolved = getComboTargetModelId(target);
      return resolved ? [resolved.providerId] : [];
    })
  );
  const comboSyncedModelsByProvider = new Map<string, ConnectionScopedReasoningCatalog | null>();
  await Promise.all(
    [...comboProviderIds].map(async (providerId) => {
      try {
        const byConnection = await getSyncedAvailableModelsByConnection(providerId);
        comboSyncedModelsByProvider.set(
          providerId,
          byConnection[SYNCED_AVAILABLE_MODELS_MALFORMED] ? null : byConnection
        );
      } catch {
        // Unknown connection-scoped capability evidence must never broaden a combo.
        comboSyncedModelsByProvider.set(providerId, null);
      }
    })
  );

  const getComboTargetCatalogMetadata = (
    target: ComboCatalogTarget
  ): ComboTargetCatalogMetadata | null => {
    const targetModel = getComboTargetModelId(target);
    if (!targetModel) return null;

    const canonical = getCanonicalModelMetadata({
      provider: targetModel.providerId,
      model: targetModel.modelId,
      snapshot: capabilityResolutionSnapshot,
    });
    if (!canonical) return null;

    const providerId = canonical.provider || targetModel.providerId;
    const modelId = canonical.model || targetModel.modelId;
    const providerAlias = providerIdToAlias[providerId] || PROVIDER_ID_TO_ALIAS[providerId];
    const allProviderConnections = getConnectionsForProvider(
      providerId,
      providerAlias,
      targetModel.providerId
    );
    const providerConnections = allProviderConnections.filter((connection) =>
      hasEligibleConnectionForModel([connection], modelId)
    );
    const hasExplicitConnectionScope =
      Boolean(target.connectionId) || Boolean(target.allowedConnectionIds?.length);
    const eligibleConnectionIds =
      allProviderConnections.length > 0 || hasExplicitConnectionScope
        ? providerConnections.map((connection) => connection.id)
        : undefined;
    const source = canonical.metadata.source;
    const connectionCatalog = comboSyncedModelsByProvider.get(providerId);
    // A `reasoning_efforts` model-capability override is operator-declared,
    // provider-scoped authoritative evidence — it must win over (and never be
    // silently dropped by) the per-connection synced-catalog fail-closed scan
    // below, or the override would apply in the direct catalog but vanish from
    // combo `effort_tiers`.
    const connectionEfforts = source.reasoningEffortsOverride
      ? canonical.capabilities.supportedThinkingEfforts
        ? [...canonical.capabilities.supportedThinkingEfforts]
        : []
      : connectionCatalog === null
        ? []
        : getConnectionScopedEffortTiers(
            modelId,
            target,
            eligibleConnectionIds,
            connectionCatalog || {},
            getRegistryModelThinkingEfforts(providerId, modelId),
            getRegistryThinkingEfforts(providerId, modelId),
            modelsDevEffortTiers
          );
    if (
      connectionEfforts === undefined &&
      !source.providerRegistry &&
      !source.staticSpec &&
      !source.syncedCapability &&
      !source.reasoningEffortsOverride
    ) {
      // Explicit vision evidence remains valid without registry/synced metadata.
      return typeof canonical.capabilities.vision === "boolean"
        ? { capabilities: { vision: canonical.capabilities.vision } }
        : null;
    }

    const synced = getSyncedCapability(providerId, modelId);
    const spec = getModelSpec(modelId);
    const registryModel = getRegistryModel(providerId, modelId);
    const syncedInputModalities = parseJsonStringArray(synced?.modalities_input);
    const syncedOutputModalities = parseJsonStringArray(synced?.modalities_output);

    // #18609: a connection's synced listing proves the member exists, not its window. With
    // no registry/spec/synced-capability row and no persisted override, the provider
    // `defaultContextLength` is a guess, so leave the limits unknown — the same outcome
    // this member gets when no connection lists it (the gate above). An unknown member
    // then drops out of the combo `min()` instead of clamping confirmed siblings to it.
    const hasLimitEvidence =
      source.providerRegistry ||
      source.staticSpec ||
      source.syncedCapability ||
      isPositiveFiniteNumber(canonical.limits.contextWindow) ||
      // The operator's CONTEXT_LENGTH_<PROVIDER> / _DEFAULT cap is a declared limit.
      hasContextLengthEnvOverride(providerId);
    const contextLength = hasLimitEvidence
      ? getSourcedTokenLimit(providerId, modelId, canonical.limits.contextWindow)
      : undefined;
    const maxInputTokens = isPositiveFiniteNumber(canonical.limits.maxInputTokens)
      ? canonical.limits.maxInputTokens
      : contextLength;
    // #16515: canonical.limits.maxOutputTokens already applies an operator's
    // max_output_tokens override, as the per-model catalog entry does.
    const maxOutputTokens = isPositiveFiniteNumber(canonical.limits.maxOutputTokens)
      ? canonical.limits.maxOutputTokens
      : isPositiveFiniteNumber(synced?.limit_output)
        ? synced.limit_output
        : isPositiveFiniteNumber(spec?.maxOutputTokens)
          ? spec.maxOutputTokens
          : undefined;

    const syncedVision =
      typeof synced?.attachment === "boolean"
        ? synced.attachment
        : syncedInputModalities.length > 0 || syncedOutputModalities.length > 0
          ? syncedInputModalities.some((entry) =>
              // eslint-disable-next-line no-restricted-syntax -- technical string check, not a user-text search
              entry.toLowerCase().includes("image")
            )
          : undefined;
    const registryVision =
      typeof registryModel?.supportsVision === "boolean" ? registryModel.supportsVision : undefined;
    const specVision = typeof spec?.supportsVision === "boolean" ? spec.supportsVision : undefined;
    const knownVision = syncedVision ?? registryVision ?? specVision;

    const inputModalities = fallbackCatalogInputModalities(
      syncedInputModalities,
      canonical.modalities.input,
      knownVision
    );
    const outputModalities =
      syncedOutputModalities.length > 0
        ? syncedOutputModalities
        : knownVision === true
          ? ["text"]
          : undefined;

    const capabilities: Record<string, boolean | string[]> = {};
    capabilities.tool_calling = canonical.capabilities.toolCalling;
    capabilities.reasoning = canonical.capabilities.reasoning;
    if (typeof canonical.capabilities.vision === "boolean") {
      capabilities.vision = canonical.capabilities.vision;
    }
    if (typeof canonical.capabilities.attachment === "boolean") {
      capabilities.attachment = canonical.capabilities.attachment;
    }
    if (typeof canonical.capabilities.structuredOutput === "boolean") {
      capabilities.structured_output = canonical.capabilities.structuredOutput;
    }
    if (typeof canonical.capabilities.temperature === "boolean") {
      capabilities.temperature = canonical.capabilities.temperature;
    }
    const syncedReasoningEfforts =
      synced?.reasoning_efforts ?? peekCachedReasoningEfforts(providerId, modelId);
    Object.assign(
      capabilities,
      connectionEfforts === undefined
        ? getThinkingCapabilityFields(
            providerId,
            modelId,
            canonical.capabilities.supportsThinking,
            getRegistryThinkingEfforts(providerId, modelId),
            true,
            syncedReasoningEfforts,
            modelsDevEffortTiers
          )
        : getThinkingCapabilityFields(
            providerId,
            modelId,
            connectionEfforts.length > 0 ? true : canonical.capabilities.supportsThinking,
            connectionEfforts,
            true,
            syncedReasoningEfforts,
            modelsDevEffortTiers
          )
    );

    return {
      ...(contextLength ? { contextLength } : {}),
      ...(maxInputTokens ? { maxInputTokens } : {}),
      ...(maxOutputTokens ? { maxOutputTokens } : {}),
      ...(inputModalities && inputModalities.length > 0 ? { inputModalities } : {}),
      ...(outputModalities && outputModalities.length > 0 ? { outputModalities } : {}),
      capabilities,
      routable: isNoAuthProviderKey(providerId, providerAlias, targetModel.providerId)
        ? !isNoAuthProviderBlocked(
            blockedProviders,
            providerId,
            providerAlias,
            targetModel.providerId
          )
        : hasRoutableComboConnection(target, allProviderConnections),
    };
  };

  const buildComboCatalogMetadata = (
    combo: Parameters<typeof resolveNestedComboTargets>[0],
    targets: ComboCatalogTarget[]
  ) => {
    const explicitContextLength = isPositiveFiniteNumber(combo.context_length)
      ? combo.context_length
      : undefined;

    const baseMetadata = explicitContextLength
      ? { context_length: explicitContextLength, max_input_tokens: explicitContextLength }
      : {};
    if (targets.length === 0) return baseMetadata;

    const targetMetadata = targets.map((target) => getComboTargetCatalogMetadata(target));

    const knownMetadata = targetMetadata.filter(
      (metadata): metadata is ComboTargetCatalogMetadata => metadata !== null
    );
    if (knownMetadata.length === 0) return baseMetadata;
    const limitPool = selectComboLimitPool(knownMetadata); // #4627: skip inactive seats
    const contextLength =
      explicitContextLength ?? minKnownNumber(limitPool.map((metadata) => metadata.contextLength));
    const targetMinMaxInput = minKnownNumber(limitPool.map((metadata) => metadata.maxInputTokens));
    const maxInputTokens =
      explicitContextLength === undefined
        ? targetMinMaxInput
        : Math.min(explicitContextLength, targetMinMaxInput ?? explicitContextLength);
    const maxOutputTokens = minKnownNumber(limitPool.map((metadata) => metadata.maxOutputTokens));

    const inputModalities = intersectKnownStringArrays(
      knownMetadata.map((m) => (Array.isArray(m.inputModalities) ? m.inputModalities : []))
    );
    const outputModalities = intersectKnownStringArrays(
      knownMetadata.map((m) => (Array.isArray(m.outputModalities) ? m.outputModalities : []))
    );

    const capabilities = mergeComboCapabilities(knownMetadata);
    if (targetMetadata.some((metadata) => metadata === null)) {
      delete capabilities.effort_tiers;
      delete capabilities.vision;
    }

    return {
      ...baseMetadata,
      ...(contextLength ? { context_length: contextLength } : {}),
      ...(maxInputTokens ? { max_input_tokens: maxInputTokens } : {}),
      ...(maxOutputTokens ? { max_output_tokens: maxOutputTokens } : {}),
      ...visionDerivedModalities(capabilities, inputModalities, outputModalities), // #12798
      ...(Object.keys(capabilities).length > 0 ? { capabilities } : {}),
    };
  };

  // A combo's metadata describes its own resolved targets, minus hidden models.
  const getVisibleComboTargets = (combo: Parameters<typeof resolveNestedComboTargets>[0]) =>
    (
      resolveNestedComboTargets(
        combo,
        combos as Parameters<typeof resolveNestedComboTargets>[1]
      ) as ComboCatalogTarget[]
    ).filter((target) => {
      const resolved = getComboTargetModelId(target);
      return resolved ? !isModelHiddenStrict(resolved.providerId, resolved.modelId) : true;
    });

  const timestamp = Math.floor(Date.now() / 1000);
  // #18726: synthesized effort variants (`<provider>/<base>-<tier>`) are appended
  // after the base-row loops ran these checks, so a variant hidden on its own
  // (or matched by the exposure denylist) is re-checked by its own id. A
  // compatible-node prefix maps back to the node id the hidden row is keyed by.
  // A `no-think/` alias or a mirror of a hidden variant is checked by the real model id.
  // Only the denylist applies here: a variant inherits its base's allowlist
  // match, so allowlisting a base keeps advertising its variants. A deny entry
  // under the public prefix, the canonical id or the node id hides the variant.
  const variantDenylistOnly = { modelVisibilityDenylist: settings.modelVisibilityDenylist };
  const isSyntheticVariantDenied = (providerKeys: string[], modelId: string): boolean =>
    providerKeys.some((key) => !isModelExposureAllowed(key, modelId, variantDenylistOnly));
  const isListingIdHidden = (id: string): boolean => {
    const slash = id.indexOf("/");
    if (slash <= 0 || slash === id.length - 1) return false;
    const providerKey = id.slice(0, slash);
    const modelId = id.slice(slash + 1);
    const nodeId = providerNodeIdByPrefix[providerKey];
    const providerKeys = [providerKey, aliasToProviderId[providerKey], nodeId].filter(
      (key): key is string => Boolean(key)
    );
    return (
      isModelHiddenBulk(nodeId || providerKey, modelId) ||
      isSyntheticVariantDenied(providerKeys, modelId)
    );
  };
  const isSyntheticVariantHidden = (model: Record<string, any>): boolean =>
    syntheticVariantListingIds(model).some(isListingIdHidden);
  const postFilterContext = {
    connections,
    prefixMode,
    aliasToProviderId,
    isSyntheticVariantHidden,
    hideNoThinkVariants: settings.hideNoThinkVariants === true || leanCatalog,
    disableEffortVariants: leanCatalog,
    blockedProviders: settings.blockedProviders,
    // Per-entry `pricing`: a combo is priced as its first visible target.
    pricing: {
      providerNodeIdsByPrefix: providerNodeIdByPrefix,
      resolveComboTarget: createComboPricingTargetResolver(
        combos,
        (combo) =>
          resolveNestedComboTargets(
            combo as Parameters<typeof resolveNestedComboTargets>[0],
            combos as Parameters<typeof resolveNestedComboTargets>[1]
          ) as ComboCatalogTarget[],
        getComboTargetModelId,
        (providerId, modelId) => isModelHiddenBulk(providerId, modelId)
      ),
    },
  };

  const context: CatalogBuildContext = {
    combos,
    timestamp,
    buildQuotaComboMetadata: (combo) => {
      const quotaCombo = combo as Parameters<typeof buildComboCatalogMetadata>[0];
      return buildComboCatalogMetadata(quotaCombo, getVisibleComboTargets(quotaCombo));
    },
    leanCatalog,
    postFilterContext,
    capabilityResolutionSnapshot,
    providerNodeIdByPrefix,
    aliasToProviderId,
    textOnlyTransportProviders: collectTextOnlyTransportProviders(connections, providerIdToAlias),
  };
  if (!options.includeModels) return context;

  const models = [];
  const advertisedAutoIds = new Set<string>();

  // #4164: advertise the built-in zero-setup `auto/*` combos at the very top.
  // #4189: enrich each with the combo's advertised context/output limits (computed
  // by createBuiltinAutoCombo from its candidate pool) + baseline capabilities, so
  // OpenAI-compatible clients that build their picker from /v1/models (e.g. Hermes)
  // receive token metadata before the first request instead of a bare entry. If the
  // combo cannot be materialized (e.g. no eligible connections yet) the minimal
  // #4164 entry is emitted instead, so the id is never dropped.
  // #4235 Phase B: also advertise the curated `auto/<category>[:<tier>]` combos.
  // #6453: also advertise the `auto/<family>` combos (auto/glm, auto/minimax, ...).
  // #9199: prepare the shared connection/settings/registry candidate snapshot once for this
  // catalog build. Runtime auto routing still prepares fresh request-scoped inputs.
  let preparedAutoInputs: Awaited<ReturnType<typeof prepareBuiltinAutoComboInputs>> | undefined;
  let materializedAutoCount = 0;
  const autoMeta = memoizeTargetMetadata(getComboTargetCatalogMetadata, maybeYieldCatalogBuild);
  for (const autoId of getAdvertisedAutoIds()) {
    // #9418: skip the entire loop when hideAutoCombos is on — the ids are still
    // routable when sent explicitly, just not advertised in the catalog.
    if (hideAuto) break;
    if (blockedProviders.has("auto") || advertisedAutoIds.has(autoId)) continue; // #5192
    // #6328 (follow-up to #6495 / #6512): REMOVE — not just hide — paid-tier
    // auto/* ids (auto/pro-* + auto/*:pro) from the advertised catalog when the
    // operator opts into hidePaidModels. The candidate-pool filter in
    // virtualFactory (#6512) still gates request-time routing for the rest.
    if (hidePaid && isPaidTierAutoId(autoId)) continue;
    advertisedAutoIds.add(autoId);
    const baseAutoEntry = {
      id: autoId,
      object: "model",
      created: timestamp,
      owned_by: "combo",
      permission: [],
      root: autoId,
      parent: null,
    };
    try {
      const suffix = autoId.replace(/^auto\/?/, "");
      if (!preparedAutoInputs) {
        preparedAutoInputs = await prepareBuiltinAutoComboInputs(capabilityResolutionSnapshot);
        await yieldCatalogBuildTurn();
      }
      const virtualCombo = await materializeAdvertisedAutoCombo(autoId, suffix, preparedAutoInputs);
      if (virtualCombo.models.length === 0) continue; // zero live candidates — can't dispatch
      const contextLength = virtualCombo.advertisedContextLength || 128000;
      const maxOutputTokens = virtualCombo.advertisedMaxOutputTokens || 8192;
      // #11947: derive modalities and vision from the effective target pool so
      // OpenAI-compatible clients can detect vision support for auto/* combos.
      const autoTargets: ComboCatalogTarget[] = virtualCombo.models.map((m) => ({
        modelStr: m.model,
        providerId: m.providerId,
        connectionId: m.connectionId,
        ...(m.allowedConnectionIds ? { allowedConnectionIds: m.allowedConnectionIds } : {}),
      }));
      const autoTargetMetadata = await autoMeta(autoTargets); // #9147: once per build
      const knownAutoMeta = autoTargetMetadata.filter(
        (m): m is ComboTargetCatalogMetadata => m !== null
      );
      const autoInputModalities = intersectKnownStringArrays(
        knownAutoMeta.map((m) => (Array.isArray(m.inputModalities) ? m.inputModalities : []))
      );
      const autoOutputModalities = intersectKnownStringArrays(
        knownAutoMeta.map((m) => (Array.isArray(m.outputModalities) ? m.outputModalities : []))
      );
      const autoCapabilities: Record<string, boolean | string[]> = {
        tool_calling: true,
        reasoning: true,
        thinking: true,
        temperature: true,
      };
      if (knownAutoMeta.length > 0) {
        const allVision = knownAutoMeta.every((m) => m.capabilities.vision === true);
        if (allVision) autoCapabilities.vision = true;
      }

      models.push({
        ...baseAutoEntry,
        context_length: contextLength,
        max_input_tokens: contextLength,
        max_output_tokens: maxOutputTokens,
        ...(autoInputModalities.length > 0 ? { input_modalities: autoInputModalities } : {}),
        ...(autoOutputModalities.length > 0 ? { output_modalities: autoOutputModalities } : {}),
        capabilities: autoCapabilities,
      });
    } catch (err) {
      console.log(`[catalog] Could not materialize built-in auto model ${autoId}:`, err);
      models.push(baseAutoEntry);
    }

    materializedAutoCount++;
    if (materializedAutoCount % BUILTIN_AUTO_YIELD_INTERVAL === 0) {
      await yieldCatalogBuildTurn();
    }
  }

  // Add combos first (they appear at the top) — only active ones
  const autoRowCount = models.length;
  const savedComboNames = new Set<string>();
  const savedComboRows = [];
  for (const combo of combos) {
    await maybeYieldCatalogBuild();
    if (combo.isActive === false || combo.isHidden === true) continue;
    if (typeof combo.name !== "string" || combo.name.length === 0) continue;
    if (savedComboNames.has(combo.name)) continue;

    // Skip combos whose any underlying target model is hidden
    const visibleTargets = getVisibleComboTargets(
      combo as Parameters<typeof resolveNestedComboTargets>[0]
    );
    if (visibleTargets.length === 0) continue;

    const comboMetadata = buildComboCatalogMetadata(combo, visibleTargets);

    savedComboNames.add(combo.name);
    // #13670 follow-up: advertise the combo's own description. Claude Code's
    // gateway model discovery reads `description` off each /v1/models entry and
    // renders it in the picker (an entry without one reads "From gateway"), and
    // other OpenAI-compatible clients surface it too. Emitted only when the combo
    // actually has one, so rows stay unchanged for combos that don't.
    const comboDescription = typeof combo.description === "string" ? combo.description.trim() : "";
    // Operator-set label. Claude Code uses `display_name` as the picker entry's
    // name when it differs from the id, which lets a combo carry a discovery-
    // compatible id and still read cleanly. No heuristics: if the operator did
    // not set one, none is advertised.
    const comboDisplayName = typeof combo.displayName === "string" ? combo.displayName.trim() : "";
    savedComboRows.push({
      id: combo.name,
      object: "model",
      created: timestamp,
      owned_by: "combo",
      permission: [],
      root: combo.name,
      parent: null,
      ...(comboDisplayName ? { display_name: comboDisplayName } : {}),
      ...(comboDescription ? { description: comboDescription } : {}),
      ...comboMetadata,
    });
  }

  for (const row of savedComboRows) {
    if (!advertisedAutoIds.has(row.id)) models.push(row);
  }
  const providerRowStart = models.length;

  let syncedModelsByProvider: Record<string, SyncedAvailableModel[]> = {};
  try {
    await yieldCatalogBuildTurn();
    syncedModelsByProvider = await getAllActiveSyncedModels({
      includeAntigravityClientEffortModels: true,
    });
    await yieldCatalogBuildTurn();
  } catch (e) {
    // DB unavailable — log and fall through; static models remain as defaults.
    console.log("[catalog] Could not fetch synced available models:", e);
  }
  const providersWithSyncedModels = new Set(
    Object.keys(syncedModelsByProvider).filter((pid) => {
      if (providerUsesCuratedModelsOnly(pid)) return false;
      const models = syncedModelsByProvider[pid];
      return (
        Array.isArray(models) &&
        models.some((model) =>
          isUnifiedChatSourceModelSelectable(pid, model, getConnectionsForProvider)
        )
      );
    })
  );
  const isRegisteredEffortVariant = (
    providerModels: Array<{ id: string }>,
    modelId: string
  ): boolean => {
    for (const suffix of ["none", "low", "medium", "high", "max", "xhigh"]) {
      const suffixWithSeparator = `-${suffix}`;
      if (!modelId.endsWith(suffixWithSeparator)) continue;
      const baseModelId = modelId.slice(0, -suffixWithSeparator.length);
      return providerModels.some((candidate) => candidate.id === baseModelId);
    }
    return false;
  };

  // Map canonical provider id -> set of synced display-model ids, so the static
  // loop below can decide which static models a provider's synced discovery list
  // actually covers (and which static models it must preserve).
  const syncedModelIdsByCanonicalProvider = buildSyncedModelIdsByCanonicalProvider(
    syncedModelsByProvider,
    resolveCanonicalProviderId,
    providerIdToPrefix,
    providerIdToAlias
  );

  // Add provider models (chat)
  for (const [alias, providerModels] of Object.entries(PROVIDER_MODELS)) {
    await maybeYieldCatalogBuild();
    const providerId = aliasToProviderId[alias] || alias;
    const canonicalProviderId = resolveCanonicalProviderId(alias, providerId);

    if (
      isKimiApiProviderBlocked(canonicalProviderId, blockedProviders) ||
      isNoAuthProviderBlocked(blockedProviders, canonicalProviderId, alias) ||
      blockedProviders.has(alias) ||
      blockedProviders.has(canonicalProviderId)
    )
      continue;
    // A no-auth display alias can differ from the routable chat registry prefix (AI Horde).
    if (
      isNoAuthRawProviderPrefix(canonicalProviderId, alias) &&
      (PROVIDER_ID_TO_ALIAS[canonicalProviderId] !== alias ||
        !prefixRoutesToProvider(alias, canonicalProviderId))
    )
      continue;

    if (!activeAliases.has(alias) && !activeAliases.has(canonicalProviderId)) {
      continue;
    }

    for (const model of providerModels) {
      await maybeYieldCatalogBuild();
      // Synced models replace static base entries they COVER, but they do not
      // carry aliases registered for provider-specific reasoning variants, and
      // static models the synced list does NOT cover must be preserved (the
      // gateway still routes them — e.g. command-code's static
      // `deepseek/deepseek-v4-flash` which its discovery never lists). Before
      // the fix, a provider with any synced model silently dropped ALL its
      // static models.
      //
      // An authoritative active synced catalog replaces the static registry.
      // Partial discovery providers still use exact-id coverage suppression so
      // their intentionally omitted static routes remain available.
      if (canonicalProviderId === "codex" && model.id === GPT_6_3_ASTRA) continue;
      const syncedForProvider = syncedModelIdsByCanonicalProvider.get(canonicalProviderId);
      const exclusiveListing =
        providerUsesExclusiveSyncedListing(canonicalProviderId) ||
        providerUsesAuthoritativeLiveCatalog(canonicalProviderId);
      const providerHasSynced = syncedForProvider !== undefined && syncedForProvider.size > 0;
      const coveredBySynced = shouldSuppressStaticModelForExclusiveListing({
        exclusiveListing,
        providerHasSynced,
        staticModelId: model.id,
        syncedModelIds: syncedForProvider ? [...syncedForProvider] : [],
      });
      const hasDeclaredEffortTiers =
        Array.isArray(model.supportedThinkingEfforts) && model.supportedThinkingEfforts.length > 0;
      if (
        coveredBySynced &&
        (exclusiveListing ||
          (!isRegisteredEffortVariant(providerModels, model.id) && !hasDeclaredEffortTiers))
      )
        continue;
      if (!providerSupportsModel(canonicalProviderId, model.id)) continue;
      const aliasId = `${alias}/${model.id}`;
      if (isModelHiddenBulk(alias, model.id, canonicalProviderId)) continue;
      if (isExcludedByProviderConnections(canonicalProviderId, model.id)) continue;
      if (shouldHidePaid(canonicalProviderId, model.id, (model as { pricing?: unknown }).pricing))
        continue;
      if (shouldHideByExposure(canonicalProviderId, model.id)) continue;

      const visionFields =
        getVisionCapabilityFields(aliasId) || getVisionCapabilityFields(model.id);
      const thinkingFields = getThinkingCapabilityFields(
        canonicalProviderId,
        model.id,
        model.supportsReasoning,
        model.supportedThinkingEfforts,
        // Skip the canonical fallback for static models without declared tiers —
        // otherwise the catalog synthesizes unresolvable `<prefix>/<model>-{tier}`
        // ids for every static reasoning model across all providers (#9485 review).
        !hasDeclaredEffortTiers,
        // Memory only. Do not call getSyncedCapabilities() here — that opens
        // SQLite and runs migrations on a pure catalog read.
        peekCachedReasoningEfforts(canonicalProviderId, model.id),
        modelsDevEffortTiers
      );
      const thinkingCapabilities =
        Object.keys(thinkingFields).length > 0 ? { capabilities: thinkingFields } : {};
      // #12058: a self-aliased provider (registry `alias` undefined or equal to its
      // own id — antigravity, agy, most built-ins) has a single id form, so its
      // alias row IS its canonical row. Emit it in canonical mode too; the
      // canonical branch below still skips it (`canonicalProviderId !== alias`),
      // so dual mode cannot double up. Same class as #11832 (custom nodes,
      // PR #11918), which only widened the synced/custom/alias-backed loops.
      const selfAliased = canonicalProviderId === alias;
      if (includeAlias || selfAliased || noAuthAliasOnly(canonicalProviderId, alias)) {
        models.push({
          id: aliasId,
          object: "model",
          created: timestamp,
          owned_by: canonicalProviderId,
          permission: [],
          root: model.id,
          parent: null,
          ...(visionFields || {}),
          ...thinkingFields,
          ...thinkingCapabilities,
        });
      }
      if (
        includeCanonical &&
        canonicalProviderId !== alias &&
        !isNoAuthProviderKey(canonicalProviderId) &&
        prefixRoutesToProvider(canonicalProviderId, canonicalProviderId)
      ) {
        const providerIdModel = `${canonicalProviderId}/${model.id}`;
        const providerVisionFields =
          getVisionCapabilityFields(providerIdModel) || getVisionCapabilityFields(model.id);
        models.push({
          id: providerIdModel,
          object: "model",
          created: timestamp,
          owned_by: canonicalProviderId,
          permission: [],
          root: model.id,
          parent: includeAlias ? aliasId : null,
          ...(providerVisionFields || {}),
          ...thinkingFields,
          ...thinkingCapabilities,
        });
      }
    }
  }

  const hideAstra = shouldHideCodexAstra(syncedModelsByProvider.codex);
  for (const modelId of CODEX_NATIVE_UNPREFIXED_MODELS) {
    if (hideAstra && modelId === GPT_6_3_ASTRA) continue;
    if (isCodexDiscoveryModelExcluded({ id: modelId })) continue;
    const syncedCodexIds = syncedModelIdsByCanonicalProvider.get("codex");
    if (syncedCodexIds?.size && !syncedCodexIds.has(modelId)) continue;
    if (!providerSupportsModel("codex", modelId)) continue;
    // #11300: a codex-native unprefixed model can also be hidden via the
    // `openai` provider page (codex runs on the openai-compatible connection)
    // or via the `cx` alias — check all three so a hide from any of them
    // suppresses the bare model id here.
    if (isModelHiddenBulk("codex", modelId) || isModelHiddenBulk("openai", modelId)) continue;
    // #20970: same (provider, model) pair the auto/* pool checks via
    // modelExposureFilter.ts, so an exact allowlist restricts these rows too.
    if (shouldHideByExposure("codex", modelId)) continue;

    const alias = providerIdToAlias.codex || "cx";
    const aliasId = `${alias}/${modelId}`;
    const providerIdModel = `codex/${modelId}`;
    // #11632: honour the prefix-mode gates resolved at :303-307, like every
    // other emission loop (static :1022/:1036, synced :1203/:1236, custom
    // :1628/:1654, alias-backed :1746/:1758). Re-root the canonical row when
    // the alias row is suppressed, using the same `includeAlias ? aliasId :
    // null` idiom (:1052, :1246, :1667, :1776), so no surviving row points at
    // a suppressed predecessor. The bare id is the tail of the alias ->
    // canonical -> bare chain and only exists when both halves are emitted.
    const entries: Array<{ id: string; parent: string | null }> = [
      ...(includeAlias ? [{ id: aliasId, parent: null }] : []),
      ...(includeCanonical ? [{ id: providerIdModel, parent: includeAlias ? aliasId : null }] : []),
      ...(includeAlias && includeCanonical ? [{ id: modelId, parent: providerIdModel }] : []),
    ];

    for (const entry of entries) {
      await maybeYieldCatalogBuild();
      if (models.some((existingModel) => existingModel.id === entry.id)) continue;
      models.push({
        id: entry.id,
        object: "model",
        created: timestamp,
        owned_by: "codex",
        permission: [],
        root: modelId,
        parent: entry.parent,
      });
    }
  }

  // Operator labels may decorate Gemini discovery rows, never create them.
  const advertisedGeminiRows = new Map<string, { name?: string }>();
  try {
    const ownerModels = new Map<string, Set<string>>();
    for (const owner of Object.values(providerNodeIdByPrefix)) {
      const rows = syncedModelsByProvider[owner];
      if (rows) ownerModels.set(owner, new Set(rows.map(({ id }) => id)));
    }
    for (const [providerId, syncedModels] of Object.entries(syncedModelsByProvider)) {
      await maybeYieldCatalogBuild();
      if (providerUsesCuratedModelsOnly(providerId)) continue;
      if (!Array.isArray(syncedModels) || syncedModels.length === 0) continue;
      if (
        blockedProviders.has(providerId) ||
        isKimiApiProviderBlocked(providerId, blockedProviders)
      )
        continue;
      if (providerId === "reka") continue;

      const prefix = providerIdToPrefix[providerId];
      const alias = prefix || providerIdToAlias[providerId] || providerId;
      const canonicalProviderId = resolveCanonicalProviderId(alias, providerId);
      // #12058: see the static loop — the alias row is the only row here.
      const selfAliased = canonicalProviderId === alias;
      const parentProviderType = nodeIdToProviderType[providerId];

      if (
        !activeAliases.has(alias) &&
        !activeAliases.has(canonicalProviderId) &&
        !activeAliases.has(providerId) &&
        !(parentProviderType && activeAliases.has(parentProviderType))
      ) {
        continue;
      }

      for (const sm of providerIsCursor(providerId)
        ? ensureCursorAutoCatalogEntry(
            syncedModels.map((row) => ({
              ...row,
              name: row.name || row.id,
              owned_by: "cursor",
            }))
          )
        : syncedModels) {
        await maybeYieldCatalogBuild();
        if (!isUnifiedChatSourceModelSelectable(canonicalProviderId, sm, getConnectionsForProvider))
          continue;
        if (!providerSupportsModel(canonicalProviderId, sm.id)) continue;
        if (canonicalProviderId === "codex" && isCodexDiscoveryModelExcluded(sm)) {
          continue;
        }
        if (canonicalProviderId === "codex" && hideAstra && sm.id === GPT_6_3_ASTRA) continue;
        const registryEntry = REGISTRY[providerId];
        const displayModelId =
          registryEntry?.modelIdPrefix && sm.id.startsWith(registryEntry.modelIdPrefix)
            ? sm.id.slice(registryEntry.modelIdPrefix.length)
            : sm.id;
        // A chain-proxied node (modelsPath aimed at another router's
        // prefixed catalog) or built-in provider with a distinct public alias
        // can carry a leading copy of its own prefix; collapse so emission
        // stays `<alias>/<bare>`. Self-aliased canonical providers and
        // alias-namespaced upstreams stay untouched.
        const bareModelId = stripStoredModelPrefix(displayModelId, {
          nodePrefix: prefix,
          alias,
          providerId,
          canonicalProviderId,
        });
        // A node can sit in front of another router, whose own names may match a node here.
        if (
          !parentProviderType &&
          (isForeignProviderNodePrefix(
            sm.id,
            providerId,
            providerNodeIdByPrefix,
            ownerModels,
            prefix
          ) ||
            (bareModelId !== sm.id &&
              isForeignProviderNodePrefix(
                bareModelId,
                providerId,
                providerNodeIdByPrefix,
                ownerModels,
                prefix
              )))
        ) {
          continue;
        }
        if (
          isModelHiddenBulk(providerId, sm.id, canonicalProviderId) ||
          (bareModelId !== sm.id && isModelHiddenBulk(providerId, bareModelId, canonicalProviderId))
        )
          continue;
        if (isExcludedByProviderConnections(canonicalProviderId, sm.id)) continue;
        // #6457: some upstream discovery catalogs (e.g. HuggingFace's live
        // `/v1/models`) return image/diffusion models with no modality info,
        // so `endpoints` below would default to ["chat"] and misrepresent
        // them as chat-capable. Skip a registered image model only when its
        // synced metadata does not explicitly advertise a chat endpoint.
        // Multi-capability models may intentionally share an id between the
        // chat and image catalogs; getAllImageModels() adds the image entry.
        const explicitlySupportsChat = sm.supportedEndpoints?.some(
          (endpoint) => endpoint === "chat" || endpoint === "responses"
        );
        if (
          !explicitlySupportsChat &&
          (isRegisteredImageModel(canonicalProviderId, sm.id) ||
            isRegisteredImageModel(providerId, sm.id))
        ) {
          continue;
        }
        // #6328: apply hidePaidModels to synced provider rows too. Synced rows
        // rarely carry pricing metadata, so shouldHidePaid() keeps only
        // free-tier rows (catalog + isFree). Custom rows with isFree:true are
        // already exempt via the isFreeModel gate; other non-free synced rows
        // are hidden when hidePaid is on.
        if (
          shouldHidePaid(canonicalProviderId, sm.id, (sm as { pricing?: unknown }).pricing) ||
          (bareModelId !== sm.id &&
            shouldHidePaid(canonicalProviderId, bareModelId, (sm as { pricing?: unknown }).pricing))
        )
          continue;
        if (
          shouldHideByExposure(canonicalProviderId, sm.id) ||
          (bareModelId !== sm.id && shouldHideByExposure(canonicalProviderId, bareModelId))
        )
          continue;

        const codexLive = resolveCodexLiveModel(canonicalProviderId, sm.id);
        const aliasId = codexLive?.id ?? `${alias}/${bareModelId}`;
        const endpoints = nodeModelEndpoints(sm.supportedEndpoints, nodeApiTypes[providerId]);
        const apiFormat = typeof sm.apiFormat === "string" ? sm.apiFormat : "chat-completions";
        const classification = classifyModelSupportedEndpoints(endpoints);
        const modelType = classification.type;
        // Same owned_by the alias/canonical entries below will carry — computed once
        // so the effort_tiers exclusion (codex/glm/kimi) and the entries agree.
        const syncedOwnedBy = resolvePublicOwnerId(providerId, canonicalProviderId);
        const capabilityOwner = isOpenAICompatibleProvider(providerId) ? providerId : syncedOwnedBy;
        const syncedFields = {
          ...codexAstraSyncedFields(canonicalProviderId, sm),
          ...(sm.visibility ? { visibility: sm.visibility } : {}),
          ...(typeof sm.supportedInApi === "boolean"
            ? { supported_in_api: sm.supportedInApi }
            : {}),
          ...(modelType ? { type: modelType } : {}),
          ...(apiFormat !== "chat-completions" ? { api_format: apiFormat } : {}),
          ...(classification.subtype ? { subtype: classification.subtype } : {}),
          ...(sm.inputTokenLimit ? { context_length: sm.inputTokenLimit } : {}),
          ...(typeof sm.outputTokenLimit === "number"
            ? { max_output_tokens: sm.outputTokenLimit }
            : {}),
          ...(endpoints.length > 1 || !endpoints.includes("chat")
            ? { supported_endpoints: endpoints }
            : {}),
          ...(codexLive ? CODEX_LIVE_CATALOG_FIELDS : {}),
          // #4264/#7694: vision + reasoning-effort-tier flags captured at sync time,
          // merged into a single capabilities object (see ./syncedCapabilities.ts).
          // ownedBy gates effort_tiers off for codex/glm/kimi (own suffix mechanism).
          ...(buildSyncedCapabilities(sm, capabilityOwner)
            ? { capabilities: buildSyncedCapabilities(sm, capabilityOwner) }
            : {}),
        };

        const isGeminiDiscoveryRow =
          providerId === "gemini" &&
          syncedOwnedBy === "gemini" &&
          sm.catalogOrigin !== "registry" &&
          aliasId === `gemini/${sm.id}`;
        const existingAliasModel = models.find((model) => model.id === aliasId);
        if (existingAliasModel) {
          const mergedCapabilities = mergeSyncedCapabilities(
            existingAliasModel.capabilities,
            sm,
            capabilityOwner
          );
          Object.assign(existingAliasModel, syncedFields);
          if (mergedCapabilities) existingAliasModel.capabilities = mergedCapabilities;
          continue;
        }

        // The provider's published name, unless the registry already names the model.
        const syncedName = pickSyncedCatalogName(sm, [
          PROVIDER_MODELS[alias],
          PROVIDER_MODELS[providerId],
          PROVIDER_MODELS[canonicalProviderId],
        ]);
        const syncedNameField = syncedName ? { name: syncedName } : {};
        if (
          codexLive ||
          includeAlias ||
          Boolean(prefix) ||
          selfAliased ||
          noAuthAliasOnly(canonicalProviderId, alias, providerId)
        ) {
          const aliasRow = {
            id: aliasId,
            object: "model",
            created: timestamp,
            owned_by: syncedOwnedBy,
            permission: [],
            root: codexLive?.model ?? sm.id,
            parent: null,
            ...syncedFields,
            ...syncedNameField,
          };
          models.push(aliasRow);
          if (isGeminiDiscoveryRow) advertisedGeminiRows.set(sm.id, aliasRow);
        }
        if (!codexLive && (includeAlias || Boolean(prefix)) && modelType === "audio") {
          models.push({
            id: aliasId,
            object: "model",
            created: timestamp,
            owned_by: resolvePublicOwnerId(providerId, canonicalProviderId),
            permission: [],
            root: sm.id,
            parent: null,
            type: "audio",
            subtype: "speech",
            ...(sm.inputTokenLimit ? { context_length: sm.inputTokenLimit } : {}),
            ...(typeof sm.outputTokenLimit === "number"
              ? { max_output_tokens: sm.outputTokenLimit }
              : {}),
            ...(endpoints.length > 1 || !endpoints.includes("chat")
              ? { supported_endpoints: endpoints }
              : {}),
            ...syncedNameField,
          });
        }

        if (!codexLive && includeCanonical && canonicalProviderId !== alias && !prefix) {
          const providerPrefixedId = `${canonicalProviderId}/${bareModelId}`;
          if (!models.some((model) => model.id === providerPrefixedId)) {
            models.push({
              id: providerPrefixedId,
              object: "model",
              created: timestamp,
              owned_by: resolvePublicOwnerId(providerId, canonicalProviderId),
              permission: [],
              root: sm.id,
              parent: includeAlias ? aliasId : null,
              ...syncedFields,
              ...syncedNameField,
            });
          }
        }
      }
    }
  } catch (err) {
    console.error("[catalog] Error fetching synced provider models:", err);
  }

  // Synced OpenRouter models come from the default listing, which hides decisions
  // models: with a sync, only those are still taken from the catalog.
  const openRouterSynced = providersWithSyncedModels.has("openrouter");
  if (activeAliases.has("openrouter") && !blockedProviders.has("openrouter")) {
    try {
      const openRouterCatalog = await getOpenRouterCatalog();
      const openRouterCaps: Record<string, ModelCapabilityEntry> = {};
      for (const openRouterModel of openRouterCatalog.data || []) {
        await maybeYieldCatalogBuild();
        if (!openRouterModel?.id || typeof openRouterModel.id !== "string") continue;
        const qualifiedId = qualifyOpenRouterModelId(openRouterModel.id);
        if (models.some((existingModel: any) => existingModel?.id === qualifiedId)) continue;

        const inputModalities = normalizeOpenRouterModalities(
          openRouterModel.architecture?.input_modalities
        );
        const outputModalities = normalizeOpenRouterModalities(
          openRouterModel.architecture?.output_modalities
        );
        const modelType = getOpenRouterModelType(inputModalities, outputModalities);
        if (openRouterSynced && modelType !== "decisions") continue;
        const isFree = isOpenRouterFreeModel(openRouterModel);
        if (hidePaid && !isFree) continue;
        // #9293: respect per-model hidden flags (e.g. operator hid google/chirp-3
        // from the OpenRouter provider, so it should not appear in the live catalog).
        if (isModelHiddenBulk("openrouter", openRouterModel.id)) continue;
        // #20970: the auto/* pool checks ("openrouter", <vendor/model>) — use the
        // raw OpenRouter id, not the `openrouter/`-qualified listing id.
        if (shouldHideByExposure("openrouter", openRouterModel.id)) continue;
        // Same connection-level exclusion (health-check excludedModels) as the synced path.
        if (isExcludedByProviderConnections("openrouter", openRouterModel.id)) continue;
        const supportedParameters = Array.isArray(openRouterModel.supported_parameters)
          ? openRouterModel.supported_parameters
          : [];
        const capabilities: Record<string, boolean> = {};
        if (inputModalities.includes("image")) capabilities.vision = true;
        if (
          supportedParameters.includes("reasoning") ||
          supportedParameters.includes("include_reasoning")
        ) {
          capabilities.reasoning = true;
        }
        if (supportedParameters.includes("tools")) capabilities.tool_calling = true;
        if (
          supportedParameters.includes("structured_outputs") ||
          supportedParameters.includes("response_format")
        ) {
          capabilities.structured_output = true;
        }

        models.push({
          id: qualifiedId,
          object: "model",
          created: openRouterModel.created || timestamp,
          owned_by: "openrouter",
          permission: [],
          root: openRouterModel.id,
          parent: null,
          name: getOpenRouterDisplayName(openRouterModel),
          type: modelType,
          ...(isFree ? { free: true } : {}),
          ...(typeof openRouterModel.context_length === "number"
            ? { context_length: openRouterModel.context_length }
            : {}),
          ...(typeof openRouterModel.top_provider?.max_completion_tokens === "number"
            ? { max_output_tokens: openRouterModel.top_provider.max_completion_tokens }
            : {}),
          ...(inputModalities.length > 0 ? { input_modalities: inputModalities } : {}),
          ...(outputModalities.length > 0 ? { output_modalities: outputModalities } : {}),
          ...(Object.keys(capabilities).length > 0 ? { capabilities } : {}),
        });
        const capEntry = openRouterCapabilityEntry(
          openRouterModel,
          inputModalities,
          outputModalities,
          capabilities
        );
        if (capEntry) openRouterCaps[openRouterModel.id] = capEntry;
      }
      if (!openRouterSynced) upsertSyncedCapabilities("openrouter", openRouterCaps);
    } catch (err) {
      console.error("[catalog] Error loading OpenRouter catalog:", err);
    }
  }

  // Helper: check if a provider is active (by provider id or alias)
  const isProviderActive = (provider: string) => {
    if (activeAliases.size === 0) return false; // No active connections = show nothing
    const alias = providerIdToAlias[provider] || provider;
    const canonicalProviderId = resolveCanonicalProviderId(alias, provider);

    // FIX #1752: Ensure blocked providers are not returned for non-chat models
    if (
      blockedProviders.has(alias) ||
      blockedProviders.has(canonicalProviderId) ||
      blockedProviders.has(provider) ||
      isKimiApiProviderBlocked(canonicalProviderId, blockedProviders)
    ) {
      return false;
    }

    return activeAliases.has(alias) || activeAliases.has(provider);
  };

  const findEquivalentSpecialtyModel = (
    providerId: string,
    rawModelId: string,
    type: string,
    scopedModelId: string
  ) =>
    models.find((model: any) => {
      if (model?.id === scopedModelId) return true;
      if (model?.owned_by !== providerId || model?.type !== type) return false;
      const existingRoot =
        typeof model?.root === "string"
          ? model.root
          : typeof model?.id === "string"
            ? model.id.split("/").pop()
            : null;
      return existingRoot === rawModelId;
    });

  const hasEquivalentSpecialtyModel = (
    providerId: string,
    rawModelId: string,
    type: string,
    scopedModelId: string
  ) => findEquivalentSpecialtyModel(providerId, rawModelId, type, scopedModelId) !== undefined;

  // Provider-relative id for the hidden-model lookup (catalogSpecialtyVisibility.ts).
  const getSpecialtyModelRelativeId = specialtyRelativeIdResolver(
    resolveCanonicalProviderId,
    providerIdToAlias
  );

  // Add embedding models (filtered by active providers)
  for (const embModel of getAllEmbeddingModels()) {
    await maybeYieldCatalogBuild();
    if (!isProviderActive(embModel.provider)) continue;
    const rawModelId = getSpecialtyModelRelativeId(embModel.id, embModel.provider);
    if (!providerSupportsModel(embModel.provider, rawModelId)) continue;
    if (isModelHiddenBulk(embModel.provider, rawModelId, null, "embeddings")) continue;
    const existingEmbedding = findEquivalentSpecialtyModel(
      embModel.provider,
      rawModelId,
      "embedding",
      embModel.id
    );
    if (existingEmbedding) {
      // Discovery publishes no vector width, so the registry is the authority.
      if (embModel.dimensions !== undefined) {
        existingEmbedding.dimensions = embModel.dimensions;
      }
      // A provider that does not report its endpoints leaves the model unclassified. Being in
      // the embedding registry is that statement, so make it rather than leave it untyped.
      if (!existingEmbedding.type) {
        existingEmbedding.type = "embedding";
      }
      continue;
    }
    models.push({
      id: embModel.id,
      object: "model",
      created: timestamp,
      owned_by: embModel.provider,
      root: rawModelId,
      type: "embedding",
      dimensions: embModel.dimensions,
    });
  }

  // Add image models (filtered by active providers).
  // AI Horde image workers come and go — refresh the live detector first.
  if (options.refreshAiHorde !== false && isProviderActive("aihorde")) {
    try {
      await aiHordeImageCatalog.ensureFresh();
    } catch {
      // Keep the last good snapshot (or none) if Horde is unreachable.
    }
  }
  const qoderImageConnections = getConnectionsForProvider("qoder", providerIdToAlias.qoder).filter(
    (connection) => connection.qoderImageEligible
  );
  for (const imgModel of getAllImageModels()) {
    await maybeYieldCatalogBuild();
    if (!isProviderActive(imgModel.provider)) continue;
    const parsedImageModel = parseImageModel(imgModel.id);
    const rawModelId =
      parsedImageModel.provider === imgModel.provider && parsedImageModel.model
        ? parsedImageModel.model
        : getSpecialtyModelRelativeId(imgModel.id, imgModel.provider);
    if (!providerSupportsModel(imgModel.provider, rawModelId)) continue;
    if (
      imgModel.provider === "qoder" &&
      !hasEligibleConnectionForModel(qoderImageConnections, rawModelId)
    )
      continue;
    if (isModelHiddenBulk(imgModel.provider, rawModelId, null, "images")) continue;
    // One row per id: the image row also names the chat endpoint when the model answers there.
    const alsoChat = isChatCapableImageModel(imgModel.provider, rawModelId);
    models.push({
      id: imgModel.id,
      object: "model",
      created: timestamp,
      owned_by: imgModel.provider,
      type: "image",
      supported_sizes: imgModel.supportedSizes,
      input_modalities: imgModel.inputModalities || ["text"],
      output_modalities: alsoChat ? ["text", "image"] : ["image"],
      ...(alsoChat ? { supported_endpoints: ["chat", "images"] } : {}),
      ...(imgModel.description ? { description: imgModel.description } : {}),
      ...(imgModel.mediaCapabilities ? { media_capabilities: imgModel.mediaCapabilities } : {}),
    });
  }

  // Add rerank models (filtered by active providers)
  for (const rerankModel of getAllRerankModels()) {
    await maybeYieldCatalogBuild();
    if (!isProviderActive(rerankModel.provider)) continue;
    const rawModelId = getSpecialtyModelRelativeId(rerankModel.id, rerankModel.provider);
    if (!providerSupportsModel(rerankModel.provider, rawModelId)) continue;
    if (isModelHiddenBulk(rerankModel.provider, rawModelId, null, "rerank")) continue;
    if (hasEquivalentSpecialtyModel(rerankModel.provider, rawModelId, "rerank", rerankModel.id)) {
      continue;
    }
    models.push({
      id: rerankModel.id,
      object: "model",
      created: timestamp,
      owned_by: rerankModel.provider,
      root: rawModelId,
      type: "rerank",
    });
  }

  const customModelsMap = await getAllCustomModels().catch(() => {
    console.log("Could not fetch custom models");
    return {};
  });

  // Add built-in and custom audio models using the audio routing prefix.
  for (const audioModel of getAllAudioModels(customModelsMap)) {
    await maybeYieldCatalogBuild();
    const connectionProvider = audioModel.credentialProviderId ?? audioModel.provider;
    if (!isProviderActive(connectionProvider) || blockedProviders.has(audioModel.provider))
      continue;
    const rawModelId = getSpecialtyModelRelativeId(audioModel.id, audioModel.provider);
    if (!providerSupportsModel(connectionProvider, rawModelId)) continue;
    if (isModelHiddenBulk(audioModel.provider, rawModelId, connectionProvider, "audio")) continue;
    if (audioModel.custom && shouldHideByExposure(connectionProvider, rawModelId)) continue;
    models.push({
      id: audioModel.id,
      object: "model",
      created: timestamp,
      owned_by: audioModel.provider,
      type: "audio",
      subtype: audioModel.subtype,
      ...(audioModel.custom
        ? {
            name: audioModel.name,
            root: rawModelId,
            custom: true,
            api_format: SPEECH_ENDPOINT,
            supported_endpoints: [SPEECH_ENDPOINT],
          }
        : {}),
    });
  }

  // Add moderation models (filtered by active providers)
  for (const modModel of getAllModerationModels()) {
    await maybeYieldCatalogBuild();
    if (!isProviderActive(modModel.provider)) continue;
    const rawModelId = getSpecialtyModelRelativeId(modModel.id, modModel.provider);
    if (!providerSupportsModel(modModel.provider, rawModelId)) continue;
    if (isModelHiddenBulk(modModel.provider, rawModelId, null, "moderation")) continue;
    models.push({
      id: modModel.id,
      object: "model",
      created: timestamp,
      owned_by: modModel.provider,
      type: "moderation",
    });
  }

  // Add video models (filtered by active providers)
  for (const videoModel of getAllVideoModels()) {
    await maybeYieldCatalogBuild();
    if (!isProviderActive(videoModel.provider)) continue;
    const rawModelId = getSpecialtyModelRelativeId(videoModel.id, videoModel.provider);
    if (!providerSupportsModel(videoModel.provider, rawModelId)) continue;
    if (isModelHiddenBulk(videoModel.provider, rawModelId, null, "videos")) continue;
    models.push({
      id: videoModel.id,
      object: "model",
      created: timestamp,
      owned_by: videoModel.provider,
      type: "video",
      supported_sizes: videoModel.supportedSizes,
      input_modalities: ["text"],
      output_modalities: ["video"],
      ...(videoModel.mediaCapabilities ? { media_capabilities: videoModel.mediaCapabilities } : {}),
    });
  }

  // Add music models (filtered by active providers)
  for (const musicModel of getAllMusicModels()) {
    await maybeYieldCatalogBuild();
    if (!isProviderActive(musicModel.provider)) continue;
    const rawModelId = getSpecialtyModelRelativeId(musicModel.id, musicModel.provider);
    if (!providerSupportsModel(musicModel.provider, rawModelId)) continue;
    if (isModelHiddenBulk(musicModel.provider, rawModelId, null, "music")) continue;
    models.push({
      id: musicModel.id,
      object: "model",
      created: timestamp,
      owned_by: musicModel.provider,
      type: "music",
    });
  }

  for (const decisionModel of getAllSystemOneModels()) {
    await maybeYieldCatalogBuild();
    const { provider } = decisionModel;
    const model = getSpecialtyModelRelativeId(decisionModel.id, provider);
    if (!isProviderActive(provider) || !providerSupportsModel(provider, model)) continue;
    if (isModelHiddenBulk(provider, model, null, "decisions")) continue;
    if (shouldHidePaid(provider, model) || shouldHideByExposure(provider, model)) continue;

    upsertDecisionCatalogModel(models, decisionModel, model, timestamp);
  }

  const storedGeminiApiKeyConnections = appendDecisionsCatalogModels({
    connections,
    models,
    timestamp,
    isProviderActive,
    providerSupportsModel,
    isModelHiddenBulk,
    shouldHidePaid,
    shouldHideByExposure,
  });

  // Add custom models (user-defined)
  try {
    for (const [providerId, rawProviderCustomModels] of Object.entries(customModelsMap)) {
      await maybeYieldCatalogBuild();
      // Curated providers publish no upstream catalog, but an operator-added id is a
      // local decision: it must reach /v1/models or it is unusable for routing (#18018).
      // Rows a discovery sync imported are stale on those providers and stay out (#8451).
      const curatedProvider = providerUsesCuratedModelsOnly(providerId);
      const speechProvider = getSpeechProviderForConnection(providerId);
      if (providerId === "reka") continue;
      const providerCustomModels: CustomModelEntry[] = Array.isArray(rawProviderCustomModels)
        ? rawProviderCustomModels.filter(
            (model): model is CustomModelEntry =>
              !!model && typeof model === "object" && !Array.isArray(model)
          )
        : [];
      if (providerId === "gemini") {
        // A PUT that only edits another setting can seed name=id; keep discovery's
        // display name in that case, and ignore labels copied in by importers.
        for (const model of providerCustomModels) {
          await maybeYieldCatalogBuild();
          if (model.source !== "manual" || model.isHidden === true || typeof model.id !== "string")
            continue;
          const name = typeof model.name === "string" ? model.name.trim() : "";
          if (!name || name === model.id) continue;
          const row = advertisedGeminiRows.get(model.id);
          if (row) row.name = name;
        }
        continue;
      }
      // For compatible providers, use the prefix from provider nodes
      const prefix = providerIdToPrefix[providerId];
      const alias = prefix || providerIdToAlias[providerId] || providerId;
      const canonicalProviderId = resolveCanonicalProviderId(alias, providerId);
      if (isKimiApiProviderBlocked(canonicalProviderId, blockedProviders)) continue;
      // #12058: see the static loop — the alias row is the only row here.
      const selfAliased = canonicalProviderId === alias;

      // Only include if provider is active — check alias, canonical ID, raw providerId,
      // or the parent provider type (for compatible providers whose node ID is a UUID)
      const parentProviderType = nodeIdToProviderType[providerId];
      if (
        !activeAliases.has(alias) &&
        !activeAliases.has(canonicalProviderId) &&
        !activeAliases.has(providerId) &&
        !(parentProviderType && activeAliases.has(parentProviderType))
      )
        continue;

      for (const model of providerCustomModels) {
        await maybeYieldCatalogBuild();
        if (speechProvider && isCustomSpeechModel(model)) continue;
        const modelId = typeof model.id === "string" ? model.id : null;
        if (!modelId) continue;
        // A stored row can carry a stacked copy of this node's prefix or a
        // built-in provider's distinct public alias (written before the write
        // paths normalized ids); collapse it so the row emits `<alias>/<bare>`
        // and merges onto the real catalog row instead of creating a ghost.
        // Self-aliased canonical providers (`nvidia/nemotron-*`) and
        // alias-namespaced upstreams (`freetheai`'s `fta/*`) stay untouched.
        const bareModelId = stripStoredModelPrefix(modelId, {
          nodePrefix: prefix,
          alias,
          providerId,
          canonicalProviderId,
        });
        const codexLive = resolveCodexLiveModel(canonicalProviderId, bareModelId);
        if ((curatedProvider || codexLive) && isDiscoveryImportedCustomSource(model.source))
          continue;
        if (
          !isUnifiedChatSourceModelSelectable(
            canonicalProviderId,
            { ...model, id: bareModelId },
            getConnectionsForProvider
          )
        )
          continue;
        if (model.isHidden === true && !revealHidden) continue;
        if (
          isModelHiddenBulk(providerId, modelId, canonicalProviderId) ||
          (bareModelId !== modelId &&
            isModelHiddenBulk(providerId, bareModelId, canonicalProviderId))
        )
          continue;
        // Gate on the emitted identity too: rules keyed on the bare
        // upstream id (hide lists, exposure denylist, connection
        // eligibility) must also catch a legacy stacked row.
        if (
          isExcludedByProviderConnections(canonicalProviderId, modelId) ||
          (bareModelId !== modelId &&
            isExcludedByProviderConnections(canonicalProviderId, bareModelId))
        )
          continue;
        // #6328: apply hidePaidModels to user-defined custom rows too. A local custom
        // row flagged isFree:true stays trusted, even outside the free-tier catalog.
        if (
          (model as { isFree?: unknown }).isFree !== true &&
          (shouldHidePaid(
            canonicalProviderId,
            modelId,
            (model as { pricing?: unknown }).pricing,
            (model as any).isFree
          ) ||
            (bareModelId !== modelId &&
              shouldHidePaid(
                canonicalProviderId,
                bareModelId,
                (model as { pricing?: unknown }).pricing,
                (model as any).isFree
              )))
        )
          continue;
        if (
          shouldHideByExposure(canonicalProviderId, modelId) ||
          (bareModelId !== modelId && shouldHideByExposure(canonicalProviderId, bareModelId))
        )
          continue;
        // noAuth providers have no connection rows; keep auth providers gated. (#2798/#3200)
        const isNoAuthProvider =
          isNoAuthProviderKey(canonicalProviderId, providerId, alias) &&
          !isLocalCliUnavailable(canonicalProviderId, providerId, alias);
        if (
          (!isNoAuthProvider ||
            isNoAuthProviderBlocked(blockedProviders, canonicalProviderId, providerId, alias)) &&
          !(
            hasEligibleConnectionForModel(
              getConnectionsForProvider(alias, canonicalProviderId, providerId, parentProviderType),
              modelId
            ) ||
            (bareModelId !== modelId &&
              hasEligibleConnectionForModel(
                getConnectionsForProvider(
                  alias,
                  canonicalProviderId,
                  providerId,
                  parentProviderType
                ),
                bareModelId
              ))
          )
        ) {
          continue;
        }

        // A custom row is the operator-owned overlay for the same provider/model.
        // Preserve catalog identity and discovered metadata, but let every field
        // explicitly stored on the custom row determine the effective metadata.
        const aliasId = codexLive?.id ?? `${alias}/${bareModelId}`;
        const canonicalRowId = `${canonicalProviderId}/${bareModelId}`;
        const aliasIndex = models.findIndex((m) => m.id === aliasId);
        // Preserve the existing canonical-only fallback when the alias row is suppressed.
        const canonicalOnlyFallback = !includeAlias && aliasIndex === -1;
        // In dual mode, update only an existing canonical mirror with the expected owner.
        const canOverlayDualMirror =
          includeAlias && includeCanonical && !prefix && !isNoAuthProvider;
        const canonicalIndex =
          canonicalRowId !== aliasId && (canonicalOnlyFallback || canOverlayDualMirror)
            ? models.findIndex(
                (m) =>
                  m.id === canonicalRowId &&
                  (canonicalOnlyFallback ||
                    m.owned_by === resolvePublicOwnerId(providerId, canonicalProviderId))
              )
            : -1;
        for (const existingIndex of [aliasIndex, canonicalIndex]) {
          if (existingIndex === -1) continue;
          const existing = models[existingIndex] as Record<string, unknown> & { id: string };
          const { endpoints, apiFormat } = customOverlayEndpointFields(model, existing);
          const customVision = model.supportsVision
            ? getCustomVisionCapabilityFields(model, aliasId, bareModelId)
            : null;
          const visionFields =
            typeof model.supportsVision === "boolean"
              ? model.supportsVision && customVision
                ? {
                    ...customVision,
                    capabilities: {
                      ...((existing.capabilities as Record<string, unknown>) || {}),
                      ...customVision.capabilities,
                    },
                  }
                : {
                    capabilities: {
                      ...((existing.capabilities as Record<string, unknown>) || {}),
                      vision: false,
                    },
                    input_modalities: ["text"],
                    output_modalities: ["text"],
                  }
              : null;
          models[existingIndex] = mergeCustomModelMetadata(existing, {
            id: existing.id,
            ...(typeof model.name === "string" ? { name: model.name } : {}),
            ...(apiFormat ? { api_format: apiFormat } : {}),
            ...overlayEndpoints(endpoints),
            ...(typeof model.inputTokenLimit === "number"
              ? { context_length: model.inputTokenLimit }
              : {}),
            ...(typeof model.outputTokenLimit === "number"
              ? { max_output_tokens: model.outputTokenLimit }
              : {}),
            ...(visionFields || {}),
            ...(codexLive ? CODEX_LIVE_CATALOG_FIELDS : {}),
            custom: true,
          });
        }
        // A mirror match does not suppress the existing missing-alias emission path.
        if (aliasIndex !== -1 || (!includeAlias && canonicalIndex !== -1)) continue;

        const endpoints = nodeModelEndpoints(model.supportedEndpoints, nodeApiTypes[providerId]);
        const apiFormat =
          typeof model.apiFormat === "string" ? model.apiFormat : "chat-completions";
        const classification = classifyModelSupportedEndpoints(endpoints);
        const modelType = classification.type;
        if (
          modelType &&
          hasEquivalentSpecialtyModel(canonicalProviderId, bareModelId, modelType, aliasId)
        ) {
          continue;
        }
        const visionFields = !modelType
          ? getCustomVisionCapabilityFields(model, aliasId, bareModelId)
          : null;

        if (
          codexLive ||
          includeAlias ||
          Boolean(prefix) ||
          selfAliased ||
          noAuthAliasOnly(canonicalProviderId, alias, providerId)
        ) {
          models.push({
            id: aliasId,
            object: "model",
            created: timestamp,
            owned_by: resolvePublicOwnerId(providerId, canonicalProviderId),
            permission: [],
            root: codexLive?.model ?? bareModelId,
            parent: null,
            custom: true,
            ...(typeof model.name === "string" ? { name: model.name } : {}),
            ...(modelType ? { type: modelType } : {}),
            ...(classification.subtype ? { subtype: classification.subtype } : {}),
            ...(apiFormat !== "chat-completions" ? { api_format: apiFormat } : {}),
            ...(endpoints.length > 1 || !endpoints.includes("chat")
              ? { supported_endpoints: endpoints }
              : {}),
            ...(typeof model.inputTokenLimit === "number"
              ? { context_length: model.inputTokenLimit }
              : {}),
            ...(typeof (model as any).outputTokenLimit === "number"
              ? { max_output_tokens: (model as any).outputTokenLimit }
              : {}),
            ...(visionFields || {}),
            ...(codexLive ? CODEX_LIVE_CATALOG_FIELDS : {}),
          });
        }

        if (
          !codexLive &&
          includeCanonical &&
          canonicalProviderId !== alias &&
          !prefix &&
          !isNoAuthProvider
        ) {
          const providerPrefixedId = `${canonicalProviderId}/${bareModelId}`;
          if (models.some((m) => m.id === providerPrefixedId)) continue;
          const providerVisionFields = !modelType
            ? getCustomVisionCapabilityFields(model, providerPrefixedId, bareModelId)
            : null;
          models.push({
            id: providerPrefixedId,
            object: "model",
            created: timestamp,
            owned_by: resolvePublicOwnerId(providerId, canonicalProviderId),
            permission: [],
            root: bareModelId,
            parent: includeAlias ? aliasId : null,
            custom: true,
            ...(typeof model.name === "string" ? { name: model.name } : {}),
            ...(modelType ? { type: modelType } : {}),
            ...(typeof model.inputTokenLimit === "number"
              ? { context_length: model.inputTokenLimit }
              : {}),
            ...(typeof (model as any).outputTokenLimit === "number"
              ? { max_output_tokens: (model as any).outputTokenLimit }
              : {}),
            ...(providerVisionFields || {}),
          });
        }
      }
    }
  } catch (e) {
    console.log("Could not fetch custom models");
  }

  // Port of decolua/9router#730 — surface models registered ONLY through a model
  // alias (`key_value` namespace `modelAliases`, value `"<providerKey>/<modelId>"`).
  // Without this walk, a compatible-provider entry like `setModelAlias("kimi-k2.6",
  // "custom/kimi-k2.6")` resolves at request time but never shows up in `/v1/models`.
  // We respect the same gating as the static/custom listing path: provider must be
  // active (or noAuth+unblocked), model must not be hidden, and the canonical alias
  // entry must not already exist (so we don't shadow combo / synced / custom rows).
  try {
    const modelAliases = await getSelectableModelAliases();
    const aliasBacked = extractAliasBackedModels(modelAliases);
    // One synced-catalog read per provider for the stale-target check below.
    const aliasTargetCatalogs = new Map<string, Promise<ActiveSyncedCatalog>>();
    for (const { providerKey, modelId } of aliasBacked) {
      await maybeYieldCatalogBuild();
      const canonicalProviderId = resolveCanonicalProviderId(providerKey);
      if (!canonicalProviderId) continue;
      if (
        blockedProviders.has(providerKey) ||
        blockedProviders.has(canonicalProviderId) ||
        isKimiApiProviderBlocked(canonicalProviderId, blockedProviders) ||
        isNoAuthProviderBlocked(blockedProviders, canonicalProviderId, providerKey)
      ) {
        continue;
      }

      // #8958/#9034: honor the compatible-provider node prefix (as the synced/custom
      // loops do) so an alias-backed entry publishes `prefix/model` instead of the
      // raw provider-node UUID. Without the providerIdToPrefix lookup, `alias` fell
      // through to `providerKey` (the UUID) and the dedupe below — which only checks
      // `alias/model` and `providerKey/model`, both UUID-prefixed — never matched the
      // correct `prefix/model` row already emitted, leaking a duplicate UUID entry
      // even under MODELS_CATALOG_PREFIX_MODE=alias.
      const nodePrefix = providerIdToPrefix[providerKey] || providerIdToPrefix[canonicalProviderId];
      const alias = nodePrefix || providerIdToAlias[canonicalProviderId] || providerKey;
      if (
        !activeAliases.has(alias) &&
        !activeAliases.has(canonicalProviderId) &&
        !activeAliases.has(providerKey)
      ) {
        continue;
      }

      // Alias values can embed a node prefix or distinct built-in alias twice
      // (qualified from an already-prefixed id); collapse so emission stays
      // `<alias>/<bare>`.
      const bareModelId = stripStoredModelPrefix(modelId, {
        nodePrefix,
        alias,
        providerId: providerKey,
        canonicalProviderId,
      });

      if (!isCatalogModelServed(canonicalProviderId, bareModelId, getConnectionsForProvider))
        continue;
      if (
        isModelHiddenBulk(providerKey, modelId, canonicalProviderId) ||
        (bareModelId !== modelId &&
          isModelHiddenBulk(providerKey, bareModelId, canonicalProviderId))
      )
        continue;
      // Gate on the emitted identity too (see the custom-row loop).
      if (
        isExcludedByProviderConnections(canonicalProviderId, modelId) ||
        (bareModelId !== modelId &&
          isExcludedByProviderConnections(canonicalProviderId, bareModelId))
      )
        continue;
      // #6328: apply hidePaidModels to alias-backed rows too. Alias mappings
      // point at providerKey/modelId with no pricing, so shouldHidePaid()
      // decides via the FREE_MODEL_IDS_BY_PROVIDER catalog tier.
      if (
        shouldHidePaid(canonicalProviderId, modelId) ||
        (bareModelId !== modelId && shouldHidePaid(canonicalProviderId, bareModelId))
      )
        continue;
      if (
        shouldHideByExposure(canonicalProviderId, modelId) ||
        (bareModelId !== modelId && shouldHideByExposure(canonicalProviderId, bareModelId))
      )
        continue;
      // Last: it reads the provider's synced catalog, so run it only for rows that would
      // otherwise be emitted. Same live-catalog check dispatch applies: skip built-in
      // provider targets a fresh synced catalog no longer lists (e.g. retired models).
      // Custom nodes keep their explicitly aliased ids.
      if (
        !nodePrefix &&
        (await isAliasTargetMissingFromLiveCatalog(
          canonicalProviderId,
          modelId,
          aliasTargetCatalogs
        ))
      ) {
        continue;
      }

      const aliasId = `${alias}/${bareModelId}`;
      const rawPrefixedId = `${providerKey}/${modelId}`;
      if (
        models.some((m: any) => m?.id === aliasId) ||
        models.some((m: any) => m?.id === rawPrefixedId)
      ) {
        continue;
      }

      const visionFields =
        getVisionCapabilityFields(aliasId) ||
        getVisionCapabilityFields(modelId) ||
        (bareModelId !== modelId && getVisionCapabilityFields(bareModelId));

      // #12058: see the static loop — the alias row is the only row here.
      const selfAliased = canonicalProviderId === alias;
      if (includeAlias || Boolean(nodePrefix) || selfAliased) {
        models.push({
          id: aliasId,
          object: "model",
          created: timestamp,
          owned_by: resolvePublicOwnerId(providerKey, canonicalProviderId),
          permission: [],
          root: bareModelId,
          parent: null,
          ...(visionFields || {}),
        });
      }
      if (
        includeCanonical &&
        canonicalProviderId !== alias &&
        !nodePrefix &&
        !isNoAuthProviderKey(canonicalProviderId) &&
        prefixRoutesToProvider(canonicalProviderId, canonicalProviderId)
      ) {
        const providerPrefixedId = `${canonicalProviderId}/${bareModelId}`;
        if (models.some((m: any) => m?.id === providerPrefixedId)) continue;
        const providerVisionFields =
          getVisionCapabilityFields(providerPrefixedId) ||
          getVisionCapabilityFields(modelId) ||
          (bareModelId !== modelId && getVisionCapabilityFields(bareModelId));
        models.push({
          id: providerPrefixedId,
          object: "model",
          created: timestamp,
          owned_by: resolvePublicOwnerId(providerKey, canonicalProviderId),
          permission: [],
          root: bareModelId,
          parent: includeAlias ? aliasId : null,
          ...(providerVisionFields || {}),
        });
      }
    }
  } catch (e) {
    console.log("Could not fetch model aliases");
  }

  // Add managed fallback models for compatible providers that don't import a model list.
  for (const conn of connections) {
    const providerId = typeof conn.provider === "string" ? conn.provider : null;
    if (!providerId) continue;
    if (blockedProviders.has(providerId) || isKimiApiProviderBlocked(providerId, blockedProviders))
      continue;

    const fallbackModels = getCompatibleFallbackModels(providerId);
    if (!Array.isArray(fallbackModels) || fallbackModels.length === 0) continue;

    const prefix = providerIdToPrefix[providerId];
    const alias = prefix || providerIdToAlias[providerId] || providerId;
    const canonicalProviderId = resolveCanonicalProviderId(alias, providerId);

    for (const model of fallbackModels) {
      await maybeYieldCatalogBuild();
      const modelId = typeof model.id === "string" ? model.id : null;
      if (!modelId) continue;
      if (isModelHiddenBulk(providerId, modelId, canonicalProviderId)) continue;
      if (isExcludedByProviderConnections(canonicalProviderId, modelId)) continue;
      // #6328: apply hidePaidModels to managed-fallback rows too. Compatible
      // provider fallbacks lack pricing; shouldHidePaid() decides via the
      // FREE_MODEL_IDS_BY_PROVIDER catalog tier.
      if (shouldHidePaid(canonicalProviderId, modelId, (model as { pricing?: unknown }).pricing))
        continue;
      if (shouldHideByExposure(canonicalProviderId, modelId)) continue;
      if (!hasEligibleConnectionForModel([conn], modelId)) continue;

      const aliasId = `${alias}/${modelId}`;
      if (models.some((m) => m.id === aliasId)) continue;

      const visionFields = getVisionCapabilityFields(aliasId) || getVisionCapabilityFields(modelId);
      const contextLength =
        typeof model.contextLength === "number" ? model.contextLength : undefined;

      models.push({
        id: aliasId,
        object: "model",
        created: timestamp,
        owned_by: resolvePublicOwnerId(providerId, canonicalProviderId),
        permission: [],
        root: modelId,
        parent: null,
        ...(contextLength ? { context_length: contextLength } : {}),
        ...(visionFields || {}),
      });
    }
  }

  // Account catalogs are version-specific. Load one snapshot for all Live rows.
  const codexLiveConnectionIds = new Map<string, Set<string>>();
  let liveSnapshot:
    Awaited<ReturnType<typeof getSyncedAvailableModelsByConnection>> | null | undefined;
  for (let index = models.length - 1; index >= 0; index--) {
    const row = models[index];
    if (row.owned_by !== "codex" || typeof row.id !== "string") continue;
    const target = resolveCodexLiveModel("codex", row.id);
    if (!target || row.id !== target.id) continue;
    if (liveSnapshot === undefined)
      liveSnapshot = await getSyncedAvailableModelsByConnection("codex").catch(() => null);
    const ids =
      liveSnapshot &&
      getCodexLiveConnectionIds(
        getConnectionsForProvider("codex", "cx"),
        row.custom === true,
        target,
        liveSnapshot
      );
    if (ids?.size) codexLiveConnectionIds.set(target.id, ids);
    else models.splice(index, 1);
  }

  // Legacy saved combos may use an auto/* id. Preserve them for listings
  // that suppress built-in auto rows, in their original saved order.
  const modelsWithoutShadowing =
    savedComboRows.length !== providerRowStart - autoRowCount
      ? [...savedComboRows, ...models.slice(providerRowStart)]
      : undefined;
  return {
    ...context,
    models,
    autoRowCount,
    modelsWithoutShadowing,
    // Key scope has always checked the full listing ID, while the registry loop checks the raw ID.
    qoderImageEligibility: getQoderImageEligibility(qoderImageConnections, models),
    codexLiveConnectionIds,
    geminiDecisionsEligibility: getGeminiDecisionsEligibility(
      storedGeminiApiKeyConnections,
      models
    ),
  };
}

async function buildUnifiedModelsCatalogBase(
  prefix: CatalogPrefix,
  settings: Record<string, unknown>,
  revealHidden: boolean,
  options: CatalogWarmupOptions = {}
) {
  catalogBaseBuildCount++;
  return prepareCatalogBuild(prefix, settings, revealHidden, { includeModels: true, ...options });
}

const CATALOG_BASE_CACHE_MAX_ENTRIES = 8;
const catalogBaseCache = new Map<string, { base: CatalogBase; expiresAt: number }>();
const catalogBaseInFlight = new Map<string, Promise<CatalogBase>>();
let catalogBaseGeneration = getModelCatalogCacheVersion();
let catalogBaseBuildCount = 0;

/**
 * Test reset: drops the response cache (catalogCache.ts) and the shared base, so a
 * test that changes state the catalog version does not track (an env-var key) gets
 * a fresh build.
 */
export function __resetCatalogBuilderRunsForTest(): void {
  resetCatalogResponseCacheForTest();
  catalogBaseCache.clear();
  catalogBaseInFlight.clear();
  catalogBaseGeneration = getModelCatalogCacheVersion();
}

export function getCatalogBaseBuildCountForTests(): number {
  return catalogBaseBuildCount;
}

export function __serializeCachedCatalogBasesForTest(): string {
  return JSON.stringify([...catalogBaseCache.values()].map(({ base }) => base));
}

function getSharedCatalogBase(
  prefix: CatalogPrefix,
  settings: Record<string, unknown>,
  revealHidden: boolean,
  generation: string,
  options: CatalogWarmupOptions = {}
): Promise<CatalogBase> {
  const currentGeneration = getModelCatalogCacheVersion();
  if (catalogBaseGeneration !== currentGeneration) {
    catalogBaseCache.clear();
    catalogBaseInFlight.clear();
    catalogBaseGeneration = currentGeneration;
  }
  // The settings read started before an invalidation. Only its original caller
  // may use the result, and it must not join or overwrite the new generation.
  if (generation !== currentGeneration) {
    return buildUnifiedModelsCatalogBase(prefix, settings, revealHidden, options);
  }

  const visibility = resolveCatalogCacheVisibility(settings);
  // Pagination, configured-only and combos-only filtering, and the Codex envelope
  // are applied to the response. They all use the same base.
  const cacheKey = JSON.stringify([
    prefix,
    visibility.hideAutoCombos,
    visibility.hideNoThinkVariants,
    revealHidden,
    visibility.leanCatalog,
    isSystemOneGeminiBackendEnabled(),
  ]);
  const cached = catalogBaseCache.get(cacheKey);
  if (cached) {
    catalogBaseCache.delete(cacheKey);
    if (cached.expiresAt > Date.now()) {
      catalogBaseCache.set(cacheKey, cached);
      return Promise.resolve(cached.base);
    }
  }

  const inFlight = catalogBaseInFlight.get(cacheKey);
  if (inFlight !== undefined) return inFlight;

  const promise = buildUnifiedModelsCatalogBase(prefix, settings, revealHidden, options)
    .then((base) => {
      if (generation === getModelCatalogCacheVersion()) {
        if (catalogBaseCache.size >= CATALOG_BASE_CACHE_MAX_ENTRIES) {
          const oldest = catalogBaseCache.keys().next().value;
          if (oldest !== undefined) catalogBaseCache.delete(oldest);
        }
        catalogBaseCache.set(cacheKey, { base, expiresAt: Date.now() + getCatalogCacheTtlMs() });
      }
      return base;
    })
    .finally(() => {
      if (catalogBaseInFlight.get(cacheKey) === promise) catalogBaseInFlight.delete(cacheKey);
    });
  catalogBaseInFlight.set(cacheKey, promise);
  return promise;
}

/** Warm the default public catalog base without authenticating or serving a response. */
export async function warmUnifiedModelsCatalogBase(
  options: CatalogWarmupOptions = {}
): Promise<void> {
  // The first OpenRouter catalog read may write new capability rows and invalidate
  // the base it was part of. Rebuild once from the new snapshot in that case.
  for (let attempt = 0; attempt < 2; attempt++) {
    const generation = getModelCatalogCacheVersion();
    const settings = await getSettings();
    await getSharedCatalogBase(null, settings, false, generation, options);
    if (generation === getModelCatalogCacheVersion()) return;
  }
  throw new Error("Catalog state changed while warming");
}

async function resolveCatalogKeyScope(request: Request) {
  const apiKey = extractCatalogApiKey(request);
  const keysDb = apiKey ? await import("@/lib/db/apiKeys") : null;
  // One model check serves the whole listing, so the key's groups are read once (#24671).
  const isModelAllowedForKey = keysDb?.createListingModelAccess();
  const apiKeyPermissions = keysDb && { ...keysDb, isModelAllowedForKey };
  const earlyKeyMeta =
    apiKey && apiKeyPermissions ? await apiKeyPermissions.getApiKeyMetadata(apiKey) : null;
  const keyPostFilters = {
    allowCcDiscoveryAliases: earlyKeyMeta?.allowCcDiscoveryAliases !== false,
    launchView: launchViewFromKeyMetadata(earlyKeyMeta),
    isModelAllowedForKey,
  };
  return { apiKey, apiKeyPermissions, earlyKeyMeta, keyPostFilters };
}

async function buildCatalogQuotaModels(
  allowedQuotas: string[],
  { combos, timestamp, buildQuotaComboMetadata }: CatalogBuildContext
) {
  const { buildQuotaExclusiveModels } = await import("@/lib/quota/quotaCombos");
  return buildQuotaExclusiveModels(allowedQuotas, combos, timestamp, buildQuotaComboMetadata);
}

async function buildQuotaCatalogListing(
  request: Request,
  settings: Record<string, unknown>,
  revealHidden: boolean,
  allowedQuotas: string[],
  keyPostFilters: Awaited<ReturnType<typeof resolveCatalogKeyScope>>["keyPostFilters"]
) {
  const context = await prepareCatalogBuild(
    getRequestedCatalogPrefix(request),
    settings,
    revealHidden,
    {
      includeModels: false,
    }
  );
  const quotaModels = await buildCatalogQuotaModels(allowedQuotas, context);
  return applyCatalogPostFilters(request, dropEffortTierRows(quotaModels, context.leanCatalog), {
    ...context.postFilterContext,
    ...keyPostFilters,
  });
}

function selectCatalogModels(
  { models, autoRowCount, modelsWithoutShadowing }: CatalogBase,
  earlyKeyMeta: ApiKeyMetadata | null,
  combosOnly: boolean | undefined
) {
  // Request-local array; the post-filters and enrichment derive new rows
  // rather than editing the shared rows or their nested metadata.
  const finalModels =
    earlyKeyMeta?.allowAutoCombos === false
      ? (modelsWithoutShadowing?.slice() ?? models.slice(autoRowCount))
      : models.slice();
  // The operator setting intersects with the key's own catalog scope.
  return combosOnly ? finalModels.filter((m) => m.owned_by === "combo") : finalModels;
}

async function applyCatalogKeyScope(
  apiKey: string,
  apiKeyPermissions: typeof import("@/lib/db/apiKeys"),
  models: CatalogBase["models"],
  base: CatalogBase
) {
  // Re-read scope after waiting for the base, as it may have changed during the build.
  const keyMeta = await apiKeyPermissions.getApiKeyMetadata(apiKey);
  if (keyMeta?.allowedQuotas?.length) {
    return buildCatalogQuotaModels(keyMeta.allowedQuotas, base);
  }
  // #6406: an authenticated env-var master key without metadata sees the
  // unscoped catalog, like the anonymous path when auth is disabled.
  if (!keyMeta) return models;

  const { filterCatalogModelsForKey } = await import("./catalogKeyFilter");
  const finalModels = await filterCatalogModelsForKey(
    apiKey,
    models,
    keyMeta,
    apiKeyPermissions,
    createCatalogBuildYielder()
  );
  const allowedIds = keyMeta.allowedConnections;
  const scopedModels = finalModels.filter((model) => {
    if (model.owned_by !== "codex" || typeof model.id !== "string") return true;
    const ids = base.codexLiveConnectionIds.get(model.id);
    if (!ids) return true;
    return (
      (!keyMeta.allowedEndpoints?.length || keyMeta.allowedEndpoints.includes("realtime")) &&
      (!allowedIds?.length || allowedIds.some((id) => ids.has(id)))
    );
  });
  if (!allowedIds?.length) return scopedModels;

  const eligibleQoderImageIds = new Set(
    base.qoderImageEligibility.flatMap(({ id, modelIds }) =>
      allowedIds.includes(id) ? modelIds : []
    )
  );
  const afterQoder = scopedModels.filter(
    (model) =>
      model.owned_by !== "qoder" ||
      model.type !== "image" ||
      (typeof model.id === "string" && eligibleQoderImageIds.has(model.id))
  );
  return filterGeminiDecisionsForKeyScope(afterQoder, allowedIds, base.geminiDecisionsEligibility);
}

function createDefaultContextFallback({
  aliasToProviderId,
  capabilityResolutionSnapshot,
}: CatalogBuildContext) {
  return (model: Record<string, unknown>): number | undefined => {
    if (typeof model.context_length === "number") return undefined;
    if (model.owned_by === "combo") return undefined;
    if (model.type && model.type !== "chat") return undefined;

    const provider = typeof model.owned_by === "string" ? model.owned_by : null;
    if (!provider) return undefined;
    const canonicalId = aliasToProviderId[provider] || provider;

    // #20415: a passthrough provider's default is a placeholder, not a real window.
    const registry = REGISTRY[canonicalId];
    if (registry?.passthroughModels) return undefined;
    if (registry?.defaultContextLength) return registry.defaultContextLength;

    const modelId = contextFallbackModelId(model);
    return modelId
      ? getTokenLimit(canonicalId, modelId, capabilityResolutionSnapshot)
      : getTokenLimit(canonicalId, null, capabilityResolutionSnapshot);
  };
}

function createCatalogEnrichmentSnapshot({
  capabilityResolutionSnapshot,
  providerNodeIdByPrefix,
  textOnlyTransportProviders,
}: CatalogBuildContext): CatalogEnrichmentSnapshot {
  let modelsDevPricing: ReturnType<typeof getModelsDevPricing> | null = null;
  try {
    modelsDevPricing = getModelsDevPricing();
  } catch {
    // Pricing lookup is optional; hardcoded defaults still enrich the response.
  }
  return {
    modelsDevPricing,
    capabilityResolutionSnapshot,
    providerNodeIdsByPrefix: providerNodeIdByPrefix,
    textOnlyTransportProviders,
  };
}

/**
 * A base built without the operator settings (the settings read failed) is used for this
 * request only and never stored in the shared base cache, so the next caller builds one
 * with the operator's visibility filters applied.
 */
function getCatalogBaseForRequest(
  request: Request,
  settings: Record<string, unknown>,
  settingsLoaded: boolean,
  flags: CatalogBuildFlags,
  generation: string
): Promise<CatalogBase> {
  const prefix = getRequestedCatalogPrefix(request);
  const revealHidden = flags.revealHidden === true;
  if (settingsLoaded) return getSharedCatalogBase(prefix, settings, revealHidden, generation);
  return buildUnifiedModelsCatalogBase(prefix, settings, revealHidden);
}

async function buildUnifiedModelsResponseCore(
  request: Request,
  flags: CatalogBuildFlags,
  { generation, settings, settingsLoaded }: CatalogSettingsRead
) {
  const diagnosticHeaders = getCatalogDiagnosticsHeaders({ request });
  try {
    const authRejection = await getModelCatalogAuthRejection(request, settings, diagnosticHeaders);
    if (authRejection) return authRejection;
    const launchRejection = launchAnonymousRemoteRejection(request, diagnosticHeaders);
    if (launchRejection) return launchRejection;

    const { apiKey, apiKeyPermissions, earlyKeyMeta, keyPostFilters } =
      await resolveCatalogKeyScope(request);
    const { isModelAllowedForKey } = keyPostFilters;
    const providerInName = settings.catalogProviderInName === true;
    const responseOptions = { providerInName, isModelAllowedForKey };

    // #8770: quota keys only list their pool's hidden qtSd/* combos. Resolve
    // their combo metadata without starting or waiting on the full catalog.
    if (earlyKeyMeta?.allowedQuotas?.length) {
      const quotaFinal = await buildQuotaCatalogListing(
        request,
        settings,
        flags.revealHidden === true,
        earlyKeyMeta.allowedQuotas,
        keyPostFilters
      );
      return finalizeCatalogResponse(
        request,
        quotaFinal,
        () => undefined,
        diagnosticHeaders,
        undefined,
        responseOptions
      );
    }

    const base = await getCatalogBaseForRequest(
      request,
      settings,
      settingsLoaded,
      flags,
      generation
    );
    let finalModels = selectCatalogModels(base, earlyKeyMeta, flags.combosOnly);
    if (apiKey && apiKeyPermissions) {
      finalModels = await applyCatalogKeyScope(apiKey, apiKeyPermissions, finalModels, base);
    }

    finalModels = await applyCatalogPostFilters(
      request,
      dropEffortTierRows(finalModels, base.leanCatalog),
      { ...base.postFilterContext, ...keyPostFilters }
    );

    const getDefaultContextFallback = createDefaultContextFallback(base);
    let enrichmentSnapshot: CatalogEnrichmentSnapshot | undefined;
    if (finalModels.some((model) => model.owned_by !== "combo")) {
      enrichmentSnapshot = createCatalogEnrichmentSnapshot(base);
      // The production profile identified pricing snapshot construction as the last
      // dominant synchronous stage. Let already-queued health checks run before the
      // remaining in-memory enrichment and JSON serialization.
      await yieldCatalogBuildTurn();
    }

    return finalizeCatalogResponse(
      request,
      finalModels,
      getDefaultContextFallback,
      diagnosticHeaders,
      enrichmentSnapshot,
      responseOptions
    );
  } catch (error) {
    console.log("Error fetching models:", error);
    // Hard rule #12 — this is the realistically reachable 500 for the endpoint
    // (the wrapper's catch only fires on an in-flight rejection), so it must go
    // through the shared sanitizer too. Same status/type/code as before.
    return Response.json(
      buildErrorBody(500, error instanceof Error ? error.message : String(error), undefined, {
        type: "server_error",
        code: INTERNAL_PROXY_ERROR,
      }),
      {
        status: 500,
        headers: diagnosticHeaders,
      }
    );
  }
}
