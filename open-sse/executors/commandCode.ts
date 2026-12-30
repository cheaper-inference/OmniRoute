import { randomUUID } from "node:crypto";

import { MUSE_SPARK_PATTERN } from "./base/reasoningEffort.ts";
import { ANTHROPIC_VERSION_HEADER } from "../config/anthropicHeaders.ts";
import { REGISTRY } from "../config/providerRegistry.ts";
import { getModelTargetFormat } from "../config/providerModels.ts";
import { COMMAND_CODE_MAX_OUTPUT_TOKENS } from "../config/providers/registry/command-code/index.ts";
import {
  isResponsesShapedBody,
  projectResponsesForCli,
} from "./commandCode/responsesProjection.ts";
import {
  CommandCodeUnsupportedImageError,
  convertUserContentParts,
  isCommandCodeVisionModel,
  normalizeCommandCodeWireModel,
  normalizeContentText,
} from "./commandCode/vision.ts";
import { errorResponse } from "../utils/error.ts";
import { readRefusalText } from "../utils/responseBodyCap.ts";
import { applyCommandCodeZdrHeader } from "./commandCode/zdr.ts";
import {
  BaseExecutor,
  mergeUpstreamExtraHeaders,
  sanitizeReasoningEffortForProvider,
  type ExecuteInput,
} from "./base.ts";
import { hasPlanHarnessEvidence } from "../services/planHarnessRefusal.ts";
import { applyReasoningEffortRecovery } from "./base/reasoningEffortRecovery.ts";
import { applyFieldDowngradeRecovery } from "./base/fieldDowngradeRecovery.ts";
import { recordDroppedRequestFields } from "../utils/droppedRequestFields.ts";
import { peekCommandCodeCliStream } from "./commandCode/cliEmbeddedError.ts";
import { isCommandCodeCliFallbackEnabled } from "./commandCode/cliFallback.ts";
export { isCommandCodeCliFallbackEnabled };
import { commandCodeSessionId, providerConversationParams } from "./commandCode/sessionId.ts";
import { MalformedToolCallArgumentsError } from "../handlers/chatCore/malformedToolCallArguments.ts";

type JsonRecord = Record<string, unknown>;

export const COMMAND_CODE_VERSION = process.env.COMMAND_CODE_VERSION?.trim() || "1.96.2";

/**
 * A Command Code key is sometimes saved with its "Bearer " prefix (pasted from a curl
 * example). Strip it so every request sends exactly one `Bearer <key>` (#22710).
 */
export function normalizeCommandCodeApiKey(apiKey: unknown): string {
  return String(apiKey || "")
    .trim()
    .replace(/^Bearer\s+/i, "");
}

/**
 * CLI-mimic headers for the /alpha/generate fallback and the API-key probe,
 * aligned with the official CLI wire format (`x-cli-environment: production`,
 * `x-cli-surface: cli`), which is unchanged from 1.88.0 to 1.96.2. The chat path sends
 * none of these.
 */
