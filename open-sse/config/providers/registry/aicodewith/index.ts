import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const aicodewithProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aicodewith",
  alias: "aicodewith",
  baseUrl: "https://api.aicodewith.ai/v1/chat/completions",
  modelsUrl: "https://api.aicodewith.ai/v1/models",
  // /v1/models answers 200 without any key, so it cannot tell a bad key from a good
  // one. The documented balance endpoint needs the key: 200 for a valid key, 401
  // otherwise (https://docs.aicodewith.ai/en/docs/developer-balance, checked 2026-12-13).
  testKeyModelsUrl: "https://aicodewith.ai/api/v1/balance",
  models: [],
  passthroughModels: true,
});
