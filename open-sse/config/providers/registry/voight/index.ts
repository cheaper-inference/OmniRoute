import type { RegistryEntry } from "../../shared.ts";

export const VOIGHT_API_BASE_URL = "https://gateway.voight.xyz/v1";

export const voightProvider: RegistryEntry = {
  id: "voight",
  alias: "vgt",
  format: "openai",
  executor: "default",
  baseUrl: `${VOIGHT_API_BASE_URL}/chat/completions`,
  modelsUrl: `${VOIGHT_API_BASE_URL}/models`,
  authType: "apikey",
  authHeader: "bearer",
  passthroughModels: true,
  // Shared upstream IDs keep their existing bare-model routing. Use vgt/<model> for this catalog.
  models: [
    { id: "z-ai/glm-5.4", name: "GLM 5.4" },
    { id: "z-ai/glm-5.3-flash", name: "GLM 5.3 Flash" },
    { id: "qwen/qwen3.8-27b", name: "Qwen3.8 27B" },
    { id: "qwen/qwen4-35b-a3b", name: "Qwen4 35B A3B" },
    { id: "google/gemini-3.8-flash", name: "Gemini 3.8 Flash" },
    { id: "mistralai/mistral-5-nano", name: "Mistral 5 Nano" },
    { id: "meta/muse-glimmer-1.5-30b", name: "Muse Glimmer 1.5 30B" },
    { id: "z-ai/glm-4.7", name: "GLM 4.7" },
    { id: "google/gemini-4-carbon", name: "Gemini 4 Carbon" },
    { id: "google/gemini-4-neon", name: "Gemini 4 Neon" },
    { id: "google/gemini-helium", name: "Gemini Helium" },
    { id: "google/gemini-4-hydrogen", name: "Gemini 4 Hydrogen" },
    { id: "google/gemini-3.6-flash", name: "Gemini 3.6 Flash" },
    { id: "google/gemini-3.1-pro-preview", name: "Gemini 3.1 Pro Preview" },
    { id: "google/gemini-3-flash-preview", name: "Gemini 3 Flash Preview" },
    { id: "google/gemini-3.5-flash-lite", name: "Gemini 3.5 Flash-Lite" },
    { id: "google/gemini-3.1-flash-lite", name: "Gemini 3.1 Flash-Lite" },
    { id: "openai/gpt-oss-20b", name: "gpt-oss 20B" },
    { id: "meta/muse-glimmer-30b", name: "Muse Glimmer 30B" },
    { id: "ornith/ornith-9b", name: "Ornith 9B" },
  ].map((model) => ({ ...model, requiresProviderPrefix: true })),
};