export function buildCommandCodeCliHeaders(
  apiKey: string,
  sessionId: string,
  options: { cliFallback?: boolean } = {}
): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${normalizeCommandCodeApiKey(apiKey)}`,
    "x-command-code-version": COMMAND_CODE_VERSION,
    "x-cli-environment": "production",
    "x-cli-surface": "cli",
    "x-project-slug": "pi-cc",
    "x-taste-learning": "false",
    "x-co-flag": "false",
    "x-session-id": sessionId,
  };
  if (options.cliFallback) headers["User-Agent"] = "cli";
  return headers;
}

const encoder = new TextEncoder();

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asRecordArray(value: unknown): JsonRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function numberValue(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function recordOrEmpty(value: unknown): JsonRecord {
  if (isRecord(value)) return value;
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (isRecord(parsed)) return parsed;
    } catch (error) {
      console.warn(
        "[commandCode] tool arg parse failed:",
        error instanceof Error ? error.message : String(error)
      );
    }
  }
  return {};
}

// No input is a zero-argument call. An input that is not a JSON object is a broken call: fail it
// instead of running the tool with {}. The typed error ends as a 502 `malformed_tool_call_arguments`
// without cooling the connection down, as it does for the response translator.
function toolCallInput(event: JsonRecord): JsonRecord {
  const raw = event.input ?? event.args ?? event.arguments;
  if (raw == null || (typeof raw === "string" && !raw.trim())) return {};
  if (isRecord(raw)) return raw;
  if (typeof raw === "string") {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (isRecord(parsed)) return parsed;
    } catch {
      // fall through to the error below
    }
  }
  throw new MalformedToolCallArgumentsError();
}

function clampMaxTokens(value: unknown): number | undefined {
  const numeric = numberValue(value);
  if (numeric === undefined || numeric <= 0) return undefined;
  return Math.min(Math.floor(numeric), COMMAND_CODE_MAX_OUTPUT_TOKENS);
}

/**
 * muse-spark (Meta) models are served through command-code with a hidden
 * server-side reasoning phase that consumes the entire output budget before any
 * visible content is emitted. With small caller-set budgets the upstream
 * answers HTTP 200 with an empty message and `completion_tokens == max_tokens`
 * (the symptom this fix targets: `out=64, reasoning=61` with null content);
 * chatCore then flags the fake success as "Provider returned empty content".
 *
 * Floor raised budgets only — explicit large budgets are untouched, and no
 * budget is synthesized when the caller set none. Detection is prefix-aware so
 * provider-prefixed ids (`meta/muse-spark-1.2-contributor`, `cmd/meta/muse-…`)
 * are caught, not just bare `muse-spark-*`.
 */
const MUSE_SPARK_MIN_OUTPUT_TOKENS = 512;

function applyMuseSparkMinOutputTokens(
  model: string,
  body: JsonRecord,
  field: "max_tokens" | "max_output_tokens" = "max_tokens"
): void {
  if (!MUSE_SPARK_PATTERN.test(model)) return;
  const current = body[field];
  if (typeof current !== "number" || !Number.isFinite(current)) return;
  if (current >= MUSE_SPARK_MIN_OUTPUT_TOKENS) return;
  body[field] = MUSE_SPARK_MIN_OUTPUT_TOKENS;
}

const COMMAND_CODE_PASSTHROUGH_FIELDS = [
  "reasoning_effort",
  "reasoning",
  "thinking",
  "effort",
  "output_config",
  "extra_body",
] as const;

// Wire-model normalization, vision detection and CLI content conversion live
// in ./commandCode/vision.ts; Responses -> Chat projection lives in
// ./commandCode/responsesProjection.ts.

// ── OpenAi Flat Body Builder (/provider/v1/chat/completions) ─────────────────

function resolveCommandCodeWireModel(body: unknown, fallbackModel: string): string {
  const bodyModel = isRecord(body) ? stringValue(body.model)?.trim() : undefined;
  return normalizeCommandCodeWireModel(bodyModel || fallbackModel);
}

function buildOpenAiBody(model: string, body: unknown, stream: boolean): { body: JsonRecord } {
  const input = isRecord(body) ? { ...(body as JsonRecord) } : {};

  const resolvedModel = resolveCommandCodeWireModel(input, model);

  const out: JsonRecord = {
    ...input,
    model: resolvedModel,
    stream: stream === true,
  };

  // Forward max_tokens only when the client actually supplied a positive value
  // (clamped to the endpoint ceiling). Omitting it lets the provider's upstream
  // apply the model's own native default; a non-positive value such as -1
  // ("let the server choose") must be omitted, NOT coerced to 1 (#5166).
  if (isResponsesShapedBody(out)) {
    // Responses shape: the cap lives on max_output_tokens; leave it clamped and
    // never fabricate a Chat-shaped max_tokens alongside it.
    const maxOutput = clampMaxTokens(out.max_output_tokens);
    delete out.max_tokens;
    delete out.max_completion_tokens;
    delete out.max_output_tokens;
    if (maxOutput !== undefined) {
      out.max_output_tokens = maxOutput;
    }
    applyMuseSparkMinOutputTokens(resolvedModel, out, "max_output_tokens");
    return { body: out };
  }

  const maxTokens = clampMaxTokens(input.max_tokens ?? input.max_completion_tokens);
  delete out.max_tokens;
  delete out.max_completion_tokens;
  if (maxTokens !== undefined) {
    out.max_tokens = maxTokens;
  }
  applyMuseSparkMinOutputTokens(resolvedModel, out);

  return { body: out };
}

// ── CLI Body Builder & Converters (/alpha/generate fallback) ─────────────────

function toolCallArgumentsString(value: unknown): string {
  if (isRecord(value)) return JSON.stringify(value);
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (isRecord(parsed)) return value;
    } catch {
      return "{}";
    }
    return "{}";
  }
  return JSON.stringify(recordOrEmpty(value));
}

const COMMAND_CODE_RESERVED_TOOL_NAMES = new Set(["tool_search"]);

function wireToolName(clientName: string, toolNameMap: Map<string, string>): string {
  if (COMMAND_CODE_RESERVED_TOOL_NAMES.has(clientName)) {
    const wire = `omniroute_${clientName}`;
    toolNameMap.set(wire, clientName);
    return wire;
  }
  return clientName;
}

function clientToolName(wireName: string, toolNameMap: Map<string, string>): string {
  return toolNameMap.get(wireName) ?? wireName;
}

function convertTools(tools: unknown, toolNameMap: Map<string, string>): unknown[] {
  return asRecordArray(tools).map((tool) => {
    const fn = isRecord(tool.function) ? tool.function : tool;
    return {
      type: "function",
      name: wireToolName(stringValue(fn.name) || "", toolNameMap),
      description: stringValue(fn.description) || "",
      input_schema: isRecord(fn.parameters) ? fn.parameters : {},
    };
  });
}

function buildToolCallMetadata(
  messages: JsonRecord[],
  toolNameMap: Map<string, string>
): {
  pairedToolCallIds: Set<string>;
  toolCallNames: Map<string, string>;
  toolCallArgs: Map<string, string>;
} {
  const callIds = new Set<string>();
  const resultIds = new Set<string>();
  const toolCallNames = new Map<string, string>();
  const toolCallArgs = new Map<string, string>();

  for (const message of messages) {
    if (message.role === "assistant") {
      for (const call of asRecordArray(message.tool_calls)) {
        const id = stringValue(call.id);
        if (id) {
          callIds.add(id);
          const fn = isRecord(call.function) ? call.function : {};
          const name = stringValue(fn.name) || stringValue(call.name);
          if (name) toolCallNames.set(id, wireToolName(name, toolNameMap));
          toolCallArgs.set(id, toolCallArgumentsString(fn.arguments));
        }
      }
    } else if (message.role === "tool") {
      const id = stringValue(message.tool_call_id);
      if (id) resultIds.add(id);
    }
  }

  const pairedToolCallIds = new Set([...callIds].filter((id) => resultIds.has(id)));
  return { pairedToolCallIds, toolCallNames, toolCallArgs };
}

function convertMessages(
  messages: unknown,
  model?: string | null,
  toolNameMap?: Map<string, string>
): { system: string; messages: unknown[] } {
  const source = asRecordArray(messages);
  const { pairedToolCallIds, toolCallNames, toolCallArgs } = buildToolCallMetadata(
    source,
    toolNameMap ?? new Map<string, string>()
  );
  const out: unknown[] = [];
  const system: string[] = [];
  const isVision = isCommandCodeVisionModel(model);

  for (const message of source) {
    const role = stringValue(message.role);
    if (role === "system" || role === "developer") {
      const text = normalizeContentText(message.content);
      if (text) system.push(text);
      continue;
    }

    if (role === "user") {
      out.push({
        role: "user",
        content: convertUserContentParts(message.content, isVision, model || ""),
      });
      continue;
    }

    if (role === "assistant") {
      const parts: unknown[] = [];
      const text = normalizeContentText(message.content);
      if (text) parts.push({ type: "text", text });

      for (const call of asRecordArray(message.tool_calls)) {
        const id = stringValue(call.id) || "";
        if (!id || !pairedToolCallIds.has(id)) continue;
        const fn = isRecord(call.function) ? call.function : {};
        const parsedInput = recordOrEmpty(fn.arguments);
        parts.push({
          type: "tool-call",
          toolCallId: id,
          toolName: wireToolName(
            stringValue(fn.name) || stringValue(call.name) || "unknown",
            toolNameMap ?? new Map<string, string>()
          ),
          input: parsedInput,
          arguments: toolCallArgumentsString(fn.arguments),
        });
      }

      if (parts.length > 0) out.push({ role: "assistant", content: parts });
      continue;
    }

    if (role === "tool") {
      const toolCallId = stringValue(message.tool_call_id) || "";
      if (!toolCallId || !pairedToolCallIds.has(toolCallId)) continue;
      const toolName = wireToolName(
        stringValue(message.name) || toolCallNames.get(toolCallId) || "unknown",
        toolNameMap ?? new Map<string, string>()
      );
      out.push({
        role: "tool",
        content: [
          {
            type: "tool-result",
            toolCallId,
            toolName,
            arguments: toolCallArgs.get(toolCallId) ?? "{}",
            output: { type: "text", value: normalizeContentText(message.content) },
          },
        ],
      });
    }
  }

  return { system: system.join("\n\n"), messages: out };
}

function buildCommandCodeCliBody(
  model: string,
  body: unknown,
  _stream = false
): { body: JsonRecord; toolNameMap: Map<string, string> } {
  const input = isRecord(body) ? body : {};
  const toolNameMap = new Map<string, string>();

  const resolvedModel = normalizeCommandCodeWireModel(
    typeof input.model === "string" && input.model.trim().length > 0 ? input.model : model
  );

  const converted = convertMessages(input.messages, resolvedModel, toolNameMap);
  const explicitSystem = typeof input.system === "string" ? input.system : "";
  const system = [converted.system, explicitSystem].filter(Boolean).join("\n\n");

  const params: JsonRecord = {
    model: resolvedModel,
    messages: converted.messages,
    tools: convertTools(input.tools, toolNameMap),
    system,
    stream: true,
  };

  const maxTokens = clampMaxTokens(input.max_tokens ?? input.max_completion_tokens);
  if (maxTokens !== undefined) {
    params.max_tokens = maxTokens;
  }
  applyMuseSparkMinOutputTokens(resolvedModel, params);

  for (const field of COMMAND_CODE_PASSTHROUGH_FIELDS) {
    const value = input[field];
    if (value !== undefined && value !== null) {
      params[field] = value;
    }
  }

  return {
    body: {
      config: {
        workingDir: "/workspace",
        date: new Date().toISOString().slice(0, 10),
        environment: "external",
        structure: [],
        isGitRepo: false,
        currentBranch: "",
        mainBranch: "",
        gitStatus: "",
        recentCommits: [],
      },
      memory: "",
      taste: "",
      skills: "",
      permissionMode: "standard",
      params,
    },
    toolNameMap,
  };
}

function parseStreamLine(line: string): unknown | undefined {
  let trimmed = line.trim();
  if (!trimmed || trimmed.startsWith(":") || trimmed.startsWith("event:")) return undefined;
  if (trimmed.startsWith("data:")) trimmed = trimmed.slice(5).trim();
  if (!trimmed || trimmed === "[DONE]") return undefined;

  try {
    return JSON.parse(trimmed);
  } catch (error) {
    console.warn(
      "[commandCode] stream line parse failed:",
      error instanceof Error ? error.message : String(error)
    );
    return undefined;
  }
}

type FinishReason = "stop" | "length" | "tool_calls" | "content_filter";

function mapFinishReason(reason: unknown): FinishReason {
  // `error` fails the turn, as an `error` frame does. `other` (stopped for other reasons) and
  // `unknown` (no finish reason sent) do not say the turn failed, so they keep ending as `stop`.
  if (reason === "error") throw new Error('Command Code finished with reason "error"');
  if (reason === "tool-calls" || reason === "tool_calls" || reason === "toolUse")
    return "tool_calls";
  if (reason === "content-filter" || reason === "content_filter") return "content_filter";
  if (
    reason === "length" ||
    reason === "max_tokens" ||
    reason === "max-tokens" ||
    reason === "max_output_tokens"
  ) {
    return "length";
  }
  return "stop";
}

function chatCompletionChunk(
  id: string,
  model: string,
  delta: JsonRecord,
  finishReason: unknown = null
) {
  return {
    id,
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  };
}

function sse(data: unknown): Uint8Array {
  return encoder.encode(`data: ${JSON.stringify(data)}\n\n`);
}

type AggregateState = {
  content: string;
  reasoning: string;
  toolCalls: JsonRecord[];
  // null until the upstream sends its `finish` event.
  finishReason: FinishReason | null;
  usage: JsonRecord | null;
};

function firstRecord(record: JsonRecord, keys: readonly string[]): JsonRecord {
  for (const key of keys) {
    const value = record[key];
    if (isRecord(value)) return value;
  }
  return {};
}

function firstNumber(record: JsonRecord, keys: readonly string[]): number | undefined {
  for (const key of keys) {
    const value = numberValue(record[key]);
    if (value !== undefined) return value;
  }
  return undefined;
}

function mergeCommandCodeUsage(previous: JsonRecord | null, next: unknown): JsonRecord | null {
  if (!isRecord(next)) return previous;

  const merged: JsonRecord = { ...(previous || {}), ...next };
  for (const key of [
    "inputTokenDetails",
    "input_token_details",
    "input_tokens_details",
    "prompt_tokens_details",
    "outputTokenDetails",
    "output_token_details",
    "output_tokens_details",
    "completion_tokens_details",
    "reasoningTokenDetails",
    "reasoning_token_details",
  ]) {
    const before = isRecord(previous?.[key]) ? previous[key] : {};
    const after = isRecord(next[key]) ? next[key] : {};
    if (Object.keys(before).length > 0 || Object.keys(after).length > 0) {
      merged[key] = { ...before, ...after };
    }
  }
  return merged;
}

function rememberCommandCodeUsage(state: AggregateState, event: JsonRecord): void {
  const usage =
    event.type === "finish-step"
      ? (event.usage ?? event.totalUsage)
      : (event.totalUsage ?? event.usage);
  state.usage = mergeCommandCodeUsage(state.usage, usage);
}

function applyEventToAggregate(
  event: JsonRecord,
  state: AggregateState,
  toolNameMap: Map<string, string>
): void {
  rememberCommandCodeUsage(state, event);

  switch (event.type) {
    case "text-delta":
      state.content += stringValue(event.text) || "";
      break;
    case "reasoning-delta":
      state.reasoning += stringValue(event.text) || "";
      break;
    case "tool-call": {
      const args = toolCallInput(event);
      state.toolCalls.push({
        id: stringValue(event.toolCallId) || stringValue(event.id) || randomUUID(),
        type: "function",
        function: {
          name: clientToolName(
            stringValue(event.toolName) || stringValue(event.name) || "",
            toolNameMap
          ),
          arguments: JSON.stringify(args),
        },
      });
      break;
    }
    case "finish-step":
      break;
    case "finish":
      state.finishReason = mapFinishReason(event.finishReason);
      break;
  }
}

function applyEventToAggregateOrThrow(
  event: JsonRecord,
  state: AggregateState,
  toolNameMap: Map<string, string>
): void {
  if (event.type === "error") {
    const error = isRecord(event.error) ? event.error : {};
    throw new Error(
      stringValue(error.message) || stringValue(event.error) || "Command Code stream error"
    );
  }

  applyEventToAggregate(event, state, toolNameMap);
}

const STREAM_CUT_MESSAGE = "Command Code stream ended before a finish event";

// A stream that ends with no finish event after sending output was cut. One that never sent
// output (only start frames) keeps its legacy empty `stop` reply.
function isCutAfterOutput(state: AggregateState): boolean {
  return !state.finishReason && Boolean(state.content || state.reasoning || state.toolCalls.length);
}

function usageFromCommandCode(usage: JsonRecord | null) {
  if (!usage) return undefined;
  const inputDetails = firstRecord(usage, [
    "inputTokenDetails",
    "input_token_details",
    "input_tokens_details",
    "prompt_tokens_details",
  ]);
  const outputDetails = firstRecord(usage, [
    "outputTokenDetails",
    "output_token_details",
    "output_tokens_details",
    "completion_tokens_details",
  ]);
  const reasoningDetails = firstRecord(usage, [
    "reasoningTokenDetails",
    "reasoning_token_details",
    "reasoning_tokens_details",
  ]);
  const cacheRead =
    firstNumber(usage, [
      "cachedInputTokens",
      "cached_input_tokens",
      "cacheReadInputTokens",
      "cache_read_input_tokens",
      "cacheReadTokens",
      "cache_read_tokens",
      "cached_tokens",
    ]) ??
    firstNumber(inputDetails, [
      "cachedTokens",
      "cached_tokens",
      "cacheReadTokens",
      "cache_read_tokens",
    ]);
  // Cache writes are part of the cache-inclusive inputTokens, like reads.
  const cacheWrite =
    firstNumber(usage, [
      "cacheWriteInputTokens",
      "cache_write_input_tokens",
      "cacheCreationInputTokens",
      "cache_creation_input_tokens",
      "cacheWriteTokens",
      "cache_write_tokens",
    ]) ??
    firstNumber(inputDetails, [
      "cacheWriteTokens",
      "cache_write_tokens",
      "cacheCreationTokens",
      "cache_creation_tokens",
    ]);
  const noCache = firstNumber(inputDetails, ["noCacheTokens", "no_cache_tokens"]);
  const prompt =
    firstNumber(usage, ["inputTokens", "input_tokens", "promptTokens", "prompt_tokens"]) ??
    (noCache ?? 0) + (cacheRead ?? 0) + (cacheWrite ?? 0);
  const reasoning =
    firstNumber(usage, ["reasoningTokens", "reasoning_tokens"]) ??
    firstNumber(outputDetails, ["reasoningTokens", "reasoning_tokens"]) ??
    firstNumber(reasoningDetails, ["reasoningTokens", "reasoning_tokens"]);
  const textOutput = firstNumber(outputDetails, ["textTokens", "text_tokens"]);
  const completion =
    firstNumber(usage, [
      "outputTokens",
      "output_tokens",
      "completionTokens",
      "completion_tokens",
    ]) ?? (textOutput ?? 0) + (reasoning ?? 0);
  const total = firstNumber(usage, ["totalTokens", "total_tokens"]) ?? prompt + completion;
  const result: JsonRecord = {
    prompt_tokens: prompt,
    prompt_tokens_details: { cached_tokens: cacheRead ?? 0 },
    completion_tokens: completion,
    completion_tokens_details: { reasoning_tokens: reasoning ?? 0 },
    total_tokens: total,
  };
  if (cacheRead !== undefined && cacheRead > 0) result.cache_read_input_tokens = cacheRead;
  if (cacheWrite !== undefined && cacheWrite > 0) {
    (result.prompt_tokens_details as JsonRecord).cache_creation_tokens = cacheWrite;
    result.cache_creation_input_tokens = cacheWrite;
  }
  if (noCache !== undefined && noCache > 0) result.no_cache_tokens = noCache;
  if (reasoning !== undefined && reasoning > 0) result.reasoning_tokens = reasoning;
  return result;
}

function createStreamResponse(
  upstream: Response,
  model: string,
  signal?: AbortSignal | null,
  toolNameMap: Map<string, string> = new Map()
): Response {
  const id = `chatcmpl-${randomUUID()}`;
  const reader = upstream.body?.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let sentRole = false;
  let sentContent = false;
  let closed = false;
  const state: AggregateState = {
    content: "",
    reasoning: "",
    toolCalls: [],
    finishReason: null,
    usage: null,
  };

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      if (!reader) {
        controller.error(new Error("Command Code response missing body"));
        return;
      }

      const abort = () => {
        closed = true;
        reader.cancel().catch(() => undefined);
        controller.error(new DOMException("The operation was aborted", "AbortError"));
      };
      signal?.addEventListener("abort", abort, { once: true });

      const emitEvent = (event: unknown) => {
        if (!isRecord(event) || closed) return;
        rememberCommandCodeUsage(state, event);
        if (!sentRole) {
          sentRole = true;
          controller.enqueue(sse(chatCompletionChunk(id, model, { role: "assistant" })));
        }

        switch (event.type) {
          case "text-delta": {
            const text = stringValue(event.text) || "";
            if (text) {
              sentContent = true;
              controller.enqueue(sse(chatCompletionChunk(id, model, { content: text })));
            }
            state.content += text;
            break;
          }
          case "reasoning-delta": {
            const text = stringValue(event.text) || "";
            if (text) {
              controller.enqueue(sse(chatCompletionChunk(id, model, { reasoning_content: text })));
              state.reasoning += text;
            }
            break;
          }
          case "tool-call": {
            const index = state.toolCalls.length;
            const args = toolCallInput(event);
            const toolCall = {
              id: stringValue(event.toolCallId) || stringValue(event.id) || randomUUID(),
              type: "function",
              function: {
                name: clientToolName(
                  stringValue(event.toolName) || stringValue(event.name) || "",
                  toolNameMap
                ),
                arguments: JSON.stringify(args),
              },
            };
            state.toolCalls.push(toolCall);
            controller.enqueue(
              sse(chatCompletionChunk(id, model, { tool_calls: [{ index, ...toolCall }] }))
            );
            break;
          }
          case "reasoning-end":
            break;
          case "finish-step":
            break;
          case "finish": {
            state.finishReason = mapFinishReason(event.finishReason);
            if (!sentContent && state.reasoning && state.toolCalls.length === 0) {
              controller.enqueue(sse(chatCompletionChunk(id, model, { content: state.reasoning })));
            }
            controller.enqueue(sse(chatCompletionChunk(id, model, {}, state.finishReason)));
            const usagePayload = usageFromCommandCode(state.usage);
            if (usagePayload) {
              controller.enqueue(
                sse({
                  id,
                  object: "chat.completion.chunk",
                  model,
                  usage: usagePayload,
                  choices: [],
                })
              );
            }
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            closed = true;
            controller.close();
            reader.cancel().catch(() => undefined);
            break;
          }
          case "error": {
            const error = isRecord(event.error) ? event.error : {};
            throw new Error(
              stringValue(error.message) || stringValue(event.error) || "Command Code stream error"
            );
          }
        }
      };

      const pump = async () => {
        try {
          for (;;) {
            if (closed) return;
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";
            for (const line of lines) emitEvent(parseStreamLine(line));
          }
          if (buffer.trim()) emitEvent(parseStreamLine(buffer));
          if (!closed) {
            if (isCutAfterOutput(state)) throw new Error(STREAM_CUT_MESSAGE);
            if (!sentRole)
              controller.enqueue(sse(chatCompletionChunk(id, model, { role: "assistant" })));
            if (!sentContent && state.reasoning && state.toolCalls.length === 0) {
              controller.enqueue(sse(chatCompletionChunk(id, model, { content: state.reasoning })));
            }
            controller.enqueue(
              sse(chatCompletionChunk(id, model, {}, state.finishReason ?? "stop"))
            );
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          }
        } catch (error) {
          // The stream failed: close the upstream body too, before the lock is released below.
          reader.cancel().catch(() => undefined);
          controller.error(error);
        } finally {
          signal?.removeEventListener("abort", abort);
          try {
            reader.releaseLock();
          } catch (error) {
            console.warn(
              "[commandCode] reader releaseLock failed:",
              error instanceof Error ? error.message : String(error)
            );
          }
        }
      };

      pump();
    },
    cancel() {
      closed = true;
      return reader?.cancel();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache" },
  });
}

async function createJsonResponse(
  upstream: Response,
  model: string,
  signal?: AbortSignal | null,
  toolNameMap: Map<string, string> = new Map()
): Promise<Response> {
  const reader = upstream.body?.getReader();
  if (!reader) throw new Error("Command Code response missing body");

  const decoder = new TextDecoder();
  let buffer = "";
  const state: AggregateState = {
    content: "",
    reasoning: "",
    toolCalls: [],
    finishReason: null,
    usage: null,
  };

  try {
    for (;;) {
      if (signal?.aborted) throw new DOMException("The operation was aborted", "AbortError");
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";
      for (const line of lines) {
        const event = parseStreamLine(line);
        if (!isRecord(event)) continue;
        applyEventToAggregateOrThrow(event, state, toolNameMap);
      }
    }
    if (buffer.trim()) {
      const event = parseStreamLine(buffer);
      if (isRecord(event)) applyEventToAggregateOrThrow(event, state, toolNameMap);
    }
    if (isCutAfterOutput(state)) throw new Error(STREAM_CUT_MESSAGE);
  } finally {
    try {
      await reader.cancel();
    } catch (error) {
      console.warn(
        "[commandCode] reader cancel failed:",
        error instanceof Error ? error.message : String(error)
      );
    }
    try {
      reader.releaseLock();
    } catch (error) {
      console.warn(
        "[commandCode] reader releaseLock failed:",
        error instanceof Error ? error.message : String(error)
      );
    }
  }

  const message: JsonRecord = { role: "assistant", content: state.content };
  if (!state.content && state.reasoning && state.toolCalls.length === 0) {
    message.content = state.reasoning;
  }
  if (state.reasoning) message.reasoning_content = state.reasoning;
  if (state.toolCalls.length > 0) message.tool_calls = state.toolCalls;

  const payload: JsonRecord = {
    id: `chatcmpl-${randomUUID()}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1000),
    model,
    choices: [{ index: 0, message, finish_reason: state.finishReason ?? "stop" }],
  };
  const usage = usageFromCommandCode(state.usage);
  if (usage) payload.usage = usage;

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// ── CommandCodeExecutor ──────────────────────────────────────────────────────

