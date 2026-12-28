import type { RegistryEntry } from "../../../shared.ts";

export const deepseek_webProvider: RegistryEntry = {
  id: "deepseek-web",
  alias: "ds-web",
  format: "openai",
  executor: "deepseek-web",
  baseUrl: "https://chat.deepseek.com/api/v0/chat/completion",
  authType: "apikey",
  authHeader: "bearer",
  models: [
    { id: "deepseek-v4-flash", name: "DeepSeek V4 Flash", toolCalling: true, supportsVision: true },
    {
      id: "deepseek-v4-flash-think",
      name: "DeepSeek V4 Flash Think",
      toolCalling: true,
      supportsReasoning: true,
    },
    { id: "deepseek-v4-flash-search", name: "DeepSeek V4 Flash Search", toolCalling: true },
    {
      id: "deepseek-v4-flash-think-search",
      name: "DeepSeek V4 Flash Think+Search",
      toolCalling: true,
      supportsReasoning: true,
    },
  ],
};
