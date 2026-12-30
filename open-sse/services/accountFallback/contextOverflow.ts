// Shared context-overflow text classifier consumed by accountFallback.ts and
// combo routing (comboPredicates, executeTargetAttempt, executeTargetClassify).
// Leaf module: no imports from ../accountFallback.ts or combo/ — pure regexes
// and functions, dependency-free so it cannot create an import cycle.
// Keep in sync with the public re-exports in accountFallback.ts.

// Context overflow patterns — the prompt exceeds the model's maximum context length,
// or the request body exceeds an upstream list cap (Pydantic
// "List should have at most N items after validation").
// Different providers phrase this differently. Used to decide whether a 400 error
// should trigger combo fallback (a different model may have a larger context window).
// Exported so combo.ts's isContextOverflow400() guard (open-sse/services/combo.ts)
// can reuse this single source of truth instead of maintaining its own,
// independently-drifting pattern list (see issue #6637).
// Upstream Pydantic validators reject oversized request bodies with
// "List should have at most N items after validation".
export const MESSAGE_COUNT_LIMIT_RE = /\blist should have at most\b/i;
export const CONTEXT_OVERFLOW_PATTERNS = [
  /\binput is too long\b/i,
  /\binput too long\b/i,
  /\bcontext.*(too long|exceeded|overflow|limit)/i,
  /\btoo many tokens\b/i,
  /\bprompt is too long\b/i,
  /\bcontext window/i,
  /\bmaximum context/i,
  // "The prompt is longer than the model's context length" (Kimi/Moonshot and gateways in front of
  // it) and "exceeds the context length". Not a bare `context length`: a validation echo such as
  // "context length must be an integer" is not an overflow.
  /\blonger than\b[^.]*\bcontext[ _-]?length\b/i,
  /\bexceed(?:s|ed|ing)?\b[^.]*\bcontext[ _-]?length\b/i,
  // Safe: every consumer routes through isContextOverflowText(), which excludes TPM/RPM wording first.
  /\bmax.*token/i,
  /\btoken limit/i,
  /\brequest too large\b/i,
  // Upstream Pydantic validators reject oversized request bodies with
  // "List should have at most N items after validation". Combo routing has a
  // much larger default messages budget than upstream gateways (e.g. aethercomputee
  // caps the `messages` list at 500 items for glm-5.4 / mimo-2.6-flash), so a combo
  // target reaching that upstream cap must fall over to a target with a higher
  // limit instead of being treated as a malformed request and abandoned.
  MESSAGE_COUNT_LIMIT_RE,
];

/** Rate-limit TPM/RPM wording must never be treated as context overflow. */
export function isTokenRateLimitWording(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  return (
    /maximum input tokens?\s+per\s+(?:minute|second|hour|day)\b/i.test(text) ||
    /\btokens?\s+per\s+(?:minute|second|hour|day)\b/i.test(text) ||
    /\btpm\b/i.test(text) ||
    /\brpm\b/i.test(text)
  );
}

// Phrases that only a real context overflow uses; they outrank the validation exclusion below.
// Pydantic's "List should have at most N items after validation" means the request body is too
// large for this target, not a malformed parameter, so it must not be suppressed by the
// invalid_value / parameter-validation exclusion.
const STRONG_CONTEXT_OVERFLOW_RE =
  /\b(?:maximum context|context (?:length|window))\b|context_length_exceeded|\b(?:prompt is |input (?:is )?)too long\b|\blist should have at most\b/i;

/** Shared context-overflow text match with TPM/RPM and parameter-validation exclusions. */
export function isContextOverflowText(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  if (isTokenRateLimitWording(text)) return false;
  if (!STRONG_CONTEXT_OVERFLOW_RE.test(text)) {
    if (/\b(?:invalid_value|invalid_type)\b/i.test(text)) return false;
    if (
      /\b(?:max_tokens|max_completion_tokens|max_output_tokens)\b/i.test(text) &&
      /\b(?:invalid|illegal|param(?:eter)?|expected|must be|range)\b/i.test(text)
    ) {
      return false;
    }
  }
  return CONTEXT_OVERFLOW_PATTERNS.some((p) => p.test(text));
}

/**
 * Whether the error text reports a Pydantic "List should have at most N
 * items after validation" cap — an upstream cap on the request body
 * (e.g. the `messages` list).
 */
export function isMessageCountLimitText(errorText: string | null | undefined): boolean {
  if (!errorText) return false;
  return MESSAGE_COUNT_LIMIT_RE.test(errorText);
}

/**
 * Whether the text is a context overflow that is message-count-only:
 * it matches the message-count wording and carries no estimated
 * input token count.
 */
export function isMessageCountOnlyOverflowText(errorText: string | null | undefined): boolean {
  return (
    isContextOverflowText(errorText) &&
    isMessageCountLimitText(errorText) &&
    extractEstimatedInputTokensFromOverflowText(errorText) === null
  );
}

/**
 * Extract estimated/observed input token count from a context-overflow error
 * message when present (OmniRoute, Claude, OpenAI, and Gemini formats),
 * supporting optional comma separators.
 */
export function extractEstimatedInputTokensFromOverflowText(
  errorText: string | null | undefined
): number | null {
  if (!errorText) return null;
  const match =
    errorText.match(/estimated\s+([\d,]+)\s+input\s+tokens/i) ||
    errorText.match(/prompt\s+is\s+too\s+long:\s*([\d,]+)\s+tokens/i) ||
    errorText.match(/your\s+messages\s+resulted\s+in\s+([\d,]+)\s+tokens/i) ||
    errorText.match(/input\s+token\s+count\s*\(\s*([\d,]+)\s*\)\s+exceeds/i);
  if (!match) return null;
  const parsed = Number.parseInt(match[1].replace(/,/g, ""), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}
