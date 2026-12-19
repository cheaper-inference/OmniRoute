import {
  getRequestedModelName,
  matchesRequestedModel,
  type OpenAiCatalogModel,
} from "@/lib/vscode/showModel";
import { getUnifiedModelsResponse } from "@/app/api/v1/models/catalog";
import { CORS_HEADERS } from "@/shared/utils/cors";
import { isUsableChatModel } from "./[token]/usableChatModel";

export async function resolveShowModel(
  request: Request,
  authorizedRequest: Request,
  expandModels: (models: OpenAiCatalogModel[]) => OpenAiCatalogModel[]
) {
  const payload = await request
    .clone()
    .json()
    .catch(() => null);
  const requestedName = getRequestedModelName(payload);

  if (!requestedName) {
    return Response.json(
      {
        error: "Model name is required",
      },
      {
        status: 400,
        headers: {
          ...CORS_HEADERS,
        },
      }
    );
  }

  const catalogResponse = await getUnifiedModelsResponse(authorizedRequest, {
    "Content-Type": "application/json",
    ...CORS_HEADERS,
  });
  const catalogBody = (await catalogResponse.json()) as { data?: OpenAiCatalogModel[] };

  if (!catalogResponse.ok) {
    return Response.json(catalogBody, {
      status: catalogResponse.status,
      headers: {
        ...CORS_HEADERS,
      },
    });
  }

  const expandedModels = Array.isArray(catalogBody.data)
    ? expandModels(catalogBody.data.filter(isUsableChatModel))
    : [];

  const model = Array.isArray(expandedModels)
    ? expandedModels.find((entry) => matchesRequestedModel(entry, requestedName))
    : undefined;

  if (!model) {
    return Response.json(
      {
        error: `Model not found: ${requestedName}`,
      },
      {
        status: 404,
        headers: {
          ...CORS_HEADERS,
        },
      }
    );
  }

  return { model, requestedName };
}
