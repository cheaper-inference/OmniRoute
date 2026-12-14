import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

const API_ROOT = "https://api.iteracompute.com/v1";

export const iteracomputeProvider = buildOpenAiCompatibleRegistryEntry({
  id: "iteracompute",
  alias: "ic",
  baseUrl: `${API_ROOT}/chat/completions`,
  modelsUrl: `${API_ROOT}/models`,
  passthroughModels: true,
  models: [
    { id: "Auto", name: "Auto", requiresProviderPrefix: true, supportsVision: true },
    { id: "anthropic/claude-opus-5-5", name: "Claude Opus 5.5", supportsVision: true },
    { id: "anthropic/claude-sonnet-5-5", name: "Claude Sonnet 5.5", supportsVision: true },
    { id: "anthropic/claude-haiku-5-5", name: "Claude Haiku 5.5", supportsVision: true },
    { id: "anthropic/claude-fable-5-2", name: "Claude Fable 5.2", supportsVision: true },
    { id: "anthropic/claude-fable-5-1", name: "Claude Fable 5.1", supportsVision: true },
    { id: "openai/gpt-6.2-astra", name: "GPT-6.2 Astra", supportsVision: true },
    { id: "openai/gpt-6.2-sol", name: "GPT-6.2 Sol", supportsVision: true },
    { id: "openai/gpt-6.1-sol", name: "GPT-6.1 Sol", supportsVision: true },
    { id: "openai/gpt-6.1-terra", name: "GPT-6.1 Terra", supportsVision: true },
    { id: "openai/gpt-6-astra", name: "GPT-6 Astra", supportsVision: true },
    { id: "openai/gpt-6-luna", name: "GPT-6 Luna", supportsVision: true },
    { id: "gemini/gemini-4-argon", name: "Gemini 4 Argon", supportsVision: true },
    { id: "gemini/gemini-4-hydrogen", name: "Gemini 4 Hydrogen", supportsVision: true },
    { id: "gemini/gemini-3.8-flash", name: "Gemini 3.8 Flash", supportsVision: true },
    { id: "deepseek/deepseek-v4-pro-0813", name: "DeepSeek V4 Pro (0813)" },
    {
      id: "deepseek/deepseek-v4.1-flash-1017",
      name: "DeepSeek V4.1 Flash (1017)",
      supportsVision: true,
    },
    { id: "deepseek/deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash" },
    { id: "qwen/qwen4-max", name: "Qwen4 Max", supportsVision: true },
    { id: "qwen/qwen3.7-plus", name: "Qwen3.7 Plus", supportsVision: true },
    { id: "z-ai/glm-5.3", name: "GLM 5.3" },
    { id: "z-ai/glm-5.3-flash", name: "GLM 5.3 Flash", supportsVision: true },
    { id: "moonshotai/kimi-k3.1-pro", name: "Kimi K3.1 Pro", supportsVision: true },
    { id: "moonshotai/kimi-k3", name: "Kimi K3", supportsVision: true },
    { id: "minimax/minimax-m4", name: "MiniMax M4", supportsVision: true },
    { id: "minimax/minimax-m3.1-flash", name: "MiniMax M3.1 Flash", supportsVision: true },
  ],
});
