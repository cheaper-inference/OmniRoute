import type { RegistryEntry } from "../../shared.ts";

export const cozeCnProvider: RegistryEntry = {
  id: "coze-cn",
  alias: "coze-cn",
  format: "openai",
  executor: "coze-cn",
  baseUrl: "https://api.coze.cn/v3/chat",
  authType: "apikey",
  authHeader: "bearer",
  passthroughModels: true,
  // The model id is the id of the caller's own bot.
  models: [],
};
