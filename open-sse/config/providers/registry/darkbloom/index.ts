import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.darkbloom.dev/v1";

export const darkbloomProvider = buildOpenAiCompatibleRegistryEntry({
  id: "darkbloom",
  alias: "darkbloom",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [],
});
