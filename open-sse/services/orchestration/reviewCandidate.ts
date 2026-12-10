import { FORMATS } from "../../translator/formats.ts";
import { asArray, asRecord, type OrchestrationBody } from "./bodies.ts";

export const RESPONSES_CLIENT_TOOL_TYPES = new Set([
  "function_call",
  "computer_call",
  "local_shell_call",
  "shell_call",
  "custom_tool_call",
]);

const responsesServerOutputTypes = new Set([
  "image_generation_call",
  "web_search_call",
  "file_search_call",
  "code_interpreter_call",
  "mcp_call",
  "mcp_approval_request",
]);

const incompleteReasons = new Set([
  "length",
  "max_tokens",
  "max_output_tokens",
  "model_context_window_exceeded",
  "pause_turn",
  "malformed_function_call",
  "unexpected_tool_call",
  "too_many_tool_calls",
]);

const nonfinalStatuses = new Set(["queued", "in_progress", "incomplete"]);
const geminiRefusals = new Set([
  "SAFETY",
  "RECITATION",
  "BLOCKLIST",
  "PROHIBITED_CONTENT",
  "SPII",
  "IMAGE_SAFETY",
  "IMAGE_PROHIBITED_CONTENT",
]);

function normalizedState(value: unknown): string {
  return typeof value === "string" ? value.toLowerCase() : "";
}

function hasObject(value: unknown): boolean {
  return Object.keys(asRecord(value)).length > 0;
}

function hasVisibleText(value: unknown): boolean {
  const block = asRecord(value);
  return (
    block.thought !== true && (typeof block.text === "string" || typeof block.refusal === "string")
  );
}

function hasMessageContent(value: unknown): boolean {
  return typeof value === "string" || asArray(value).some(hasVisibleText);
}

function hasName(value: unknown): boolean {
  const name = asRecord(value).name;
  return typeof name === "string" && name.length > 0;
}

function hasChatTool(value: unknown): boolean {
  const tool = asRecord(value);
  return hasName(tool.function ?? tool.custom);
}

function hasChatMessage(choiceValue: unknown, streamed: boolean): boolean {
  const choice = asRecord(choiceValue);
  const message = asRecord(choice.message ?? (streamed ? choice.delta : undefined));
  return (
    hasMessageContent(message.content) ||
    hasVisibleText(message) ||
    typeof choice.text === "string" ||
    hasObject(message.audio) ||
    hasName(message.function_call) ||
    asArray(message.tool_calls).some(hasChatTool) ||
    choice.finish_reason === "content_filter"
  );
}

function hasClaudeBlock(value: unknown): boolean {
  const block = asRecord(value);
  return (
    (block.type === "text" && typeof block.text === "string") ||
    (block.type === "refusal" && hasVisibleText(block)) ||
    (block.type === "tool_use" && hasName(block))
  );
}

function hasClaudeAnswer(body: OrchestrationBody): boolean {
  return (
    asArray(body.content).some(hasClaudeBlock) ||
    (Array.isArray(body.content) && body.stop_reason === "refusal")
  );
}

function hasGeminiPart(value: unknown): boolean {
  const part = asRecord(value);
  return (
    hasVisibleText(part) ||
    hasName(part.functionCall ?? part.function_call) ||
    hasObject(part.inlineData ?? part.inline_data) ||
    hasObject(part.fileData ?? part.file_data) ||
    hasObject(part.executableCode) ||
    hasObject(part.codeExecutionResult)
  );
}

export function hasGeminiPromptBlock(frame: OrchestrationBody): boolean {
  const body = asRecord(frame.response ?? frame);
  const reason = asRecord(body.promptFeedback).blockReason;
  return typeof reason === "string" && reason.length > 0 && reason !== "BLOCK_REASON_UNSPECIFIED";
}

function hasGeminiAnswer(body: OrchestrationBody): boolean {
  if (hasGeminiPromptBlock(body)) return true;
  return asArray(body.candidates).some((value) => {
    const candidate = asRecord(value);
    return (
      geminiRefusals.has(String(candidate.finishReason)) ||
      asArray(asRecord(candidate.content).parts).some(hasGeminiPart)
    );
  });
}

function hasResponsesItem(value: unknown): boolean {
  const item = asRecord(value);
  if (item.type === "message") return hasMessageContent(item.content);
  if (item.type === "function_call" || item.type === "custom_tool_call") return hasName(item);
  const type = String(item.type);
  return RESPONSES_CLIENT_TOOL_TYPES.has(type) || responsesServerOutputTypes.has(type);
}

function isResponsesTerminal(frame: OrchestrationBody): boolean {
  return (
    frame.type === "response.completed" ||
    frame.type === "response.done" ||
    normalizedState(asRecord(frame.response ?? frame).status) === "completed"
  );
}

function isCompletedResponsesAnswer(
  body: OrchestrationBody,
  frames: OrchestrationBody[] | undefined
): boolean {
  const terminal =
    frames?.findLast((frame) => {
      const status = asRecord(frame.response ?? frame).status;
      return isResponsesTerminal(frame) || normalizedState(status) !== "";
    }) ?? body;
  const response = asRecord(terminal.response ?? terminal);
  if (response.status != null && normalizedState(response.status) !== "completed") return false;
  return (
    asArray(body.output).some(hasResponsesItem) ||
    Boolean(
      frames?.some(
        (frame) => hasResponsesItem(frame.item) || frame.type === "response.refusal.delta"
      )
    )
  );
}

function incompleteFrame(body: OrchestrationBody, format: string): boolean {
  if (format === FORMATS.OPENAI_RESPONSES) {
    return (
      body.type === "response.incomplete" ||
      normalizedState(asRecord(body.response ?? body).status) === "incomplete"
    );
  }
  if (format === FORMATS.CLAUDE) {
    return (
      incompleteReasons.has(normalizedState(body.stop_reason)) ||
      incompleteReasons.has(normalizedState(asRecord(body.delta).stop_reason))
    );
  }
  if (format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY) {
    const candidates = body.candidates ?? asRecord(body.response).candidates;
    return asArray(candidates).some((row) =>
      incompleteReasons.has(normalizedState(asRecord(row).finishReason))
    );
  }
  return asArray(body.choices).some((row) =>
    incompleteReasons.has(normalizedState(asRecord(row).finish_reason))
  );
}

/** Stream summaries can synthesize completion fields or omit native refusal/tool evidence. */
export function isCompletedReviewCandidate(
  body: OrchestrationBody,
  format: string,
  frames?: OrchestrationBody[]
): boolean {
  if (incompleteFrame(body, format) || frames?.some((frame) => incompleteFrame(frame, format)))
    return false;
  if (!frames && nonfinalStatuses.has(normalizedState(body.status))) return false;
  if (format === FORMATS.OPENAI_RESPONSES) return isCompletedResponsesAnswer(body, frames);
  const hasAnswer = (matches: (frame: OrchestrationBody) => boolean) =>
    matches(body) || Boolean(frames?.some(matches));
  if (format === FORMATS.CLAUDE) {
    return hasAnswer(
      (frame) =>
        hasClaudeAnswer(frame) ||
        (frame.type === "message_delta" && asRecord(frame.delta).stop_reason === "refusal")
    );
  }
  if (format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY) {
    return hasAnswer((frame) => hasGeminiAnswer(asRecord(frame.response ?? frame)));
  }
  return hasAnswer((frame) =>
    asArray(frame.choices).some((choice) => hasChatMessage(choice, Boolean(frames)))
  );
}
