import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * BuildItOmi (https://builditomi.com): OpenAI-compatible Chat Completions API for its own
 * proprietary Arka models. It does not resell other providers' models.
 *
 * `GET /v1/models` needs the key (401 without one), so key validation can use it. Limits,
 * image input and tools come from https://arka.builditomi.com/docs, checked 2027-01-01. The
 * previous model, `arka-1.2-max`, comes from the live list.
 */
export const builditomiProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "builditomi",
  alias: "builditomi",
  baseUrl: "https://api.builditomi.com/v1/chat/completions",
  modelsUrl: "https://api.builditomi.com/v1/models",
  passthroughModels: true,
  models: [
    {
      id: "arka-1.3-max",
      name: "Arka 1.3 Max",
      contextLength: 262144,
      maxOutputTokens: 65536,
      toolCalling: true,
      supportsReasoning: true,
      supportsVision: true,
      supportsAudio: true,
    },
  ],
});
