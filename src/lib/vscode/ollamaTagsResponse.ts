import { getUnifiedModelsResponse } from "@/app/api/v1/models/catalog";
import { isUsableChatModel } from "@/app/api/v1/vscode/[token]/usableChatModel";
import { CORS_HEADERS } from "@/shared/utils/cors";

import { getVscodeModelGroupingKey } from "./modelPresentation";
import { getReasoningVariantBaseModelId } from "./reasoningMetadata";
import {
  expandVscodeServiceTierModels,
  getVscodeServiceTierVariantModelId,
  parseVscodeServiceTierVariantModelId,
} from "./serviceTierVariants";
import { selectPreferredModels, toOllamaTagModel, type OpenAiCatalogModel } from "./tagModels";

function getCatalogModelId(model: OpenAiCatalogModel) {
  return (model.id || model.root || model.name || "").trim();
}

function filterCanonicalTagModels(models: OpenAiCatalogModel[]) {
  const allModelIds = new Set(models.map(getCatalogModelId).filter(Boolean));
  const groupedModels = new Map<string, OpenAiCatalogModel>();
  const orderedGroupKeys: string[] = [];

  for (const model of models) {
    const modelId = getCatalogModelId(model);
    if (!modelId) continue;

    const tierParsedModel = parseVscodeServiceTierVariantModelId(modelId);
    const baseModelId = getReasoningVariantBaseModelId(tierParsedModel.baseModelId);
    const canonicalModelId = tierParsedModel.serviceTier
      ? getVscodeServiceTierVariantModelId(baseModelId, tierParsedModel.serviceTier)
      : baseModelId;
    if (canonicalModelId !== modelId && allModelIds.has(canonicalModelId)) {
      continue;
    }

    const groupKey = tierParsedModel.serviceTier
      ? canonicalModelId
      : getVscodeModelGroupingKey(model) || canonicalModelId;
    const current = groupedModels.get(groupKey);
    if (!current) {
      groupedModels.set(groupKey, model);
      orderedGroupKeys.push(groupKey);
      continue;
    }

    const currentId = getCatalogModelId(current);
    if (currentId !== groupKey && modelId === canonicalModelId) {
      groupedModels.set(groupKey, model);
    }
  }

  return orderedGroupKeys
    .map((groupKey) => groupedModels.get(groupKey))
    .filter(Boolean) as OpenAiCatalogModel[];
}

export async function getOllamaTagsResponse(request: Request, mode: "grouped" | "raw") {
  const response = await getUnifiedModelsResponse(request, {
    "Content-Type": "application/json",
    ...CORS_HEADERS,
  });
  if (!response.ok) return response;

  const body = (await response.json()) as { data?: OpenAiCatalogModel[] };
  const usableModels = Array.isArray(body.data) ? body.data.filter(isUsableChatModel) : [];
  const preferredModels = await selectPreferredModels(usableModels);
  const tagModels =
    mode === "grouped"
      ? filterCanonicalTagModels(expandVscodeServiceTierModels(preferredModels))
      : preferredModels;
  const models = tagModels.map((model) => toOllamaTagModel(model, mode));

  return Response.json({ models }, { headers: CORS_HEADERS });
}
