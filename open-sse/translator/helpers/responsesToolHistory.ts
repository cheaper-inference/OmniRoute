import { coerceHistoricalToolCallArguments, createToolHistoryError } from "./toolArguments.ts";

type JsonRecord = Record<string, unknown>;
type ToolCallType = "function_call" | "custom_tool_call";
type ToolOutputType = "function_call_output" | "custom_tool_call_output";

type ToolItem = {
  index: number;
  type: ToolCallType | ToolOutputType;
};

const CALL_TYPES = new Set<ToolCallType>(["function_call", "custom_tool_call"]);
const OUTPUT_TYPES = new Set<ToolOutputType>(["function_call_output", "custom_tool_call_output"]);

/**
 * Whether inconsistent Responses tool history is rejected with a 400 instead of repaired.
 * Off by default: the repairs (#15216) stay in place unless the operator opts in.
 */
export function isStrictResponsesToolHistoryEnabled(): boolean {
  const raw = process.env.OMNIROUTE_RESPONSES_STRICT_TOOL_HISTORY?.trim().toLowerCase();
  return raw === "true" || raw === "1";
}

/** Throw a tool-history admission error with the requested classification. */
function invalid(message: string, errorType = "invalid_tool_call_output"): never {
  throw createToolHistoryError(message, errorType);
}

// IDs are opaque ownership tokens, not presentation text. Validate without
// trimming, truncating or generating a replacement that could match another call.
/** Validate an opaque call ID without rewriting its ownership bytes. */
export function requireResponsesCallId(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.trim() === "" ||
    value.length > 64 ||
    /[\u0000-\u001f\u007f]/.test(value)
  ) {
    invalid(
      "Tool history item requires a valid non-blank call_id of at most 64 characters without controls"
    );
  }
  return value;
}

/** Return the output item type required by the supplied tool call type. */
function expectedOutputType(callType: ToolCallType): ToolOutputType {
  return callType === "custom_tool_call" ? "custom_tool_call_output" : "function_call_output";
}

/** A tool call or tool output item of a Responses input, or null for any other item. */
function asToolItem(value: unknown): (JsonRecord & { type: ToolCallType | ToolOutputType }) | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const type = (value as JsonRecord).type;
  if (!CALL_TYPES.has(type as ToolCallType) && !OUTPUT_TYPES.has(type as ToolOutputType)) {
    return null;
  }
  return value as JsonRecord & { type: ToolCallType | ToolOutputType };
}

/**
 * Index the tool calls and tool outputs of a Responses input by call_id, rejecting invalid or
 * duplicate ids and unparseable function_call arguments.
 */
function collectToolItems(input: unknown[]): {
  calls: Map<string, ToolItem>;
  outputs: Map<string, ToolItem>;
} {
  const calls = new Map<string, ToolItem>();
  const outputs = new Map<string, ToolItem>();
  for (const [index, value] of input.entries()) {
    const item = asToolItem(value);
    if (!item) continue;
    const callId = requireResponsesCallId(item.call_id);
    if (CALL_TYPES.has(item.type as ToolCallType)) {
      if (calls.has(callId)) invalid("Duplicate tool call_id in Responses input");
      if (item.type === "function_call") {
        coerceHistoricalToolCallArguments(item.arguments, "");
      }
      calls.set(callId, { index, type: item.type });
    } else {
      if (outputs.has(callId)) invalid("Duplicate tool output call_id in Responses input");
      outputs.set(callId, { index, type: item.type });
    }
  }
  return { calls, outputs };
}

/**
 * Every output must answer a local call of the matching type that precedes it. An output with
 * no local call is accepted only when the history continues a stored previous response.
 */
function requireOutputsMatchCalls(
  calls: Map<string, ToolItem>,
  outputs: Map<string, ToolItem>,
  hasPreviousResponse: boolean
): void {
  for (const [callId, output] of outputs) {
    const call = calls.get(callId);
    if (!call) {
      if (!hasPreviousResponse) invalid("Tool output does not match a local tool call");
      continue;
    }
    if (output.type !== expectedOutputType(call.type as ToolCallType)) {
      invalid("Tool output does not match the tool call type");
    }
    if (output.index < call.index) {
      invalid("Tool output must follow its local tool call");
    }
  }
}

