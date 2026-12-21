import { GPT_6_3_ASTRA } from "@omniroute/open-sse/config/gpt62Models.ts";
import type { SyncedAvailableModel } from "@/lib/db/models";

/**
 * Hidden Codex IDs remain explicitly routable without a synthetic public alias: GPT-6.3 Astra
 * is listed only when the synced Codex catalog carries it, unhidden and supported in the API.
 */
export function shouldHideCodexAstra(syncedCodexModels: SyncedAvailableModel[] | undefined) {
  const syncedAstra = syncedCodexModels?.find((model) => model.id === GPT_6_3_ASTRA);
  return !syncedAstra || syncedAstra.visibility === "hide" || syncedAstra.supportedInApi === false;
}

/** Codex metadata the catalog publishes only on the synced GPT-6.3 Astra row. */
export function codexAstraSyncedFields(canonicalProviderId: string, sm: SyncedAvailableModel) {
  if (canonicalProviderId !== "codex" || sm.id !== GPT_6_3_ASTRA) return {};
  return {
    context_window: sm.contextWindow,
    max_context_window: sm.maxContextWindow,
    default_reasoning_level: sm.defaultThinkingEffort,
    minimal_client_version: sm.minimalClientVersion,
    discovery_source: sm.discoverySource,
    additional_speed_tiers: sm.additionalSpeedTiers,
    service_tiers: sm.serviceTiers,
    tool_mode: sm.toolMode,
    experimental_supported_tools: sm.experimentalSupportedTools,
    supports_reasoning_effort_updates: sm.supportsReasoningEffortUpdates,
  };
}
