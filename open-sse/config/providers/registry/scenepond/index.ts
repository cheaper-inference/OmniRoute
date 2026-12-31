import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_BASE_URL = "https://open.scenepond.ai/v1";

/**
 * Scenepond — pay-as-you-go OpenAI-compatible gateway (https://open.scenepond.ai).
 *
 * Serves DeepSeek, GPT, and reasoning chat models from one prepaid balance
 * (with automatic 50% off-peak rates on eligible models). Live catalog via
 * `modelsUrl` and `passthroughModels: true`; entries require the `scenepond/`
 * prefix so bare IDs never shadow another provider's models.
 */
export const scenepondProvider = buildOpenAiCompatibleRegistryEntry({
  id: "scenepond",
  alias: "scenepond",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  passthroughModels: true,
  models: [
    { id: "deepseek-flash", name: "DeepSeek Flash", requiresProviderPrefix: true },
    { id: "deepseek-v4-pro", name: "DeepSeek V4 Pro", requiresProviderPrefix: true },
    { id: "gpt-6-luna", name: "GPT-6 Luna", requiresProviderPrefix: true },
    { id: "gpt-6-sol", name: "GPT-6 Sol", requiresProviderPrefix: true },
    { id: "gpt-6.1-sol", name: "GPT-6.1 Sol", requiresProviderPrefix: true },
    { id: "gpt-6-astra", name: "GPT-6 Astra", requiresProviderPrefix: true },
  ],
});
