import type { RegistryEntry } from "../../shared.ts";

// FreeTheAi — OpenAI-compatible gateway with a free tier (issue #6670).
// Same shape as the chutes aggregator entries: standard OpenAI
// chat/completions + /v1/models discovery, so no custom executor/translator
// is needed.
//
// #15385: the gateway moved freetheai.xyz → freetheai.org (the .xyz host is
// dead) and signup moved off Discord.
//
// #24196: paid models use bare ids (`glm-5.3`). Only the few older accounts
// with free access still see `fta/<group>/<model>` ids, which MUST be sent in
// full. Keep one `fta/` id seeded: `resolveBuiltInAliasPrefix` reads this list
// to know that `fta/` can be part of a real upstream id.
export const freetheaiProvider: RegistryEntry = {
  id: "freetheai",
  alias: "fta",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.freetheai.org/v1/chat/completions",
  modelsUrl: "https://api.freetheai.org/v1/models",
  authType: "apikey",
  authHeader: "bearer",
  passthroughModels: true,
  // #24246: prices per model, documented at https://docs.freetheai.org/api/models
  catalogPricing: "usd-per-token",
  defaultContextLength: 128000,
  // Fallback only — `passthroughModels: true` makes the live /v1/models list
  // authoritative after the first sync.
  models: [
    { id: "glm-5.3", name: "GLM 5.3" },
    { id: "kimi-k3", name: "Kimi K3" },
    { id: "deepseek-v4.1-flash-1214", name: "DeepSeek V4.1 Flash" },
    { id: "fta/zai/glm-5.3", name: "GLM 5.3 (older accounts)" },
  ],
};
