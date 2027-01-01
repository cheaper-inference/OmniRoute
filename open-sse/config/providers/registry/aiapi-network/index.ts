import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.aiapi.network/v1";

// The ids have no vendor prefix, so every seed needs the provider prefix: a bare "gpt-6.1-terra"
// must not reach AI API for users without it.
export const aiapiNetworkProvider = buildOpenAiCompatibleRegistryEntry({
  id: "aiapi-network",
  alias: "aiapi-network",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1048576,
      maxOutputTokens: 384000,
      requiresProviderPrefix: true,
    },
    {
      id: "glm-5.3-flash",
      name: "GLM 5.3 Flash",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1048576,
      maxOutputTokens: 131072,
      requiresProviderPrefix: true,
    },
    {
      id: "gpt-6.1-terra",
      name: "GPT-6.1 Terra",
      toolCalling: true,
      supportsVision: true,
      contextLength: 1050000,
      maxOutputTokens: 128000,
      requiresProviderPrefix: true,
    },
  ],
});
