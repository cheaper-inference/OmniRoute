import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://www.freeai.com/api/v1";

export const freeaiProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "freeai",
  alias: "freeai",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  // Only seed stable Auto routes. The authenticated catalog supplies individual models.
  // Require the FreeAI prefix so an unqualified auto/* never selects this connection.
  models: [
    { id: "auto/coding:free", name: "FreeAI Auto Coding" },
    { id: "auto/chat:free", name: "FreeAI Auto Chat" },
    { id: "auto/reasoning:free", name: "FreeAI Auto Reasoning", supportsReasoning: true },
  ].map((route) => ({
    ...route,
    requiresProviderPrefix: true,
    toolCalling: true,
    contextLength: 128_000,
  })),
});
