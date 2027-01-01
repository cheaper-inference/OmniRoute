import { NextResponse } from "next/server";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { getRangeEndIso, getRangeStartIso } from "@/lib/usage/analyticsDateRange";
import {
  dateKeyInTimeZone,
  fromDisplayDateTime,
  shiftDateKey,
} from "@/shared/utils/displayTimeZone";
import { displayTimeZoneQuerySchema } from "@/shared/validation/displayTimeZone";
export const dynamic = "force-dynamic";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { serveAnalyticsCached } from "@/lib/usage/analyticsResponseCache";
import { getEndUserCostReport } from "@/lib/usage/endUserCostReport";
import { getApiKeys } from "@/lib/db/apiKeys";
import { getUserDatabaseSettings } from "@/lib/db/databaseSettings";
import { getEffectiveUsageHistoryRetentionDays } from "@/lib/usage/usageHistoryRetention";
import {
  buildPresetUnifiedSource,
  buildRawBillingFilterWhere,
  getUsageSummary,
  getDailyUsage,
  dailyUsageFromCostRows,
  getDailyCostRows,
  getHeatmapRows,
  getProviderUsageRows,
  getAccountCostRows,
  getAccountUsageRows,
  getApiKeyUsageRows,
  getApiKeyTotalsRows,
  getApiKeyMetadataRows,
  weeklyPatternFromDailyUsage,
  getWeeklyPatternRows,
  providerDailyUsageFromCostRows,
  getPresetCostModelRows,
  materializeAnalyticsRollup,
  type AnalyticsRollup,
} from "@/lib/db/usageAnalytics";
import { analyticsBillingFilterSchema } from "@/lib/usage/subscriptionBilling";
import { getFallbackStats, getErrorTypeBreakdown } from "@/lib/db/callLogStats";
import { getComboForecastUsageRows } from "@/lib/db/comboForecast";
import { buildComboUsage } from "@/lib/usage/analyticsCombos";
import { buildByProviderRows } from "@/lib/usage/providerDisplayNames";
import {
  toStringValue,
  roundCost,
  normalizeServiceTier,
  getServiceTierLabelId,
  computeUsageRowCost,
  computeUsageRowStandardCost,
  computeUsageSavingsTokens,
  splitUsageRowCost,
  type PricingResolutionContext,
} from "@/lib/usage/analyticsPricing";
import { getCachedInputAnalytics } from "@/lib/db/cachedInputAnalytics";
import {
  addApiKeyAlias,
  buildApiKeyTotals,
  buildApiKeyUsage,
  buildDailyCostByApiKey,
  makeApiKeyUsageGroup,
} from "@/lib/usage/analyticsApiKeys";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type PricingByProvider = Record<string, Record<string, Record<string, unknown>>>;
function appendWhereCondition(whereClause: string, condition: string): string {
  return whereClause ? `${whereClause} AND (${condition})` : `WHERE (${condition})`;
}

// Mirrors the `${provider}:${normalizedModel}` key built by getCachedInputAnalytics. A row
// with a missing model (usage writers store `entry.model || null`) maps to "unknown" there,
// so it must here too instead of dereferencing null (#20453).
function providerModelCacheKey(
  provider: unknown,
  model: unknown,
  normalizeModel: (model: string) => string
): string {
  const providerKey = typeof provider === "string" && provider ? provider : "unknown";
  const modelKey = typeof model === "string" && model ? normalizeModel(model) : "unknown";
  return `${providerKey.toLowerCase()}:${modelKey.toLowerCase()}`;
}

function computeActivityStreak(activityMap: Record<string, number>, today: string): number {
  let streak = 0;
  while ((activityMap[shiftDateKey(today, -streak)] || 0) > 0) streak += 1;
  return streak;
}

