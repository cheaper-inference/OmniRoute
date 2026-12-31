import { createHash } from "node:crypto";
import {
  canonicalAutoComboProviderId,
  hasNativeAutoComboInventory,
} from "../../config/providerRegistry.ts";
import {
  BROWSER_BACKED_NOAUTH_PROVIDER_IDS,
  getAutoRoutableEmulatedNoAuthProviders,
} from "./emulatedNoAuthAllowlist";
import { AutoComboConfig } from "./engine";
import { MODE_PACKS } from "./modePacks";
import { DEFAULT_WEIGHTS, reliabilityFactor, ScoringWeights } from "./scoring";
import { getCachedProviderConnections } from "@/lib/db/readCache";
import { getSettings } from "@/lib/db/settings";
import { getProviderRegistry } from "./providerRegistryAccessor";
import type { ConnectionFields } from "@/lib/db/encryption";
import { NOAUTH_PROVIDERS, resolveProviderId } from "@/shared/constants/providers";
import { isMicrosoftDesignerWebRetiredProviderId } from "@/shared/constants/designerWebRetirement";
import { isRuntimeRetiredProviderId } from "@/shared/constants/providerRetirement";
import { isCommonChatGptWebRetiredProviderId } from "@/shared/constants/chatgptWebRetirement";
import { hasUsableWebSessionCredential } from "@/shared/providers/webSessionCredentials";
import { isCompatibleProviderConnectionId } from "@/shared/utils/compatibleProviderId";
import { isMediaServiceEnabled, type ConnectionMediaKind } from "@/shared/constants/serviceKinds";
import { defaultLogger as log } from "@omniroute/open-sse/utils/logger";
import { getTokenLimit } from "../contextManager";
import {
  createModelCapabilityResolutionSnapshot,
  getResolvedModelCapabilities,
  type ModelCapabilityResolutionSnapshot,
} from "@/lib/modelCapabilities";
import { tierToWeightVariant, type AutoCategory, type AutoTier } from "./suffixComposition";
import { classifyTier } from "../tierResolver";
import { getQualityScore } from "../routing/quality.ts";
import { readBreakerStates, snapshotHealthFactor, type BreakerState } from "./snapshotBreaker.ts";
import { resolveVirtualCost } from "../providerCostData";
import type { AutoVariant } from "./autoPrefix";
import type { ModelFamily } from "./modelFamily";
import { getHiddenModelsByProvider } from "@/models";
import {
  getNativeAutoComboCandidates,
  admitSyncedModelsByConnection,
  getActiveConnectionAdmissionRefs,
  readAutoComboModelCatalog,
} from "@/lib/db/models";
import { filterPaidOnlyCandidatesWithDiagnosis } from "./paidModelFilter";
import { filterLockoutCandidates, warnPoolDrop } from "./modelLockoutFilter";
import { filterModelExposureCandidates } from "./modelExposureFilter";
import { isKnownToolCallOnlyModel } from "./toolCallOnlyFilter";
import {
  allowsUnfilteredAutoPool,
  failClosedAutoConfig,
  resolveAutoPoolFilter,
  settingsCloseAutoPool,
} from "./failClosedPool";
import { explainEmptyPool, type EmptyPoolReason } from "./emptyPoolReason";
import {
  filterSubscriptionOnlyCandidates,
  orderPoolByRung,
  type LadderOptions,
} from "./subscriptionLadder";
import {
  classifyStrictZeroCostCandidate,
  describeStrictExclusions,
  filterStrictZeroCostCandidatesWithDiagnosis,
  filterTosAvoidCandidates,
  findBudgetEntry,
  strictZeroCostThresholds,
  type StrictZeroCostCandidate,
} from "./strictZeroCostFilter";
import { resolveFreeAccessState } from "./freeAccessQuota";
import { canRenewOAuthToken, isOAuthTokenExpired } from "./oauthCredential";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import { resolveProviderAlias } from "../model.ts";
import { filterExcludedCandidates } from "./candidateOverrides";
import { getExcludedConnectionIds } from "@/lib/db/autoCandidateOverrides";
import { isNoAuthProviderReadyForAutoRouting } from "./noAuthReadiness";
import { declaresOnlyNonChatEndpoints, getModelEndpointDecision } from "../modelEndpointPolicy.ts";
import { isDevinBinAvailable } from "../../executors/devinCliBinary.ts";
import {
  filterResilienceBlockedCandidates,
  buildConnectionResilienceMap,
  SYNTHETIC_NOAUTH_CONNECTION_ID as RESILIENCE_NOAUTH_CONNECTION_ID,
  type ConnectionResilienceView,
} from "./resilienceCandidateFilter";
import type { ChaosTuning } from "./chaosEngine";
import {
  applyTracedPoolStage,
  recordAutoCandidatePool,
  recordAutoDroppedCandidates,
  recordAutoSurvivors,
} from "./autoEvaluationTrace";
import { computeAdvertisedLimits } from "./advertisedLimits";
import { createCooperativeYieldBudget, type CooperativeYieldBudget } from "./cooperativeYield";

export { computeAdvertisedLimits };

/** #4235 Phase B: optional category/tier overlay for `auto/<category>:<tier>` combos.
 * #6453: optional `family` overlay for `auto/<family>` combos (e.g. `auto/glm`) —
 * mutually exclusive with category/tier, applied instead of them when present. */
export interface AutoComboSpec {
  category?: AutoCategory;
  tier?: AutoTier;
  family?: ModelFamily;
}

/** Once-per-process empty-pool AUTO warns (steady empty is not a metronome). */
const emptyPoolWarned = new Set<string>();

export function warnEmptyAutoPoolOnce(label: string, message: string, _now = Date.now()): boolean {
  if (emptyPoolWarned.has(label)) return false;
  emptyPoolWarned.add(label);
  log.warn("AUTO", message);
  return true;
}

/** Test-only: reset the once-per-label set (also models emptiness reappearing). */
export function resetEmptyAutoPoolWarnStateForTests(): void {
  emptyPoolWarned.clear();
}

/** Minimal connection shape needed for virtual auto-combo factory */
interface VirtualFactoryConn extends ConnectionFields {
  id: string;
  provider: string;
  defaultModel?: string;
  expiresAt?: number | string | null;
  tokenExpiresAt?: number | string | null;
  providerSpecificData?: Record<string, unknown> | null;
}

type NoAuthProviderDefinition = {
  id?: string;
  alias?: string;
  noAuth?: boolean;
  serviceKinds?: string[];
};

export interface VirtualAutoComboCandidate {
  provider: string;
  /** A concrete connection for synthetic/no-auth candidates; null for a logical provider/model candidate. */
  connectionId: string | null;
  /** Credentialed accounts that are eligible to serve this provider/model pair. */
  allowedConnectionIds?: string[];
  model: string;
  modelStr: string; // e.g., 'openai/gpt-4o'
  costPer1MTokens: number; // from providerRegistry
  /** Observed failure rate 0..1 when known; null/absent reads fully reliable. */
  failureRate?: number | null;
  /** Build-local capability snapshot. Runtime calls rebuild it; catalog entries reuse it. */
  resolvedContextLength?: number | null;
  resolvedMaxOutputTokens?: number | null;
  resolvedSupportsVision?: boolean;
  resolvedReasoning?: boolean;
  resolvedSupportsThinking?: boolean;
  /** Observed feedback quality 0..1 (the same signal as ProviderCandidate.quality). */
  quality?: number | null;
  /**
   * Why STRICT_ZERO_COST would exclude this candidate, or null when it would
   * not. Only populated for the read-only inspector build (`skip`), where the
   * guard is deliberately not applied — dispatch builds leave it undefined and
   * do no extra work.
   */
  freeAccessExclusion?: import("./strictZeroCostFilter").StrictZeroCostExclusionReason | null;
}

