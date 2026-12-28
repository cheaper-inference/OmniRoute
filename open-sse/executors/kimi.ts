import {
  buildKimiCodeIdentityHeaders,
  getKimiCodeCliUserAgent,
  KIMI_CODING_ANTHROPIC_URL,
  KIMI_CODING_OPENAI_URL,
  KIMI_CODING_RESPONSES_URL,
} from "../config/providers/registry/kimi/coding/runtime.ts";
import { appendAnthropicBetaHeader } from "../config/anthropicHeaders.ts";
import {
  flattenOpenAIToolRootAnyOf,
  normalizeKimiToolSchemas,
} from "../services/toolSchemaSanitizer.ts";
import { FORMATS } from "../translator/formats.ts";
import { isKimiK31Model, mapK31EffortAlias } from "../utils/kimiK31.ts";
import { DefaultExecutor } from "./default.ts";
import { withKimiAccountSlot } from "./kimiAccountDispatch.ts";
import type { ExecuteInput, ProviderCredentials } from "./base.ts";
import { ensureToolMessageNames } from "./kimiToolNames.ts";

type JsonRecord = Record<string, unknown>;
type KimiProtocol = "openai" | "claude" | "responses";

const KIMI_CONTEXT_MANAGEMENT_BETA = "context-management-2025-06-27";

type KimiThinkingPolicy = {
  supportsThinking?: boolean;
  alwaysThinking?: boolean;
  supportedThinkingEfforts?: string[];
  defaultThinkingEffort?: string;
};

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function resolveKimiProtocol(
  credentials: ProviderCredentials | null | undefined,
  body?: unknown
): KimiProtocol {
  const targetFormat = credentials?.providerSpecificData?._omnirouteKimiTargetFormat;
  if (targetFormat === FORMATS.OPENAI) return "openai";
  if (targetFormat === FORMATS.CLAUDE) return "claude";
  if (targetFormat === FORMATS.OPENAI_RESPONSES) return "responses";

  const record = asRecord(body);
  if (
    record?.system !== undefined ||
    record?.output_config !== undefined ||
    record?.context_management !== undefined
  ) {
    return "claude";
  }
  return "openai";
}

function getThinkingPolicy(credentials: ProviderCredentials): KimiThinkingPolicy {
  return (asRecord(credentials.providerSpecificData?._omnirouteKimiThinking) ||
    {}) as KimiThinkingPolicy;
}

function normalizeEffort(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const effort = value.trim().toLowerCase();
  if (!effort) return null;
  if (effort === "none") return "off";
  if (effort === "auto") return "on";
  return effort;
}

function firstDefinedEffortValue(...values: unknown[]): unknown {
  for (const value of values) {
    if (value !== undefined) return value;
  }
  return undefined;
}

function normalizeK31Effort(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const effort = value.trim().toLowerCase();
  if (!effort) return value;
  return effort === "none" ? "off" : effort;
}

/** K3.1 keeps the first explicit effort literally; only disabled flags imply "off". */
function resolveK31RequestedEffort(
  body: JsonRecord,
  reasoning: JsonRecord | null,
  thinking: JsonRecord | null
): unknown {
  const requested = firstDefinedEffortValue(
    body.reasoning_effort,
    reasoning?.effort,
    thinking?.effort
  );
  if (requested !== undefined) return normalizeK31Effort(requested);
  if (body.enable_thinking === false || thinking?.type === "disabled") return "off";
  return undefined;
}

function resolveRequestedEffort(body: JsonRecord, modelId: string): unknown {
  const reasoning = asRecord(body.reasoning);
  const thinking = asRecord(body.thinking);
  if (isKimiK31Model(modelId)) return resolveK31RequestedEffort(body, reasoning, thinking);

  const direct = normalizeEffort(body.reasoning_effort);
  if (direct) return direct;
  const nested = normalizeEffort(reasoning?.effort);
  if (nested) return nested;
  if (thinking?.type === "disabled") return "off";
  if (thinking?.type === "enabled" || thinking?.type === "adaptive") {
    return normalizeEffort(thinking.effort) || "on";
  }
  return null;
}

