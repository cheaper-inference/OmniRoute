// Anthropic's out-of-credit / API-usage-limit answers are HTTP 400 with no
// structured credit code:
//   {"type":"error","error":{"type":"invalid_request_error",
//     "message":"Your credit balance is too low to access the Anthropic API. ..."}}
//   {"type":"error","error":{"type":"invalid_request_error",
//     "message":"You have reached your specified API usage limits. You will regain access on ..."}}
// The balance/limit belongs to the whole API key, so it is account-level even on an
// anthropic-compatible-* node (#20968, #21250). The match is deliberately narrow (anchored
// phrase + Anthropic envelope, tolerating OmniRoute's `[400]: ` log/error prefix) because
// a 400 can echo caller input mid-message.

const ANTHROPIC_CREDIT_BALANCE_PHRASE = "your credit balance is too low";
const ANTHROPIC_USAGE_LIMIT_PHRASE = "you have reached your specified api usage limits";
const ANTHROPIC_CREDIT_PHRASES = [
  ANTHROPIC_CREDIT_BALANCE_PHRASE,
  ANTHROPIC_USAGE_LIMIT_PHRASE,
] as const;
const ANTHROPIC_CREDIT_ERROR_TYPES = new Set(["invalid_request_error", "billing_error"]);
const ANTHROPIC_CREDIT_PROVIDER_PREFIX = "anthropic-compatible-";
const STATUS_PREFIX_RE = /^\[\d{3}\]:\s*/;
const REGAIN_ACCESS_DATE_RE = /\bregain access on\s+\d{4}-\d{2}-\d{2}/i;
// Claude OAuth (`claude`) answers in the same envelope, and its out-of-credit body can
// arrive as a 429 `rate_limit_error`. Read only as a credit-text anchor
// (creditsExhaustedForStatus.ts); the account-scope decision in checkFallbackError
// keeps ANTHROPIC_CREDIT_ERROR_TYPES above.
const CLAUDE_CREDIT_ANCHOR_ERROR_TYPES = new Set([
  ...ANTHROPIC_CREDIT_ERROR_TYPES,
  "rate_limit_error",
]);

export function isAnthropicCreditProvider(provider: string | null | undefined): boolean {
  if (typeof provider !== "string") return false;
  const normalized = provider.toLowerCase();
  return (
    normalized === "anthropic" ||
    normalized === "claude" ||
    normalized.startsWith(ANTHROPIC_CREDIT_PROVIDER_PREFIX)
  );
}

function parseEnvelope(text: string): Record<string, unknown> | null {
  try {
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function extractAnthropicCreditMessage(
  text: string,
  errorTypes: ReadonlySet<string> = ANTHROPIC_CREDIT_ERROR_TYPES
): string | null {
  const trimmed = String(text || "")
    .trim()
    .replace(STATUS_PREFIX_RE, "")
    .trim();
  if (!trimmed.startsWith("{")) {
    return trimmed;
  }
  const root = parseEnvelope(trimmed);
  const inner = root?.error;
  if (!root || root.type !== "error" || !inner || typeof inner !== "object") return null;
  const { type, message } = inner as Record<string, unknown>;
  if (typeof type !== "string" || !errorTypes.has(type)) return null;
  return typeof message === "string" ? message : null;
}

function matchesAnthropicCreditPhrase(message: string): boolean {
  const lower = message.trim().toLowerCase();
  return ANTHROPIC_CREDIT_PHRASES.some((phrase) => lower.startsWith(phrase));
}

/** True when an Anthropic 400 body reports a timed API usage limit with a "regain access on" date. */
export function isAnthropicUsageLimitWithReset(text: string): boolean {
  const message = extractAnthropicCreditMessage(text);
  if (!message) return false;
  const lower = message.trim().toLowerCase();
  return lower.startsWith(ANTHROPIC_USAGE_LIMIT_PHRASE) && REGAIN_ACCESS_DATE_RE.test(message);
}

/** True for Anthropic's credit-balance or specified API usage-limit 400 body (JSON envelope or bare/status-prefixed message). */
export function isAnthropicAccountCreditExhausted(text: string): boolean {
  const message = extractAnthropicCreditMessage(text);
  return message != null && matchesAnthropicCreditPhrase(message);
}

/** The same body from Claude OAuth, where it may also carry `rate_limit_error`. */
export function isClaudeOAuthCreditExhausted(
  provider: string | null | undefined,
  text: string
): boolean {
  if (provider !== "claude") return false;
  const message = extractAnthropicCreditMessage(text, CLAUDE_CREDIT_ANCHOR_ERROR_TYPES);
  return (
    message != null && message.trim().toLowerCase().startsWith(ANTHROPIC_CREDIT_BALANCE_PHRASE)
  );
}
