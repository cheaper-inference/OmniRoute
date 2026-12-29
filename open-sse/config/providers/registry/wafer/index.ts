import type { RegistryEntry } from "../../shared.ts";
import { getAnthropicCompatHeaders } from "../../shared.ts";

export const waferProvider: RegistryEntry = {
  id: "wafer",
  alias: "wafer",
  format: "claude",
  executor: "default",
  baseUrl: "https://pass.wafer.ai/v1/messages",
  // The ids Wafer serves change over time, so model sync reads the current ones from
  // /v1/models. The list below is the offline fallback.
  modelsUrl: "https://pass.wafer.ai/v1/models",
  authType: "apikey",
  authHeader: "bearer",
  headers: getAnthropicCompatHeaders(),
  models: [
    { id: "DeepSeek-V4-Pro", name: "DeepSeek V4 Pro" },
    { id: "Ergo", name: "Ergo" },
    { id: "GLM-5.2", name: "GLM 5.2" },
    { id: "GLM-5.3", name: "GLM 5.3" },
    { id: "GLM-5.4", name: "GLM 5.4" },
    { id: "Kimi-K3", name: "Kimi K3" },
    { id: "Qwen3.8-27B", name: "Qwen3.8 27B" },
    { id: "GLM-5.3-Flash", name: "GLM 5.3 Flash" },
    { id: "Kimi-K3.1-Pro", name: "Kimi K3.1 Pro" },
    { id: "Qwen4-35B-A3B", name: "Qwen4 35B A3B" },
    { id: "Kimi-K3.1-Pro-US", name: "Kimi K3.1 Pro US" },
    { id: "DeepSeek-V4.1-Flash", name: "DeepSeek V4.1 Flash" },
    { id: "DeepSeek-V4.1-Flash-1017", name: "DeepSeek V4.1 Flash 1017" },
    { id: "DeepSeek-V4.1-Flash-1214", name: "DeepSeek V4.1 Flash 1214" },
    { id: "DeepSeek-V4-Flash-0731-Fast", name: "DeepSeek V4 Flash 0731 Fast" },
  ],
};