export type VirtualAutoCombo = AutoComboConfig & {
  strategy: "auto";
  traceInvocationId?: string;
  /** Set only when nobody serves the route. Takes the only accounts the API key can use, if any. */
  explainEmpty?: (keyAccounts?: readonly string[] | null) => EmptyPoolReason;
  /** Set for a request with images when a model of the route reads them: only those may serve it. */
  nativeVisionOnly?: boolean;
  models: Array<{
    id: string;
    kind: "model";
    model: string;
    providerId: string;
    connectionId: string | null;
    allowedConnectionIds?: string[];
    weight: number;
    label: string;
    /** Carried through from the candidate for the read-only inspector; absent
     * on every dispatch build. */
    freeAccessExclusion?: import("./strictZeroCostFilter").StrictZeroCostExclusionReason | null;
  }>;
  /** MAX of candidates' context windows — safe to advertise because the
   * auto-combo context pre-filter routes oversized requests to large-window
   * candidates. null when the pool is empty. */
  advertisedContextLength: number | null;
  advertisedMaxOutputTokens: number | null;
  autoConfig: {
    candidatePool: string[];
    weights: ScoringWeights;
    explorationRate: number;
    routerStrategy: string;
    /** An empty pool stays empty: the active catalog must not fill it. */
    failClosedWhenEmpty?: true;
    /** Its models get the first two tries; then comes the usual order. */
    preferFamily?: ModelFamily;
  };
  config: {
    auto: {
      candidatePool: string[];
      weights: ScoringWeights;
      explorationRate: number;
      routerStrategy: string;
    };
    chaos?: {
      enabled: true;
      panelSize: number;
      judgeModel?: string;
      tuning: ChaosTuning;
    };
  };
};

/**
 * Build-local candidate snapshots shared by the built-in entries in one model-catalog build.
 * Runtime routing does not retain or reuse this object across requests.
 */
export interface PreparedVirtualAutoComboInputs {
  readonly regularCandidates: readonly VirtualAutoComboCandidate[];
  readonly familyCandidates: readonly VirtualAutoComboCandidate[];
  /**
   * `provider_connections.auth_type` per connection id. Subscription-first
   * routing classifies billing per CONNECTION (`connectionBilling.ts`), and
   * the candidate pool only carries connection ids — so the auth types are
   * captured here, during the one bulk connection read this function already
   * does, instead of re-reading the DB per pool narrowing.
   */
  readonly authTypeByConnectionId?: ReadonlyMap<string, string | null>;
  /** Operator settings for the subscription ladder; absent = feature off. */
  readonly subscriptionLadder?: SubscriptionLadderSettings;
  /** What an empty route needs to say why: both pools before any filter, and what filtered them. */
  readonly emptyPoolFacts?: {
    readonly regular: readonly VirtualAutoComboCandidate[];
    readonly family: readonly VirtualAutoComboCandidate[];
    readonly connectionsById: Map<string, ConnectionResilienceView>;
    readonly settings: Record<string, unknown>;
    readonly closedBySettings: () => Promise<boolean>;
  };
}

/**
 * Operator-facing knobs for subscription-first routing. Mirrors the Zod shape
 * in `src/shared/validation/settingsSchemas.ts`.
 *
 * Deliberately TUNING ONLY — there is no `enabled` flag here. `auto/subscription`
 * and `auto/thrifty` are new ids that nothing routes through unless a caller
 * asks for them by name, so requesting the id IS the opt-in. A settings toggle
 * that could switch them off would be actively dangerous: it would leave an id
 * whose whole promise is "plan-included only" quietly serving the full pool,
 * paid models included.
 */
export interface SubscriptionLadderSettings {
  exitCutoffPercent?: number;
  reentryMinRemainingPercent?: number;
  rungBudgetUsd?: Record<string, number>;
  /** Staleness bound for a cached quota reading, derived from the existing
   * `autoRefreshProviderQuotaInterval` exactly as STRICT_ZERO_COST does. */
  maxStateAgeMs: number;
}

function readSubscriptionLadderSettings(
  settings: Record<string, unknown>
): SubscriptionLadderSettings {
  const maxStateAgeMs = (Number(settings.autoRefreshProviderQuotaInterval) || 180) * 1000;
  const raw = settings.subscriptionLadder;
  if (!raw || typeof raw !== "object") return { maxStateAgeMs };
  const value = raw as Record<string, unknown>;
  const numeric = (key: string): number | undefined =>
    typeof value[key] === "number" && Number.isFinite(value[key] as number)
      ? (value[key] as number)
      : undefined;
  const exitCutoffPercent = numeric("exitCutoffPercent");
  const reentryMinRemainingPercent = numeric("reentryMinRemainingPercent");
  return {
    maxStateAgeMs,
    ...(exitCutoffPercent === undefined ? {} : { exitCutoffPercent }),
    ...(reentryMinRemainingPercent === undefined ? {} : { reentryMinRemainingPercent }),
    ...(value.rungBudgetUsd && typeof value.rungBudgetUsd === "object"
      ? { rungBudgetUsd: value.rungBudgetUsd as Record<string, number> }
      : {}),
  };
}

/**
 * Build the injected dependencies the pure ladder module needs. Everything it
 * touches is resolved here — the live quota cache, connection auth types, and
 * the economic tier resolver — so `subscriptionLadder.ts` itself stays free of
 * DB, network, and registry imports.
 */
function buildLadderOptions(
  prepared: PreparedVirtualAutoComboInputs,
  tier: "subscription" | "thrifty"
): LadderOptions {
  const tuning = prepared.subscriptionLadder;
  const authTypes = prepared.authTypeByConnectionId;
  return {
    enabled: true,
    resolveFreeAccessState,
    resolveAuthType: (connectionId: string) => authTypes?.get(connectionId) ?? null,
    resolveEconomicTier: (provider: string, model: string) => {
      try {
        const resolved = classifyTier(provider, model).tier;
        return resolved === "free" || resolved === "premium" ? resolved : "cheap";
      } catch {
        // Same conservative default `safeClassifyTier` uses in suffixComposition.
        return "cheap";
      }
    },
    maxStateAgeMs: tuning?.maxStateAgeMs ?? 180_000,
    // The two groupings read a missing quota reading OPPOSITELY on purpose —
    // see `LadderOptions.admitUnknownQuota`.
    admitUnknownQuota: tier === "thrifty",
    ...(tuning?.exitCutoffPercent === undefined
      ? {}
      : { exitCutoffPercent: tuning.exitCutoffPercent }),
    ...(tuning?.reentryMinRemainingPercent === undefined
      ? {}
      : { reentryMinRemainingPercent: tuning.reentryMinRemainingPercent }),
    ...(tuning?.rungBudgetUsd ? { rungBudgetUsd: tuning.rungBudgetUsd } : {}),
  };
}

/** An expired token still counts when this server renews it before the request goes out. */
function hasUsableOAuthToken(conn: VirtualFactoryConn): boolean {
  if (typeof conn.accessToken !== "string" || conn.accessToken.trim().length === 0) return false;
  return !isOAuthTokenExpired(conn) || canRenewOAuthToken(conn);
}

function hasProviderSpecificSessionData(conn: VirtualFactoryConn): boolean {
  return hasUsableWebSessionCredential(conn.provider, conn.providerSpecificData);
}

/**
 * #11180: a custom compatible connection (`openai-compatible-*` /
 * `anthropic-compatible-*`) may legitimately carry no credential at all,
 * because it points at a self-hosted backend the operator started without one
 * (`llama-server --host 0.0.0.0` with no `--api-key`, Ollama, vLLM). For those
 * IDs "no credential" is the normal configuration rather than an unconfigured
 * connection, so the credential gate must not silently drop them from every
 * `auto/*` pool while direct `<provider>/<model>` calls keep working.
 *
 * Deliberately narrow: only the four generated compatible-provider ID shapes
 * qualify. A first-party provider with an empty key really is unconfigured and
 * stays filtered out, and the no-auth registry allowlist below is untouched.
 */
function isKeylessEligibleConnection(conn: VirtualFactoryConn): boolean {
  return isCompatibleProviderConnectionId(conn.provider);
}

function hasUsableConnectionCredential(conn: VirtualFactoryConn): boolean {
  const hasApiKey = typeof conn.apiKey === "string" && conn.apiKey.trim().length > 0;
  return (
    hasApiKey ||
    hasUsableOAuthToken(conn) ||
    hasProviderSpecificSessionData(conn) ||
    isKeylessEligibleConnection(conn)
  );
}

const SYNTHETIC_NOAUTH_CONNECTION_ID = RESILIENCE_NOAUTH_CONNECTION_ID;