function constrainEffort(effort: unknown, policy: KimiThinkingPolicy, modelId: string): unknown {
  if (typeof effort !== "string") return effort;
  if (isKimiK31Model(modelId)) {
    if (effort === "off") return effort;
    return mapK31EffortAlias(effort);
  }
  if (effort === "off" || effort === "on") return effort;
  const supported = policy.supportedThinkingEfforts;
  if (!Array.isArray(supported)) return effort;
  if (supported.includes(effort)) return effort;
  return policy.defaultThinkingEffort && supported.includes(policy.defaultThinkingEffort)
    ? policy.defaultThinkingEffort
    : "on";
}

function applyThinkingPolicyDefaults(
  requestedEffort: unknown,
  policy: KimiThinkingPolicy,
  modelId: string
): unknown {
  if (isKimiK31Model(modelId)) {
    if (requestedEffort === "off") return "off";
    return requestedEffort === undefined ? policy.defaultThinkingEffort || "max" : requestedEffort;
  }
  let effort = requestedEffort;
  if (!effort && policy.defaultThinkingEffort) effort = policy.defaultThinkingEffort;
  if (policy.alwaysThinking && effort === "off") {
    effort = policy.defaultThinkingEffort || "on";
  }
  if (policy.alwaysThinking && !effort) effort = policy.defaultThinkingEffort || "on";
  return effort ?? undefined;
}

function buildOpenAIThinking(
  effort: unknown,
  currentThinking: unknown,
  policy: KimiThinkingPolicy,
  modelId: string
): JsonRecord {
  const constrained = constrainEffort(effort, policy, modelId);
  const previousKeep = asRecord(currentThinking)?.keep;
  if (constrained === "off") {
    return { type: "disabled", ...(previousKeep !== undefined ? { keep: previousKeep } : {}) };
  }
  return {
    type: "enabled",
    ...(constrained !== "on" || isKimiK31Model(modelId) ? { effort: constrained } : {}),
    keep: previousKeep ?? "all",
  };
}

function normalizeExistingOpenAIThinking(value: unknown): JsonRecord | null {
  const thinking = asRecord(value);
  if (!thinking) return null;
  const type = thinking.type === "adaptive" ? "enabled" : thinking.type;
  return {
    ...thinking,
    ...(type ? { type } : {}),
    ...(type && type !== "disabled" && thinking.keep === undefined ? { keep: "all" } : {}),
  };
}

function applyOpenAIThinking(body: JsonRecord, policy: KimiThinkingPolicy, modelId: string): void {
  const requestedEffort = resolveRequestedEffort(body, modelId);
  delete body.reasoning_effort;
  delete body.reasoning;

  if (policy.supportsThinking === false) {
    delete body.thinking;
    return;
  }

  const effort = applyThinkingPolicyDefaults(requestedEffort, policy, modelId);
  if (effort !== undefined) {
    body.thinking = buildOpenAIThinking(effort, body.thinking, policy, modelId);
    return;
  }

  const thinking = normalizeExistingOpenAIThinking(body.thinking);
  if (thinking) body.thinking = thinking;
}

function hasAssistantToolCalls(message: JsonRecord): boolean {
  return Array.isArray(message.tool_calls) && message.tool_calls.length > 0;
}

function backfillKimiReasoningContent(body: JsonRecord): JsonRecord {
  const thinking = asRecord(body.thinking);
  if (thinking?.keep !== "all" || thinking.type === "disabled" || !Array.isArray(body.messages)) {
    return body;
  }

  let changed = false;
  const messages = body.messages.map((message) => {
    const record = asRecord(message);
    if (
      !record ||
      record.role !== "assistant" ||
      !hasAssistantToolCalls(record) ||
      Object.hasOwn(record, "reasoning_content")
    ) {
      return message;
    }
    changed = true;
    return { ...record, reasoning_content: "" };
  });
  return changed ? { ...body, messages } : body;
}

