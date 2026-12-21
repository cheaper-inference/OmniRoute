import type { RegistryEntry } from "../../shared.ts";

export const MARTLLM_API_BASE_URL = "https://api.martllm.com/v1";

export const martllmProvider: RegistryEntry = {
  id: "martllm",
  alias: "mll",
  format: "openai",
  executor: "default",
  baseUrl: `${MARTLLM_API_BASE_URL}/chat/completions`,
  modelsUrl: `${MARTLLM_API_BASE_URL}/models`,
  authType: "apikey",
  authHeader: "bearer",
  passthroughModels: true,
  // Shared upstream IDs keep their existing bare-model routing. Use mll/<model> for this catalog.
  models: [
    { id: "anthropic/claude-sonnet-5", name: "Claude Sonnet 5" },
    { id: "google/gemini-3.8-flash", name: "Gemini 3.8 Flash" },
    { id: "deepseek/deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash" },
    { id: "z-ai/glm-5.3", name: "GLM 5.3" },
    { id: "moonshotai/kimi-k3", name: "Kimi K3" },
    { id: "qwen/qwen3.8-flash", name: "Qwen3.8 Flash" },
  ].map((model) => ({ ...model, requiresProviderPrefix: true })),
};
