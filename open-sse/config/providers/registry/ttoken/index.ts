import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_BASE_URL = "https://api.ttoken.dev/v1";

export const ttokenProvider = buildOpenAiCompatibleRegistryEntry({
  id: "ttoken",
  alias: "ttoken",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  passthroughModels: true,
  // The live catalog is scoped to the API key. These models are the offline fallback.
  models: [
    { id: "deepseek/deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash" },
    { id: "ttoken/auto", name: "TTOken Auto" },
    { id: "z-ai/glm-5.3-flash", name: "GLM 5.3 Flash" },
    { id: "qwen/qwen3.8-27b", name: "Qwen 3.8 27B" },
    { id: "netra/deepseek-v4.1-flash-netra", name: "DeepSeek V4.1 Flash (Netra)" },
  ],
});
