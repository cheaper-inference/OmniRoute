// Heuristic token estimation constants
const CHARS_PER_TOKEN_SCHEMA = 6; // ~6 chars/token for JSON schemas (more verbose per token)

// Same set as the regex \s (and String.trim) in V8.
export function isSpaceCode(c: number) {
  return (
    c === 32 ||
    (c >= 9 && c <= 13) ||
    c === 0xa0 ||
    c === 0x1680 ||
    (c >= 0x2000 && c <= 0x200a) ||
    c === 0x2028 ||
    c === 0x2029 ||
    c === 0x202f ||
    c === 0x205f ||
    c === 0x3000 ||
    c === 0xfeff
  );
}

const CHAR_CJK = 0;
const CHAR_SPACE = 1;
const CHAR_LOWER = 2;
const CHAR_UPPER = 3;
const CHAR_WORD = 4; // digit or underscore
const CHAR_OTHER = 5;

function charKind(c: number) {
  if ((c >= 0x3000 && c <= 0x9fff) || (c >= 0xf900 && c <= 0xfaff)) return CHAR_CJK;
  if (isSpaceCode(c)) return CHAR_SPACE;
  if (c >= 97 && c <= 122) return CHAR_LOWER;
  if (c >= 65 && c <= 90) return CHAR_UPPER;
  if ((c >= 48 && c <= 57) || c === 95) return CHAR_WORD;
  return CHAR_OTHER;
}

// 1 when the high surrogate at `i` starts an astral CJK code point, else 0.
function astralCjkAt(text: string, i: number, c: number) {
  if (c < 0xd800 || c > 0xdbff) return 0;
  const cp = text.codePointAt(i)!;
  return cp >= 0x20000 && cp <= 0x2fa1f ? 1 : 0;
}

/**
 * Improved token estimation heuristic (no dependency).
 * Splits text on common token boundaries (whitespace, punctuation, camelCase)
 * and applies a sub-word correction factor. Better accuracy for:
 * - English text (~4 chars/token)
 * - CJK text (~1 char/token for ideographs)
 * - Code (~3.5 chars/token, more punctuation-heavy)
 *
 * @param {string} text - Text to estimate tokens for
 * @returns {number} Estimated token count
 */
function estimateTokenCount(text: unknown) {
  if (!text || typeof text !== "string") return 0;

  // One pass, no split/filter arrays (a 3 MiB body used to leave ~45 MiB of garbage).
  // Token boundaries: a run of [A-Za-z0-9_] (cut at each lower->UPPER step), or any other
  // non-space UTF-16 unit on its own. A BMP CJK unit counts 1 and acts as a space; an astral
  // CJK code point counts 1 and its two surrogate units still count as punctuation tokens.
  let cjkCount = 0;
  let tokens = 0;
  let inWord = false;
  let prevLower = false;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    const kind = charKind(c);
    if (kind === CHAR_CJK) {
      cjkCount++;
      inWord = false;
    } else if (kind === CHAR_SPACE) {
      inWord = false;
    } else if (kind === CHAR_OTHER) {
      cjkCount += astralCjkAt(text, i, c);
      tokens++;
      inWord = false;
    } else {
      if (!inWord || (prevLower && kind === CHAR_UPPER)) tokens++;
      inWord = true;
    }
    prevLower = kind === CHAR_LOWER;
  }

  // Apply sub-word correction: BPE tokenizers often split long words
  // into sub-word pieces, so raw token count underestimates slightly
  return cjkCount + Math.ceil(tokens * 1.3);
}

