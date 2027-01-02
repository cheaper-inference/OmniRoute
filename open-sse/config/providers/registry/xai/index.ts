import type { RegistryEntry } from "../../shared.ts";
import { resolvePublicCred } from "../../shared.ts";

export const xaiProvider: RegistryEntry = {
  id: "xai",
  alias: "xai",
  format: "openai-responses",
  executor: "xai",
  baseUrl: "https://api.x.ai/v1/responses",
  reasoningTransport: "opaque",
  authType: "apikey",
  authHeader: "bearer",
  passthroughModels: true,
  models: [
    {
      id: "grok-4.7",
      name: "Grok 4.7",
      contextLength: 500000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh"],
      supportsVision: true,
      supportsXHighEffort: true,
      toolCalling: true,
      targetFormat: "openai-responses",
    },
    {
      id: "grok-4.6",
      name: "Grok 4.6",
      contextLength: 500000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh"],
      supportsVision: true,
      supportsXHighEffort: true,
      toolCalling: true,
      targetFormat: "openai-responses",
    },
    {
      id: "grok-4.5",
      name: "Grok 4.5",
      contextLength: 500000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high"],
      supportsVision: true,
      toolCalling: true,
      targetFormat: "openai-responses",
    },
    {
      id: "grok-4.3",
      name: "Grok 4.3",
      contextLength: 1000000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["none", "low", "medium", "high", "xhigh"],
      supportsVision: true,
      supportsXHighEffort: true,
      toolCalling: true,
      targetFormat: "openai-responses",
    },
  ],
};

// Token refresh and quota tracking use a separate OAuth provider ID.
export const xai_oauthProvider: RegistryEntry = {
  id: "xai-oauth",
  alias: "xao",
  format: xaiProvider.format,
  executor: "xai-oauth",
  baseUrl: xaiProvider.baseUrl,
  reasoningTransport: "opaque",
  authType: "oauth",
  authHeader: xaiProvider.authHeader,
  passthroughModels: true,
  oauth: {
    clientIdEnv: "GROK_OAUTH_CLIENT_ID",
    clientIdDefault: resolvePublicCred("grok_id", "GROK_OAUTH_CLIENT_ID"),
    tokenUrl: "https://auth.x.ai/oauth2/token",
  },
  models: xaiProvider.models,
};
