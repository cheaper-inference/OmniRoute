import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const gizmoProvider = buildOpenAiCompatibleRegistryEntry({
  id: "gizmo",
  alias: "gizmo",
  baseUrl: "https://api.gizmoplatforms.com/api/v1/chat/completions",
  modelsUrl: "https://api.gizmoplatforms.com/api/v1/models",
  models: [],
  passthroughModels: true,
});
