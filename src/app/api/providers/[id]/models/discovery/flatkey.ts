import { z } from "zod";

import type { DiscoveryReconciliationRecorder } from "@/lib/providerModels/discoveryReconciliation";
import { asRecord, toNonEmptyString } from "./helpers";
import { parseRegistryModelsResponse } from "./providerModelsConfig";

/**
 * Flatkey's `GET /v1/models` lists the chat, image, video and audio models of a key together.
 * `type` names the kind, and `supported_endpoint_types` says how a model can be called: a few
 * text models only take their maker's own format. OmniRoute sends Chat Completions requests, so
 * keep the text models that accept them, with the context window the list carries.
 */
const flatkeyChatModel = z.looseObject({
  id: z.string().min(1),
  type: z.literal("text"),
  supported_endpoint_types: z.array(z.string()).refine((types) => types.includes("openai")),
  context_length: z.number().positive().optional(),
});

export function parseFlatkeyChatModels(
  data: unknown,
  reconciliation?: DiscoveryReconciliationRecorder
): Array<Record<string, unknown>> {
  return parseRegistryModelsResponse(data, reconciliation).flatMap((model) => {
    const row = flatkeyChatModel.safeParse(model);
    if (!row.success) {
      const id = toNonEmptyString(asRecord(model).id);
      if (id) reconciliation?.exclude("unsupported-api-surface", id);
      return [];
    }
    const { id, context_length: contextLength } = row.data;
    return [{ id, name: id, ...(contextLength ? { contextLength } : {}) }];
  });
}
