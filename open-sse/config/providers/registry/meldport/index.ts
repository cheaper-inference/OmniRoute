import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.meldport.com/v1";

export const meldportProvider = buildOpenAiCompatibleRegistryEntry({
  id: "meldport",
  alias: "meldport",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  // Select promotional funding. Keep wallet fallback off in the Meldport account and key settings.
  headers: { "X-Meldport-Funding": "promo" },
  passthroughModels: true,
  models: [],
});