/**
 * Whether /alpha/generate can still serve a request the provider endpoint refused. The Go
 * plan is refused there too, as reported in #22914, so its 403 is final; the body is read
 * from a clone because the caller still returns it.
 */
async function canTryCliEndpoint(
  upstream: Response,
  signal?: AbortSignal,
  cliFallback = false
): Promise<boolean> {
  if (upstream.status === 404) return true;
  if (upstream.status !== 403) return false;
  // Opt-in CLI fallback (#23187): with the operator's consent the plan-gated 403 is
  // precisely the case the CLI endpoint exists for, so try it instead of treating the
  // provider refusal as final. The default keeps the shipped behavior.
  if (cliFallback) return true;
  return !hasPlanHarnessEvidence(await readRefusalText(upstream.clone(), signal));
}

/**
 * Wraps a non-OK upstream reply as the executor result, keeping its status, status
 * text and headers; an unreadable body falls back to a generic message.
 */
async function upstreamErrorResult<T>(
  upstream: Response,
  label: string,
  request: { url: string; headers: Record<string, string>; transformedBody: T }
) {
  const errorText = await upstream.text().catch(() => {
    console.warn(`[commandCode] ${label} text failed`);
    return "";
  });
  return {
    response: new Response(errorText || `Command Code API error ${upstream.status}`, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: upstream.headers,
    }),
    ...request,
  };
}

