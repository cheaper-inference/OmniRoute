import { hasUnsafeModelIdSyntax } from "../utils/modelIdSafety.ts";

/**
 * Moderation Provider Registry
 *
 * Defines providers that support the /v1/moderations endpoint.
 * Follows OpenAI's moderation API format.
 */

export interface ModerationModel {
  id: string;
  name: string;
}

export interface ModerationProvider {
  id: string;
  baseUrl: string;
  authType: string;
  authHeader: string;
  models: ModerationModel[];
}

export interface ParsedModerationModel {
  provider: string | null;
  model: string | null;
}

export const MODERATION_PROVIDERS: Record<string, ModerationProvider> = {
  openai: {
    id: "openai",
    baseUrl: "https://api.openai.com/v1/moderations",
    authType: "apikey",
    authHeader: "bearer",
    models: [
      { id: "omni-moderation-latest", name: "Omni Moderation Latest" },
      { id: "text-moderation-latest", name: "Text Moderation Latest" },
    ],
  },
  evren: {
    id: "evren",
    baseUrl: "https://evren-llmapi.ssyz.org.tr/v1/moderations",
    authType: "apikey",
    authHeader: "bearer",
    models: [{ id: "qwen3-guard-4b", name: "Qwen3 Guard 4B" }],
  },
  mistral: {
    id: "mistral",
    baseUrl: "https://api.mistral.ai/v1/moderations",
    authType: "apikey",
    authHeader: "bearer",
    models: [{ id: "mistral-moderation-latest", name: "Mistral Moderation" }],
  },
  // FlexAI takes OpenAI's request shape; `categories` carries Llama Guard's own codes (S1-S14).
  flexai: {
    id: "flexai",
    baseUrl: "https://api.flex.ai/v1/moderations",
    authType: "apikey",
    authHeader: "bearer",
    models: [{ id: "Llama-Guard-4-12B", name: "Llama Guard 4 12B" }],
  },
};

/**
 * Get moderation provider config by ID.
 */
export function getModerationProvider(providerId: string): ModerationProvider | null {
  return MODERATION_PROVIDERS[providerId] || null;
}

/**
 * Parse a moderation model string.
 */
export function parseModerationModel(modelStr: string | null | undefined): ParsedModerationModel {
  if (!modelStr || hasUnsafeModelIdSyntax(modelStr)) return { provider: null, model: null };

  for (const providerId of Object.keys(MODERATION_PROVIDERS)) {
    if (modelStr.startsWith(providerId + "/")) {
      return { provider: providerId, model: modelStr.slice(providerId.length + 1) };
    }
  }

  for (const [providerId, config] of Object.entries(MODERATION_PROVIDERS)) {
    if (config.models.some((m) => m.id === modelStr)) {
      return { provider: providerId, model: modelStr };
    }
  }

  return { provider: null, model: modelStr };
}

/**
 * Get all moderation models as a flat list.
 */
export function getAllModerationModels(): Array<{ id: string; name: string; provider: string }> {
  const models: Array<{ id: string; name: string; provider: string }> = [];
  for (const [providerId, config] of Object.entries(MODERATION_PROVIDERS)) {
    for (const model of config.models) {
      models.push({
        id: `${providerId}/${model.id}`,
        name: model.name,
        provider: providerId,
      });
    }
  }
  return models;
}