/** Validate a Responses input history, throwing a 400 on the first inconsistency. */
export function validateResponsesToolHistory(body: Record<string, unknown>): void {
  if (!Array.isArray(body.input)) return;

  const { calls, outputs } = collectToolItems(body.input);
  const hasPreviousResponse =
    typeof body.previous_response_id === "string" && body.previous_response_id.trim() !== "";
  requireOutputsMatchCalls(calls, outputs, hasPreviousResponse);
  for (const callId of calls.keys()) {
    if (!outputs.has(callId)) invalid("Historical tool call is missing its output");
  }
}

export function isHermesTransport(provider: unknown) {
  return provider === "google-ai-ultra-hermes" || provider === "gau";
}

const PRIVATE_PARTS = new Set(["thought", "thinking", "redacted_thinking"]);
const TEXT_PARTS = new Set(["text", "input_text", "output_text"]);

// Only protocol blocks own nested parts. Ordinary tool data and arguments stay opaque.
function visiblePart(value: unknown, inList: boolean, depth: number): unknown[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [value];
  const part = value as JsonRecord;
  const type = typeof part.type === "string" ? part.type : "";
  const container = type === "search_result" || type === "tool_result";
  if (PRIVATE_PARTS.has(type)) return [];
  if (part.thought === true && (inList || container || TEXT_PARTS.has(type))) return [];
  if (!container || !Array.isArray(part.content)) return [part];
  return [{ ...part, content: visibleAcpContent(part.content, depth + 1) }];
}

export function visibleAcpContent(value: unknown, depth = 0): unknown {
  if (depth > 64) invalid("ACP content is nested too deeply");
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.flatMap((part) => visiblePart(part, true, depth));
  return visiblePart(value, false, depth)[0] ?? "";
}

function visibleAcpItem(value: unknown): unknown {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  const item = value as JsonRecord;
  const key = OUTPUT_TYPES.has(item.type as ToolOutputType) ? "output" : "content";
  const visible = visibleAcpContent(item[key]);
  return visible === item[key] ? value : { ...item, [key]: visible };
}

function appendChatCalls(input: unknown[], calls: unknown[]) {
  for (const value of calls) {
    const call = value as { type?: unknown; id?: unknown; function?: JsonRecord } | null;
    if (call?.type !== undefined && call.type !== "function") {
      invalid("Chat tool calls must be function calls");
    }
    input.push({
      type: "function_call",
      call_id: call?.id,
      name: call?.function?.name,
      arguments: call?.function?.arguments,
    });
  }
}

function appendClientItem(input: unknown[], value: unknown, customCalls: Set<string>) {
  if (!value || typeof value !== "object") {
    input.push(value);
    return;
  }
  const item = value as JsonRecord;
  if (typeof item.type === "string" && item.type && item.type !== "message") {
    if (item.type === "custom_tool_call") customCalls.add(requireResponsesCallId(item.call_id));
    input.push(item);
  } else if (item.role === "tool") {
    // Chat results are not native custom output wrappers, even when they contain JSON.
    input.push({
      role: item.role,
      type: customCalls.has(item.tool_call_id as string)
        ? "custom_tool_call_output"
        : "function_call_output",
      call_id: item.tool_call_id,
      output: item.content,
      ...(item.is_error === true || item.isError === true ? { is_error: true } : {}),
    });
  } else if (item.role === "assistant" && Array.isArray(item.tool_calls)) {
    const { tool_calls, ...message } = item;
    input.push(message);
    appendChatCalls(input, tool_calls);
  } else {
    input.push(item);
  }
}

function validateClientItem(value: unknown) {
  const item = asToolItem(value);
  if (!item) return;
  if (CALL_TYPES.has(item.type as ToolCallType)) {
    if (typeof item.name !== "string" || !item.name.trim()) invalid("Tool call needs a name");
  } else if (item.output === undefined) {
    invalid("Tool output is missing its result");
  }
}

/** Validate both item formats before the Chat pivot can infer an ID. */
export function prepareClientResponsesToolHistory(body: JsonRecord, provider: unknown): JsonRecord {
  if (body.input == null) return body;
  const items = Array.isArray(body.input) ? body.input : [body.input];
  const input: unknown[] = [];
  const customCalls = new Set<string>();
  for (const item of items) appendClientItem(input, item, customCalls);
  for (const value of input) validateClientItem(value);
  const prepared = { ...body, input: provider === "agy-acp" ? input.map(visibleAcpItem) : input };
  validateResponsesToolHistory(prepared);
  return prepared;
}

/** Apply the validator when strict mode is on; otherwise later stages repair the history. */
export function enforceResponsesToolHistory(body: Record<string, unknown>): void {
  if (isStrictResponsesToolHistoryEnabled()) validateResponsesToolHistory(body);
}
