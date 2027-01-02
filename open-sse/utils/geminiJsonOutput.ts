import { normalizeOpenAICompatibleFinishReason } from "./finishReason.ts";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasText(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function field(record: JsonRecord, key: string): JsonRecord {
  return isRecord(record[key]) ? (record[key] as JsonRecord) : {};
}

function isGeminiJson(json: JsonRecord): boolean {
  return Array.isArray(json.candidates) || isRecord(json.promptFeedback);
}

/** The Gemini reply in a body: bare, or inside the `response` of an Antigravity envelope. */
export function geminiReplyOf(json: JsonRecord): JsonRecord | null {
  if (isGeminiJson(json)) return json;
  return isRecord(json.response) && isGeminiJson(json.response) ? json.response : null;
}

function partHasOutput(part: unknown): boolean {
  if (!isRecord(part)) return false;
  return (
    hasText(part.text) ||
    isRecord(part.functionCall) ||
    isRecord(part.executableCode) ||
    isRecord(part.codeExecutionResult) ||
    hasText(field(part, "inlineData").data) ||
    hasText(field(part, "inline_data").data) ||
    hasText(field(part, "fileData").fileUri)
  );
}

/** A refusal and a reply cut by the token limit are complete answers, even without text. */
export function geminiReplyHasOutput(reply: JsonRecord): boolean {
  const blockReason = field(reply, "promptFeedback").blockReason;
  if (normalizeOpenAICompatibleFinishReason(blockReason) === "content_filter") return true;
  if (!Array.isArray(reply.candidates)) return false;
  return reply.candidates.some((candidate: unknown) => {
    if (!isRecord(candidate)) return false;
    const finish = normalizeOpenAICompatibleFinishReason(candidate.finishReason);
    const parts = field(candidate, "content").parts;
    return (
      finish === "content_filter" ||
      finish === "length" ||
      (Array.isArray(parts) && parts.some(partHasOutput))
    );
  });
}
