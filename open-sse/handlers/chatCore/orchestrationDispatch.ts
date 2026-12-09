import { capMaxOutputTokens } from "@/lib/modelCapabilities";
import { estimateChatTokenCost, estimateStringTokens } from "@/lib/quota/tokenEstimator";
import {
  calculateCostDetailed,
  computeCostFromPricing,
  extractExactCostUsd,
  resolvePricingRow,
} from "@/lib/usage/costCalculator";
import { isCreditMeteredProvider } from "@/lib/usage/creditMeteredProviders";

import {
  orchestrationRequestActive,
  runWithOrchestrationProvider,
} from "../../services/orchestrationRequest.ts";

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function explicitOutputTokens(body: Record<string, unknown>): number | undefined {
  const formatLimit = record(body.generationConfig).maxOutputTokens;
  const value =
    body.max_output_tokens ?? body.max_completion_tokens ?? body.max_tokens ?? formatLimit;
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? Math.ceil(value)
    : undefined;
}

function validRate(value: unknown): boolean {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

async function estimateCost(
  provider: string,
  model: string,
  body: Record<string, unknown>
): Promise<number | null> {
  try {
    const estimate = estimateChatTokenCost(body);
    const serialized = JSON.stringify(body);
    if (!serialized || serialized === "{}") return null;
    // The full wire payload includes the role instructions, tool schema, and non-OpenAI
    // carriers that the chat estimator does not see. Do not assume a cache discount.
    const inputTokens = Math.max(
      estimate.inputTokens,
      Math.ceil(estimateStringTokens(serialized) * 1.1)
    );
    const outputTokens =
      capMaxOutputTokens({ provider, model }, explicitOutputTokens(body)) ?? estimate.outputTokens;
    // A credit-only invoice cannot be estimated from a catalog token rate.
    if (isCreditMeteredProvider(provider)) return null;
    const rates = record(await resolvePricingRow(provider, model));
    if (![rates.input, rates.output].every(validRate)) return null;
    return computeCostFromPricing(
      rates,
      { input_tokens: inputTokens, output_tokens: outputTokens },
      { provider, model }
    );
  } catch {
    return null;
  }
}

function reasoningEffort(body: Record<string, unknown>): string | null {
  const thinking = record(record(body.generationConfig).thinkingConfig);
  const value =
    body.reasoning_effort ??
    record(body.reasoning).effort ??
    record(body.output_config).effort ??
    thinking.thinkingLevel;
  return typeof value === "string" ? value.toLowerCase() : null;
}

export function dispatchOrchestrationProvider<T>(
  target: { provider: string; model: string; connectionId?: string | null; body: unknown },
  execute: () => Promise<T>
): Promise<T> {
  if (!orchestrationRequestActive()) return execute();
  const body = record(target.body);
  return runWithOrchestrationProvider(
    { ...target, effectiveEffort: reasoningEffort(body) },
    () => estimateCost(target.provider, target.model, body),
    async (usage) => {
      const exact = extractExactCostUsd(usage);
      if (exact !== null) return { costUsd: exact, source: "provider-reported" };
      if (isCreditMeteredProvider(target.provider)) return null;
      const cost = await calculateCostDetailed(target.provider, target.model, usage);
      return cost.priced ? { costUsd: cost.costUsd, source: "catalog-usage" } : null;
    },
    execute
  );
}
