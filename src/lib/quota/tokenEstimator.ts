/**
 * tokenEstimator.ts — cheap, deterministic request token-cost estimation.
 *
 * Estimates the token cost of a chat request (input + reserved output) so
 * the quota scheduler can decide whether a connection has budget before
 * dispatching. Not a model — a heuristic:
 *   - chars / 4 approximates tokens for most latin text (OpenAI's classic
 *     heuristic); CJK and code skew higher, so the estimate is a floor.
 *   - max_tokens / max_completion_tokens / max_output_tokens reserves the
 *     output budget when present; otherwise a small default output allowance is used.
 *
 * The estimate deliberately OVER-provisions input (×1.1) so an exhausted
 * budget is not misjudged as available. Errors never throw — a broken
 * estimate degrades to "unknown cost" (scheduler treats as affordable).
 */

export interface TokenCostEstimate {
  /** estimated input tokens (may be 0 when body is unparseable) */
  inputTokens: number;
  /** reserved output budget (max_tokens or default) */
  outputTokens: number;
  /** input + output */
  totalTokens: number;
}

const DEFAULT_OUTPUT_ALLOWANCE = 1024;
const CHARS_PER_TOKEN = 4;
const OVER_PROVISION = 1.1;

/** Count a string's tokens by chars/4 (floor). */
export function estimateStringTokens(text: string): number {
  if (!text) return 0;
  return Math.ceil(text.length / CHARS_PER_TOKEN);
}

/** Count the tokens of a message `content`: a string, or a list of parts with `text`. */
function estimateContentTokens(content: unknown): number {
  if (typeof content === "string") return estimateStringTokens(content);
  if (!Array.isArray(content)) return 0;
  let tokens = 0;
  for (const part of content) {
    if (part && typeof part === "object") {
      const text = (part as Record<string, unknown>).text;
      if (typeof text === "string") tokens += estimateStringTokens(text);
    }
  }
  return tokens;
}

/**
 * Estimate the token cost of an OpenAI-style chat body.
 * Accepts both `messages` (chat.completions) and `input` (Responses API).
 */
export function estimateChatTokenCost(
  body: Record<string, unknown> | null | undefined
): TokenCostEstimate {
  if (!body || typeof body !== "object") {
    return {
      inputTokens: 0,
      outputTokens: DEFAULT_OUTPUT_ALLOWANCE,
      totalTokens: DEFAULT_OUTPUT_ALLOWANCE,
    };
  }

  let inputTokens = 0;

  const messages = body.messages;
  if (Array.isArray(messages)) {
    for (const msg of messages) {
      if (!msg || typeof msg !== "object") continue;
      inputTokens += estimateContentTokens((msg as Record<string, unknown>).content);
    }
  }

  // Responses API: `input` is a string or a list of items; an item carries
  // `content` (a string or `input_text` parts), or `text` directly.
  const input = body.input;
  if (typeof input === "string") {
    inputTokens += estimateStringTokens(input);
  } else if (Array.isArray(input)) {
    for (const item of input) {
      if (!item || typeof item !== "object") continue;
      const { text, content } = item as Record<string, unknown>;
      if (typeof text === "string") inputTokens += estimateStringTokens(text);
      inputTokens += estimateContentTokens(content);
    }
  }

  // The system prompt: `system` (a string or text blocks) or the Responses
  // API's `instructions`.
  inputTokens += estimateContentTokens(body.system);
  if (typeof body.instructions === "string") {
    inputTokens += estimateStringTokens(body.instructions);
  }

  // Reserved output budget: max_tokens / max_completion_tokens /
  // max_output_tokens (Responses API) win; fall back to the default allowance.
  const rawMax =
    typeof body.max_tokens === "number"
      ? body.max_tokens
      : typeof body.max_completion_tokens === "number"
        ? body.max_completion_tokens
        : typeof body.max_output_tokens === "number"
          ? body.max_output_tokens
          : undefined;
  const outputTokens =
    typeof rawMax === "number" && rawMax > 0 ? Math.ceil(rawMax) : DEFAULT_OUTPUT_ALLOWANCE;

  const totalTokens = Math.ceil(inputTokens * OVER_PROVISION) + outputTokens;
  return { inputTokens, outputTokens, totalTokens };
}
