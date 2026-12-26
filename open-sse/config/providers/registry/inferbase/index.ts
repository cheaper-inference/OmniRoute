import type { RegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.inferbase.ai/v1";
export const INFERBASE_AUTO_MODEL = "auto";

export const inferbaseProvider: RegistryEntry = {
  id: "inferbase",
  alias: "inferbase",
  format: "openai",
  executor: "inferbase",
  authType: "apikey",
  authHeader: "bearer",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  // The public model list returns 200 even with an invalid Bearer token.
  testKeyModelsUrl: "https://api.inferbase.ai/api/v1/inference/credits",
  models: [{ id: INFERBASE_AUTO_MODEL, name: "Inferbase Auto", requiresProviderPrefix: true }],
};