// KEA-9197: chat-style requests are estimated from the prompt content, not the serialized
// envelope. Overheads follow the OpenAI cookbook ("How to count tokens with tiktoken"): each
// message costs a few framing tokens for its role and delimiters, and every reply is primed
// with a few more. A system prompt or instructions field counts as one more message.
const TOKENS_PER_MESSAGE = 4;
const TOKENS_REPLY_PRIMING = 3;
// Image, audio and file parts are not text: their base64 payload says nothing about the token
// cost. Same flat per-part figure as IMAGE_TOKEN_ESTIMATE in services/contextManager.ts.
const NON_TEXT_PART_TOKENS = 1200;
const NON_TEXT_PART_TYPES = new Set([
  "image",
  "image_url",
  "input_image",
  "audio",
  "input_audio",
  "file",
  "input_file",
  "document",
]);
const NON_TEXT_PART_KEYS = ["image_url", "input_audio", "inlineData", "fileData", "source"];

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** Strings are counted as text; any other JSON value (tool arguments, inputs) as its JSON. */
function estimateJsonOrText(value: unknown): number {
  if (value === undefined || value === null) return 0;
  if (typeof value === "string") return estimateTokenCount(value);
  return estimateTokenCount(JSON.stringify(value));
}

function isNonTextPart(part: JsonRecord): boolean {
  if (typeof part.type === "string" && NON_TEXT_PART_TYPES.has(part.type)) return true;
  return NON_TEXT_PART_KEYS.some((key) => part[key] !== undefined);
}

/** Tool calls/results inside a content part (Claude tool_use/tool_result, Gemini functionCall). */
function estimateToolPart(part: JsonRecord): number | null {
  if (part.type === "tool_use" || part.type === "server_tool_use") {
    return estimateJsonOrText(part.name) + estimateJsonOrText(part.input);
  }
  if (part.type === "tool_result") return estimateContent(part.content);
  const call = part.functionCall ?? part.functionResponse;
  if (isRecord(call)) {
    return estimateJsonOrText(call.name) + estimateJsonOrText(call.args ?? call.response);
  }
  return null;
}

function estimatePart(part: unknown): number {
  if (typeof part === "string") return estimateTokenCount(part);
  if (!isRecord(part)) return 0;
  if (typeof part.text === "string") return estimateTokenCount(part.text);
  if (typeof part.thinking === "string") return estimateTokenCount(part.thinking);
  const toolTokens = estimateToolPart(part);
  if (toolTokens !== null) return toolTokens;
  if (isNonTextPart(part)) return NON_TEXT_PART_TOKENS;
  // Unknown part shape: keep the previous whole-JSON estimate rather than dropping it.
  return estimateJsonOrText(part);
}

/** A content value: a string, an array of parts, or one part object. */
function estimateContent(content: unknown): number {
  if (Array.isArray(content)) return content.reduce((sum, part) => sum + estimatePart(part), 0);
  return estimatePart(content);
}

function estimateFunctionCall(call: unknown): number {
  if (!isRecord(call)) return 0;
  return estimateJsonOrText(call.name) + estimateJsonOrText(call.arguments);
}

function estimateToolCalls(toolCalls: unknown): number {
  if (!Array.isArray(toolCalls)) return 0;
  return toolCalls.reduce(
    (sum: number, call) => sum + estimateFunctionCall(isRecord(call) ? call.function : null),
    0
  );
}

/** Reasoning summaries carried back in a Responses input array. */
function estimateSummary(summary: unknown): number {
  return Array.isArray(summary) ? estimateContent(summary) : 0;
}

// Fields of a chat message (OpenAI/Claude), a Responses input item or a Gemini content entry
// that carry prompt text. An item with none of them is estimated from its JSON.
const MESSAGE_FIELD_ESTIMATORS: Array<[string, (value: unknown) => number]> = [
  ["content", estimateContent],
  ["parts", estimateContent],
  ["name", estimateJsonOrText],
  ["tool_calls", estimateToolCalls],
  ["function_call", estimateFunctionCall],
  ["arguments", estimateJsonOrText],
  ["output", estimateContent],
  ["input", estimateJsonOrText],
  ["summary", estimateSummary],
  ["text", estimateJsonOrText],
];

function estimateMessage(message: unknown): number {
  if (typeof message === "string") return TOKENS_PER_MESSAGE + estimateTokenCount(message);
  if (!isRecord(message)) return 0;
  let tokens = 0;
  let recognized = false;
  for (const [field, estimate] of MESSAGE_FIELD_ESTIMATORS) {
    if (message[field] === undefined) continue;
    recognized = true;
    tokens += estimate(message[field]);
  }
  if (!recognized) tokens = estimateJsonOrText(message);
  return TOKENS_PER_MESSAGE + tokens;
}

