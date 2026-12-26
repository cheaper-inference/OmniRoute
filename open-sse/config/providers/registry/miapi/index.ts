import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.miapi.uk/v1";

export const miapiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "miapi",
  alias: "miapi",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  // MIAPI documents /models, but it returned 404 without a key. Seed the documented chat model.
  models: [{ id: "miapi-grounded", name: "MIAPI Grounded" }],
});
