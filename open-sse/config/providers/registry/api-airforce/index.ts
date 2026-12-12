import type { RegistryEntry } from "../../shared.ts";

export const api_airforceProvider: RegistryEntry = {
  id: "api-airforce",
  alias: "af",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.airforce/v1/chat/completions",
  modelsUrl: "https://api.airforce/v1/models",
  authType: "apikey",
  authHeader: "bearer",
  defaultContextLength: 128000,
  headers: {
    "HTTP-Referer": "https://endpoint-proxy.local",
    "X-Title": "Endpoint Proxy",
  },
  models: [
    { id: "kimi-k2.7-code", name: "Kimi K2.7 Code" },
    { id: "mistral-large-4", name: "Mistral Large 4" },
    { id: "x-ai/grok-3", name: "Grok-3", contextLength: 131072, maxOutputTokens: 65536 },
    {
      id: "x-ai/grok-2-1212",
      name: "Grok-2 1212",
      contextLength: 131072,
      maxOutputTokens: 65536,
    },
    {
      id: "anthropic/claude-3.7-sonnet",
      name: "Claude 3.7 Sonnet",
      contextLength: 200000,
      maxOutputTokens: 8192,
    },
    {
      id: "qwen/qwen3-32b",
      name: "Qwen3 32B",
      contextLength: 128000,
      maxOutputTokens: 8192,
    },
    {
      id: "moonshot/kimi-k2.6",
      name: "Kimi K2.6",
      contextLength: 262144,
      maxOutputTokens: 65536,
    },
    {
      id: "google/gemini-2.5-flash",
      name: "Gemini 2.5 Flash",
      contextLength: 1048576,
      maxOutputTokens: 65536,
    },
    {
      id: "deepseek/deepseek-v3",
      name: "DeepSeek V3",
      contextLength: 262144,
      maxOutputTokens: 16384,
    },
  ],
};