function estimateMessageList(messages: unknown): number {
  if (typeof messages === "string") return estimateMessage(messages);
  if (!Array.isArray(messages)) return 0;
  return messages.reduce((sum: number, message) => sum + estimateMessage(message), 0);
}

/** system (string or blocks), instructions, systemInstruction ({ parts } or a string). */
function estimateSystemPrompt(value: unknown): number {
  const content = isRecord(value) && value.parts !== undefined ? value.parts : value;
  return TOKENS_PER_MESSAGE + estimateContent(content);
}

const PROMPT_FIELD_ESTIMATORS: Array<[string, (value: unknown) => number]> = [
  ["system", estimateSystemPrompt],
  ["instructions", estimateSystemPrompt],
  ["systemInstruction", estimateSystemPrompt],
  ["system_instruction", estimateSystemPrompt],
  ["messages", estimateMessageList],
  ["input", estimateMessageList],
  ["contents", estimateMessageList],
];

/**
 * Estimate the prompt from its content fields. Returns null when the body has no prompt
 * field this estimator knows, so the caller can fall back to the whole-body estimate.
 */
function estimatePromptContent(record: JsonRecord): number | null {
  let tokens = 0;
  let recognized = false;
  for (const [field, estimate] of PROMPT_FIELD_ESTIMATORS) {
    const value = record[field];
    if (value === undefined || value === null) continue;
    recognized = true;
    tokens += estimate(value);
  }
  return recognized ? tokens + TOKENS_REPLY_PRIMING : null;
}

/** Tool definitions are JSON schemas: verbose, so they use a chars-per-token ratio. */
function estimateToolDefinitions(record: JsonRecord): number {
  let tokens = 0;
  for (const field of ["tools", "functions"]) {
    const value = record[field];
    if (Array.isArray(value)) {
      tokens += Math.ceil(JSON.stringify(value).length / CHARS_PER_TOKEN_SCHEMA);
    }
  }
  return tokens;
}

// #20086: callers outside the stream (cursor executor, finalizeStreamingUsage, estimateUsage)
// re-estimated the whole request body on every call. Memoize per body object; entries go
// away with the body.
const estimatedInputTokensCache = new WeakMap<object, number>();

/**
 * Estimate input tokens from request body.
 * Counts the prompt content (system/instructions, messages, Responses input, Gemini contents,
 * tool calls and results) rather than the serialized envelope (model, stream, max_tokens, ...),
 * so a one-line test send is not metered as ~80 tokens (KEA-9197). Tool definitions are
 * estimated separately as JSON schemas. A body with no known prompt field falls back to
 * estimating its whole JSON, so an unknown format never estimates to 0.
 */
export function estimateInputTokens(body: unknown) {
  if (!body || typeof body !== "object") return 0;
  const cached = estimatedInputTokensCache.get(body);
  if (cached !== undefined) return cached;

  const record = body as JsonRecord;

  try {
    const toolTokens = estimateToolDefinitions(record);
    let messageTokens = estimatePromptContent(record);
    if (messageTokens === null) {
      const { tools, functions, ...bodyWithoutTools } = record;
      messageTokens = estimateTokenCount(JSON.stringify(bodyWithoutTools));
    }

    const result = messageTokens + toolTokens;
    estimatedInputTokensCache.set(body, result);
    return result;
  } catch {
    // Fallback if stringify fails
    estimatedInputTokensCache.set(body, 0);
    return 0;
  }
}

/**
 * Estimate output tokens from content length.
 * Uses improved heuristic when possible, falls back to length-based estimation.
 */
export function estimateOutputTokens(contentLength: number | null | undefined) {
  if (!contentLength || contentLength <= 0) return 0;
  // When we only have a character count, use 4 chars/token with sub-word correction
  return Math.max(1, Math.ceil(contentLength / 3.5));
}
