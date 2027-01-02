import type { RegistryEntry } from "../../../shared.ts";
import { createMiniMaxModels } from "../models.ts";

export const minimax_cnProvider: RegistryEntry = {
  id: "minimax-cn",
  alias: "minimax-cn", // unique alias (was colliding with minimax)
  format: "openai",
  executor: "default",
  baseUrl: "https://api.minimaxi.com/v1/chat/completions",
  modelsUrl: "https://api.minimaxi.com/v1/models",
  authType: "apikey",
  authHeader: "bearer",
  models: createMiniMaxModels(),
};
