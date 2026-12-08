import type { RegistryEntry } from "../../shared.ts";
import { getAnthropicCompatHeaders } from "../../shared.ts";

export const ZAI_STANDARD_API_FLASH_MODELS = [
  { id: "glm-4.7-flash", name: "GLM 4.7 Flash", targetFormat: "openai" },
  { id: "glm-4.5-flash", name: "GLM 4.5 Flash", targetFormat: "openai" },
  { id: "glm-4.6v-flash", name: "GLM 4.6V Flash", targetFormat: "openai", supportsVision: true },
];

export const zaiProvider: RegistryEntry = {
  id: "zai",
  alias: "zai",
  format: "claude",
  executor: "default",
  naiveResetTimezone: "+08:00",
  baseUrl: "https://api.z.ai/api/anthropic/v1/messages",
  urlSuffix: "?beta=true",
  authType: "apikey",
  authHeader: "x-api-key",
  headers: getAnthropicCompatHeaders(),
  // Discovery on this provider's Anthropic-compat /models surface omits the
  // coding-plan glm-5.3-flash family that the OpenAI-compatible endpoint
  // serves; see unionRegistryDispatchModels for the opt-in semantics.
  registryDispatchUnion: true,
  // Real upstream model IDs only. GLM-5.3-family models are tagged for z.ai's
  // OpenAI-compatible Coding Plan endpoint because their documented reasoning
  // selector is `reasoning_effort` (low|high|max) and GLM-5.3-Flash supports
  // native vision there. Free Flash models use the standard Chat Completions
  // API. The remaining entries use the default Anthropic compatibility path.
  models: [
    {
      id: "glm-5.3",
      name: "GLM 5.3",
      contextLength: 1000000,
      maxOutputTokens: 131072,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "high", "max"],
      targetFormat: "openai",
    },
    {
      id: "glm-5.3-flash",
      name: "GLM 5.3 Flash",
      contextLength: 1000000,
      maxOutputTokens: 131072,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "high", "max"],
      supportsVision: true,
      targetFormat: "openai",
    },
    { id: "glm-5.2", name: "GLM 5.2" },
    { id: "glm-5.1", name: "GLM 5.1" },
    { id: "glm-5", name: "GLM 5" },
    { id: "glm-5-turbo", name: "GLM 5 Turbo" },
    ...ZAI_STANDARD_API_FLASH_MODELS,
    { id: "glm-4.7", name: "GLM 4.7" },
  ],
};