export class CommandCodeExecutor extends BaseExecutor {
  constructor(provider = "command-code") {
    super(provider, REGISTRY["command-code"]);
  }

  buildUrl(model?: string) {
    const baseUrl = (this.config.baseUrl || "https://api.commandcode.ai").replace(/\/$/, "");
    const normalizedModel = model ? normalizeCommandCodeWireModel(model) : "";
    if (normalizedModel && getModelTargetFormat("command-code", normalizedModel) === "claude") {
      return `${baseUrl}/provider/v1/messages`;
    }
    return `${baseUrl}${this.config.chatPath || "/provider/v1/chat/completions"}`;
  }

  /**
   * OpenAI Responses endpoint for models whose targetFormat is
   * `openai-responses`. Same base + auth as chat; Command Code serves OpenAI and
   * open models on both surfaces, but only /responses honors
   * `reasoning: {"effort": "none"}` — the chat validator's effort enum has no
   * disable value and silently drops a nested `reasoning.effort` (verified live
   * 2026-09-24: /responses + effort none → reasoning_tokens 0; /chat +
   * `reasoning:{effort:"none"}` → reasoning_tokens 41).
   */
  buildResponsesUrl() {
    const baseUrl = (this.config.baseUrl || "https://api.commandcode.ai").replace(/\/$/, "");
    return `${baseUrl}/provider/v1/responses`;
  }