function normalizeOpenAIRequest(
  body: JsonRecord,
  stream: boolean,
  policy: KimiThinkingPolicy,
  modelId: string
): JsonRecord {
  let next: JsonRecord = { ...body };
  if (next.max_completion_tokens === undefined && next.max_tokens !== undefined) {
    next.max_completion_tokens = next.max_tokens;
  }
  delete next.max_tokens;

  applyOpenAIThinking(next, policy, modelId);
  if (Array.isArray(next.tools)) {
    next.tools = normalizeKimiToolSchemas(flattenOpenAIToolRootAnyOf(next.tools));
  }

  if (stream) {
    next.stream_options = {
      ...(asRecord(next.stream_options) || {}),
      include_usage: true,
    };
  }
  next = backfillKimiReasoningContent(next);
  return next;
}

/** Responses bodies keep their own shape; only reasoning.effort goes through the Kimi effort policy. */
function normalizeResponsesRequest(
  body: JsonRecord,
  policy: KimiThinkingPolicy,
  modelId: string
): JsonRecord {
  const next: JsonRecord = { ...body };
  const reasoning = asRecord(next.reasoning);
  if (reasoning?.effort !== undefined) {
    const effort = isKimiK31Model(modelId)
      ? normalizeK31Effort(reasoning.effort)
      : normalizeEffort(reasoning.effort);
    next.reasoning = { ...reasoning, effort: constrainEffort(effort, policy, modelId) };
  }
  return next;
}

function budgetToEffort(value: unknown): string | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  if (value <= 1024) return "low";
  if (value <= 10240) return "medium";
  return "high";
}

function removeClearThinkingEdit(body: JsonRecord): void {
  const contextManagement = asRecord(body.context_management);
  if (!contextManagement || !Array.isArray(contextManagement.edits)) return;
  const edits = contextManagement.edits.filter(
    (edit) => asRecord(edit)?.type !== "clear_thinking_20251015"
  );
  if (edits.length > 0) {
    body.context_management = { ...contextManagement, edits };
  } else {
    delete body.context_management;
    const betas = Array.isArray(body.betas)
      ? body.betas.filter((beta) => beta !== KIMI_CONTEXT_MANAGEMENT_BETA)
      : null;
    if (betas?.length) body.betas = betas;
    else if (betas) delete body.betas;
  }
}

function addClearThinkingKeep(body: JsonRecord): void {
  const contextManagement = asRecord(body.context_management) || {};
  const existingEdits = Array.isArray(contextManagement.edits) ? contextManagement.edits : [];
  body.context_management = {
    ...contextManagement,
    edits: [
      { type: "clear_thinking_20251015", keep: "all" },
      ...existingEdits.filter((edit) => asRecord(edit)?.type !== "clear_thinking_20251015"),
    ],
  };
  const betas = Array.isArray(body.betas) ? body.betas : [];
  body.betas = [
    ...betas.filter((beta) => beta !== KIMI_CONTEXT_MANAGEMENT_BETA),
    KIMI_CONTEXT_MANAGEMENT_BETA,
  ];
}

function backfillKimiAnthropicThinking(body: JsonRecord): void {
  if (!Array.isArray(body.messages)) return;
  body.messages = body.messages.map((message) => {
    const record = asRecord(message);
    if (record?.role !== "assistant" || !Array.isArray(record.content)) return message;
    const content = record.content;
    if (!content.some((block) => asRecord(block)?.type === "tool_use")) return message;
    if (
      content.some((block) => {
        const type = asRecord(block)?.type;
        return type === "thinking" || type === "redacted_thinking";
      })
    ) {
      return message;
    }
    return {
      ...record,
      content: [{ type: "thinking", thinking: "" }, ...content],
    };
  });
}

function firstNormalizedEffort(...values: unknown[]): string | null {
  for (const value of values) {
    const effort = normalizeEffort(value);
    if (effort) return effort;
  }
  return null;
}

