import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://proxy.gonkabroker.com/v1";

export const gonkaBrokerProvider = buildOpenAiCompatibleRegistryEntry({
  id: "gonka-broker",
  alias: "gonka-broker",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  // The public model list returns 200 even with an invalid Bearer token; /test-auth checks the key.
  testKeyModelsUrl: "https://proxy.gonkabroker.com/test-auth",
  passthroughModels: true,
  models: [
    { id: "MiniMaxAI/MiniMax-M2.7", name: "MiniMax-M2.7" },
    { id: "deepseek-ai/DeepSeek-V4-Flash-0731", name: "DeepSeek-V4-Flash-0731" },
    { id: "zai-org/GLM-5.3-Flash", name: "GLM-5.3-Flash" },
  ],
});