// No-auth providers must opt into prompt-emulated tool calling before entering
// reliability-curated auto/* pools. Runtime-dependent providers additionally need a
// successful readiness probe before they are admitted; direct provider/model
// routing remains unaffected. Family pools bypass only the allowlist: the
// readiness probe applies to every pool, because a provider that cannot run on
// this host is never a usable candidate (#18417).
function isChatAutoComboNoAuthProvider(
  providerDef: NoAuthProviderDefinition,
  bypassAllowlist: boolean
): boolean {
  if (providerDef.noAuth !== true) return false;
  const providerId = providerDef.id;
  if (!providerId) return false;
  if (!bypassAllowlist && !getAutoRoutableEmulatedNoAuthProviders().has(providerId)) return false;
  if (!isNoAuthProviderReadyForAutoRouting(providerId)) return false;
  if (!Array.isArray(providerDef.serviceKinds) || providerDef.serviceKinds.length === 0)
    return true;
  return providerDef.serviceKinds.includes("llm");
}

function getNoAuthCandidates(
  excludedProviders: Set<string>,
  blockedProviders: Set<string>,
  disabledNoAuthProviders: Set<string>,
  noAuthProviderSpecificData: Map<string, Record<string, unknown> | null | undefined>,
  hiddenModelsMap: Map<string, Set<string>>,
  bypassAllowlist: boolean
): VirtualAutoComboCandidate[] {
  const registry = getProviderRegistry();
  const candidates: VirtualAutoComboCandidate[] = [];

  for (const providerDef of Object.values(NOAUTH_PROVIDERS) as NoAuthProviderDefinition[]) {
    if (!isChatAutoComboNoAuthProvider(providerDef, bypassAllowlist)) continue;

    const providerId = providerDef.id;
    if (!providerId || excludedProviders.has(providerId)) continue;
    if (
      blockedProviders.has(providerId) ||
      (typeof providerDef.alias === "string" && blockedProviders.has(providerDef.alias))
    )
      continue;
    // #6557: a no-auth provider with its OWN provider_connections row explicitly
    // disabled (isActive=false, the toggle on the main Providers grid card once an
    // Account/fingerprint exists) must not be routed to, even though it has no
    // entry in the separate `settings.blockedProviders` list.
    if (
      disabledNoAuthProviders.has(providerId) ||
      (typeof providerDef.alias === "string" && disabledNoAuthProviders.has(providerDef.alias))
    )
      continue;

    const providerInfo = registry[providerId];
    const registryModels = Array.isArray(providerInfo?.models) ? providerInfo.models : [];
    if (registryModels.length === 0) continue;

    // No-auth providers do not have provider_connections rows. Use the same
    // synthetic connection id returned by getProviderCredentials() so the
    // downstream combo path can still carry a stable target/account identity.
    // Prefer provider aliases because some canonical provider IDs are reserved
    // for credentialed tiers with different routing semantics.
    const registryAlias =
      typeof providerInfo?.alias === "string" && providerInfo.alias.trim().length > 0
        ? providerInfo.alias
        : null;
    const routingPrefix = providerDef.alias || registryAlias || providerId;

    // #7622: honor the "Excluded Models" field (`providerSpecificData.excludedModels`)
    // already enforced at dispatch time (src/sse/services/auth.ts) for no-auth
    // providers' own provider_connections row (#6557), so an excluded model never
    // enters the auto-combo/fusion candidate pool in the first place.
    const providerSpecificData =
      noAuthProviderSpecificData.get(providerId) ??
      (typeof providerDef.alias === "string"
        ? noAuthProviderSpecificData.get(providerDef.alias)
        : undefined);

    // #7620: honor the eye-icon "hidden" flag (isHidden, from the
    // modelCompatOverrides/customModels key_value namespaces) the same way the
    // credentialed-connection loop below does, so a hidden no-auth model never
    // enters the auto-combo/fusion candidate pool either.
    const hiddenLookupIds = [
      providerId,
      typeof providerDef.alias === "string" ? providerDef.alias : null,
      registryAlias,
      routingPrefix,
      resolveProviderAlias(providerId),
      resolveProviderAlias(routingPrefix),
    ];
    const hiddenModels = new Set<string>();
    for (const id of hiddenLookupIds) {
      if (!id) continue;
      for (const modelId of hiddenModelsMap.get(id) ?? []) hiddenModels.add(modelId);
    }

    for (const model of registryModels) {
      const modelId = typeof model?.id === "string" && model.id.trim().length > 0 ? model.id : null;
      if (!modelId) continue;
      if (isModelExcludedByConnection(modelId, providerSpecificData)) continue;
      if (hiddenModels?.has(modelId)) continue;
      candidates.push({
        provider: providerId,
        connectionId: SYNTHETIC_NOAUTH_CONNECTION_ID,
        model: modelId,
        modelStr: `${routingPrefix}/${modelId}`,
        costPer1MTokens: resolveVirtualCost(providerId, modelId),
      });
    }
  }

  return candidates;
}

/** Creates a virtual AutoCombo configuration dynamically from connected providers. */

type PreparedCapabilityValues = {
  resolvedContextLength: number | null;
  resolvedMaxOutputTokens: number | null;
  resolvedSupportsVision: boolean;
  resolvedReasoning: boolean;
  resolvedSupportsThinking: boolean;
};

type PreparedCapabilityState = {
  /** Nested provider → model memo; collision-free for arbitrary model ids. */
  byTarget: Map<string, Map<string, PreparedCapabilityValues>>;
  resolvedSinceYield: number;
  yieldBudget?: CooperativeYieldBudget;
  /** Build-local bulk maps; one per catalog prepare, never retained at runtime. */
  resolutionSnapshot: ModelCapabilityResolutionSnapshot;
};

export async function attachPreparedCapabilityValues(
  candidates: readonly VirtualAutoComboCandidate[],
  state: PreparedCapabilityState
): Promise<VirtualAutoComboCandidate[]> {
  const prepared: VirtualAutoComboCandidate[] = [];
  let resolvedInThisCall = false;
  const yieldBudget = (state.yieldBudget ??= createCooperativeYieldBudget());
  for (const candidate of candidates) {
    let byModel = state.byTarget.get(candidate.provider);
    if (!byModel) {
      byModel = new Map();
      state.byTarget.set(candidate.provider, byModel);
    }
    let values = byModel.get(candidate.model);
    if (!values) {
      const contextLength = getTokenLimit(
        candidate.provider,
        candidate.model,
        state.resolutionSnapshot
      );
      const capabilities = getResolvedModelCapabilities(
        {
          provider: candidate.provider,
          model: candidate.model,
        },
        undefined,
        state.resolutionSnapshot
      );
      const maxOutputTokens = capabilities.maxOutputTokens;
      values = {
        resolvedContextLength:
          Number.isFinite(contextLength) && contextLength > 0 ? contextLength : null,
        resolvedMaxOutputTokens:
          typeof maxOutputTokens === "number" &&
          Number.isFinite(maxOutputTokens) &&
          maxOutputTokens > 0
            ? maxOutputTokens
            : null,
        resolvedSupportsVision: capabilities.supportsVision === true,
        resolvedReasoning: capabilities.reasoning === true,
        resolvedSupportsThinking: capabilities.supportsThinking === true,
      };
      byModel.set(candidate.model, values);
      state.resolvedSinceYield++;
      resolvedInThisCall = true;
      await yieldBudget.yieldIfDue();
    }
    prepared.push({
      ...candidate,
      ...values,
      quality: getQualityScore(candidate.provider, candidate.model),
    });
  }
  // Preserve the snapshot's pre-publication yield without fixed per-item overhead.
  if (resolvedInThisCall) await yieldBudget.ensureYielded();
  return prepared;
}

// Endpoints that can serve a chat turn. A synced/custom model that declares only other
// surfaces (images, videos, audio, embeddings, rerank) can never answer an auto/* chat
// request, so it must not enter the candidate pool (the no-auth path already gates on
// `serviceKinds`; this is the credentialed-provider equivalent).
const CHAT_CAPABLE_ENDPOINTS = new Set(["chat", "responses"]);

export function isDeclaredNonChatModel(model: {
  modelType?: unknown;
  supportedEndpoints?: unknown;
}): boolean {
  if (typeof model.modelType === "string" && model.modelType !== "chat") return true;
  const endpoints = Array.isArray(model.supportedEndpoints)
    ? model.supportedEndpoints.filter((e): e is string => typeof e === "string")
    : [];
  return endpoints.length > 0 && !endpoints.some((e) => CHAT_CAPABLE_ENDPOINTS.has(e));
}

