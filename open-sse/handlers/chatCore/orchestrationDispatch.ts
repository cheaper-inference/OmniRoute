import { capMaxOutputTokens } from "../../services/modelCapabilities.ts";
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

export type OrchestrationPricing = {
  estimate: (
    provider: string,
    model: string,
    body: Record<string, unknown>,
    boundedOutputTokens: number | null
  ) => Promise<number | null>;
  reconcile: (
    provider: string,
    model: string,
    usage: Record<string, unknown>
  ) => Promise<{ costUsd: number; source: "provider-reported" | "catalog-usage" } | null>;
};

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
  pricing: OrchestrationPricing,
  execute: () => Promise<T>
): Promise<T> {
  if (!orchestrationRequestActive()) return execute();
  const body = record(target.body);
  return runWithOrchestrationProvider(
    { ...target, effectiveEffort: reasoningEffort(body) },
    () =>
      pricing.estimate(
        target.provider,
        target.model,
        body,
        capMaxOutputTokens(target, explicitOutputTokens(body))
      ),
    (usage) => pricing.reconcile(target.provider, target.model, usage),
    execute
  );
}
