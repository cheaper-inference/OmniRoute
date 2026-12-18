import type { getAllSystemOneModels } from "@omniroute/open-sse/config/systemOneRegistry.ts";

type DecisionModel = ReturnType<typeof getAllSystemOneModels>[number];
type CatalogRow = Record<string, unknown>;

export function upsertDecisionCatalogModel(
  models: (CatalogRow | null | undefined)[],
  decisionModel: DecisionModel,
  model: string,
  timestamp: number
): void {
  const { id, provider } = decisionModel;
  const fields = {
    type: "decisions",
    api_format: "systemone",
    supported_endpoints: ["decisions"],
    context_length: decisionModel.contextLength,
    max_input_tokens: decisionModel.maxInputTokens,
    max_output_tokens: decisionModel.maxOutputTokens,
    input_modalities: decisionModel.supportsVision ? ["text", "image"] : ["text"],
    output_modalities: ["text"],
  };
  // Live discovery can emit both short and canonical provider prefixes.
  const existing = models.filter(
    (row) => row?.id === id || (row?.owned_by === provider && row?.root === model)
  );
  if (existing.length > 0) {
    for (const row of existing) Object.assign(row, fields);
    return;
  }
  models.push({
    id,
    object: "model",
    created: timestamp,
    owned_by: provider,
    root: model,
    name: decisionModel.name,
    ...fields,
  });
}