export async function GET(request: Request, testContext?: unknown) {
  const url = new URL(request.url);
  if (url.searchParams.getAll("view").includes("endUserCosts")) {
    return getEndUserCostReport(request, url);
  }
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const misses =
    typeof testContext === "object" &&
    testContext !== null &&
    "misses" in testContext &&
    typeof (testContext as { misses?: unknown }).misses === "object" &&
    (testContext as { misses?: unknown }).misses !== null
      ? (testContext as { misses: { count: number } }).misses
      : undefined;
  return serveAnalyticsCached(url.search, () => computeAnalyticsResponse(request, misses));
}

async function computeAnalyticsResponse(
  request: Request,
  misses?: { count: number }
): Promise<Response> {
  let rollup: AnalyticsRollup | null = null;
  try {
    const { searchParams } = new URL(request.url);
    const zone = displayTimeZoneQuerySchema.safeParse(searchParams.get("timeZone"));
    if (!zone.success) {
      return NextResponse.json(buildErrorBody(400, "Unknown IANA time zone"), { status: 400 });
    }
    const billingTypeParam = searchParams.get("billingType");
    const parsedBillingFilter = analyticsBillingFilterSchema.safeParse(
      billingTypeParam ?? undefined
    );
    if (!parsedBillingFilter.success) {
      return NextResponse.json(
        buildErrorBody(400, "Invalid billingType (expected all, api, or subscription)"),
        { status: 400 }
      );
    }
    const billingFilter = parsedBillingFilter.data;
    const timeZone = zone.data ?? "UTC";
    const range = searchParams.get("range") || "30d";
    const startDate = searchParams.get("startDate") || undefined;
    const endDate = searchParams.get("endDate") || undefined;
    const apiKeyIdsParam = searchParams.get("apiKeyIds") || "";
    const apiKeyIds = apiKeyIdsParam ? apiKeyIdsParam.split(",").filter(Boolean) : [];
    // Flat-rate subscriptions are $0 in billed-cost analytics by default. The
    // dedicated costs page opts into their token-price equivalent so subscription
    // consumption can be compared with metered providers without changing budgets.
    const includeFlatRateEstimates = searchParams.get("includeFlatRateEstimates") === "true";

    const sinceIso = startDate || getRangeStartIso(range, zone.data);
    const untilIso = getRangeEndIso(endDate ?? null);
    const presetsParam = searchParams.get("presets");

    const apiKeys = await getApiKeys();
    const currentApiKeyNames = new Map<string, string>();
    for (const apiKey of apiKeys) {
      if (typeof apiKey.id === "string" && typeof apiKey.name === "string") {
        currentApiKeyNames.set(apiKey.id, apiKey.name);
      }
    }

    // Use cleanup's retention cutoff to resolve unmarked overlaps, not to decide
    // whether persisted archives exist in the requested window.
    const dbSettings = getUserDatabaseSettings();
    const rawRetentionDays = getEffectiveUsageHistoryRetentionDays(
      dbSettings.retention?.usageHistory ?? 30
    );
    const rawCutoff = new Date();
    rawCutoff.setDate(rawCutoff.getDate() - rawRetentionDays);
    const rawCutoffIso = rawCutoff.toISOString();

    const conditions = [];
    const params: Record<string, string> = {};

    if (sinceIso) {
      conditions.push("timestamp >= @since");
      params.since = sinceIso;
    }
    if (untilIso) {
      conditions.push("timestamp <= @until");
      params.until = untilIso;
    }

    let apiKeyWhere = "";
    if (apiKeyIds.length > 0) {
      const placeholders = apiKeyIds.map((_, i) => `@apiKey${i}`);
      apiKeyIds.forEach((key, i) => {
        params[`apiKey${i}`] = key;
      });
      apiKeyWhere = `(api_key_name IN (${placeholders.join(",")}) OR api_key_id IN (${placeholders.join(",")}))`;
      conditions.push(apiKeyWhere);
    }

    const rawBillingWhere = buildRawBillingFilterWhere(billingFilter);
    if (rawBillingWhere) conditions.push(rawBillingWhere);

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    // The window over recent raw rows and older aggregated history. SQL is encapsulated in
    // usageAnalytics.ts — the route only supplies filter parameters.
    const rawCutoffDate = rawCutoffIso.split("T")[0];
    const apiKeyParamEntries: Record<string, string> = {};
    apiKeyIds.forEach((key, i) => {
      apiKeyParamEntries[`apiKey${i}`] = key;
    });

    const sourceOptions = {
      sinceIso: sinceIso ?? null,
      untilIso: untilIso ?? null,
      rawCutoffDate,
      apiKeyWhere,
      apiKeyParams: apiKeyParamEntries,
      billingFilter,
    };

    // Fetch pricing data for cost calculation (no rows loaded)
    const { getPricing } = await import("@/lib/db/settings");
    const rawPricingByProvider = (await getPricing()) as PricingByProvider;

    // Pre-process pricing data to lowercase keys for O(1) lookups
    const pricingByProvider: PricingByProvider = {};
    for (const [providerKey, providerVal] of Object.entries(rawPricingByProvider || {})) {
      const lowerProvider = {};
      for (const [modelKey, modelVal] of Object.entries(providerVal || {})) {
        (lowerProvider as any)[modelKey.toLowerCase()] = modelVal;
      }
      pricingByProvider[providerKey.toLowerCase()] = lowerProvider;
    }
    const { computeCostFromPricing, getCodexFastCostMultiplier, normalizeModelName } =
      await import("@/lib/usage/costCalculator");
    const { PROVIDER_ID_TO_ALIAS } = await import("@omniroute/open-sse/config/providerModels");
    const pricingContext: PricingResolutionContext = {
      cache: new Map(),
      reverseAlias: { ...PROVIDER_ID_TO_ALIAS },
      ...(misses ? { misses } : {}),
    };

    const rowCost = (row: object) =>
      computeUsageRowCost(
        row,
        pricingByProvider,
        PROVIDER_ID_TO_ALIAS,
        normalizeModelName,
        computeCostFromPricing,
        !includeFlatRateEstimates,
        pricingContext
      );
    if (searchParams.get("view") === "combos") {
      // Usage history does not keep the combo name, so these totals come from the call log.
      const comboRows = getComboForecastUsageRows({
        since: sinceIso ?? "",
        until: untilIso ?? undefined,
        apiKeys: apiKeyIds,
      });
      return NextResponse.json({ byCombo: buildComboUsage(comboRows, rowCost) });
    }

    const apiKeyWhereClause = appendWhereCondition(
      whereClause,
      "(api_key_id IS NOT NULL AND api_key_id != '') OR (api_key_name IS NOT NULL AND api_key_name != '')"
    );
    if (searchParams.get("view") === "apiKeys") {
      const byApiKey = buildApiKeyTotals(
        getApiKeyTotalsRows(apiKeyWhereClause, params),
        apiKeys,
        rowCost
      );
      return NextResponse.json({ byApiKey });
    }

    // Every query below that reads the unified source reads it grouped once instead of
    // re-scanning raw usage rows per query (#22825).
    rollup = materializeAnalyticsRollup(sourceOptions, timeZone);
    const rollupSource = rollup.unifiedSource;
    const rollupParams = rollup.unifiedParams;

    const summaryRow = getUsageSummary(rollupSource, rollupParams) as unknown as Record<
      string,
      unknown
    >;

    // One grouped scan at day x provider x model x service tier feeds the daily cost, model,
    // provider cost and service-tier views below. Each used to run the same scan on its own.
    const dailyCostRows = getDailyCostRows(rollupSource, rollupParams, timeZone);
    const dailyRows =
      dailyUsageFromCostRows(dailyCostRows) ?? getDailyUsage(rollupSource, rollupParams, timeZone);

    const today = dateKeyInTimeZone(new Date(), timeZone);
    const heatmapStart = fromDisplayDateTime(`${shiftDateKey(today, -364)}T00:00:00.000`, timeZone);
    // Custom date range might need a wider heatmap window
    if (startDate) {
      const customStart = new Date(startDate);
      if (customStart.getTime() < heatmapStart.getTime()) {
        heatmapStart.setTime(customStart.getTime());
      }
    }

    // Heatmap needs its own whereClause if api keys or billing type are filtered
    const heatmapConditions = ["timestamp >= @heatmapStart"];
    if (apiKeyWhere) heatmapConditions.push(apiKeyWhere);
    if (rawBillingWhere) heatmapConditions.push(rawBillingWhere);
    const heatmapParams: Record<string, string> = { heatmapStart: heatmapStart.toISOString() };
    if (apiKeyIds.length > 0) {
      apiKeyIds.forEach((key, i) => {
        heatmapParams[`apiKey${i}`] = key;
      });
    }

    const heatmapRows = getHeatmapRows(heatmapConditions, heatmapParams, timeZone);

    const modelRows = [...dailyCostRows].sort((left, right) => right.requests - left.requests);

    const providerCostRows = dailyCostRows;

    const providerRows = getProviderUsageRows(rollupSource, rollupParams);

    const accountCostRows = getAccountCostRows(rollup.rawSource, rollupParams);

    const accountRows = getAccountUsageRows(rollup.rawSource, rollupParams);

    const apiKeyRows = getApiKeyUsageRows(rollup.rawSource, rollupParams, timeZone);

    const serviceTierRows = dailyCostRows;

    const apiKeyMetadataRows = getApiKeyMetadataRows(rollup.rawSource, rollupParams);

    const apiKeyMetadata = new Map<string, { latestName: string; aliases: Set<string> }>();
    for (const row of apiKeyMetadataRows) {
      const apiKeyId = toStringValue(row.apiKeyId);
      const apiKeyGroupKey = toStringValue(row.apiKeyGroupKey, "unknown");
      const groupKey = makeApiKeyUsageGroup(apiKeyId, apiKeyGroupKey);
      const existing = apiKeyMetadata.get(groupKey) || {
        latestName: "",
        aliases: new Set<string>(),
      };
      const apiKeyName = toStringValue(row.apiKeyName);
      if (!existing.latestName && apiKeyName) existing.latestName = apiKeyName;
      addApiKeyAlias(existing.aliases, apiKeyName);
      apiKeyMetadata.set(groupKey, existing);
    }

    const weeklyRows =
      weeklyPatternFromDailyUsage(dailyRows) ??
      getWeeklyPatternRows(rollupSource, rollupParams, timeZone);

    const fallbackRow = getFallbackStats(whereClause, params) as unknown as Record<string, unknown>;
    const errorBreakdown = getErrorTypeBreakdown(whereClause, params);

    const cachedInput = getCachedInputAnalytics(sourceOptions, normalizeModelName, rollup);
    const summary = {
      estimated: Number(summaryRow?.estimatedRequests || 0) > 0,
      unknownEvidence: Number(summaryRow?.unknownEvidenceRequests || 0) > 0,
      ...cachedInput.summary,
      totalRequests: Number(summaryRow?.totalRequests || 0),
      promptTokens: Number(summaryRow?.promptTokens || 0),
      completionTokens: Number(summaryRow?.completionTokens || 0),
      totalTokens: Number(summaryRow?.totalTokens || 0),
      uniqueModels: Number(summaryRow?.uniqueModels || 0),
      uniqueAccounts: Number(summaryRow?.uniqueAccounts || 0),
      uniqueApiKeys: Number(summaryRow?.uniqueApiKeys || 0),
      successfulRequests: Number(summaryRow?.successfulRequests || 0),
      successRatePct:
        Number(summaryRow?.totalRequests || 0) > 0
          ? Number(
              (
                (Number(summaryRow?.successfulRequests || 0) /
                  Number(summaryRow?.totalRequests || 1)) *
                100
              ).toFixed(2)
            )
          : 0,
      avgLatencyMs: Math.round(Number(summaryRow?.avgLatencyMs || 0)),
      totalCost: 0,
      costReported: 0,
      costEstimated: 0,
      costUnknown: 0,
      firstRequest: summaryRow?.firstRequest || "",
      lastRequest: summaryRow?.lastRequest || "",
      fallbackCount: Number(fallbackRow?.fallbacks || 0),
      fastRequests: 0,
      standardRequests: 0,
      flexRequests: 0,
      fastCost: 0,
      standardCost: 0,
      flexCost: 0,
      flexSavings: 0,
      flexUsageSavingsTokens: 0,
      fastRequestSharePct: 0,
      fallbackRatePct:
        Number(fallbackRow?.fallback_eligible || 0) > 0
          ? Number(
              (
                (Number(fallbackRow?.fallbacks || 0) /
                  Number(fallbackRow?.fallback_eligible || 1)) *
                100
              ).toFixed(2)
            )
          : 0,
      requestedModelCoveragePct:
        Number(fallbackRow?.total || 0) > 0
          ? Number(
              (
                (Number(fallbackRow?.with_requested || 0) / Number(fallbackRow?.total || 1)) *
                100
              ).toFixed(2)
            )
          : 0,
      streak: 0,
    };

    const dailyByModelMap: Record<string, Record<string, number>> = {};
    const allModels = new Set<string>();

    const dailyCostByDate = new Map<string, number>();
    const rawCostDates = new Set<string>();
    let costReportedTotal = 0;
    let costEstimatedTotal = 0;
    let costUnknownTotal = 0;
    for (const row of dailyCostRows) {
      const date = toStringValue(row.date);
      if (!date) continue;
      if (!row.isAggregated) rawCostDates.add(date);

      // Calculate costs, keeping the provider-reported, catalog-priced and
      // unknown-provenance (archived rollup) parts apart so the summary can say
      // how much of the figure is a bill.
      const split = splitUsageRowCost(
        row,
        pricingByProvider,
        PROVIDER_ID_TO_ALIAS,
        normalizeModelName,
        computeCostFromPricing,
        !includeFlatRateEstimates,
        pricingContext
      );
      costReportedTotal += split.reported;
      costEstimatedTotal += split.estimated;
      costUnknownTotal += split.unknown;
      dailyCostByDate.set(date, (dailyCostByDate.get(date) || 0) + split.total);

      // Group tokens by model for the day
      const model = normalizeModelName(row.model as string);
      const tokens = Number(row.promptTokens) + Number(row.completionTokens);

      if (!dailyByModelMap[date]) dailyByModelMap[date] = {};
      dailyByModelMap[date][model] = (dailyByModelMap[date][model] || 0) + tokens;
      allModels.add(model);
    }

    const dailyTrend = dailyRows
      .filter((row) => row.date)
      .map((row) => ({
        date: row.date,
        requests: Number(row.requests),
        promptTokens: Number(row.promptTokens),
        completionTokens: Number(row.completionTokens),
        totalTokens: Number(row.totalTokens),
        cost: roundCost(dailyCostByDate.get(toStringValue(row.date)) || 0),
      }));

    const activityMap: Record<string, number> = {};
    for (const row of heatmapRows) {
      if (row.date) activityMap[row.date] = Number(row.totalTokens);
    }
    summary.streak = computeActivityStreak(activityMap, today);

    const modelMap = new Map<string, Record<string, unknown>>();
    for (const row of modelRows) {
      const model = row.model as string;
      const provider = row.provider as string;
      const short = normalizeModelName(model);
      const cost = computeUsageRowCost(
        row,
        pricingByProvider,
        PROVIDER_ID_TO_ALIAS,
        normalizeModelName,
        computeCostFromPricing,
        !includeFlatRateEstimates,
        pricingContext
      );
      // Keyed by provider + normalized model name so multi-provider deployments
      // retain separate per-provider rows while same-provider raw spelling
      // variants (e.g. prefixed vs unprefixed, #7535) still merge cleanly.
      const key = `${provider}:${short}`;
      const existing = modelMap.get(key) || {
        model: short,
        provider,
        rawModel: model,
        requests: 0,
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
        latencyWeightedTotal: 0,
        successfulRequests: 0,
        lastUsed: "",
        cost: 0,
      };
      const requests = Number(row.requests) || 0;
      existing.requests = Number(existing.requests || 0) + requests;
      existing.promptTokens = Number(existing.promptTokens || 0) + Number(row.promptTokens || 0);
      existing.completionTokens =
        Number(existing.completionTokens || 0) + Number(row.completionTokens || 0);
      existing.totalTokens = Number(existing.totalTokens || 0) + Number(row.totalTokens || 0);
      existing.latencyWeightedTotal =
        Number(existing.latencyWeightedTotal || 0) + Number(row.avgLatencyMs || 0) * requests;
      existing.successfulRequests =
        Number(existing.successfulRequests || 0) + Number(row.successfulRequests || 0);
      if (!existing.lastUsed || String(row.lastUsed || "") > String(existing.lastUsed || "")) {
        existing.lastUsed = row.lastUsed;
      }
      existing.cost = Number(existing.cost || 0) + cost;
      modelMap.set(key, existing);
    }

    const byModel = Array.from(modelMap.values())
      .map((row) => ({
        ...(cachedInput.byProviderModel.get(
          providerModelCacheKey(row.provider, row.model, normalizeModelName)
        ) ?? cachedInput.byModel.find((item) => normalizeModelName(item.model) === row.model)),
        model: row.model,
        provider: row.provider,
        rawModel: row.rawModel,
        requests: Number(row.requests),
        promptTokens: Number(row.promptTokens),
        completionTokens: Number(row.completionTokens),
        totalTokens: Number(row.totalTokens),
        avgLatencyMs:
          Number(row.requests) > 0
            ? Math.round(Number(row.latencyWeightedTotal || 0) / Number(row.requests))
            : 0,
        successRatePct:
          Number(row.requests) > 0
            ? Number((Number(row.successfulRequests || 0) / Number(row.requests)) * 100).toFixed(2)
            : 0,
        lastUsed: row.lastUsed,
        cost: roundCost(Number(row.cost || 0)),
      }))
      .sort((left, right) => Number(right.requests) - Number(left.requests))
      .slice(0, 50);

    const totalCost = Array.from(dailyCostByDate.values()).reduce((sum, cost) => sum + cost, 0);
    summary.totalCost = roundCost(totalCost);
    summary.costReported = roundCost(costReportedTotal);
    summary.costEstimated = roundCost(costEstimatedTotal);
    summary.costUnknown = roundCost(costUnknownTotal);

    const providerCostByProvider = new Map<string, number>();
    for (const row of providerCostRows) {
      const provider = toStringValue(row.provider);
      if (!provider) continue;
      const cost = computeUsageRowCost(
        row,
        pricingByProvider,
        PROVIDER_ID_TO_ALIAS,
        normalizeModelName,
        computeCostFromPricing,
        !includeFlatRateEstimates,
        pricingContext
      );
      providerCostByProvider.set(provider, (providerCostByProvider.get(provider) || 0) + cost);
    }

    const byProvider = await buildByProviderRows(providerRows, providerCostByProvider);

    const accountCostByAccount = new Map<string, number>();
    for (const row of accountCostRows) {
      const accountKey = toStringValue(row.accountKey, "unknown");
      const cost = computeUsageRowCost(
        row,
        pricingByProvider,
        PROVIDER_ID_TO_ALIAS,
        normalizeModelName,
        computeCostFromPricing,
        !includeFlatRateEstimates,
        pricingContext
      );
      accountCostByAccount.set(accountKey, (accountCostByAccount.get(accountKey) || 0) + cost);
    }

    const byAccount = accountRows.map((row) => ({
      account: toStringValue(row.account, "unknown"),
      requests: Number(row.requests),
      promptTokens: Number(row.promptTokens),
      completionTokens: Number(row.completionTokens),
      totalTokens: Number(row.totalTokens),
      avgLatencyMs: Math.round(Number(row.avgLatencyMs)),
      lastUsed: row.lastUsed,
      cost: roundCost(accountCostByAccount.get(toStringValue(row.accountKey, "unknown")) || 0),
    }));

    const apiKeyRowCost = (row: (typeof apiKeyRows)[number]) =>
      computeUsageRowCost(
        row,
        pricingByProvider,
        PROVIDER_ID_TO_ALIAS,
        normalizeModelName,
        computeCostFromPricing,
        !includeFlatRateEstimates,
        pricingContext
      );

    const byApiKey = buildApiKeyUsage(
      apiKeyRows,
      apiKeyMetadata,
      currentApiKeyNames,
      apiKeyRowCost
    );

    const { dailyCostByApiKey, apiKeySeries } = buildDailyCostByApiKey(
      apiKeyRows,
      apiKeyMetadata,
      currentApiKeyNames,
      apiKeyRowCost,
      // Summaries keep no API key, so a day that only they cover has no per-key cost to show.
      [...rawCostDates]
    );

    const serviceTierMap = new Map<
      string,
      {
        serviceTier: "standard" | "priority" | "flex";
        label: string;
        requests: number;
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
        cost: number;
        savings: number;
        usageSavingsTokens: number;
      }
    >();
    for (const row of serviceTierRows) {
      const serviceTier = normalizeServiceTier(row.serviceTier);
      const existing = serviceTierMap.get(serviceTier) || {
        serviceTier,
        label: getServiceTierLabelId(serviceTier),
        requests: 0,
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
        cost: 0,
        savings: 0,
        usageSavingsTokens: 0,
      };
      existing.requests += Number(row.requests || 0);
      existing.promptTokens += Number(row.promptTokens || 0);
      existing.completionTokens += Number(row.completionTokens || 0);
      existing.totalTokens += Number(row.totalTokens || 0);
      const actualCost = computeUsageRowCost(
        row,
        pricingByProvider,
        PROVIDER_ID_TO_ALIAS,
        normalizeModelName,
        computeCostFromPricing,
        !includeFlatRateEstimates,
        pricingContext
      );
      existing.cost += actualCost;
      if (serviceTier === "flex") {
        const standardCost = computeUsageRowStandardCost(
          row,
          pricingByProvider,
          PROVIDER_ID_TO_ALIAS,
          normalizeModelName,
          computeCostFromPricing,
          !includeFlatRateEstimates,
          pricingContext
        );
        existing.savings += Math.max(0, standardCost - actualCost);
        existing.usageSavingsTokens += computeUsageSavingsTokens(
          row,
          serviceTier,
          getCodexFastCostMultiplier
        );
      }
      serviceTierMap.set(serviceTier, existing);
    }
    const byServiceTier = Array.from(serviceTierMap.values())
      .map((row) => ({
        ...row,
        cost: roundCost(row.cost),
        savings: roundCost(row.savings),
        usageSavingsTokens: Math.round(row.usageSavingsTokens),
      }))
      .sort((left, right) => {
        const order = { priority: 0, flex: 1, standard: 2 } as const;
        return order[left.serviceTier] - order[right.serviceTier];
      });
    const fastTier = serviceTierMap.get("priority");
    const flexTier = serviceTierMap.get("flex");
    const standardTier = serviceTierMap.get("standard");
    summary.fastRequests = fastTier?.requests || 0;
    summary.fastCost = roundCost(fastTier?.cost || 0);
    summary.flexRequests = flexTier?.requests || 0;
    summary.flexCost = roundCost(flexTier?.cost || 0);
    summary.flexSavings = roundCost(flexTier?.savings || 0);
    summary.flexUsageSavingsTokens = Math.round(flexTier?.usageSavingsTokens || 0);
    summary.standardRequests = standardTier?.requests || 0;
    summary.standardCost = roundCost(standardTier?.cost || 0);
    summary.fastRequestSharePct =
      summary.totalRequests > 0
        ? Number(((Number(summary.fastRequests) / Number(summary.totalRequests)) * 100).toFixed(2))
        : 0;

    const weeklyTokens = [0, 0, 0, 0, 0, 0, 0];
    const weeklyCounts = [0, 0, 0, 0, 0, 0, 0];
    const weeklyPattern = WEEKDAY_LABELS.map((day) => ({
      day,
      avgTokens: 0,
      totalTokens: 0,
    }));
    for (const row of weeklyRows) {
      if (row.dayOfWeek == null) continue;
      const dayIdx = Number(row.dayOfWeek);
      if (dayIdx >= 0 && dayIdx <= 6) {
        const totalTokens = Number(row.totalTokens);
        const days = Number(row.days);
        weeklyTokens[dayIdx] = totalTokens;
        weeklyCounts[dayIdx] = Number(row.requests);
        weeklyPattern[dayIdx] = {
          day: WEEKDAY_LABELS[dayIdx],
          avgTokens: days > 0 ? Math.round(totalTokens / days) : 0,
          totalTokens,
        };
      }
    }

    const modelNames = Array.from(allModels);
    const dailyByModel = Object.keys(dailyByModelMap)
      .sort()
      .map((date) => ({
        date,
        ...Object.fromEntries(
          modelNames.map((model) => [model, dailyByModelMap[date][model] || 0])
        ),
      }));

    const analytics = {
      summary,
      dailyTrend,
      activityMap,
      byModel,
      byProvider,
      byApiKey,
      byAccount,
      byServiceTier,
      weeklyPattern,
      weeklyTokens,
      weeklyCounts,
      dailyByModel,
      modelNames,
      dailyCostByApiKey,
      apiKeySeries,
      errorBreakdown,
      range,
      billingType: billingFilter,
      hasUtcRollups: timeZone !== "UTC" && dailyCostRows.some((row) => row.isAggregated === 1),
      includesFlatRateEstimates: includeFlatRateEstimates,
      ...(searchParams.get("includeProviderDailyUsage") === "true" &&
      !apiKeyWhere &&
      !startDate &&
      !endDate
        ? { providerDailyUsage: providerDailyUsageFromCostRows(dailyCostRows) ?? undefined }
        : {}),
    } as any;

    if (presetsParam) {
      const allowedRanges = new Set(["1d", "7d", "30d", "90d", "mtd", "ytd", "all"]);
      const presetRanges = presetsParam
        .split(",")
        .map((preset) => preset.trim())
        .filter((preset) => allowedRanges.has(preset));
      const presetSummaries: Record<string, { totalCost: number }> = {};

      for (const presetRange of presetRanges) {
        if (presetRange === range) {
          presetSummaries[presetRange] = {
            totalCost: Number(analytics.summary?.totalCost || 0),
          };
          continue;
        }

        const presetSinceIso = getRangeStartIso(presetRange, zone.data);
        const { unifiedSource: pSrc, unifiedParams: pParams } = buildPresetUnifiedSource({
          sinceIso: presetSinceIso ?? null,
          untilIso: null,
          rawCutoffDate,
          apiKeyWhere,
          apiKeyParams: apiKeyParamEntries,
          billingFilter,
        });

        const presetModelRows = getPresetCostModelRows(pSrc, pParams);

        let presetTotalCost = 0;
        for (const row of presetModelRows) {
          presetTotalCost += computeUsageRowCost(
            row,
            pricingByProvider,
            PROVIDER_ID_TO_ALIAS,
            normalizeModelName,
            computeCostFromPricing,
            !includeFlatRateEstimates,
            pricingContext
          );
        }

        presetSummaries[presetRange] = {
          totalCost: roundCost(presetTotalCost),
        };
      }

      analytics.presetSummaries = presetSummaries;
    }

    return NextResponse.json(analytics);
  } catch (error) {
    console.error("Error computing analytics:", error);
    // Surface the real (sanitized) reason so the dashboard can show it instead of a
    // generic placeholder (#3356). buildErrorBody strips stacks/absolute paths.
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(buildErrorBody(500, message || "Failed to compute analytics"), {
      status: 500,
    });
  } finally {
    rollup?.dispose();
  }
}
