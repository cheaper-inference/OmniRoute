import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { getAnthropicCompatHeaders } from "../../shared.ts";

const API_BASE_URL = "https://api.ainestracloud.com/v1";

// Offline fallback seed models restricted to live-verified platform=openai entries from
// GET https://api.ainestracloud.com/api/v1/pricing/public (checked 2026-12-27).
// Each entry requires an explicit `ainestra/` prefix so bare IDs never shadow direct vendors;
// live GET /v1/models discovery admits single-group and multi-group `<route_slug>/<model>` IDs.
export const AINESTRA_CHAT_MODELS: RegistryModel[] = (
  [
    { id: "deepseek-v4-pro", name: "DeepSeek V4 Pro" },
    { id: "gpt-5.6-sol", name: "GPT-5.6 Sol" },
    { id: "gpt-5.6-terra", name: "GPT-5.6 Terra" },
    { id: "gpt-5.6-luna", name: "GPT-5.6 Luna" },
    { id: "glm-5.2", name: "GLM 5.2" },
    { id: "kimi-k3", name: "Kimi K3" },
  ] satisfies Omit<RegistryModel, "requiresProviderPrefix">[]
).map((model) => ({
  ...model,
  requiresProviderPrefix: true,
}));

export const ainestraProvider: RegistryEntry = {
  id: "ainestra",
  alias: "ainestra",
  format: "openai",
  executor: "default",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  responsesBaseUrl: `${API_BASE_URL}/responses`,
  authType: "apikey",
  authHeader: "bearer",
  passthroughModels: true,
  models: AINESTRA_CHAT_MODELS,
  alternateFormats: [
    {
      format: "openai-responses",
      baseUrl: `${API_BASE_URL}/responses`,
      authHeader: "bearer",
      label: "Responses-compatible",
    },
    {
      format: "claude",
      baseUrl: `${API_BASE_URL}/messages`,
      authHeader: "x-api-key",
      headers: getAnthropicCompatHeaders(),
      label: "Anthropic-compatible",
    },
  ],
};
