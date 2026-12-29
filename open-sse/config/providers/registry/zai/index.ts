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
    // #22258 (upstream, merged 06.12.): the three free Flash models route
    // through the standard Chat Completions API by model id (targetFormat
    // "openai"). This supersedes the earlier "claude" pin on glm-4.7-flash;
    // the tag still keeps the model admitted when the authoritative live
    // catalog omits it.
    ...ZAI_STANDARD_API_FLASH_MODELS,
    { id: "glm-4.7", name: "GLM 4.7" },
    // #21219: glm-5.4 answers as itself on the coding-plan chat surface (200,
    // model=glm-5.4, live probe 2026-11-25); keep it as a static fallback next to
    // discovery so a fresh install shows the current flagship. Tagged for the
    // OpenAI-compatible Coding Plan endpoint like the glm-5.3 family: on the
    // default Anthropic path z.ai rejects any request that declares tools with
    // `[400]: tools[0].type:type is illegal`, while the same request succeeds
    // with targetFormat "openai" (verified live 2026-11-25, 1-tool request 400 -> 200
    // with tool_calls). Context 1M / output 128K and image input per
    // docs.z.ai/guides/llm/glm-5.4; the efforts per docs.z.ai/api-reference/llm/chat-completion.
    {
      id: "glm-5.4",
      name: "GLM 5.4",
      contextLength: 1000000,
      maxOutputTokens: 131072,
      toolCalling: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "high", "max"],
      supportsVision: true,
      targetFormat: "openai",
    },
  ],
};
