import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

// LLM Bridge documents standard OpenAI chat completions, SSE and model discovery.
// Seed only its documented chat example; account catalogs are discovered dynamically.
const API_BASE_URL = "https://llmbridge.org/v1";

export const llmbridgeProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "llmbridge",
  alias: "llmbridge",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  passthroughModels: true,
  models: [{ id: "z-ai/glm-5.3-flash", name: "GLM-5.3 Flash", requiresProviderPrefix: true }],
});
