import { z } from "zod";
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { INFERBASE_AUTO_MODEL } from "@omniroute/open-sse/config/providers/registry/inferbase/index.ts";
import { buildJamaiBaseProjectHeaders } from "@omniroute/open-sse/config/providers/registry/jamaibase/index.ts";
import { isNodeHelixChatModelId } from "@omniroute/open-sse/config/providers/registry/nodehelix/index.ts";
import type { DiscoveryReconciliationRecorder } from "@/lib/providerModels/discoveryReconciliation";
import { parseFlatkeyChatModels } from "./discovery/flatkey";
import { asRecord, toNonEmptyString } from "./discovery/helpers";
import {
  parseCheaperInferenceModels,
  parseRegistryModelsResponse,
  type ProviderModelsConfigEntry,
} from "./discovery/providerModelsConfig";

const inferbaseAutoModel = z.object({ id: z.literal(INFERBASE_AUTO_MODEL) });

function parseInferbaseModels(data: unknown, reconciliation?: DiscoveryReconciliationRecorder) {
  return parseRegistryModelsResponse(data, reconciliation).filter((model) => {
    if (inferbaseAutoModel.safeParse(model).success) return true;
    const id = toNonEmptyString(asRecord(model).id);
    if (id) reconciliation?.exclude("gateway-auto-only", id);
    return false;
  });
}

// NodeHelix lists image and video models next to the chat ones; only chat is routed.
function parseNodeHelixModels(data: unknown, reconciliation?: DiscoveryReconciliationRecorder) {
  return parseRegistryModelsResponse(data, reconciliation).filter((model) => {
    const id = toNonEmptyString(asRecord(model).id);
    if (isNodeHelixChatModelId(id)) return true;
    if (id) reconciliation?.exclude("unsupported-api-surface", id);
    return false;
  });
}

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
    if (entry.id === "jamaibase") {
      return {
        url: `${entry.modelsUrl}?capabilities=chat`,
        method: "GET",
        headers: {},
        buildHeaders: (token, connection) => ({
          Authorization: `Bearer ${token}`,
          ...buildJamaiBaseProjectHeaders(asRecord(connection?.providerSpecificData).projectId),
        }),
        parseResponse: parseRegistryModelsResponse,
        reconcilesUpstreamRows: true,
      };
    }
    let parseResponse = parseRegistryModelsResponse;
    if (entry.id === "cheaperinference") parseResponse = parseCheaperInferenceModels;
    if (entry.id === "flatkey") parseResponse = parseFlatkeyChatModels;
    // Inferbase lists paid and pinned models upstream, while the executor exposes Auto.
    if (entry.id === "inferbase") parseResponse = parseInferbaseModels;
    if (entry.id === "nodehelix") parseResponse = parseNodeHelixModels;
    return {
      url: entry.modelsUrl,
      method: "GET",
      authHeader: "Authorization",
      authPrefix: "Bearer ",
      headers: {
        "Content-Type": "application/json",
        ...(entry.extraHeaders ?? {}),
      },
      parseResponse,
      reconcilesUpstreamRows: true,
    };
  }
  return undefined;
}
