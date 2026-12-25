import type { RegistryEntry, RegistryModel } from "../../shared.ts";

/**
 * Chat models from Hetzner's documentation (checked 2026-12-25). Names and reasoning levels:
 * https://docs.hetzner.com/ai/inference-api/models/models-and-licences/ - context window and
 * output limit: /api-usage/limits/ - image and video input: /api-usage/compatibility/.
 * Hetzner answers 401 to a model it no longer serves, the same status as for a wrong token.
 * Other providers list some of these ids too, so a bare id never selects Hetzner.
 */
const HETZNER_MODELS: RegistryModel[] = (
  [
    {
      id: "zai-org/GLM-5.3",
      name: "GLM 5.3",
      contextLength: 1048576,
      supportsVision: false,
      supportedThinkingEfforts: ["low", "high", "max"],
    },
    {
      id: "zai-org/GLM-5.3-Flash",
      name: "GLM 5.3 Flash",
      contextLength: 1048576,
      supportsVision: true,
      supportedThinkingEfforts: ["low", "high", "max"],
    },
    {
      id: "Qwen/Qwen4-35B-A3B",
      name: "Qwen4 35B",
      contextLength: 1048576,
      supportsVision: true,
      supportsVideo: true,
      supportedThinkingEfforts: ["none", "low", "high", "xhigh"],
    },
    {
      id: "Aleph-Alpha/Bienenelfe-1",
      name: "Bienenelfe 1",
      contextLength: 262144,
      supportsVision: false,
      supportedThinkingEfforts: ["none", "minimal", "low", "medium", "high", "xhigh", "max"],
    },
  ] satisfies RegistryModel[]
).map((model) => ({
  ...model,
  maxOutputTokens: 65536,
  supportsReasoning: true,
  requiresProviderPrefix: true,
}));

export const hetznerProvider: RegistryEntry = {
  id: "hetzner",
  alias: "hetzner",
  format: "openai",
  executor: "default",
  baseUrl: "https://inference.hetzner.com/api/v1/chat/completions",
  authType: "apikey",
  authHeader: "bearer",
  models: HETZNER_MODELS,
};
