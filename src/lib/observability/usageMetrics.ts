import { resolveProviderId } from "@/shared/constants/providers";
import { getCallLogApiKeyContext } from "@/lib/usage/callLogApiKeyContext";
import { isCreditMeteredProvider, readReportedCost } from "@/lib/usage/creditMeteredProviders";
import { isFlatRateProvider } from "@/lib/usage/flatRateProviders";
import {
  getLoggedInputTokens,
  getLoggedOutputTokens,
  getPromptCacheCreationTokensOrNull,
  getPromptCacheReadTokensOrNull,
  getReasoningTokens,
} from "@/lib/usage/tokenAccounting";
import type { UsageEntry } from "@/lib/usage/usageEntry";

import {
  isUsageScrapeEnabled,
  readUsageMetricsOtlpConfig,
  type UsageMetricsOtlpConfig,
} from "./usageMetricsConfig";
import {
  formatUsageMetrics,
  startUsageMetricsExporter,
  unixTimeNanos,
  type UsageMetricSample,
} from "./usageMetricsExport";

const MAX_LABEL_GROUPS = 256;
const MAX_LABEL_LENGTH = 128;
const CLIENT_CLOSED_STATUS = 499;
const METRICS_STATE = Symbol.for("omniroute.usageMetrics");
const tokenReaders = {
  prompt: getLoggedInputTokens,
  completion: getLoggedOutputTokens,
  cached: getPromptCacheReadTokensOrNull,
  cache_creation: getPromptCacheCreationTokensOrNull,
  reasoning: getReasoningTokens,
};
type TokenType = keyof typeof tokenReaders;
type LabelGroup = {
  attributes: UsageMetricSample["attributes"];
  requests: number;
  cost: number;
  tokens: Partial<Record<TokenType, number>>;
};
type MetricsState = {
  groups: Map<string, LabelGroup>;
  overflow: LabelGroup;
  startedAt: string;
  otlp: UsageMetricsOtlpConfig | null;
  exporterStarted: boolean;
};
const holder = globalThis as typeof globalThis & { [METRICS_STATE]?: MetricsState | null };

function createGroup(attributes: LabelGroup["attributes"]): LabelGroup {
  return { attributes, requests: 0, cost: 0, tokens: {} };
}

export function startUsageMetrics(): (() => void) | undefined {
  // Boot owns the timer so it never inherits a request's async context.
  const state = getState();
  if (!state?.otlp || state.exporterStarted) return;
  const stop = startUsageMetricsExporter(state.otlp, state.startedAt, () => collect(state));
  state.exporterStarted = true;
  return () => {
    stop();
    state.exporterStarted = false;
  };
}

function getState(): MetricsState | null {
  if (holder[METRICS_STATE] !== undefined) return holder[METRICS_STATE];
  const otlp = readUsageMetricsOtlpConfig();
  if (!otlp && !isUsageScrapeEnabled()) {
    return (holder[METRICS_STATE] = null);
  }
  const state: MetricsState = {
    groups: new Map(),
    overflow: createGroup({ "otel.metric.overflow": true }),
    startedAt: unixTimeNanos(),
    otlp,
    exporterStarted: false,
  };
  holder[METRICS_STATE] = state;
  return state;
}

function endpointPath(endpoint: string | null | undefined): string {
  if (!endpoint || !URL.canParse(endpoint, "http://localhost")) return "unknown";
  return new URL(endpoint, "http://localhost").pathname.slice(0, MAX_LABEL_LENGTH);
}

function usageStatus(entry: UsageEntry): string {
  const status = Number(entry.status);
  if (status === CLIENT_CLOSED_STATUS) return "aborted";
  if (entry.success === false || status >= 400) return "error";
  if (!entry.tokens || typeof entry.tokens !== "object") return "no_usage";
  if (!getLoggedInputTokens(entry.tokens) && !getLoggedOutputTokens(entry.tokens)) return "empty";
  return "ok";
}

