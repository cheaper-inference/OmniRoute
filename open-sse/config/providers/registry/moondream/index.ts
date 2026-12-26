import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.moondream.ai/v1";

// The chat endpoint has no stop sequences and no function calling.
const UNSUPPORTED_PARAMS = ["stop", "tools", "tool_choice", "parallel_tool_calls"];

const MODEL_LIMITS = {
  maxOutputTokens: 4096,
  supportsVision: true,
  toolCalling: false,
  unsupportedParams: UNSUPPORTED_PARAMS,
};

export const moondreamProvider = buildOpenAiCompatibleRegistryEntry({
  id: "moondream",
  alias: "moondream",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  unsupportedParams: UNSUPPORTED_PARAMS,
  models: [
    { id: "moondream3.1-9B-A2B", name: "Moondream 3.1 9B A2B", ...MODEL_LIMITS },
    {
      id: "moondream3-preview",
      name: "Moondream 3 Preview",
      contextLength: 32_000, // https://docs.moondream.ai/ gives no size for 3.1
      ...MODEL_LIMITS,
    },
  ],
});
