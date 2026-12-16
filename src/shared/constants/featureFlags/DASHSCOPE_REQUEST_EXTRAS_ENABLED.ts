import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "DASHSCOPE_REQUEST_EXTRAS_ENABLED",
  label: "DashScope: Cache Breakpoints, Tool Stream and Preserved Thinking",
  description:
    "For the alibaba, alibaba-cn, qwen-cloud and qwen-cloud-token-plan providers (qwen models), add what Qwen Code sends to DashScope: the X-DashScope-CacheControl header with ephemeral cache_control markers on the system message (and the latest message when streaming), tool_stream true for qwen4-max, qwen3.8-max, qwen3.8-flash and qwen3.7-plus when streaming with tools, and preserve_thinking true when reasoning is requested. Off by default: none of it is added and a client value is never overwritten. The enable_thinking field and the tool_choice drop under thinking are not behind this flag.",
  descriptionI18nKey: "featureFlags.definitions.DASHSCOPE_REQUEST_EXTRAS_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
