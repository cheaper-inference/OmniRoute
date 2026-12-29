import { buildOpenAiCompatibleRegistryEntry } from "../../shared.ts";

export const cloudgpuProvider = buildOpenAiCompatibleRegistryEntry({
  id: "cloudgpu",
  alias: "cgpu",
  baseUrl: "https://cloudgpu.app/v1/chat/completions",
  models: [
    { id: "deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash", supportsVision: false },
    { id: "deepseek-v4-pro", name: "DeepSeek V4 Pro", supportsVision: false },
    { id: "kimi-k3", name: "Kimi K3", supportsVision: false },
    { id: "kimi-k2.7-code", name: "Kimi K2.7 Code", supportsVision: false },
    { id: "glm-5.2", name: "GLM 5.2", supportsVision: false },
    { id: "minimax-m3", name: "MiniMax M3", supportsVision: false },
  ],
});
