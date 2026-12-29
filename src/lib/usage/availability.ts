import { evaluateQuotaLimitPolicy, resolveQuotaLimitPolicy } from "@/sse/services/quotaLimitPolicy";
import {
  shouldApplyQuotaCutoff,
  resolveMinRemainingPercent,
  type QuotaPreflightPolicy,
} from "@/sse/services/quotaPreflightPolicy";
import {
  getQuotaCache,
  getQuotaSnapshotFetchedAt,
  getQuotaWindowStatus,
  isQuotaExhaustedForRequest,
  hydrateCodexQuotaCacheForRequest,
  normalizeConnectionQuotas,
  normalizeQuotas,
  isExhausted,
  earliestResetAt,
  capParkWindow,
} from "@/domain/quotaCache";
import { getRequestQuotaCacheState, withQuotaCacheReadView } from "@/domain/quotaCacheReadView";
import { isQuotaHealthy } from "@/domain/quotaCacheState";
import {
  toProviderConnection,
  type ProviderConnectionView,
} from "@/lib/db/providers/lazyConnectionView";
import type { ProviderLimitsCacheEntry } from "@/lib/db/providerLimits";
import { isClaudeExtraUsageAllowed } from "@/lib/providers/claudeExtraUsage";
import { isMistralPayAsYouGoAllowed } from "@/lib/providers/mistralPayAsYouGo";
import { isCodexQuotaFilteringDisabled } from "@/lib/providers/codexQuotaFiltering";
import { hasCodexPaidCredits, isCodexPaidCreditsEnabled } from "@/lib/providers/codexPaidCredits";
import { evaluatePeakHourProtection } from "@/lib/providers/peakHourProtection";
import { isAntigravityFamilyAggregateAdvisoryEnabled } from "@/shared/utils/featureFlags";
import { hasOllamaPurchasedCredits } from "@omniroute/open-sse/services/ollamaPurchasedCredits.ts";
import { evaluateQuotaCutoff } from "@omniroute/open-sse/services/quotaPreflight.ts";
import {
  omitCodexDisplayOnlyQuotas,
  toCodexScopedQuotaWindowName,
} from "@omniroute/open-sse/config/codexQuotaScopes.ts";
import {
  getAntigravityQuotaFamily,
  isAntigravityQuotaProvider,
  selectAntigravityQuotaWindowNames,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { isFreeVariantModel } from "@omniroute/open-sse/services/openrouterFreeWindow.ts";
import { formatQuotaWindowLabel } from "@omniroute/open-sse/services/quotaWindowLabel.ts";
import { availabilityScopes } from "./availabilityScopes";
import { reconcileDisplayWindows } from "./availabilityDisplayWindows";
import { appendSavedRouterScopes, savedRouterBlockers } from "./availabilityRouterFilters";
import { combineQuotaAlternatives } from "./availabilityAlternatives";
import { cutoffBlockingWindows, exhaustedBlockingWindows } from "./availabilityWindows";
import { canEvaluateCachedCutoff, convertCachedUsageToQuotaInfo } from "./cachedQuotaConversion";
import type {
  ConnectionQuotaAvailability,
  QuotaAvailabilityDecision,
  QuotaAvailabilityWindow,
  QuotaAllowanceReason,
} from "./availabilityTypes";

type Usage = Partial<ProviderLimitsCacheEntry>;
function timestamp(value: number | string | null | undefined): string | null {
  const date = new Date(value ?? NaN);
  return Number.isFinite(date.getTime()) ? date.toISOString() : null;
}

/** Seed only a private read view, using precisely the routing cache's normalizers. */
function seedReadView(id: string, provider: string, usage: Usage) {
  const cached = getQuotaCache(id);
  if (!usage.quotas || (cached && (provider === "codex" || usage.source !== "quota-snapshot")))
    return;
  const fetchedAt = Date.parse(usage.fetchedAt || "");
  if (!Number.isFinite(fetchedAt)) return;
  const raw = provider === "codex" ? omitCodexDisplayOnlyQuotas(usage.quotas) : usage.quotas;
  const quotas = reconcileDisplayWindows(
    cached,
    usage,
    normalizeConnectionQuotas(raw, provider),
    fetchedAt
  );
  if (!quotas) return;
  const exhausted = isExhausted(quotas);
  getRequestQuotaCacheState().cache.set(id, {
    connectionId: id,
    provider,
    quotas,
    modelQuotas: cached?.modelQuotas ?? normalizeQuotas(usage.modelQuotas || {}),
    fetchedAt,
    exhausted,
    nextResetAt: exhausted ? capParkWindow(earliestResetAt(quotas), fetchedAt) : null,
  });
}

function blockingWindow(
  name: string,
  resetAt: string | null,
  usage: Usage,
  remainingPercent?: number,
  cutoffPercent?: number
): QuotaAvailabilityWindow {
  const raw = (usage.quotas?.[name] || usage.modelQuotas?.[name] || {}) as {
    displayName?: string;
    windowSeconds?: number;
  };
  const label = formatQuotaWindowLabel({ key: name, ...raw });
  return {
    name,
    resetAt,
    kind:
      raw.windowSeconds && raw.windowSeconds > 0
        ? raw.windowSeconds <= 5 * 3600
          ? "fiveHour"
          : "overall"
        : /week|month|7d|overall/i.test(label)
          ? "overall"
          : /session|5h|five.hour|code_5h/i.test(label)
            ? "fiveHour"
            : "overall",
    ...(remainingPercent !== undefined ? { remainingPercent } : {}),
    ...(cutoffPercent !== undefined ? { cutoffPercent } : {}),
  };
}
function allowances(
  id: string,
  provider: string,
  psd: unknown,
  usage: Usage,
  model: string | null
): QuotaAllowanceReason[] {
  const reasons: QuotaAllowanceReason[] = [];
  if (isClaudeExtraUsageAllowed(provider, psd) || isMistralPayAsYouGoAllowed(provider, psd))
    reasons.push("extraUsage");
  if (isCodexQuotaFilteringDisabled(provider, psd)) reasons.push("filteringDisabled");
  if (isCodexPaidCreditsEnabled(provider, psd, model) && hasCodexPaidCredits(usage.paidCredits))
    reasons.push("paidCredits");
  if (hasOllamaPurchasedCredits(usage, provider)) reasons.push("purchasedBalance");
  if (isQuotaHealthy(id)) reasons.push("recentSuccess");
  return reasons;
}

interface ConnectionEvalContext {
  skipSeed: boolean;
  skipSnapshotHydration: boolean;
  peak: ReturnType<typeof evaluatePeakHourProtection>;
  canEvaluateCutoff: boolean;
  quotaInfoMemo: Map<string, ReturnType<typeof convertCachedUsageToQuotaInfo>>;
  displayCutoffsCache: {
    enabled?: Record<string, number>;
    disabled?: Record<string, number>;
  };
  allowancesBase?: QuotaAllowanceReason[];
}

interface AntigravityQuotaMemoEntry {
  quotaBlockers: QuotaAvailabilityWindow[];
  observed: string | null;
  displayCutoffs: Record<string, number>;
  cutoffEnabled: boolean;
  cutoffEvaluated: boolean;
  decisionWithoutRouter: QuotaAvailabilityDecision;
}

function quotaInfoMemoKey(provider: string, requestedModel: string | null): string {
  if (isAntigravityQuotaProvider(provider)) {
    return requestedModel ? getAntigravityQuotaFamily(requestedModel) : "__none__";
  }
  if (provider === "openrouter") {
    return isFreeVariantModel(requestedModel) ? "free" : "paid";
  }
  if (provider === "codex") {
    return requestedModel ?? "__none__";
  }
  return "__all__";
}

function readCachedUsage(
  id: string,
  provider: string,
  connection: ProviderConnectionView,
  persistedUsage: Usage | undefined,
  requestedModel: string | null,
  ctx?: ConnectionEvalContext
): Usage & { cached?: ReturnType<typeof getQuotaCache> } {
  if (!ctx?.skipSeed) {
    seedReadView(id, provider, persistedUsage || {});
  }
  hydrateCodexQuotaCacheForRequest(connection, requestedModel);
  let cached = getQuotaCache(id);
  if (!cached && !persistedUsage?.quotas && !ctx?.skipSnapshotHydration) {
    getQuotaSnapshotFetchedAt(id);
    cached = getQuotaCache(id);
  }
  return {
    ...(persistedUsage ||
      (cached
        ? {
            quotas: cached.quotas,
            modelQuotas: cached.modelQuotas,
            fetchedAt: timestamp(cached.fetchedAt)!,
          }
        : {})),
    cached,
  };
}
function appendLimitPolicyBlockers(
  blockers: QuotaAvailabilityWindow[],
  id: string,
  provider: string,
  requestedModel: string | null,
  usage: Usage,
  connection: ReturnType<typeof toProviderConnection>
) {
  const local = resolveQuotaLimitPolicy(provider, connection.providerSpecificData);
  for (const key of local.windows) {
    const name = provider === "codex" ? toCodexScopedQuotaWindowName(key, requestedModel) : key;
    const status = getQuotaWindowStatus(id, name, local.thresholdPercent);
    if (status?.reachedThreshold)
      blockers.push(
        blockingWindow(
          name,
          status.resetAt,
          usage,
          status.remainingPercentage,
          100 - local.thresholdPercent
        )
      );
  }
}
function appendCutoffBlockers(
  blockers: QuotaAvailabilityWindow[],
  quota: ReturnType<typeof convertCachedUsageToQuotaInfo>,
  cutoff: ReturnType<typeof evaluateQuotaCutoff>,
  provider: string,
  connection: ReturnType<typeof toProviderConnection>,
  policy: QuotaPreflightPolicy,
  requestedModel: string | null,
  id: string,
  usage: Usage
) {
  const complete = cutoffBlockingWindows(
    quota,
    {
      resolveMinRemainingPercent: (name) =>
        resolveMinRemainingPercent(provider, connection, policy, name),
    },
    {
      provider,
      requestedModel,
      providerSpecificData: connection.providerSpecificData,
      connectionId: id,
    }
  );
  for (const result of complete.length ? complete : [cutoff])
    blockers.push(
      blockingWindow(
        result.windowName || "quota",
        result.resetAt ?? null,
        usage,
        result.quotaPercent === undefined ? undefined : (1 - result.quotaPercent) * 100,
        resolveMinRemainingPercent(provider, connection, policy, result.windowName ?? null)
      )
    );
}
function appendExhaustedBlockers(
  blockers: QuotaAvailabilityWindow[],
  id: string,
  provider: string,
  requestedModel: string | null,
  providerSpecificData: unknown,
  usage: Usage,
  cached: ReturnType<typeof getQuotaCache>
) {
  for (const quota of exhaustedBlockingWindows(id, provider, requestedModel, providerSpecificData))
    if (!blockers.some((blocker) => blocker.name === quota.name))
      blockers.push(blockingWindow(quota.name, quota.resetAt, usage, quota.remainingPercentage, 0));
  if (!blockers.some((blocker) => !blocker.reason))
    blockers.push(blockingWindow("quota", cached?.nextResetAt ?? null, usage));
}

function evaluateCachedPredicates(
  id: string,
  provider: string,
  connection: ProviderConnectionView,
  usage: Usage,
  policy: QuotaPreflightPolicy,
  requestedModel: string | null,
  ctx?: ConnectionEvalContext
) {
  const limitPolicy = evaluateQuotaLimitPolicy(provider, connection, requestedModel);
  const exhausted = isQuotaExhaustedForRequest(
    id,
    provider,
    requestedModel,
    connection.providerSpecificData
  );
  const cutoffEnabled = shouldApplyQuotaCutoff(provider, connection, policy, requestedModel);
  const cutoffEvaluated =
    !cutoffEnabled || (ctx ? ctx.canEvaluateCutoff : canEvaluateCachedCutoff(provider, connection));
  let quota: ReturnType<typeof convertCachedUsageToQuotaInfo> = null;
  if (cutoffEnabled && cutoffEvaluated) {
    if (ctx) {
      const key = quotaInfoMemoKey(provider, requestedModel);
      if (ctx.quotaInfoMemo.has(key)) {
        quota = ctx.quotaInfoMemo.get(key)!;
      } else {
        quota = convertCachedUsageToQuotaInfo(provider, usage, requestedModel);
        ctx.quotaInfoMemo.set(key, quota);
      }
    } else {
      quota = convertCachedUsageToQuotaInfo(provider, usage, requestedModel);
    }
  }
  const cutoff =
    cutoffEnabled && cutoffEvaluated
      ? evaluateQuotaCutoff(
          quota,
          {
            resolveMinRemainingPercent: (name) =>
              resolveMinRemainingPercent(provider, connection, policy, name),
          },
          {
            provider,
            requestedModel,
            providerSpecificData: connection.providerSpecificData,
            connectionId: id,
          }
        )
      : { proceed: true };
  return { limitPolicy, exhausted, cutoffEnabled, cutoffEvaluated, quota, cutoff };
}
function appendCachedBlockers(
  blockers: QuotaAvailabilityWindow[],
  predicates: ReturnType<typeof evaluateCachedPredicates>,
  id: string,
  provider: string,
  connection: ReturnType<typeof toProviderConnection>,
  policy: QuotaPreflightPolicy,
  requestedModel: string | null,
  usage: Usage,
  cached: ReturnType<typeof getQuotaCache>
) {
  if (predicates.limitPolicy.blocked)
    appendLimitPolicyBlockers(blockers, id, provider, requestedModel, usage, connection);
  if (!predicates.cutoff.proceed)
    appendCutoffBlockers(
      blockers,
      predicates.quota,
      predicates.cutoff,
      provider,
      connection,
      policy,
      requestedModel,
      id,
      usage
    );
  if (predicates.exhausted)
    appendExhaustedBlockers(
      blockers,
      id,
      provider,
      requestedModel,
      connection.providerSpecificData,
      usage,
      cached
    );
}

function buildDisplayCutoffs(
  usage: Usage,
  cutoffEnabled: boolean,
  provider: string,
  connection: ProviderConnectionView,
  policy: QuotaPreflightPolicy,
  ctx?: ConnectionEvalContext
): Record<string, number> {
  if (ctx && provider !== "codex") {
    const cacheKey = cutoffEnabled ? "enabled" : "disabled";
    const cached = ctx.displayCutoffsCache[cacheKey];
    if (cached) return cached;
    const built = Object.fromEntries(
      Object.keys(usage.quotas || {}).map((name) => [
        name,
        cutoffEnabled ? resolveMinRemainingPercent(provider, connection, policy, name) : 0,
      ])
    );
    ctx.displayCutoffsCache[cacheKey] = built;
    return built;
  }
  return Object.fromEntries(
    Object.keys(usage.quotas || {}).map((name) => [
      name,
      cutoffEnabled ? resolveMinRemainingPercent(provider, connection, policy, name) : 0,
    ])
  );
}

function resolveAllowances(
  id: string,
  provider: string,
  providerSpecificData: unknown,
  usage: Usage,
  requestedModel: string | null,
  ctx?: ConnectionEvalContext
): QuotaAllowanceReason[] {
  if (ctx && provider !== "codex") {
    if (!ctx.allowancesBase) {
      ctx.allowancesBase = allowances(id, provider, providerSpecificData, usage, requestedModel);
    }
    return ctx.allowancesBase;
  }
  return allowances(id, provider, providerSpecificData, usage, requestedModel);
}

function buildCachedAvailabilityDecision(
  connection: ProviderConnectionView,
  usage: Usage,
  cached: ReturnType<typeof getQuotaCache>,
  predicates: ReturnType<typeof evaluateCachedPredicates>,
  routerBlockers: QuotaAvailabilityWindow[],
  blockers: QuotaAvailabilityWindow[],
  policy: QuotaPreflightPolicy,
  requestedModel: string | null,
  ctx?: ConnectionEvalContext
) {
  const { id, provider, providerSpecificData } = connection;
  const observed = timestamp(usage.fetchedAt) || timestamp(cached?.fetchedAt);
  const blocked =
    routerBlockers.length > 0 ||
    predicates.limitPolicy.blocked ||
    predicates.exhausted ||
    !predicates.cutoff.proceed;
  const displayCutoffs = buildDisplayCutoffs(
    usage,
    predicates.cutoffEnabled,
    provider,
    connection,
    policy,
    ctx
  );
  const decision: QuotaAvailabilityDecision = {
    usable: blocked ? false : observed ? true : null,
    blockers,
    allowanceReasons: blocked
      ? []
      : resolveAllowances(id, provider, providerSpecificData, usage, requestedModel, ctx),
    fetchedAt: observed,
    displayCutoffs,
    ...(predicates.cutoffEnabled ? { cutoffEvaluated: predicates.cutoffEvaluated } : {}),
  };
  return {
    decision,
    quotaBlockers: blockers,
    observed,
    displayCutoffs,
    cutoffEnabled: predicates.cutoffEnabled,
    cutoffEvaluated: predicates.cutoffEvaluated,
  };
}

function evaluateCachedQuotaAvailabilityCore(
  connection: ProviderConnectionView,
  persistedUsage: Usage | undefined,
  policy: QuotaPreflightPolicy,
  requestedModel: string | null,
  ctx?: ConnectionEvalContext,
  includeRouterBlockers = true
) {
  const { id, provider } = connection;
  const { cached, ...readUsage } = readCachedUsage(
    id,
    provider,
    connection,
    persistedUsage,
    requestedModel,
    ctx
  );
  const usage: Usage = readUsage;
  const predicates = evaluateCachedPredicates(
    id,
    provider,
    connection,
    usage,
    policy,
    requestedModel,
    ctx
  );
  const routerBlockers = includeRouterBlockers
    ? savedRouterBlockers(connection, requestedModel, ctx?.peak)
    : [];
  const blockers: QuotaAvailabilityWindow[] = [...routerBlockers];
  appendCachedBlockers(
    blockers,
    predicates,
    id,
    provider,
    connection,
    policy,
    requestedModel,
    usage,
    cached
  );
  return buildCachedAvailabilityDecision(
    connection,
    usage,
    cached,
    predicates,
    routerBlockers,
    blockers,
    policy,
    requestedModel,
    ctx
  );
}

export function evaluateCachedQuotaAvailability(
  input: unknown,
  persistedUsage: Usage | undefined,
  policy: QuotaPreflightPolicy,
  requestedModel: string | null = null
): QuotaAvailabilityDecision {
  const connection = toProviderConnection(input);
  return withQuotaCacheReadView(
    () =>
      evaluateCachedQuotaAvailabilityCore(connection, persistedUsage, policy, requestedModel)
        .decision,
    connection.id
  );
}

function antigravityMemoKey(
  requestedModel: string | null,
  entryQuotaNames: string[],
  usageQuotaNames: string[],
  sameQuotaKeys: boolean
): string {
  if (!requestedModel) return "__none__\0__all__";
  const family = getAntigravityQuotaFamily(requestedModel);
  const entrySelected = selectAntigravityQuotaWindowNames(entryQuotaNames, requestedModel).join(
    "\0"
  );
  const exactSelected = antigravityExactWindowsKey(entryQuotaNames, requestedModel);
  if (sameQuotaKeys) return `${family}\0${entrySelected}${exactSelected}`;
  const usageSelected = selectAntigravityQuotaWindowNames(usageQuotaNames, requestedModel).join(
    "\0"
  );
  return `${family}\0${entrySelected}\x01${usageSelected}${exactSelected}`;
}

/**
 * With ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY on, exhaustion reads only the exact-model windows
 * (isAntigravityQuotaExhausted in quotaCache.ts, modelOnly), so two models with the same family
 * selection can still get different verdicts. The memo key then carries that selection too.
 */
function antigravityExactWindowsKey(entryQuotaNames: string[], requestedModel: string): string {
  if (!isAntigravityFamilyAggregateAdvisoryEnabled()) return "";
  const exactWindows = selectAntigravityQuotaWindowNames(entryQuotaNames, requestedModel, {
    modelOnly: true,
  });
  return `\x02${exactWindows.join("\0")}`;
}

function resolveConnectionCachedUsage(
  connection: ProviderConnectionView,
  usage: Usage | undefined
): { cached: ReturnType<typeof getQuotaCache>; cachedUsage: Usage } {
  seedReadView(connection.id, connection.provider, usage || {});
  let cached = getQuotaCache(connection.id);
  if (!cached && !usage?.quotas) {
    getQuotaSnapshotFetchedAt(connection.id);
    cached = getQuotaCache(connection.id);
  }
  const cachedUsage =
    usage ||
    (cached
      ? {
          quotas: cached.quotas,
          modelQuotas: cached.modelQuotas,
          fetchedAt: timestamp(cached.fetchedAt)!,
        }
      : {});
  return { cached, cachedUsage };
}

function createModelEvaluator(
  connection: ProviderConnectionView,
  usage: Usage | undefined,
  policy: QuotaPreflightPolicy,
  ctx: ConnectionEvalContext,
  cached: ReturnType<typeof getQuotaCache>
): (requestedModel?: string | null) => QuotaAvailabilityDecision {
  if (!isAntigravityQuotaProvider(connection.provider)) {
    return (requestedModel: string | null = null) =>
      evaluateCachedQuotaAvailabilityCore(connection, usage, policy, requestedModel, ctx).decision;
  }
  const entryQuotaNames = Object.keys(cached?.quotas || {});
  const usageQuotaNames = Object.keys(usage?.quotas || {});
  const sameQuotaKeys =
    !usage?.quotas ||
    (entryQuotaNames.length === usageQuotaNames.length &&
      entryQuotaNames.every((key) => Object.hasOwn(usage.quotas!, key)));
  const antigravityMemo = new Map<string, AntigravityQuotaMemoEntry>();

  return (requestedModel: string | null = null): QuotaAvailabilityDecision => {
    const key = antigravityMemoKey(requestedModel, entryQuotaNames, usageQuotaNames, sameQuotaKeys);
    let memo = antigravityMemo.get(key);
    if (!memo) {
      const core = evaluateCachedQuotaAvailabilityCore(
        connection,
        usage,
        policy,
        requestedModel,
        ctx,
        false
      );
      memo = {
        quotaBlockers: core.quotaBlockers,
        observed: core.observed,
        displayCutoffs: core.displayCutoffs,
        cutoffEnabled: core.cutoffEnabled,
        cutoffEvaluated: core.cutoffEvaluated,
        decisionWithoutRouter: core.decision,
      };
      antigravityMemo.set(key, memo);
    }
    const routerBlockers = savedRouterBlockers(connection, requestedModel, ctx.peak);
    if (routerBlockers.length === 0) return memo.decisionWithoutRouter;
    const hasNameCollision = routerBlockers.some((rb) =>
      memo!.quotaBlockers.some((qb) => qb.name === rb.name)
    );
    if (hasNameCollision) {
      return evaluateCachedQuotaAvailabilityCore(connection, usage, policy, requestedModel, ctx)
        .decision;
    }
    return {
      usable: false,
      blockers: [...routerBlockers, ...memo.quotaBlockers],
      allowanceReasons: [],
      fetchedAt: memo.observed,
      displayCutoffs: memo.displayCutoffs,
      ...(memo.cutoffEnabled ? { cutoffEvaluated: memo.cutoffEvaluated } : {}),
    };
  };
}

function evaluateScopeDecision(
  scope: ReturnType<typeof appendSavedRouterScopes>[number],
  normalizedCodexQuotas: ReturnType<typeof normalizeQuotas> | null,
  cachedUsage: Usage,
  evaluateModel: (requestedModel?: string | null) => QuotaAvailabilityDecision
): QuotaAvailabilityDecision {
  // Routing has no request-specific selector for this display-only window.
  const isExhaustedCodeReview =
    scope.id === "code_review" &&
    normalizedCodexQuotas &&
    scope.windows.some((name) => {
      const q = normalizedCodexQuotas[name];
      return q && q.fractionReported !== false && q.remainingPercentage <= 0;
    });
  if (isExhaustedCodeReview) {
    return {
      usable: null,
      blockers: [],
      allowanceReasons: [],
      fetchedAt: cachedUsage.fetchedAt || null,
    };
  }
  return scope.models
    ? combineQuotaAlternatives(
        scope.models.map((model) => evaluateModel(model)),
        evaluateModel(scope.model)
      )
    : evaluateModel(scope.model);
}

function assembleConnectionAvailability(
  connectionId: string,
  evaluated: Array<
    ReturnType<typeof appendSavedRouterScopes>[number] & { decision: QuotaAvailabilityDecision }
  >,
  evaluateModel: (requestedModel?: string | null) => QuotaAvailabilityDecision
): ConnectionQuotaAvailability {
  const candidates = evaluated.filter((scope) => scope.id !== "code_review");
  // Ordinary requests define the account verdict. Only peer pools may use any-usable
  // aggregation; attached scopes remain visible without promoting a blocked account.
  const ordinary = evaluated.find((scope) => scope.kind === "account");
  const decisions = evaluated
    .filter((scope) => scope.kind === "group")
    .map((scope) => scope.decision);
  const account = ordinary
    ? ordinary.decision
    : combineQuotaAlternatives(decisions, evaluateModel(null));
  const hasNonAccountCandidate = candidates.some((candidate) => candidate.kind !== "account");
  const payloadScopes = evaluated.flatMap((scope) =>
    scope.kind === "account"
      ? hasNonAccountCandidate
        ? [{ ...scope, kind: "scoped" as const }]
        : []
      : [{ ...scope, kind: scope.kind }]
  );
  return { id: connectionId, account, scopes: payloadScopes };
}

export function buildConnectionQuotaAvailability(
  input: unknown,
  usage: Usage | undefined,
  policy: QuotaPreflightPolicy
): ConnectionQuotaAvailability {
  const connection = toProviderConnection(input);
  return withQuotaCacheReadView(() => {
    const { cached, cachedUsage } = resolveConnectionCachedUsage(connection, usage);
    const ctx: ConnectionEvalContext = {
      skipSeed: true,
      skipSnapshotHydration: true,
      peak: evaluatePeakHourProtection(connection.providerSpecificData),
      canEvaluateCutoff: canEvaluateCachedCutoff(connection.provider, connection),
      quotaInfoMemo: new Map(),
      displayCutoffsCache: {},
    };
    const evaluateModel = createModelEvaluator(connection, usage, policy, ctx, cached);
    const normalizedCodexQuotas =
      connection.provider === "codex" ? normalizeQuotas(cachedUsage.quotas || {}) : null;
    const evaluated = appendSavedRouterScopes(
      connection,
      availabilityScopes(
        connection.provider,
        cachedUsage,
        connection.providerSpecificData?.antigravityFamilyRateLimitedUntil
      )
    ).map((scope) => ({
      ...scope,
      decision: evaluateScopeDecision(scope, normalizedCodexQuotas, cachedUsage, evaluateModel),
    }));
    return assembleConnectionAvailability(connection.id, evaluated, evaluateModel);
  }, connection.id);
}
