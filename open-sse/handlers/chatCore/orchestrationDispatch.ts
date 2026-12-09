import { capMaxOutputTokens } from "../../services/modelCapabilities.ts";
import {
  currentOrchestrationPhase,
  orchestrationRequestActive,
  runWithOrchestrationProvider,
} from "../../services/orchestrationRequest.ts";
import { currentAgentRequestContext } from "../../services/agentRequestContext.ts";
import { dispatchSharedOrchestration } from "../../services/sharedOrchestrationDispatch.ts";
import type { ProfileEffortResolution } from "../../services/orchestration/profileEffort.ts";
import { resolveEffectiveServiceTier, type EffectiveServiceTier } from "./serviceTier.ts";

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
    boundedOutputTokens: number | null,
    serviceTier: EffectiveServiceTier
  ) => Promise<number | null>;
  reconcile: (
    provider: string,
    model: string,
    usage: Record<string, unknown>,
    serviceTier: string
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

export function dispatchOrchestrationProvider<T extends Response | { response: Response }>(
  target: {
    provider: string;
    model: string;
    connectionId?: string | null;
    body: unknown;
    providerSpecificData?: unknown;
    apiKeyServiceTier?: EffectiveServiceTier | null;
    effort?: ProfileEffortResolution | null;
  },
  pricing: OrchestrationPricing,
  execute: (signal?: AbortSignal) => Promise<T>,
  signal?: AbortSignal
): Promise<T> {
  const orchestration = orchestrationRequestActive();
  const shared = signal && currentAgentRequestContext();
  if (!orchestration && !shared) return execute(signal);
  const { provider, model, connectionId } = target;
  const body = record(target.body);
  const serviceTier =
    target.apiKeyServiceTier ??
    resolveEffectiveServiceTier(provider, target.providerSpecificData, body, model);
  const estimate = (destination: Pick<typeof target, "provider" | "model">) =>
    pricing.estimate(
      destination.provider,
      destination.model,
      body,
      capMaxOutputTokens(destination, explicitOutputTokens(body)),
      serviceTier
    );
  const phase = currentOrchestrationPhase();
  const dispatch = () =>
    shared && signal
      ? dispatchSharedOrchestration(
          {
            provider,
            model,
            connectionId,
            effectiveEffort: reasoningEffort(body),
            effort: target.effort,
            antigravityGeminiImplicit:
              record(target.providerSpecificData).geminiPromptCacheMode === "implicit",
            role: phase?.role,
            phase: phase?.phase,
            target: phase?.target,
          },
          {
            estimate,
            reconcile: (destination, usage, reportedTier) =>
              pricing.reconcile(
                destination.provider,
                destination.model,
                usage,
                reportedTier ?? serviceTier
              ),
          },
          signal,
          execute
        )
      : execute(signal);
  return orchestration
    ? runWithOrchestrationProvider(
        { provider, model, connectionId, effectiveEffort: reasoningEffort(body) },
        () => estimate(target),
        (usage, reportedTier) =>
          pricing.reconcile(provider, model, usage, reportedTier ?? serviceTier),
        dispatch
      )
    : dispatch();
}
