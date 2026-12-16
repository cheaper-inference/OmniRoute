import { readOrchestrationOutputLimit } from "../../services/orchestration/wireOutputLimit.ts";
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
  const { provider, connectionId } = target;
  const body = record(target.body);
  // Payload rules can change the model before the adapter starts. A later
  // observed send still reprices the reservation if the adapter rewrites it.
  const model = typeof body.model === "string" && body.model.trim() ? body.model : target.model;
  const initialAttempt = { provider, model, connectionId, effectiveEffort: reasoningEffort(body) };
  const serviceTierFor = (destination: Pick<typeof target, "provider" | "model">) => {
    const sameProvider = destination.provider === provider;
    return (
      (sameProvider ? target.apiKeyServiceTier : undefined) ??
      resolveEffectiveServiceTier(
        destination.provider,
        sameProvider ? target.providerSpecificData : undefined,
        body,
        destination.model
      )
    );
  };
  const estimate = (
    destination: Pick<typeof target, "provider" | "model"> & { wireMaxOutputTokens?: number }
  ) =>
    pricing.estimate(
      destination.provider,
      destination.model,
      body,
      destination.wireMaxOutputTokens ??
        capMaxOutputTokens(destination, readOrchestrationOutputLimit(body)),
      serviceTierFor(destination)
    );
  const reconcile = (
    destination: Pick<typeof target, "provider" | "model">,
    usage: Record<string, unknown>,
    reportedTier?: string | null
  ) =>
    pricing.reconcile(
      destination.provider,
      destination.model,
      usage,
      reportedTier ?? serviceTierFor(destination)
    );
  const phase = currentOrchestrationPhase();
  const dispatch = () =>
    shared && signal
      ? dispatchSharedOrchestration(
          {
            ...initialAttempt,
            effort: target.effort,
            antigravityGeminiImplicit:
              record(target.providerSpecificData).geminiPromptCacheMode === "implicit",
            role: phase?.role,
            phase: phase?.phase,
            target: phase?.target,
          },
          { estimate, reconcile },
          signal,
          execute
        )
      : execute(signal);
  return orchestration
    ? runWithOrchestrationProvider(initialAttempt, estimate, reconcile, dispatch)
    : dispatch();
}