/**
 * KEA-10934: the provider's own endpoint policy (OpenAI image/video/embedding ids,
 * OpenRouter Batch-only `:batch` variants) keeps a model out of chat pools even when
 * its stored row carries the synthetic `["chat"]` default or no endpoint metadata.
 * /v1/models applies the same rule (catalogModelPolicy.ts).
 */
export function isProviderPolicyNonChatModel(
  providerId: string,
  model: { id: string; supportedEndpoints?: unknown }
): boolean {
  const endpoints = Array.isArray(model.supportedEndpoints)
    ? model.supportedEndpoints.filter((e): e is string => typeof e === "string")
    : undefined;
  const decision = getModelEndpointDecision(providerId, model.id, endpoints);
  return decision.reason === "provider-policy" && !decision.chatSelectable;
}

/** A synced or custom row, as stored: a malformed one can lack the id, or be `null`. */
type StoredModelRow = { id: string; supportedEndpoints?: unknown };

/** The visible chat models the user has on a provider, or its static catalog when there are none. */
async function readChatModelIds(
  provider: string,
  staticIds: string[],
  hidden?: Set<string>
): Promise<string[]> {
  const { storedByConnection, rawCustomModels } = readAutoComboModelCatalog(provider);
  const refs = await getActiveConnectionAdmissionRefs(provider);
  const synced = admitSyncedModelsByConnection(provider, storedByConnection, refs);
  const visible = (rows: StoredModelRow[]) => rows.filter((row) => row?.id && !hidden?.has(row.id));
  const custom = visible(Array.isArray(rawCustomModels) ? rawCustomModels : []);
  const own = [...visible(Object.values(synced.byConnection).flat()), ...custom].filter(
    (row) =>
      !declaresOnlyNonChatEndpoints(row.supportedEndpoints) &&
      !isProviderPolicyNonChatModel(provider, row)
  );
  const hasOwn = synced.freeOnlyExhausted || custom.length > 0 || own.length > 0;
  return hasOwn ? own.map(({ id }) => id) : staticIds;
}

/**
 * What the combo fills an empty open route with: the models of every active account, read as
 * `expandAutoComboCandidatePool` reads them. The pool leaves some of these accounts out, such as a
 * keyless provider outside the curated list or an account without a usable credential.
 */
export async function readActiveCatalog(
  connections: readonly VirtualFactoryConn[],
  hiddenModelsMap: ReadonlyMap<string, Set<string>>
): Promise<StrictZeroCostCandidate[]> {
  const registry = getProviderRegistry();
  const catalog: StrictZeroCostCandidate[] = [];
  const providerOf = (conn: VirtualFactoryConn) => canonicalAutoComboProviderId(conn.provider);
  for (const provider of new Set(connections.map(providerOf))) {
    if (registry[provider]?.manualRoutingOnly) continue;
    const staticModels = registry[provider]?.models ?? [];
    let ids: string[];
    if (hasNativeAutoComboInventory(provider)) {
      const accounts = connections.filter((conn) => providerOf(conn) === provider);
      // An unreadable inventory fills nothing either.
      const native = await getNativeAutoComboCandidates(provider, accounts, staticModels).catch(
        () => []
      );
      ids = native.map(({ modelId }) => modelId);
    } else {
      const staticIds = staticModels.map(({ id }) => id);
      ids = await readChatModelIds(provider, staticIds, hiddenModelsMap.get(provider));
    }
    for (const model of ids) catalog.push({ provider, model, connectionId: null });
  }
  // Keep tool-call-only models for the settings-closure diagnosis. Candidate discovery
  // and fallback expansion exclude them independently.
  return catalog;
}

/** Models that a route picks from in place of the chat models of its accounts. */
export interface PoolModels {
  byProvider: ReadonlyMap<string, readonly string[]>;
  /** The endpoint they serve: a model may be hidden from the chat alone. */
  endpoint: string;
  /** The service they are for: an account may have it switched off. */
  serviceKind: ConnectionMediaKind;
}

function listPoolModels(
  connectionsByProvider: ReadonlyMap<string, VirtualFactoryConn[]>,
  { byProvider, serviceKind }: PoolModels,
  hiddenModelsMap: ReadonlyMap<string, Set<string>>
): VirtualAutoComboCandidate[] {
  const candidates: VirtualAutoComboCandidate[] = [];
  for (const [provider, connections] of connectionsByProvider) {
    for (const model of byProvider.get(provider) ?? []) {
      if (hiddenModelsMap.get(provider)?.has(model)) continue;
      const allowedConnectionIds = connections
        .filter(
          ({ providerSpecificData }) =>
            isMediaServiceEnabled(providerSpecificData, serviceKind) &&
            !isModelExcludedByConnection(model, providerSpecificData)
        )
        .map(({ id }) => id);
      if (allowedConnectionIds.length === 0) continue;
      candidates.push({
        provider,
        connectionId: null,
        allowedConnectionIds,
        model,
        modelStr: `${provider}/${model}`,
        costPer1MTokens: resolveVirtualCost(provider, model),
      });
    }
  }
  return candidates;
}