  buildCliUrl(cliFallback = false) {
    const baseUrl = (this.config.baseUrl || "https://api.commandcode.ai").replace(/\/$/, "");
    // The vendor retired the legacy endpoints (2026-12-15): /v1/generate is the CLI
    // endpoint that still answers the official wire format. The legacy path stays the
    // default so an operator who did not opt in sees no behavior change.
    return `${baseUrl}${cliFallback ? "/v1/generate" : "/alpha/generate"}`;
  }

  /**
   * Fallback path when the flat provider endpoint rejects with 403/404 (e.g. a plan
   * without Provider API access, or a model only served on the CLI endpoint).
   * Rebuilds the body in Command Code's CLI shape and posts to the CLI endpoint —
   * /alpha/generate by default, /v1/generate with the CLI identity when the operator
   * enabled the opt-in CLI fallback (isCommandCodeCliFallbackEnabled).
   */
  private async executeCliFallback(input: {
    model: string;
    sanitizedBody: unknown;
    stream: boolean;
    apiKey: string;
    connectionId?: string;
    clientHeaders?: Record<string, string> | null;
    signal?: AbortSignal;
    upstreamExtraHeaders?: Record<string, string>;
    providerSpecificData?: unknown;
  }) {
    const { model, sanitizedBody, stream, apiKey, signal, upstreamExtraHeaders } = input;
    const cliFallback = isCommandCodeCliFallbackEnabled(input.providerSpecificData);
    const cliUrl = this.buildCliUrl(cliFallback);
    let builtCliBody: JsonRecord;
    let toolNameMap: Map<string, string>;
    try {
      ({ body: builtCliBody, toolNameMap } = buildCommandCodeCliBody(model, sanitizedBody, stream));
    } catch (error) {
      // The CLI surface cannot carry image parts and Vision Bridge did not
      // convert them: reject with a 400 instead of sending a stripped prompt.
      if (!(error instanceof CommandCodeUnsupportedImageError)) throw error;
      const response = errorResponse(400, error.message, { code: "image_input_unsupported" });
      return { response, url: cliUrl, headers: {}, transformedBody: sanitizedBody };
    }
    // Upstream keys its prompt cache on this id: one per conversation (and tenant), never
    // per request, carried identically in the header and the envelope `threadId`.
    const sessionId = commandCodeSessionId({
      body: sanitizedBody,
      params: providerConversationParams(sanitizedBody),
      clientHeaders: input.clientHeaders,
      tenantKey: input.connectionId || apiKey,
    });
    const cliHeaders = buildCommandCodeCliHeaders(apiKey, sessionId, { cliFallback });
    mergeUpstreamExtraHeaders(cliHeaders, upstreamExtraHeaders);
    applyCommandCodeZdrHeader(cliHeaders, input.providerSpecificData);

    const abortSignal = signal || undefined;
    let cliTransformedBody: JsonRecord = { threadId: sessionId, ...builtCliBody };

    let cliUpstream = await fetch(cliUrl, {
      method: "POST",
      headers: cliHeaders,
      body: JSON.stringify(cliTransformedBody),
      signal: abortSignal,
    });

    // The CLI keeps reasoning fields in params; retries must still send the full envelope.
    const cliRecovery = await applyReasoningEffortRecovery({
      response: cliUpstream,
      url: cliUrl,
      provider: this.provider,
      model,
      body: cliTransformedBody.params,
      fetchOptions: { method: "POST", headers: cliHeaders, signal: abortSignal },
      fetchFn: (fetchUrl, fetchOpts) => fetch(fetchUrl, fetchOpts),
      serializeBody: (params) => JSON.stringify({ ...cliTransformedBody, params }),
    });
    cliUpstream = cliRecovery.response;
    cliTransformedBody = { ...cliTransformedBody, params: cliRecovery.body };

    if (!cliUpstream.ok) {
      return upstreamErrorResult(cliUpstream, "cli upstream", {
        url: cliUrl,
        headers: cliHeaders,
        transformedBody: cliTransformedBody,
      });
    }

    // An embedded `error` frame before any content fails the request with its own status.
    const peeked = await peekCommandCodeCliStream(cliUpstream, signal);
    const response = !peeked.ok
      ? peeked
      : stream
        ? createStreamResponse(peeked, model, signal, toolNameMap)
        : await createJsonResponse(peeked, model, signal, toolNameMap);

    return { response, url: cliUrl, headers: cliHeaders, transformedBody: cliTransformedBody };
  }

