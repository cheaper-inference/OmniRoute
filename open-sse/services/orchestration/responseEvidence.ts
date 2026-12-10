import { asRecord, type OrchestrationBody } from "./bodies.ts";

const hiddenBlockTypes = new Set(["thinking", "redacted_thinking", "reasoning", "reasoning_text"]);
const hiddenDeltaTypes = new Set(["thinking_delta", "signature_delta"]);

const messageFields = [
  "type",
  "role",
  "refusal",
  "annotations",
  "stop_reason",
  "stop_sequence",
] as const;
const frameFields = [
  "type",
  "index",
  "output_index",
  "content_index",
  "item_id",
  "call_id",
  "done",
  "status",
  "role",
  "text",
  "refusal",
  "stop_reason",
  "stop_sequence",
  "finish_reason",
  "annotation",
  "arguments",
  "input",
] as const;
const blockFields = [
  "type",
  "id",
  "call_id",
  "role",
  "name",
  "text",
  "refusal",
  "status",
  "input",
  "output",
  "arguments",
  "action",
  "results",
  "is_error",
  "tool_use_id",
  "annotations",
  "citations",
  "data",
  "source",
  "code",
  "reason",
  "namespace",
] as const;
const geminiPartFields = [
  "text",
  "functionCall",
  "function_call",
  "functionResponse",
  "function_response",
  "inlineData",
  "inline_data",
  "fileData",
  "file_data",
  "executableCode",
  "codeExecutionResult",
] as const;

function selectFields(record: OrchestrationBody, fields: readonly string[]): OrchestrationBody {
  return Object.fromEntries(
    fields.filter((key) => record[key] !== undefined).map((key) => [key, record[key]])
  );
}

function visibleBlock(value: unknown): boolean {
  const block = asRecord(value);
  return !hiddenBlockTypes.has(String(block.type)) && block.thought !== true;
}

function visibleParts(value: unknown): unknown {
  if (typeof value === "string") return value;
  return Array.isArray(value)
    ? value.filter(visibleBlock).map((entry) => selectFields(asRecord(entry), blockFields))
    : undefined;
}

function projectBlock(value: unknown): OrchestrationBody | undefined {
  if (!value) return undefined;
  const block = asRecord(value);
  return { ...selectFields(block, blockFields), content: visibleParts(block.content) };
}

function visibleContent(value: unknown): unknown {
  return Array.isArray(value) ? value.filter(visibleBlock).map(projectBlock) : visibleParts(value);
}

function visibleInvocation(value: unknown): OrchestrationBody | undefined {
  return value ? selectFields(asRecord(value), ["name", "arguments", "input"]) : undefined;
}

function visibleChatTool(value: unknown): OrchestrationBody {
  const tool = asRecord(value);
  return {
    ...selectFields(tool, ["type", "index", "id"]),
    function: visibleInvocation(tool.function),
    custom: visibleInvocation(tool.custom),
  };
}

function visibleMessage(value: unknown): OrchestrationBody | undefined {
  if (!value) return undefined;
  const message = asRecord(value);
  return {
    ...selectFields(message, messageFields),
    content: visibleContent(message.content),
    tool_calls: Array.isArray(message.tool_calls)
      ? message.tool_calls.map(visibleChatTool)
      : undefined,
    function_call: visibleInvocation(message.function_call),
    audio: message.audio
      ? selectFields(asRecord(message.audio), ["id", "data", "transcript"])
      : undefined,
  };
}

function visibleChoice(value: unknown): OrchestrationBody {
  const choice = asRecord(value);
  return {
    ...selectFields(choice, ["index", "finish_reason", "text"]),
    message: visibleMessage(choice.message),
    delta: visibleMessage(choice.delta),
  };
}

function visibleGeminiCandidate(value: unknown): OrchestrationBody {
  const row = asRecord(value);
  const content = asRecord(row.content);
  const parts = Array.isArray(content.parts)
    ? content.parts
        .filter(visibleBlock)
        .map((part) => selectFields(asRecord(part), geminiPartFields))
    : undefined;
  return {
    ...selectFields(row, ["index", "finishReason", "finishMessage"]),
    content: { role: content.role, parts },
  };
}

function visibleResponse(value: unknown): OrchestrationBody {
  const frame = asRecord(value);
  return {
    ...selectFields(frame, frameFields),
    choices: Array.isArray(frame.choices) ? frame.choices.map(visibleChoice) : undefined,
    content: visibleContent(frame.content),
    output: Array.isArray(frame.output)
      ? frame.output.filter(visibleBlock).map(projectBlock)
      : undefined,
    candidates: Array.isArray(frame.candidates)
      ? frame.candidates.map(visibleGeminiCandidate)
      : undefined,
    promptFeedback: projectReason(frame.promptFeedback, "blockReason"),
    incomplete_details: projectReason(frame.incomplete_details, "reason"),
  };
}

function projectReason(value: unknown, key: string): OrchestrationBody | undefined {
  return value ? selectFields(asRecord(value), [key]) : undefined;
}

function projectDelta(value: unknown): unknown {
  if (typeof value === "string") return value;
  return value
    ? selectFields(asRecord(value), [
        "type",
        "text",
        "partial_json",
        "citation",
        "stop_reason",
        "stop_sequence",
      ])
    : undefined;
}

/** Keep visible native content for another role while leaving the captured wire bytes intact. */
export function visibleCandidate(value: unknown): OrchestrationBody | null {
  const frame = asRecord(value);
  if (
    String(frame.type ?? "").startsWith("response.reasoning") ||
    !visibleBlock(frame.item) ||
    !visibleBlock(frame.content_block) ||
    !visibleBlock(frame.part) ||
    hiddenDeltaTypes.has(String(asRecord(frame.delta).type))
  )
    return null;

  return {
    ...visibleResponse(frame),
    item: projectBlock(frame.item),
    part: projectBlock(frame.part),
    content_block: projectBlock(frame.content_block),
    delta: projectDelta(frame.delta),
    message: visibleMessage(frame.message),
    response: frame.response ? visibleResponse(frame.response) : undefined,
  };
}
