import type { RegistryEntry, RegistryModel } from "../../shared.ts";
import { getAnthropicCompatHeaders } from "../../shared.ts";

// reasoning_effort values read from the upstream's 400 message for each model (2027-01-02).
// A level that a model does not accept is clamped to one that it does.
const TOKEN_PLAN_EFFORTS = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
const GLM_EFFORTS = ["low", "high", "max"];

/** The current chat models of the plan. The older ones come with a model import. */
export const QWEN_CLOUD_TOKEN_PLAN_MODELS: RegistryModel[] = [
  {
    id: "auto",
    name: "Auto (Alibaba picks the model)",
    supportsReasoning: true,
    toolCalling: true,
    supportedThinkingEfforts: TOKEN_PLAN_EFFORTS,
    // "auto" alone is the auto combo of OmniRoute.
    requiresProviderPrefix: true,
  },
  {
    // https://www.qwencloud.com/models/qwen4-max
    id: "qwen4-max",
    name: "Qwen4 Max",
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
    contextLength: 1_000_000,
    maxOutputTokens: 262_144,
    supportedThinkingEfforts: TOKEN_PLAN_EFFORTS,
  },
  {
    // Sold in both consoles, but missing from GET /models. https://www.qwencloud.com/models/qwen4-35b-a3b
    id: "qwen4-35b-a3b",
    name: "Qwen4 35B A3B",
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
    contextLength: 1_000_000,
    maxOutputTokens: 262_144,
    supportedThinkingEfforts: TOKEN_PLAN_EFFORTS,
  },
  {
    id: "qwen3.8-max",
    name: "Qwen3.8 Max",
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
    contextLength: 1_000_000,
    maxOutputTokens: 131_072,
    supportedThinkingEfforts: TOKEN_PLAN_EFFORTS,
  },
  {
    // https://www.qwencloud.com/models/qwen3.8-flash (#14232)
    id: "qwen3.8-flash",
    name: "Qwen3.8 Flash",
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
    contextLength: 1_000_000,
    maxOutputTokens: 131_072,
    supportedThinkingEfforts: TOKEN_PLAN_EFFORTS,
  },
  {
    // https://www.qwencloud.com/models/glm-5.4
    id: "glm-5.4",
    bareIdNeedsImport: true,
    name: "GLM 5.4",
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
    contextLength: 1_048_576,
    maxOutputTokens: 131_072,
    supportedThinkingEfforts: GLM_EFFORTS,
    alwaysReasons: true,
  },
  {
    // https://www.qwencloud.com/models/deepseek-v4.1-flash
    id: "deepseek-v4.1-flash-1214",
    bareIdNeedsImport: true,
    name: "DeepSeek V4.1 Flash (1214)",
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
    contextLength: 1_000_000,
    maxOutputTokens: 393_216,
    supportedThinkingEfforts: TOKEN_PLAN_EFFORTS,
  },
];

/** The former static lists of this provider and of bailian-coding-plan. */
const UNLISTED_MODELS: RegistryEntry["unlistedModels"] = [
  // Sent as qwen3.8-max (RETIRED_BY_PROVIDER in services/modelDeprecation.ts).
  { id: "qwen3.8-max-preview" },
  { id: "qwen3.7-max" },
  { id: "qwen3.7-plus" },
  { id: "qwen3.6-flash" },
  { id: "glm-5.2", supportedThinkingEfforts: TOKEN_PLAN_EFFORTS },
  // Refuses "none" and "minimal".
  { id: "deepseek-v4-pro", supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"] },
  { id: "deepseek-v4.1-flash" },
  { id: "deepseek-v4-flash-0731", supportedThinkingEfforts: TOKEN_PLAN_EFFORTS },
];

const TOKEN_PLAN_HOST = "https://token-plan.maas.qwencloudapi.com";

/**
 * The plan that the Qwen Cloud and the Alibaba Model Studio console both sell. One key works on this host and on
 * token-plan.ap-southeast-1.maas.aliyuncs.com, which resolve to the same server (checked with a
 * key over all three protocols on 2027-01-02).
 *
 * A request keeps the protocol of its client, unless the connection names one in
 * `providerSpecificData.targetFormat`. The region of the connection can replace the host: the plan
 * of the China site is on token-plan.maas.qianwenaiapi.com.
 * Docs: https://docs.qwencloud.com/token-plan/overview and
 * https://platform.qianwenai.com/docs/token-plan/overview
 */
export const qwen_cloud_token_planProvider: RegistryEntry = {
  id: "qwen-cloud-token-plan",
  alias: "qct",
  format: "openai",
  executor: "default",
  baseUrl: `${TOKEN_PLAN_HOST}/compatible-mode/v1/chat/completions`,
  modelsUrl: `${TOKEN_PLAN_HOST}/compatible-mode/v1/models`,
  authType: "apikey",
  authHeader: "bearer",
  models: QWEN_CLOUD_TOKEN_PLAN_MODELS,
  unlistedModels: UNLISTED_MODELS,
  // The live listing of the account lacks qwen4-35b-a3b, which still has to answer after an import.
  liveCatalogAuthoritative: false,
  followsClientProtocol: true,
  alternateFormats: [
    {
      format: "openai-responses",
      baseUrl: `${TOKEN_PLAN_HOST}/compatible-mode/v1/responses`,
      authHeader: "bearer",
      label: "Responses-compatible",
    },
    {
      format: "claude",
      baseUrl: `${TOKEN_PLAN_HOST}/apps/anthropic/v1/messages`,
      authHeader: "x-api-key",
      headers: getAnthropicCompatHeaders(),
      label: "Anthropic-compatible",
    },
  ],
};
