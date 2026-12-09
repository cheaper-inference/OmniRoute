import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_BASE_URL = "https://freeai.jembatanai.com/v1";

export const jembatanaiProvider = buildOpenAiCompatibleRegistryEntry({
  id: "jembatanai",
  alias: "jai",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  passthroughModels: true,
  // Live discovery is account-scoped. These fallback IDs require an explicit gateway prefix.
  models: [
    { id: "anthropic/claude-sonnet-5", name: "Claude Sonnet 5" },
    { id: "anthropic/claude-haiku-5.5", name: "Claude Haiku 5.5" },
    { id: "openai/gpt-6-luna", name: "GPT-6 Luna" },
    { id: "z-ai/glm-5.2", name: "GLM-5.2" },
    { id: "deepseek/deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash" },
  ].map((model) => ({ ...model, requiresProviderPrefix: true })),
});
