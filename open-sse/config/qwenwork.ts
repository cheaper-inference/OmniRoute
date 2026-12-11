export const QWENWORK_GATEWAY = "https://gateway.qwenwork.cn";
export const QWENWORK_CHAT_PATH = "/algo/api/v2/service/pro/sse/agent_chat_generation";
export const QWENWORK_MODELS = [
  { id: "flash", name: "Flash", contextLength: 131_072, requiresProviderPrefix: true },
  { id: "pro", name: "Pro", contextLength: 131_072, requiresProviderPrefix: true },
  {
    id: "qwen3.8-max-preview",
    name: "Qwen3.8-Max Preview",
    contextLength: 131_072,
    requiresProviderPrefix: true,
  },
];