export async function prepareVirtualAutoComboInputs(
  options: {
    /** Without it, the pool is made of chat models. */
    models?: PoolModels;
    includeResolvedCapabilities?: boolean;
    resolutionSnapshot?: ModelCapabilityResolutionSnapshot;
    traceInvocationId?: string;
  } = {},
  skip = false // #9133 — inspector opt-out, see filterResilienceBlockedCandidates
): Promise<PreparedVirtualAutoComboInputs> {
  const [rawConnections, rawDisabledNoAuthConnections, settings] = await Promise.all([
    getCachedProviderConnections({ isActive: true }) as Promise<VirtualFactoryConn[]>,
    // #6557: synthetic no-auth credentials bypass active filtering, but a real Add Account
    // row may exist; its isActive=false must also gate auto-combo.
    getCachedProviderConnections({ isActive: false }) as Promise<VirtualFactoryConn[]>,
    getSettings().catch(() => ({}) as Record<string, unknown>),
  ]);
  const available = (conn: VirtualFactoryConn) =>
    !isCommonChatGptWebRetiredProviderId(conn.provider);
  const connections = rawConnections.filter(available);
  const disabledNoAuthConnections = rawDisabledNoAuthConnections.filter(available);
  const blockedProviders = new Set(
    Array.isArray(settings.blockedProviders) ? (settings.blockedProviders as string[]) : []
  );
  const disabledNoAuthProviders = new Set(
    disabledNoAuthConnections
      .filter((conn) => conn.provider in NOAUTH_PROVIDERS)
      .map((conn) => conn.provider)
  );
  const runtimeConnections = connections.filter(
    (connection) =>
      !isMicrosoftDesignerWebRetiredProviderId(connection.provider) &&
      !isRuntimeRetiredProviderId(connection.provider)
  );
  const hiddenModelsMap = getHiddenModelsByProvider(options.models?.endpoint);
  // #7622: a no-auth provider's own provider_connections row (#6557) can carry
  // `providerSpecificData.excludedModels` regardless of its isActive state (the
  // dispatch-time enforcement in auth.ts does not gate on isActive either), so
  // gather it from BOTH the active and disabled connection lists.
  const noAuthProviderSpecificData = new Map<string, Record<string, unknown> | null | undefined>();
  for (const conn of [...runtimeConnections, ...disabledNoAuthConnections]) {
    if (conn.provider in NOAUTH_PROVIDERS) {
      noAuthProviderSpecificData.set(conn.provider, conn.providerSpecificData);
    }
  }

  const validConnections = runtimeConnections.filter((conn) => {
    if (!hasUsableConnectionCredential(conn)) return false;
    const providerId = resolveProviderId(conn.provider);
    // Host runtime availability is not account health; never cool down credentials.
    if (providerId === "devin-cli" && !isDevinBinAvailable()) return false;
    return (
      !BROWSER_BACKED_NOAUTH_PROVIDER_IDS.has(providerId) ||
      isNoAuthProviderReadyForAutoRouting(providerId)
    );
  });

  const registry = getProviderRegistry();
  const connectionsByProvider = new Map<string, VirtualFactoryConn[]>();
  for (const conn of validConnections) {
    if (registry[resolveProviderId(conn.provider)]?.manualRoutingOnly) continue;
    const providerKey = canonicalAutoComboProviderId(conn.provider);
    const providerConnections = connectionsByProvider.get(providerKey) ?? [];
    providerConnections.push(conn);
    connectionsByProvider.set(providerKey, providerConnections);
  }

  // Build one logical candidate per provider/model and keep account fallback as an
  // allowlist on that candidate. This avoids both the old "first registry model per
  // connection" blind spot and a connections × models Cartesian candidate pool.
  // Catalog-scale pools can contain hundreds of models. Keep both candidate construction
  // and capability preparation cooperative instead of monopolising one event-loop turn.
  const candidateBuildYield = createCooperativeYieldBudget();
  const { models: poolModels } = options;
  const candidatePool: VirtualAutoComboCandidate[] = poolModels
    ? listPoolModels(connectionsByProvider, poolModels, hiddenModelsMap)
    : [];
  for (const [providerId, providerConnections] of poolModels ? [] : connectionsByProvider) {
    const providerInfo = registry[providerId];
    if (hasNativeAutoComboInventory(providerId)) {
      try {
        const models = (providerInfo?.models ?? []).flatMap((model) =>
          typeof model?.id === "string" && model.id.trim()
            ? [{ ...model, id: model.id.trim() }]
            : []
        );
        for (const candidate of await getNativeAutoComboCandidates(
          providerId,
          providerConnections,
          models,
          () => candidateBuildYield.yieldIfDue()
        )) {
          await candidateBuildYield.yieldIfDue();
          candidatePool.push({
            provider: providerId,
            connectionId: null,
            allowedConnectionIds: candidate.allowedConnectionIds,
            model: candidate.modelId,
            modelStr: providerId + "/" + candidate.modelId,
            costPer1MTokens: resolveVirtualCost(providerId, candidate.modelId),
          });
        }
      } catch {
        // An unreadable native inventory does not widen that group or suppress other providers.
      }
      continue;
    }
    const registryModelIds = Array.isArray(providerInfo?.models)
      ? providerInfo.models
          .map((model) => (typeof model?.id === "string" ? model.id.trim() : ""))
          .filter(Boolean)
      : [];
    const registryModelIdSet = new Set(registryModelIds);
    const defaultModelIds = providerConnections
      .map((conn) => (typeof conn.defaultModel === "string" ? conn.defaultModel.trim() : ""))
      .filter(Boolean);
    const hiddenModels = hiddenModelsMap.get(providerId);

    // #auto-pool-visible-only: build the credentialed pool from the models the user
    // actually has available (synced + custom non-hidden) when any exist, falling
    // back to the static catalog only when the user has none. This keeps catalog-only
    // models (e.g. openrouter/auto) out of every auto/* pool when the operator only
    // synced a subset (e.g. OpenRouter with importFreeModelsOnly).
    // A free-only connection contributes only its free rows; a provider whose
    // free-only connections list no free model has nothing to expand.
    const { storedByConnection, rawCustomModels } = readAutoComboModelCatalog(providerId);
    const admissionRefs = await getActiveConnectionAdmissionRefs(providerId);
    const admitted = admitSyncedModelsByConnection(providerId, storedByConnection, admissionRefs);
    const syncedByConnection = admitted.byConnection;
    // The `customModels` key_value blob is operator-writable and is stored as raw
    // parsed JSON, so a row can be `null` or a non-object. The catalog builder
    // already filters those out (catalog.ts, "Add custom models"); without the same
    // filter here every read below null-derefs and the whole auto/* pool fails to
    // materialize ("Could not materialize built-in auto model auto/<id>").
    const customModels: Array<{ id?: string; modelType?: unknown; supportedEndpoints?: unknown }> =
      (Array.isArray(rawCustomModels) ? rawCustomModels : []).filter(
        (model: unknown): model is { id?: string } =>
          !!model && typeof model === "object" && !Array.isArray(model)
      );
    const customModelIds = new Set(customModels.flatMap((model) => (model.id ? [model.id] : [])));
    const syncedModelIdsByConnection = new Map<string, Set<string>>();
    for (const [connectionId, models] of Object.entries(syncedByConnection)) {
      syncedModelIdsByConnection.set(
        connectionId,
        new Set(models.flatMap((model) => (model.id ? [model.id] : [])))
      );
    }
    const userVisibleIds = new Set<string>();
    const nonChatIds = new Set<string>();
    for (const models of Object.values(syncedByConnection)) {
      for (const m of models) {
        if (!m.id || hiddenModels?.has(m.id)) continue;
        userVisibleIds.add(m.id);
        if (isDeclaredNonChatModel(m) || isProviderPolicyNonChatModel(providerId, m)) {
          nonChatIds.add(m.id);
        }
      }
    }
    for (const m of customModels) {
      if (!m.id || hiddenModels?.has(m.id)) continue;
      userVisibleIds.add(m.id);
      if (
        isDeclaredNonChatModel(m) ||
        isProviderPolicyNonChatModel(providerId, { ...m, id: m.id })
      ) {
        nonChatIds.add(m.id);
      }
    }
    // Decided before dropping non-chat ids: an image-only sync must not fall back to
    // the provider's static catalog.
    const hasUserModels = admitted.freeOnlyExhausted || userVisibleIds.size > 0;
    const modelIds = hasUserModels
      ? Array.from(userVisibleIds)
      : Array.from(new Set([...registryModelIds, ...defaultModelIds]));

    for (const modelId of modelIds) {
      await candidateBuildYield.yieldIfDue();
      if (hiddenModels?.has(modelId)) continue;
      if (nonChatIds.has(modelId) || isProviderPolicyNonChatModel(providerId, { id: modelId })) {
        continue;
      }

      const allowedConnectionIds = providerConnections
        .filter((conn) => {
          if (isModelExcludedByConnection(modelId, conn.providerSpecificData)) return false;
          if (hasUserModels) {
            // User-synced models are scoped to the connections that carry them;
            // custom models are provider-wide like registry models.
            const isSyncedForConn = syncedModelIdsByConnection.get(conn.id)?.has(modelId) === true;
            const isCustomForProvider = customModelIds.has(modelId);
            return isSyncedForConn || isCustomForProvider || conn.defaultModel?.trim() === modelId;
          }
          // Registry models are provider-wide. A non-registry default (for a custom
          // or passthrough model) is scoped only to connections that selected it.
          return registryModelIdSet.has(modelId) || conn.defaultModel?.trim() === modelId;
        })
        .map((conn) => conn.id);
      if (allowedConnectionIds.length === 0) continue;

      candidatePool.push({
        provider: providerId,
        connectionId: null,
        allowedConnectionIds,
        model: modelId,
        modelStr: `${providerId}/${modelId}`,
        costPer1MTokens: resolveVirtualCost(providerId, modelId),
      });
    }
  }

  // #7623: honor existing model lockouts + connection cooldown/terminal state so
  // auto/* never advertises models the dispatch path would immediately skip.
  const connectionsById = buildConnectionResilienceMap([
    ...runtimeConnections,
    ...disabledNoAuthConnections,
  ]);

  const connectedProviders = new Set(validConnections.map((conn) => conn.provider));
  const connectedPool = (bypassNoAuthAllowlist: boolean): VirtualAutoComboCandidate[] =>
    [
      ...candidatePool,
      ...(poolModels
        ? []
        : getNoAuthCandidates(
            connectedProviders,
            blockedProviders,
            disabledNoAuthProviders,
            noAuthProviderSpecificData,
            hiddenModelsMap,
            bypassNoAuthAllowlist
          )),
    ].filter(({ provider, model }) => !isKnownToolCallOnlyModel(provider, model));
  const buildPreparedPool = (connected: VirtualAutoComboCandidate[]) => {
    let pool = connected;

    const traceInvocationId = options.traceInvocationId;
    recordAutoCandidatePool(traceInvocationId, pool);
    // Closes over the mutable `pool` binding so each stage below only names
    // what changed, not the trace plumbing (invocation id + prior pool).
    const applyStage = (
      next: VirtualAutoComboCandidate[],
      stage: Parameters<typeof applyTracedPoolStage>[3],
      detail: string
    ) => applyTracedPoolStage(traceInvocationId, pool, next, stage, detail);

    const resilienceFilteredPool = filterResilienceBlockedCandidates(
      pool,
      connectionsById,
      skip,
      traceInvocationId
    );
    if (resilienceFilteredPool !== pool) pool = resilienceFilteredPool;

    // #6512 (follow-up to #6328/#6495): when the operator opts into `hidePaidModels`,
    // exclude paid-only backends from EVERY `auto/*` candidate pool.
    const paid = filterPaidOnlyCandidatesWithDiagnosis(pool, settings.hidePaidModels === true);
    warnPoolDrop(log, "hidePaidModels", paid.diagnosis?.excludedPaid, pool.length);
    pool = applyStage(paid.pool, "paid_only", "hidePaidModels");

    const lockout = skip ? null : filterLockoutCandidates(pool); // dispatch only (#9133)
    warnPoolDrop(log, "lockout", lockout?.diagnosis?.excludedLockout, pool.length);
    if (lockout) {
      pool = applyStage(lockout.pool, "model_lockout", "model-lockout");
    }

    // #11481: mandatory mirror of the /v1/models exposure allow/deny list —
    // see src/shared/utils/modelExposureList.ts for why (#6512's lesson).
    const exposureFilteredPool = filterModelExposureCandidates(pool, settings);
    pool = applyStage(exposureFilteredPool, "model_exposure", "model-exposure");

    // STRICT_ZERO_COST: opt-in, off by default (`settings.freeAccessPolicy !== "strict"`
    // leaves `pool` byte-identical, same contract as `hidePaidModels`). See
    // `strictZeroCostFilter.ts` for why this is stricter than `hidePaidModels` alone —
    // including the connection-safety invariant it enforces per-connection, not just
    // per-candidate: `resolveFreeAccessState` here is a raw pass-through of the real
    // per-(provider,connectionId) resolver; the filter itself decides which connection(s)
    // on each candidate to check and rewrites `allowedConnectionIds` to the SAFE subset.
    const strictThresholds = strictZeroCostThresholds(settings);
    const strictZeroCostOn = settings.freeAccessPolicy === "strict";
    const strictOptions = {
      // The read-only candidate inspector (#9133) must be able to see what the
      // guard would exclude, and why — the same opt-out the resilience filter
      // already honours through `skip`. Dispatch (`skip === false`) is unaffected.
      enabled: strictZeroCostOn && !skip,
      resolveFreeAccessState,
      ...strictThresholds,
    };
    const strict = filterStrictZeroCostCandidatesWithDiagnosis(
      pool,
      strictOptions,
      traceInvocationId
    );
    if (strict.diagnosis) {
      warnPoolDrop(
        log,
        "STRICT",
        strict.diagnosis.excluded,
        pool.length,
        describeStrictExclusions(strict.diagnosis)
      );
    }
    pool = strict.pool;

    // Annotate here rather than in the handler: this is where the thresholds and
    // `resolveFreeAccessState` already live. Doing it downstream would mean a second
    // copy of both, with nothing to keep them in agreement.
    if (strictZeroCostOn && skip) {
      pool = pool.map((candidate) => {
        const verdict = classifyStrictZeroCostCandidate(
          candidate,
          findBudgetEntry(candidate),
          resolveFreeAccessState,
          strictThresholds
        );
        return {
          ...candidate,
          freeAccessExclusion: verdict.outcome === "safe" ? null : verdict.outcome,
        };
      });
    }

    // Separate, optional ToS guard — independent of economic safety on purpose.
    const tosFilteredPool = filterTosAvoidCandidates(pool, settings.excludeTosAvoid === true);
    pool = applyStage(tosFilteredPool, "tos", "tos-avoid");

    return pool;
  };

  let closedBySettings: Promise<boolean> | undefined;
  const emptyPoolFacts = {
    regular: connectedPool(false),
    // #6453/#8183: family selectors bypass the reliability-curated no-auth allowlist.
    family: connectedPool(true),
    connectionsById,
    settings,
    // Worked out for the first empty route and kept: a listing builds dozens of them.
    closedBySettings: () =>
      (closedBySettings ??= settingsCloseAutoPool(settings, () =>
        readActiveCatalog(runtimeConnections, hiddenModelsMap)
      )),
  };
  const regularCandidates = buildPreparedPool(emptyPoolFacts.regular);
  const familyCandidates = buildPreparedPool(emptyPoolFacts.family);
  // Subscription-first routing inputs, captured from the connection read above
  // so no later stage has to touch the DB again.
  const authTypeByConnectionId = new Map<string, string | null>();
  for (const conn of connections) {
    authTypeByConnectionId.set(conn.id, typeof conn.authType === "string" ? conn.authType : null);
  }
  const subscriptionLadder = readSubscriptionLadderSettings(settings);
  if (!options.includeResolvedCapabilities) {
    return {
      regularCandidates,
      familyCandidates,
      authTypeByConnectionId,
      subscriptionLadder,
      emptyPoolFacts,
    };
  }

  // One uninterrupted bulk read of all three capability tables for this prepare only.
  // Do not yield between the three loads; later cooperative yields remain fine because
  // catalog generation guards already prevent publishing across intervening writes.
  const capabilityState: PreparedCapabilityState = {
    byTarget: new Map(),
    resolvedSinceYield: 0,
    resolutionSnapshot: options.resolutionSnapshot ?? createModelCapabilityResolutionSnapshot(),
  };
  return {
    regularCandidates: await attachPreparedCapabilityValues(regularCandidates, capabilityState),
    familyCandidates: await attachPreparedCapabilityValues(familyCandidates, capabilityState),
    authTypeByConnectionId,
    subscriptionLadder,
    emptyPoolFacts,
  };
}

