import type { RegistryEntry } from "../../shared.ts";
import { CHAT_OPENAI_COMPAT_MODELS } from "../../shared.ts";

export const hetznerProvider: RegistryEntry = {
  id: "hetzner",
  alias: "hetzner",
  format: "openai",
  executor: "default",
  baseUrl: "https://inference.hetzner.com/api/v1/chat/completions",
  authType: "apikey",
  authHeader: "bearer",
  models: [
    ...CHAT_OPENAI_COMPAT_MODELS["hetzner"],
    {
      id: "Qwen3.8-27B",
      name: "Qwen3.8 27B",
      aliases: ["Qwen/Qwen3.8-27B"],
      requiresProviderPrefix: true,
      contextLength: 262144,
      maxOutputTokens: 262144,
      supportsVision: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "medium", "xhigh"],
    },
  ],
};
