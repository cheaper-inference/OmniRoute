import { z } from "zod";

import { TEXT_ENCODER } from "./kiro/eventstream.ts";

/**
 * Validation + buffering helpers for Kiro's nested `tool_call` wrapper payloads.
 *
 * Extracted from kiro.ts (file-size gate, #9314) — pure functions, no dependency on
 * KiroExecutor instance state.
 */

export type JsonRecord = Record<string, unknown>;

export const KIRO_TOOL_CALL_WRAPPER = "tool_call";
const singleKiroToolCallSchema = z.array(z.unknown()).length(1);

const isRecord = (value: unknown): value is JsonRecord =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const asRecord = (value: unknown): JsonRecord | null => (isRecord(value) ? value : null);

export type PendingKiroWrapperToolCall = {
  toolCallId: string;
  toolName: string;
  inputKind?: "string" | "object";
  inputText?: string;
  inputObject?: Record<string, unknown>;
};

export function parseKiroToolInput(toolInput: unknown): unknown {
  if (typeof toolInput !== "string") return toolInput;
  try {
    return JSON.parse(toolInput);
  } catch {
    throw new Error("Invalid Kiro tool_call payload: input must be valid JSON");
  }
}

export function validateKiroToolName(toolUse: JsonRecord): string {
  const toolName = typeof toolUse.name === "string" ? toolUse.name.trim() : "";
  if (!toolName) throw new Error("Invalid Kiro toolUseEvent: missing tool name");
  return toolName;
}

function unwrapKiroToolCallEnvelope(input: unknown): unknown {
  const record = asRecord(input);
  if (
    !record ||
    !Object.hasOwn(record, "calls") ||
    Object.hasOwn(record, "name") ||
    Object.hasOwn(record, "arguments")
  ) {
    return input;
  }
  const calls = singleKiroToolCallSchema.safeParse(record.calls);
  if (!calls.success) {
    throw new Error("Invalid Kiro tool_call payload: input.calls must contain exactly one call");
  }
  return calls.data[0];
}

function validateNestedKiroToolCall(input: unknown): asserts input is JsonRecord {
  const record = asRecord(input);
  if (!record) {
    throw new Error(
      "Invalid Kiro tool_call payload: input must be an object with name and arguments"
    );
  }
  if (typeof record.name !== "string" || !record.name.trim()) {
    throw new Error("Invalid Kiro tool_call payload: missing nested MCP tool name at input.name");
  }
  if (!Object.hasOwn(record, "arguments")) {
    throw new Error(
      "Invalid Kiro tool_call payload: missing nested MCP tool arguments at input.arguments"
    );
  }
}

export function normalizeKiroToolCallWrapperInput(toolInput: unknown): string | JsonRecord {
  if (toolInput === undefined) {
    throw new Error("Invalid Kiro tool_call payload: missing input");
  }
  const input = parseKiroToolInput(toolInput);
  const call = unwrapKiroToolCallEnvelope(input);
  validateNestedKiroToolCall(call);
  return call === input && typeof toolInput === "string" ? toolInput : call;
}

/**
 * Does the translated Kiro request declare a client tool whose name collides with
 * the MCP wrapper (`tool_call`)? Agent runtimes such as OpenClaw and Hermes expose
 * their own deferred-tool bridge under that name (#18675). A call to it carries the
 * client's schema, not `{name, arguments}`, so it must pass through untouched.
 *
 * openai-to-kiro always places the tool list on the current message (and strips it
 * from history), so that is the only place checked. Pass the translated body as
 * built by openai-to-kiro (before the executor's allowlist): names it synthesized
 * from history in `_kiroSynthesizedToolNames` were never declared by the client.
 */
export function kiroRequestDeclaresToolCallWrapperName(transformedBody: unknown): boolean {
  const synthesized = asRecord(transformedBody)?._kiroSynthesizedToolNames;
  if (synthesized instanceof Map) {
    const names: ReadonlyMap<unknown, unknown> = synthesized;
    if (names.has(KIRO_TOOL_CALL_WRAPPER)) return false;
  }
  const userInput = asRecord(
    asRecord(asRecord(asRecord(transformedBody)?.conversationState)?.currentMessage)
      ?.userInputMessage
  );
  const tools = asRecord(userInput?.userInputMessageContext)?.tools;
  if (!Array.isArray(tools)) return false;
  const declarations: readonly unknown[] = tools;
  return declarations.some((tool) => {
    const name = asRecord(asRecord(tool)?.toolSpecification)?.name;
    return typeof name === "string" && name.trim() === KIRO_TOOL_CALL_WRAPPER;
  });
}

export function validateKiroToolUse(
  toolUse: JsonRecord,
  options: { clientDeclaresWrapperName?: boolean } = {}
): void {
  const toolName = validateKiroToolName(toolUse);
  if (toolName === KIRO_TOOL_CALL_WRAPPER && !options.clientDeclaresWrapperName) {
    normalizeKiroToolCallWrapperInput(toolUse.input);
  }
}

export function appendBufferedKiroToolInput(
  toolCall: PendingKiroWrapperToolCall,
  toolInput: unknown
): void {
  if (toolInput === undefined) return;
  if (typeof toolInput === "string") {
    if (toolCall.inputKind && toolCall.inputKind !== "string") {
      throw new Error("Invalid Kiro tool_call payload: mixed input fragment types");
    }
    toolCall.inputKind = "string";
    toolCall.inputText = `${toolCall.inputText || ""}${toolInput}`;
    return;
  }
  if (isRecord(toolInput)) {
    if (toolCall.inputKind && toolCall.inputKind !== "object") {
      throw new Error("Invalid Kiro tool_call payload: mixed input fragment types");
    }
    toolCall.inputKind = "object";
    toolCall.inputObject = toolInput;
  }
}

export function getBufferedKiroToolInput(toolCall: PendingKiroWrapperToolCall): unknown {
  return toolCall.inputKind === "string" ? toolCall.inputText || "" : toolCall.inputObject;
}

export function encodeSse(value: string): Uint8Array {
  return TEXT_ENCODER.encode(value);
}