/**
 * Score candidates at snapshot time using available data (capabilities, tier)
 * and the mode-pack's dominant factors. Runtime telemetry (p95 latency, quota
 * remaining) is not available during combo creation — this uses static signals only.
 *
 * Returns a map from modelStr → normalized weight score [0, 1].
 */
export function computeSnapshotWeights(
  candidates: readonly VirtualAutoComboCandidate[],
  weights: ScoringWeights,
  breakerByProvider?: ReadonlyMap<string, BreakerState>
): Map<string, number> {
  const scores = new Map<string, number>();
  for (const c of candidates) {
    let score = 0;

    // taskFit: reasoning + vision capable models score higher when taskFit is weighted
    if (weights.taskFit > 0) {
      if (c.resolvedReasoning || c.resolvedSupportsThinking) score += weights.taskFit * 0.6;
      if (c.resolvedSupportsVision) score += weights.taskFit * 0.3;
    }

    // stability: models with richer capabilities are assumed more stable
    if (weights.stability > 0) {
      const capabilityCount =
        Number(c.resolvedReasoning ?? false) +
        Number(c.resolvedSupportsThinking ?? false) +
        Number(c.resolvedSupportsVision ?? false);
      score += weights.stability * Math.min(capabilityCount / 2, 1);
    }

    // Tier-based scoring (single classifyTier call covers both checks)
    let tierInfo: { tier: string } | null = null;
    if (weights.tierPriority > 0 || weights.costInv > 0) {
      try {
        tierInfo = classifyTier(c.provider, c.model);
      } catch {
        // fall through with zero
      }
    }
    if (tierInfo && weights.tierPriority > 0 && tierInfo.tier === "premium")
      score += weights.tierPriority;
    if (tierInfo && weights.costInv > 0 && tierInfo.tier === "free") score += weights.costInv;

    // latencyInv: all candidates get a base score when latency matters
    // (no runtime data at snapshot time, so equal baseline)
    if (weights.latencyInv > 0) score += weights.latencyInv * 0.5;

    // reliability (#12792): the same failure-rate factor as scoring.ts; absent reads as
    // fully reliable. The snapshot path was the only one still ignoring it.
    const reliability = weights.reliability ?? 0;
    if (reliability > 0) score += reliability * reliabilityFactor(c);

    // health: build-time breaker state (OPEN 0, CLOSED 1, else neutral 0.5); quota stays neutral
    score += weights.health * snapshotHealthFactor(breakerByProvider, c.provider);
    score += weights.quota * 0.5;
    score += (weights.quality ?? 0) * (Number.isFinite(c.quality) ? Number(c.quality) : 0.5);

    scores.set(c.modelStr, Math.min(score, 1));
  }
  return scores;
}

function clonePreparedCandidates(
  candidates: readonly VirtualAutoComboCandidate[]
): VirtualAutoComboCandidate[] {
  return candidates.map((candidate) => ({
    ...candidate,
    ...(candidate.allowedConnectionIds
      ? { allowedConnectionIds: [...candidate.allowedConnectionIds] }
      : {}),
  }));
}