/** K3.1 Anthropic-shape effort: explicit value first, then disabled flags, then budget. */
function resolveK31AnthropicEffort(
  body: JsonRecord,
  reasoning: JsonRecord | null,
  existingThinking: JsonRecord | null,
  outputConfig: JsonRecord | null
): unknown {
  const effort = normalizeK31Effort(
    firstDefinedEffortValue(
      body.reasoning_effort,
      reasoning?.effort,
      outputConfig?.effort,
      existingThinking?.effort
    )
  );
  if (effort !== undefined) return effort;
  if (body.enable_thinking === false || existingThinking?.type === "disabled") return "off";
  return budgetToEffort(existingThinking?.budget_tokens) ?? undefined;
}

function resolveAnthropicEffort(
  body: JsonRecord,
  existingThinking: JsonRecord | null,
  outputConfig: JsonRecord | null,
  policy: KimiThinkingPolicy,
  modelId: string
): unknown {
  const reasoning = asRecord(body.reasoning);
  if (isKimiK31Model(modelId)) {
    return applyThinkingPolicyDefaults(
      resolveK31AnthropicEffort(body, reasoning, existingThinking, outputConfig),
      policy,
      modelId
    );
  }

  let effort = firstNormalizedEffort(
    body.reasoning_effort,
    reasoning?.effort,
    outputConfig?.effort,
    existingThinking?.effort
  );
  if (!effort && existingThinking?.type === "disabled") effort = "off";
  if (!effort) effort = budgetToEffort(existingThinking?.budget_tokens);
  if (!effort && (existingThinking?.type === "enabled" || existingThinking?.type === "adaptive")) {
    effort = "on";
  }
  return applyThinkingPolicyDefaults(effort, policy, modelId);
}

function applyAnthropicEffort(
  body: JsonRecord,
  effort: unknown,
  outputConfig: JsonRecord | null,
  policy: KimiThinkingPolicy,
  modelId: string
): boolean {
  if (effort === undefined) return false;

  const constrained = constrainEffort(effort, policy, modelId);
  if (constrained === "off") {
    body.thinking = { type: "disabled" };
    delete body.output_config;
    removeClearThinkingEdit(body);
    return true;
  }

  body.thinking = { type: "enabled" };
  if (constrained === "on" && !isKimiK31Model(modelId)) {
    delete body.output_config;
  } else {
    body.output_config = { ...(outputConfig || {}), effort: constrained };
  }
  addClearThinkingKeep(body);
  backfillKimiAnthropicThinking(body);
  return true;
}

function normalizeExistingAnthropicThinking(
  body: JsonRecord,
  existingThinking: JsonRecord | null
): void {
  if (!existingThinking) return;

  const type = existingThinking.type === "adaptive" ? "enabled" : existingThinking.type;
  body.thinking = { ...(type ? { type } : {}) };
  if (type === "disabled") {
    delete body.output_config;
    removeClearThinkingEdit(body);
  } else if (type === "enabled") {
    addClearThinkingKeep(body);
    backfillKimiAnthropicThinking(body);
  }
}

function normalizeAnthropicRequest(
  body: JsonRecord,
  policy: KimiThinkingPolicy,
  modelId: string
): JsonRecord {
  const next: JsonRecord = { ...body };
  if (Array.isArray(next.tools)) next.tools = normalizeKimiToolSchemas(next.tools);
  const existingThinking = asRecord(next.thinking);
  const outputConfig = asRecord(next.output_config);
  const effort = resolveAnthropicEffort(next, existingThinking, outputConfig, policy, modelId);
  delete next.reasoning_effort;
  delete next.reasoning;

  if (policy.supportsThinking === false) {
    delete next.thinking;
    delete next.output_config;
    removeClearThinkingEdit(next);
    return next;
  }

  if (applyAnthropicEffort(next, effort, outputConfig, policy, modelId)) return next;
  normalizeExistingAnthropicThinking(next, existingThinking);
  return next;
}

function normalizeKimiCodingTemperature(body: JsonRecord, policy: KimiThinkingPolicy): void {
  if (body.temperature === undefined) return;
  if (policy.supportsThinking === false) return;
  if (asRecord(body.thinking)?.type === "disabled") return;
  if (body.temperature !== 1) {
    body.temperature = 1;
  }
}

