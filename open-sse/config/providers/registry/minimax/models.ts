import type { RegistryModel } from "../../shared.ts";

// Global and CN connections share model discovery order but own separate model objects.
export function createMiniMaxModels(): RegistryModel[] {
  return [
    {
      id: "MiniMax-M3",
      name: "MiniMax M3",
      contextLength: 1_000_000,
      supportsVision: true,
      supportsVideo: true,
    },
    // MiniMax M3.1 Flash (2026-10-19): 1M context, tunable thinking depth
    // (https://platform.minimax.io/docs/guides/models-intro). Kept after M3 on purpose:
    // the first entry is the provider default.
    {
      id: "MiniMax-M3.1-Flash",
      name: "MiniMax M3.1 Flash",
      contextLength: 1_000_000,
      supportsReasoning: true,
      alwaysReasons: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
      supportsXHighEffort: true,
      supportsVision: true,
      supportsVideo: true,
    },
    { id: "MiniMax-M2.7", name: "MiniMax M2.7" },
    { id: "MiniMax-M2.7-highspeed", name: "MiniMax M2.7 Highspeed" },
    { id: "MiniMax-M2.5", name: "MiniMax M2.5" },
    { id: "MiniMax-M2.5-highspeed", name: "MiniMax M2.5 Highspeed" },
  ];
}
