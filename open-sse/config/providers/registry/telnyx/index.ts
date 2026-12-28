import type { RegistryEntry } from "../../shared.ts";
import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

/**
 * Telnyx Inference: OpenAI-compatible Chat Completions at https://api.telnyx.com/v2/ai/openai
 * with a Bearer API key. `GET /models` answers 401 for a bad key, so it also validates keys.
 *
 * The models list mixes Telnyx-hosted models with third-party ones that need the caller's own
 * vendor key, so discovery keeps the Telnyx-hosted text models only (see
 * `parseTelnyxChatModels`). The seed rows below copy context window, output cap and image
 * support from that list.
 */
const API_BASE_URL = "https://api.telnyx.com/v2/ai/openai";

export const telnyxProvider: RegistryEntry = buildOpenAiCompatibleRegistryEntry({
  id: "telnyx",
  alias: "telnyx",
  baseUrl: `${API_BASE_URL}/chat/completions`,
  modelsUrl: `${API_BASE_URL}/models`,
  passthroughModels: true,
  models: [
    { id: "zai-org/GLM-5.3", name: "GLM-5.3", contextLength: 1048576 },
    {
      id: "zai-org/GLM-5.3-Flash",
      name: "GLM-5.3 Flash",
      contextLength: 1048576,
      supportsVision: true,
    },
    {
      id: "moonshotai/Kimi-K3.1-Pro",
      name: "Kimi K3.1 Pro",
      contextLength: 1000000,
      maxOutputTokens: 64000,
      supportsVision: true,
    },
    {
      id: "moonshotai/Kimi-K3",
      name: "Kimi K3",
      contextLength: 1000000,
      maxOutputTokens: 64000,
      supportsVision: true,
    },
    {
      id: "deepseek-ai/DeepSeek-V4.1-Flash-1214",
      name: "DeepSeek V4.1 Flash",
      contextLength: 1048576,
      maxOutputTokens: 64000,
      supportsVision: true,
    },
    {
      id: "MiniMaxAI/MiniMax-M3-MXFP8",
      name: "MiniMax M3",
      contextLength: 1000000,
      supportsVision: true,
    },
    { id: "Qwen/Qwen3.8-27B", name: "Qwen3.8 27B", contextLength: 262144, supportsVision: true },
    { id: "openai/gpt-oss-120b", name: "gpt-oss 120B", contextLength: 131072 },
  ].map((model) => ({ ...model, requiresProviderPrefix: true })),
});
