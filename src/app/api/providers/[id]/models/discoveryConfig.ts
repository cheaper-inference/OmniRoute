import { z } from "zod";
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { INFERBASE_AUTO_MODEL } from "@omniroute/open-sse/config/providers/registry/inferbase/index.ts";
import {
  parseCheaperInferenceModels,
  parseRegistryModelsResponse,
  type ProviderModelsConfigEntry,
} from "./discovery/providerModelsConfig";

const inferbaseAutoModel = z.object({ id: z.literal(INFERBASE_AUTO_MODEL) });

/**
 * Derive a models-discovery config from the provider's registry `modelsUrl`
 * when the provider is absent from the hardcoded PROVIDER_MODELS_CONFIG.
 *
 * Returns a config object with Bearer auth suitable for fetching an
 * OpenAI-compatible `/v1/models` endpoint, or `undefined` when the
 * registry entry has no `modelsUrl`.
 */
export function deriveConfigFromRegistryModelsUrl(
  provider: string
): ProviderModelsConfigEntry | undefined {
  const entry = getRegistryEntry(provider);
  if (typeof entry?.modelsUrl === "string" && entry.modelsUrl.length > 0) {
    let parseResponse = parseRegistryModelsResponse;
    if (entry.id === "cheaperinference") parseResponse = parseCheaperInferenceModels;
    // Inferbase lists paid and pinned models upstream, while the executor exposes Auto.
    if (entry.id === "inferbase") {
      parseResponse = (data) =>
        parseRegistryModelsResponse(data).filter(
          (model) => inferbaseAutoModel.safeParse(model).success
        );
    }
    return {
      url: entry.modelsUrl,
      method: "GET",
      authHeader: "Authorization",
      authPrefix: "Bearer ",
      headers: { "Content-Type": "application/json" },
      parseResponse,
    };
  }
  return undefined;
}