/**
 * #7819 (Level 2): per-API-key candidate exclusions. Fail-open — an absent
 * apiKeyId/autoChannel (every caller before #7819) or a DB lookup failure
 * both leave the pool untouched, so default (unconfigured) routing stays
 * byte-identical to pre-#7819 behavior. Mutates `candidatePool` in place
 * and returns the accounts the key excluded.
 */
async function applyCandidateOverrides(
  candidatePool: VirtualAutoComboCandidate[],
  apiKeyId?: string,
  autoChannel?: string,
  traceInvocationId?: string
): Promise<Set<string>> {
  let excludedConnectionIds: Set<string> = new Set();
  if (apiKeyId && autoChannel) {
    try {
      excludedConnectionIds = await getExcludedConnectionIds(apiKeyId, autoChannel);
    } catch (err) {
      log.warn("AUTO", "Failed to load auto-candidate overrides; routing unfiltered", { err });
    }
  }
  const overrideFilteredPool = filterExcludedCandidates(candidatePool, excludedConnectionIds);
  if (overrideFilteredPool === candidatePool) return excludedConnectionIds;
  recordAutoDroppedCandidates(
    traceInvocationId,
    candidatePool,
    overrideFilteredPool,
    "candidate_override",
    "candidate-override"
  );
  candidatePool.length = 0;
  candidatePool.push(...overrideFilteredPool);
  return excludedConnectionIds;
}

/**
 * #4235 Phase B: narrow the pool by the `auto/<category>:<tier>` overlay
 * (vision/reasoning capability, free/premium model tier).
 *
 * Default behavior: when the filter yields zero candidates, return an EMPTY
 * pool — never silently fall back to the full pool. This makes
 * `auto/coding:free` actually mean "free tier only" and prevents a paid
 * expensive model from being picked just because no free provider is
 * connected. Operators who want the old "never break routing, lose the bias"
 * behavior can opt back in via the env var below.
 *
 * #6453: `auto/<family>` narrows by model family instead of category/tier. The
 * two overlays are mutually exclusive on the spec (family takes precedence when
 * both are somehow present, which callers never do in practice).
 */
function narrowPoolByCategoryTier(
  candidatePool: VirtualAutoComboCandidate[],
  spec: AutoComboSpec | undefined,
  traceInvocationId?: string
): VirtualAutoComboCandidate[] {
  const candidateFilter = resolveAutoPoolFilter(spec);
  if (!candidateFilter) return candidatePool;

  const narrowed = candidatePool.filter((candidate) => candidateFilter(candidate));
  recordAutoDroppedCandidates(
    traceInvocationId,
    candidatePool,
    narrowed,
    "category_tier",
    "category-tier"
  );
  if (narrowed.length > 0) return narrowed;

  const label = spec?.family
    ? `auto/${spec.family}`
    : `auto/${spec?.category ?? ""}${spec?.tier ? `:${spec.tier}` : ""}`;
  if (allowsUnfilteredAutoPool(spec)) {
    // Opt-in legacy behavior (category/tier only): warn loudly, then keep the full pool.
    log.warn(
      "AUTO",
      `${label} matched no connected models; falling back to the full pool (OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true)`
    );
    return candidatePool;
  }
  // Family combos always degrade to an empty pool when unavailable — a family
  // is a hard identity constraint, not a soft optimization bias, so there is
  // no sensible "fall back to the full pool" behavior for it.
  warnEmptyAutoPoolOnce(
    label,
    `${label} matched no connected models; returning an empty pool.${spec?.family ? "" : ' Set OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true to restore the legacy "use full pool" behavior.'}`
  );
  return [];
}

function narrowByPlan(
  pool: VirtualAutoComboCandidate[],
  tier: "subscription" | "thrifty",
  options: LadderOptions
): VirtualAutoComboCandidate[] {
  return tier === "subscription"
    ? filterSubscriptionOnlyCandidates(pool, options)
    : orderPoolByRung(pool, options);
}

/**
 * Subscription-first routing (`auto/subscription`, `auto/thrifty`). Applied
 * AFTER the category/tier narrowing above because, unlike every other tier,
 * these two select on the connection's billing class and its live quota
 * state rather than on the model's catalog price — see
 * `subscriptionLadder.ts` and `docs/routing/SUBSCRIPTION_LADDER.md`.
 */
function applySubscriptionLadder(
  prepared: PreparedVirtualAutoComboInputs,
  tier: "subscription" | "thrifty",
  effectivePool: VirtualAutoComboCandidate[],
  traceInvocationId?: string
): VirtualAutoComboCandidate[] {
  const beforeCount = effectivePool.length;
  const ordered = narrowByPlan(effectivePool, tier, buildLadderOptions(prepared, tier));
  recordAutoDroppedCandidates(
    tier === "subscription" ? traceInvocationId : undefined,
    effectivePool,
    ordered,
    "subscription_ladder",
    "subscription-ladder"
  );
  if (tier === "subscription" && ordered.length === 0 && beforeCount > 0) {
    // Intended, not a defect: the operator asked for plan-included capacity
    // only, and right now there is none with verified headroom. Failing
    // closed here is the entire promise of the id — the caller's existing
    // empty-pool path turns it into a clear error rather than a silent,
    // billable fallback.
    warnEmptyAutoPoolOnce(
      "auto/subscription",
      "auto/subscription: no plan-included connection has verified quota headroom; " +
        "returning an empty pool rather than falling back to paid capacity."
    );
  }
  return ordered;
}

export async function selectVirtualAutoCandidatePool(
  prepared: PreparedVirtualAutoComboInputs,
  spec?: AutoComboSpec,
  apiKeyId?: string,
  autoChannel?: string,
  traceInvocationId?: string
): Promise<{
  candidatePool: VirtualAutoComboCandidate[];
  effectivePool: VirtualAutoComboCandidate[];
  excludedConnectionIds: Set<string>;
}> {
  const candidatePool = clonePreparedCandidates(
    spec?.family ? prepared.familyCandidates : prepared.regularCandidates
  );
  const excludedConnectionIds = await applyCandidateOverrides(
    candidatePool,
    apiKeyId,
    autoChannel,
    traceInvocationId
  );
  if (candidatePool.length === 0) {
    return { candidatePool, effectivePool: candidatePool, excludedConnectionIds };
  }

  let effectivePool = narrowPoolByCategoryTier(candidatePool, spec, traceInvocationId);
  if (spec?.tier === "subscription" || spec?.tier === "thrifty") {
    effectivePool = applySubscriptionLadder(prepared, spec.tier, effectivePool, traceInvocationId);
  }
  return { candidatePool, effectivePool, excludedConnectionIds };
}

/**
 * Lets an empty route say why it is empty. A listing builds dozens of empty routes and never
 * asks, so the answer is worked out only when somebody does.
 */
function whyEmpty(
  prepared: PreparedVirtualAutoComboInputs,
  spec: AutoComboSpec | undefined,
  effectivePool: VirtualAutoComboCandidate[],
  excludedConnectionIds: Set<string>
): Pick<VirtualAutoCombo, "explainEmpty"> {
  const facts = prepared.emptyPoolFacts;
  if (effectivePool.length > 0 || !facts) return {};
  const tier = spec?.tier;
  return {
    explainEmpty: (keyAccounts = null) =>
      explainEmptyPool<VirtualAutoComboCandidate>({
        candidates: spec?.family ? facts.family : facts.regular,
        matchesRoute: allowsUnfilteredAutoPool(spec) ? null : resolveAutoPoolFilter(spec),
        byPlan:
          tier === "subscription" || tier === "thrifty"
            ? (pool, readQuota) =>
                narrowByPlan(pool, tier, {
                  ...buildLadderOptions(prepared, tier),
                  resolveFreeAccessState: readQuota,
                })
            : null,
        planCutoffPercent: prepared.subscriptionLadder?.exitCutoffPercent,
        connectionsById: facts.connectionsById,
        settings: facts.settings,
        excludedConnectionIds,
        keyAccounts,
      }),
  };
}

/** An empty pool must stay empty when an exclusion of the key or a setting may be the reason. */
async function isClosedByOperator(
  prepared: PreparedVirtualAutoComboInputs,
  spec: AutoComboSpec | undefined,
  effectivePool: VirtualAutoComboCandidate[],
  excludedConnectionIds: Set<string>
): Promise<boolean> {
  if (effectivePool.length > 0) return false;
  if (excludedConnectionIds.size > 0) return true;
  // Its own filter closes the route already: a listing builds dozens of these, so skip the reading.
  if (failClosedAutoConfig(spec).failClosedWhenEmpty) return false;
  return (await prepared.emptyPoolFacts?.closedBySettings()) === true;
}

