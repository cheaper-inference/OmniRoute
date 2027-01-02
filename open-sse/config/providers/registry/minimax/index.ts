import type { RegistryEntry } from "../../shared.ts";
import { createMiniMaxModels } from "./models.ts";

export const minimaxProvider: RegistryEntry = {
  id: "minimax",
  alias: "minimax",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.minimax.io/v1/chat/completions",
  modelsUrl: "https://api.minimax.io/v1/models",
  authType: "apikey",
  authHeader: "bearer",
  models: createMiniMaxModels(),
};
