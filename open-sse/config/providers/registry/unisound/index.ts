import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://maas-api.unisound.com/v1";

export const unisoundProvider = buildOpenAiCompatibleRegistryEntry({
  id: "unisound",
  alias: "unisound",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [
    { id: "u2-flash", name: "U2-Flash" },
    { id: "u2-med", name: "U2-Med" },
  ],
});
