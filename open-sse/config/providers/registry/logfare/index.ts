import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/** Logfare discovers tiered models at /v1/models and issues API keys after Discord verification. */
export const logfareProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "logfare",
  alias: "logfare",
  baseUrl: "https://logfare.ai/v1/chat/completions",
  modelsUrl: "https://logfare.ai/v1/models",
  models: [],
  passthroughModels: true,
});
