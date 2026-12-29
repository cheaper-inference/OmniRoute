import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.hanzo.ai/v1";

export const hanzoProvider = buildOpenAiCompatibleRegistryEntry({
  id: "hanzo",
  alias: "hanzo",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [{ id: "enso-auto", name: "Enso Auto" }],
});
