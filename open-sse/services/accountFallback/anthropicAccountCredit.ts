// Anthropic's out-of-credit answer is an HTTP 400 with no structured credit code:
//   {"type":"error","error":{"type":"invalid_request_error",
//     "message":"Your credit balance is too low to access the Anthropic API. ..."}}
// The balance belongs to the whole API key, so it is account-level even on an
// anthropic-compatible-* node (#20968). The match is deliberately narrow (fixed
// phrase + Anthropic envelope) because a 400 can echo caller input.

const ANTHROPIC_CREDIT_PHRASE = "your credit balance is too low";
const ANTHROPIC_CREDIT_ERROR_TYPES = new Set(["invalid_request_error", "billing_error"]);
const ANTHROPIC_CREDIT_PROVIDER_PREFIX = "anthropic-compatible-";
// Claude OAuth (`claude`) answers in the same envelope, and its out-of-credit body can
// arrive as a 429 `rate_limit_error`. Read only as a credit-text anchor
// (creditsExhaustedForStatus.ts); the account-scope decision in checkFallbackError
// keeps ANTHROPIC_CREDIT_ERROR_TYPES above.
const CLAUDE_CREDIT_ANCHOR_ERROR_TYPES = new Set([
  ...ANTHROPIC_CREDIT_ERROR_TYPES,
  "rate_limit_error",
]);

export function isAnthropicCreditProvider(provider: string | null | undefined): boolean {
  return (
    typeof provider === "string" &&
    (provider === "anthropic" || provider.startsWith(ANTHROPIC_CREDIT_PROVIDER_PREFIX))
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

function isAnthropicCreditBody(
  text: string,
  errorTypes: ReadonlySet<string>,
  envelopeOnly = false
): boolean {
  const trimmed = String(text || "").trim();
  if (!trimmed.startsWith("{")) {
    return !envelopeOnly && trimmed.toLowerCase().startsWith(ANTHROPIC_CREDIT_PHRASE);
  }
  const root = parseEnvelope(trimmed);
  const inner = root?.error;
  if (!root || root.type !== "error" || !inner || typeof inner !== "object") return false;
  const { type, message } = inner as Record<string, unknown>;
  return (
    typeof type === "string" &&
    errorTypes.has(type) &&
    typeof message === "string" &&
    message.toLowerCase().startsWith(ANTHROPIC_CREDIT_PHRASE)
  );
}

/** True for Anthropic's "credit balance is too low" body (JSON envelope, or the bare message). */
export function isAnthropicAccountCreditExhausted(text: string): boolean {
  return isAnthropicCreditBody(text, ANTHROPIC_CREDIT_ERROR_TYPES);
}

/** The same body from Claude OAuth, where it may also carry `rate_limit_error`.
 *  `envelopeOnly` drops the bare-sentence form (a 400 can echo caller text). */
export function isClaudeOAuthCreditExhausted(
  provider: string | null | undefined,
  text: string,
  { envelopeOnly = false }: { envelopeOnly?: boolean } = {}
): boolean {
  return (
    provider === "claude" &&
    isAnthropicCreditBody(text, CLAUDE_CREDIT_ANCHOR_ERROR_TYPES, envelopeOnly)
  );
}