function labelsFor(entry: UsageEntry): LabelGroup["attributes"] {
  return {
    key_name: (entry.apiKeyName || (entry.apiKeyId ? "unknown-key" : "no-key")).slice(
      0,
      MAX_LABEL_LENGTH
    ),
    model: (entry.model || "unknown").slice(0, MAX_LABEL_LENGTH),
    provider: (entry.provider ? resolveProviderId(entry.provider) : "unknown").slice(
      0,
      MAX_LABEL_LENGTH
    ),
    endpoint: endpointPath(entry.endpoint),
    status: usageStatus(entry),
  };
}

function groupFor(state: MetricsState, attributes: LabelGroup["attributes"]): LabelGroup {
  const key = JSON.stringify(attributes);
  const existing = state.groups.get(key);
  if (existing) return existing;
  if (state.groups.size >= MAX_LABEL_GROUPS) return state.overflow;
  const group = createGroup(attributes);
  state.groups.set(key, group);
  return group;
}

function storedCost(entry: UsageEntry): number | null {
  const { providerCostUsd } = readReportedCost(entry.provider, entry.tokens);
  if (providerCostUsd !== null) return providerCostUsd;
  if (isFlatRateProvider(entry.provider) || isCreditMeteredProvider(entry.provider)) return 0;
  const snapshot = entry.calculatedCostUsd;
  return typeof snapshot === "number" && Number.isFinite(snapshot) && snapshot >= 0
    ? snapshot
    : null;
}

function recordCost(
  group: LabelGroup,
  entry: UsageEntry,
  serviceTier: string,
  hasTokens: boolean
): void {
  const cost = storedCost(entry);
  if (cost !== null) {
    group.cost += cost;
    return;
  }
  const { provider, model } = entry;
  if (!hasTokens || !provider || !model) return;
  void import("@/lib/usage/costCalculator")
    .then(({ calculateCost }) =>
      calculateCost(provider, model, entry.tokens as Record<string, unknown>, {
        serviceTier,
      })
    )
    .then((cost) => {
      if (Number.isFinite(cost) && cost > 0) group.cost += cost;
    })
    .catch(() => {});
}

function addTokens(group: LabelGroup, tokens: unknown): boolean {
  let hasTokens = false;
  for (const type of Object.keys(tokenReaders) as TokenType[]) {
    const value = tokenReaders[type](tokens);
    if (value === null || !Number.isSafeInteger(value) || value <= 0) continue;
    group.tokens[type] = (group.tokens[type] ?? 0) + value;
    hasTokens = true;
  }
  return hasTokens;
}

/** Called once when the usage transaction commits, including deferred writes. */
export function recordPersistedUsageMetrics(entry: UsageEntry, serviceTier: string): void {
  try {
    const state = getState();
    if (!state) return;
    const group = groupFor(state, labelsFor(entry));
    group.requests++;
    recordCost(group, entry, serviceTier, addTokens(group, entry.tokens));
  } catch {
    // Telemetry must not affect a completed usage transaction.
  }
}

/** Successful chat completions without a usage object never reach the usage writer. */
export function recordMissingUsageMetrics(
  entry: Pick<UsageEntry, "provider" | "model" | "endpoint">,
  apiKeyInfo: { id?: string | null; name?: string | null } | null | undefined
): void {
  try {
    const state = getState();
    if (!state) return;
    const context = getCallLogApiKeyContext();
    groupFor(
      state,
      labelsFor({
        ...entry,
        apiKeyId: apiKeyInfo?.id || context?.apiKeyId,
        apiKeyName: apiKeyInfo?.name || context?.apiKeyName,
      })
    ).requests++;
  } catch {
    // Telemetry must not affect a completed response.
  }
}

function collect(state: MetricsState): UsageMetricSample[] {
  const samples: UsageMetricSample[] = [];
  for (const group of [...state.groups.values(), state.overflow]) {
    if (!group.requests) continue;
    const { attributes } = group;
    samples.push({ metric: "omniroute.requests", attributes, value: group.requests });
    for (const [type, value] of Object.entries(group.tokens)) {
      samples.push({ metric: "omniroute.tokens", attributes: { ...attributes, type }, value });
    }
    if (group.cost > 0) {
      samples.push({ metric: "omniroute.cost.usd", attributes, value: group.cost });
    }
  }
  return samples;
}

export function collectUsageMetricsText(): string {
  const state = getState();
  return formatUsageMetrics(state ? collect(state) : []);
}
