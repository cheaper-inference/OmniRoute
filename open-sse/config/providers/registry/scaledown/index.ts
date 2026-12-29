import type { RegistryEntry } from "../../shared.ts";

export const scaledownProvider: RegistryEntry = {
  id: "scaledown",
  alias: "scaledown",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.scaledown.ai/v1/chat/completions",
  authType: "apikey",
  authHeader: "x-api-key",
  models: [
    { id: "summarize", name: "Summarize", requiresProviderPrefix: true },
    { id: "extract", name: "Extract", requiresProviderPrefix: true },
  ],
};