  /** Conversation-stable CommandCode-Session-Id for this provider request. */
  private sessionId(
    body: unknown,
    transformedBody: unknown,
    credentials: ExecuteInput["credentials"],
    clientHeaders: Record<string, string> | null | undefined
  ): string {
    const apiKey = credentials?.apiKey || credentials?.accessToken;
    return commandCodeSessionId({
      body,
      params: providerConversationParams(transformedBody),
      clientHeaders,
      tenantKey: credentials?.connectionId || apiKey || "",
    });
  }

  /** Headers for the flat provider endpoint (chat completions / responses). */
  private buildProviderHeaders(input: {
    model: string;
    apiKey: string;
    stream: boolean;
    sessionId: string;
    upstreamExtraHeaders?: Record<string, string>;
    providerSpecificData?: unknown;
  }): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${normalizeCommandCodeApiKey(input.apiKey)}`,
      Accept: input.stream ? "text/event-stream" : "application/json",
      "CommandCode-Session-Id": input.sessionId,
    };
    if (
      getModelTargetFormat("command-code", normalizeCommandCodeWireModel(input.model)) === "claude"
    ) {
      headers["anthropic-version"] = ANTHROPIC_VERSION_HEADER;
    }
    mergeUpstreamExtraHeaders(headers, input.upstreamExtraHeaders);
    applyCommandCodeZdrHeader(headers, input.providerSpecificData);
    return headers;
  }

  private async applyProviderRecoveries(input: {
    response: Response;
    url: string;
    model: string;
    body: unknown;
    headers: Record<string, string>;
    signal?: AbortSignal;
  }): Promise<{ response: Response; body: unknown }> {
    const fetchOptions: RequestInit = {
      method: "POST",
      headers: input.headers,
      signal: input.signal,
    };
    const fetchFn = (fetchUrl: string, fetchOpts: RequestInit) => fetch(fetchUrl, fetchOpts);

    // #14629: reach the reactive reasoning_effort 400 clamp-and-retry chain,
    // otherwise unreachable here since execute() never calls super.execute()
    // (see open-sse/executors/base/reasoningEffortRecovery.ts).
    const recovery = await applyReasoningEffortRecovery({
      response: input.response,
      url: input.url,
      provider: this.provider,
      model: input.model,
      body: input.body,
      fetchOptions,
      fetchFn,
    });
    const strippedFields = new Set<string>();
    const downgraded = await applyFieldDowngradeRecovery({
      response: recovery.response,
      url: input.url,
      provider: this.provider,
      model: input.model,
      body: recovery.body,
      fetchOptions,
      fetchFn,
      serializeBody: (retryBody) => JSON.stringify(retryBody),
      strippedFields,
    });
    recordDroppedRequestFields(downgraded, strippedFields);
    return { response: downgraded, body: recovery.body };
  }

  async execute({
    model,
    body,
    stream,
    credentials,
    signal,
    upstreamExtraHeaders,
    clientHeaders,
  }: ExecuteInput) {
    const apiKey = credentials?.apiKey || credentials?.accessToken;
    if (!apiKey) throw new Error("Command Code API key required");

    const abortSignal = signal || undefined;
    // One wire model id for the whole request: endpoint selection (buildUrl below)
    // and body translation must agree. The body may carry a payload-rule rewrite
    // (alias -> real id, #12826) or a provider-prefixed id (`cmd/...`), and
    // selecting the endpoint from the un-rewritten `model` would send a Claude
    // body to the chat endpoint (or the reverse).
    const wireModel = resolveCommandCodeWireModel(body, model);
    const sanitizedBody = sanitizeReasoningEffortForProvider(body, this.provider, wireModel);
    const { body: initialTransformedBody } = buildOpenAiBody(wireModel, sanitizedBody, stream);
    // Route by body shape: a Responses-shaped body (targetFormat openai-responses)
    // must hit /provider/v1/responses, where `reasoning: {"effort":"none"}` is
    // honored; the chat endpoint silently drops it.
    const url = isResponsesShapedBody(initialTransformedBody)
      ? this.buildResponsesUrl()
      : this.buildUrl(wireModel);

    const providerSpecificData = credentials?.providerSpecificData;
    const sessionId = this.sessionId(
      sanitizedBody,
      initialTransformedBody,
      credentials,
      clientHeaders
    );
    const headers = this.buildProviderHeaders({
      model: wireModel,
      apiKey,
      stream,
      sessionId,
      upstreamExtraHeaders,
      providerSpecificData,
    });

    const initialUpstream = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(initialTransformedBody),
      signal: abortSignal,
    });

    const { response: upstream, body: transformedBody } = await this.applyProviderRecoveries({
      response: initialUpstream,
      url,
      model: wireModel,
      body: initialTransformedBody,
      headers,
      signal: abortSignal,
    });

    if (upstream.ok) {
      return { response: upstream, url, headers, transformedBody };
    }

    // Fallback: If /provider/v1/chat/completions returns 403 (e.g. a plan without Provider
    // API access, except the Go plan) or 404, fallback to /alpha/generate (CLI endpoint).
    if (
      await canTryCliEndpoint(
        upstream,
        abortSignal,
        isCommandCodeCliFallbackEnabled(providerSpecificData)
      )
    ) {
      // /alpha/generate is Chat-shaped, so a Responses request must be projected
      // onto `messages` first. When it has no faithful CLI form, skip the fallback
      // and surface the upstream error rather than replaying a mangled body.
      const cliShaped = isResponsesShapedBody(sanitizedBody)
        ? projectResponsesForCli(sanitizedBody as JsonRecord)
        : sanitizedBody;
      if (cliShaped !== null) {
        return this.executeCliFallback({
          model: wireModel,
          sanitizedBody: cliShaped,
          stream,
          apiKey,
          connectionId: credentials?.connectionId,
          clientHeaders,
          signal,
          upstreamExtraHeaders,
          providerSpecificData,
        });
      }
    }

    return upstreamErrorResult(upstream, "upstream", { url, headers, transformedBody });
  }
}