export async function createVirtualAutoComboFromPrepared(
  prepared: PreparedVirtualAutoComboInputs,
  variant: AutoVariant | undefined,
  spec?: AutoComboSpec,
  apiKeyId?: string,
  autoChannel?: string,
  traceInvocationId?: string
): Promise<VirtualAutoCombo> {
  const { candidatePool, effectivePool, excludedConnectionIds } =
    await selectVirtualAutoCandidatePool(prepared, spec, apiKeyId, autoChannel, traceInvocationId);
  const emptyRoute = whyEmpty(prepared, spec, effectivePool, excludedConnectionIds);
  const closing = failClosedAutoConfig(
    spec,
    await isClosedByOperator(prepared, spec, effectivePool, excludedConnectionIds)
  );
  if (candidatePool.length === 0) {
    log.warn("AUTO", "No connected providers with valid credentials for virtual auto-combo");
    const emptyPool: string[] = [];
    const autoConfig = {
      candidatePool: emptyPool,
      weights: { ...DEFAULT_WEIGHTS },
      explorationRate: 0.05,
      routerStrategy: "lkgp",
      ...closing,
    };
    return {
      id: `virtual-auto-${variant || "default"}`,
      name: `Auto ${variant || "Default"}`,
      type: "auto" as const,
      strategy: "auto",
      models: [],
      candidatePool: emptyPool,
      weights: autoConfig.weights,
      explorationRate: autoConfig.explorationRate,
      routerStrategy: autoConfig.routerStrategy,
      autoConfig,
      config: { auto: autoConfig },
      advertisedContextLength: null,
      advertisedMaxOutputTokens: null,
      ...emptyRoute,
    };
  }

  let weights: ScoringWeights = { ...DEFAULT_WEIGHTS };
  let explorationRate = 0.05; // Default exploration rate
  let routerStrategy = "lkgp"; // All auto variants use LKGP

  switch (variant) {
    case "coding":
      weights = { ...MODE_PACKS["quality-first"] };
      break;
    case "fast":
      weights = { ...MODE_PACKS["ship-fast"] };
      break;
    case "cheap":
      weights = { ...MODE_PACKS["cost-saver"] };
      break;
    case "offline":
      weights = { ...MODE_PACKS["offline-friendly"] };
      break;
    case "smart":
      weights = { ...MODE_PACKS["quality-first"] };
      explorationRate = 0.1; // Override default exploration rate
      break;
    case "lkgp":
      // LKGP is default for all auto variants, this variant just explicitly names it.
      // Use default weights.
      break;
    case "chaos":
      // Chaos mode: select top-N most stable models and fan them out in parallel
      // (strategy "fusion"). Prioritize health + stability via the chaos-mode pack.
      weights = { ...MODE_PACKS["chaos-mode"] };
      explorationRate = 0; // no exploration — only the proven-stable set
      break;
    case undefined: // Default auto
      // Use default weights
      break;
  }

  // #4235 Phase B: category/tier weight overlay. A non-chat category leans
  // quality-first; the tier then refines toward latency (fast), cost (cheap/floor)
  // or availability (reliable). free/pro keep the base weights — their bias is the
  // candidate filter above (free → free-tier models, pro → premium models).
  if (spec) {
    if (spec.category && spec.category !== "chat") {
      weights = { ...MODE_PACKS["quality-first"] };
    }
    const weightVariant = tierToWeightVariant(spec.tier);
    if (weightVariant === "fast") {
      weights = { ...MODE_PACKS["ship-fast"] };
    } else if (weightVariant === "cheap") {
      weights = { ...MODE_PACKS["cost-saver"] };
    } else if (weightVariant === "reliability") {
      weights = { ...MODE_PACKS["reliability-first"] };
    }
  }

  const providerPool = [...new Set(effectivePool.map((c) => c.provider))];
  const breakerStates = readBreakerStates(providerPool);
  const snapshotScores = computeSnapshotWeights(effectivePool, weights, breakerStates);
  const models = effectivePool.map((candidate) => ({
    // Virtual pools are rebuilt per request. The candidate's identity must survive
    // a preceding candidate entering cooldown or changing its priority.
    id: `virtual-auto-${variant || "default"}-${createHash("sha256")
      .update(JSON.stringify([candidate.provider, candidate.modelStr, candidate.connectionId]))
      .digest("hex")}`,
    kind: "model" as const,
    model: candidate.modelStr,
    providerId: candidate.provider,
    connectionId: candidate.connectionId,
    ...(candidate.allowedConnectionIds
      ? { allowedConnectionIds: candidate.allowedConnectionIds }
      : {}),
    weight: snapshotScores.get(candidate.modelStr) ?? 1,
    label: candidate.provider,
    ...(candidate.freeAccessExclusion === undefined
      ? {}
      : { freeAccessExclusion: candidate.freeAccessExclusion }),
  }));
  const autoConfig = {
    candidatePool: providerPool,
    weights,
    explorationRate,
    routerStrategy,
    ...closing,
  };
  // Chaos mode fans out to the top-N most stable models in parallel. Panel size
  // is capped to keep a single IDE request from fanning out to dozens of providers;
  // operators can override via env var OMNIROUTE_CHAOS_MAX_PANEL (default 5).
  //
  // Provider diversity: when multiple candidates from the same provider exist, only
  // the highest-scored model per provider is included. This prevents a single
  // provider from monopolizing the panel and gives the IDE truly diverse answers.
  const isChaos = variant === "chaos";
  const CHAOS_MAX_PANEL = (() => {
    const env = process.env.OMNIROUTE_CHAOS_MAX_PANEL;
    const parsed = env ? parseInt(env, 10) : 5;
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 10) : 5;
  })();
  let chaosModels: typeof models;
  if (isChaos) {
    // Deduplicate by provider: keep first occurrence per provider (models are
    // already scored/sorted by health + stability from scoring).
    const seenProviders = new Set<string>();
    const diverse: typeof models = [];
    for (const m of models) {
      if (seenProviders.has(m.providerId)) continue;
      seenProviders.add(m.providerId);
      diverse.push(m);
      if (diverse.length >= CHAOS_MAX_PANEL) break;
    }
    chaosModels = diverse.length > 0 ? diverse : models.slice(0, CHAOS_MAX_PANEL);
  } else {
    chaosModels = models;
  }

  recordAutoSurvivors(traceInvocationId, effectivePool, "category_tier");

  const advertisedLimits = computeAdvertisedLimits(effectivePool);

  return {
    id: `virtual-auto-${variant || "default"}`,
    name: `Auto ${variant || "Default"}`,
    type: "auto",
    strategy: "auto",
    models: chaosModels,
    candidatePool: providerPool,
    weights,
    explorationRate,
    routerStrategy,
    autoConfig,
    // For chaos, stash the panel size + a flag so downstream handlers can detect
    // the broadcast mode and stream each panel model back to IDEs that opt in.
    config: {
      auto: autoConfig,
      ...(isChaos
        ? {
            chaos: {
              enabled: true,
              panelSize: chaosModels.length,
              judgeModel: chaosModels[0]?.model,
              tuning: {
                panelHardTimeoutMs:
                  Number(process.env.OMNIROUTE_CHAOS_PANEL_TIMEOUT_MS) || undefined,
                minPanel: Number(process.env.OMNIROUTE_CHAOS_MIN_PANEL) || undefined,
              },
            },
          }
        : {}),
    },
    advertisedContextLength: advertisedLimits.contextLength,
    advertisedMaxOutputTokens: advertisedLimits.maxOutputTokens,
    ...emptyRoute,
  };
}

export async function createVirtualAutoCombo(
  variant: AutoVariant | undefined,
  spec?: AutoComboSpec,
  apiKeyId?: string,
  autoChannel?: string,
  traceInvocationId?: string,
  includeResolvedCapabilities?: boolean,
  models?: PoolModels
): Promise<VirtualAutoCombo> {
  const prepared = await prepareVirtualAutoComboInputs({
    models,
    includeResolvedCapabilities,
    traceInvocationId,
  });
  return createVirtualAutoComboFromPrepared(
    prepared,
    variant,
    spec,
    apiKeyId,
    autoChannel,
    traceInvocationId
  );
}
