import type { RegistryEntry } from "../../shared.ts";

export const iaskProvider: RegistryEntry = {
  id: "iask",
  alias: "iask",
  format: "openai",
  executor: "iask",
  baseUrl: "https://api.iask.ai/v1/query",
  authType: "apikey",
  authHeader: "bearer",
  models: [{ id: "question", name: "iAsk Question" }],
};