/** Whether transformRequest will add the context-management beta to this body (it sets `betas`). */
function sendsContextManagementBeta(
  body: unknown,
  credentials: ProviderCredentials,
  modelId: string | null | undefined
): boolean {
  const record = asRecord(body);
  if (!record) return false;
  const { betas } = normalizeAnthropicRequest(
    record,
    getThinkingPolicy(credentials),
    modelId || ""
  );
  return Array.isArray(betas) && betas.includes(KIMI_CONTEXT_MANAGEMENT_BETA);
}

function deleteHeaders(headers: Record<string, string>, names: string[]): void {
  const blocked = new Set(names.map((name) => name.toLowerCase()));
  for (const name of Object.keys(headers)) {
    if (blocked.has(name.toLowerCase())) delete headers[name];
  }
}

export class KimiExecutor extends DefaultExecutor {
  /**
   * @executorRecovery native
   * @executorRecoveryReason Wire-slot admission wrapper only: every attempt, payload, and retry delegates unchanged to BaseExecutor.execute via super.execute(input).
   * @executorRecoveryTest tests/unit/kimi-account-queue.test.ts
   */
  async execute(input: ExecuteInput) {
    return withKimiAccountSlot(input, () => super.execute(input), this.provider);
  }

  constructor(provider = "kimi-coding") {
    super(provider);
  }

  buildUrl(
    model: string,
    stream: boolean,
    urlIndex = 0,
    credentials: ProviderCredentials | null = null
  ): string {
    void model;
    void stream;
    void urlIndex;
    const protocol = resolveKimiProtocol(credentials);
    if (protocol === "responses") return KIMI_CODING_RESPONSES_URL;
    return protocol === "claude" ? KIMI_CODING_ANTHROPIC_URL : KIMI_CODING_OPENAI_URL;
  }

  buildHeaders(
    credentials: ProviderCredentials,
    stream = true,
    clientHeaders?: Record<string, string> | null,
    model?: string | null,
    _health?: unknown,
    body?: unknown
  ): Record<string, string> {
    const headers = super.buildHeaders(credentials, stream, clientHeaders);
    const protocol = resolveKimiProtocol(credentials);
    const token = headers["x-api-key"] || credentials.apiKey || credentials.accessToken || "";

    if (protocol === "claude") {
      deleteHeaders(headers, ["authorization"]);
      headers["x-api-key"] = token;
      headers["Anthropic-Version"] = "2023-06-01";
      // The Kimi Code client sends this beta as a header; body.betas alone is not that header.
      if (sendsContextManagementBeta(body, credentials, model)) {
        appendAnthropicBetaHeader(headers, KIMI_CONTEXT_MANAGEMENT_BETA);
      }
    } else {
      deleteHeaders(headers, ["x-api-key", "anthropic-version", "anthropic-beta"]);
      headers.Authorization = `Bearer ${token}`;
    }

    if (credentials.accessToken && !credentials.apiKey) {
      Object.assign(headers, buildKimiCodeIdentityHeaders(credentials.providerSpecificData || {}), {
        "User-Agent": getKimiCodeCliUserAgent(),
      });
    }
    return headers;
  }

  transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ): unknown {
    const cleanedBody = super.transformRequest(model, body, stream, credentials);
    const record = asRecord(cleanedBody);
    if (!record) return cleanedBody;

    // ponytail: backfill missing tool message names before protocol normalization.
    // Kimi K3 rejects tool messages whose `name` field was stripped during
    // combo routing or format translation.
    const withNames = ensureToolMessageNames(record);

    const policy = getThinkingPolicy(credentials);
    const protocol = resolveKimiProtocol(credentials, withNames);
    if (protocol === "responses") {
      const responses = normalizeResponsesRequest(withNames, policy, model);
      return stream ? { ...responses, stream: true } : responses;
    }
    const normalized =
      protocol === "claude"
        ? normalizeAnthropicRequest(withNames, policy, model)
        : normalizeOpenAIRequest(withNames, stream, policy, model);
    if (isKimiK31Model(model)) delete normalized.enable_thinking;
    normalizeKimiCodingTemperature(normalized, policy);
    return stream ? { ...normalized, stream: true } : normalized;
  }
}

export default KimiExecutor;
