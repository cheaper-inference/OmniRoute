import { buildOpenAiCompatibleRegistryEntry, type RegistryEntry } from "./shared.ts";

/**
 * OpenAI-compatible provider whose chat and model routes share one API root and whose
 * models are discovered live from `GET <root>/models`.
 */
export function buildOpenAiCompatiblePassthroughEntry(id: string, apiRoot: string): RegistryEntry {
  return buildOpenAiCompatibleRegistryEntry({
    id,
    alias: id,
    baseUrl: `${apiRoot}/chat/completions`,
    modelsUrl: `${apiRoot}/models`,
    passthroughModels: true,
    models: [],
  });
}
