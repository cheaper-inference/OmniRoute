/**
 * Upstream rejection of an assistant-prefill request (conversation ends on `assistant`):
 *   400 "This model does not support assistant message prefill. The conversation must end
 *        with a user message."
 * It is a request-shape error, not model availability. Kept narrow on purpose: the text
 * also contains "model does not support", which the broad model-access patterns would
 * otherwise read as "this model is unavailable" and lock a healthy model for an hour.
 *
 * Leaf module (no imports) so the fallback classifiers can depend on it without cycles.
 */
export const ASSISTANT_PREFILL_UNSUPPORTED_PATTERN =
  /\bdoes\s+not\s+support\s+assistant\s+message\s+prefill\b|\bconversation\s+must\s+end\s+with\s+a\s+user\s+message\b/i;

export function isAssistantPrefillUnsupportedError(errorText: string | null | undefined): boolean {
  return ASSISTANT_PREFILL_UNSUPPORTED_PATTERN.test(String(errorText || ""));
}

/** HTTP-status-aware variant: the prefill rejection is a request-shape 400. */
export function isAssistantPrefillUnsupported400(status: number, errorText: string): boolean {
  return status === 400 && isAssistantPrefillUnsupportedError(errorText);
}

const CLAUDE_MODEL_VERSION =
  /claude-(?:opus|sonnet|haiku|fable|mythos)-(\d+)(?:[-.](\d{1,2})(?!\d))?/i;

/**
 * Claude 4.6 and later, and every 5.x family, answer the prefill 400 above on every host that
 * serves them (Anthropic, Vertex AI, Bedrock). Older Claude models and other models accept a
 * trailing assistant turn. The id may carry a host prefix (`us.anthropic.`), a date (`@20261001`)
 * or a version suffix (`-v1:0`); the minor version takes at most two digits so that a dated id
 * such as `claude-opus-4-20250514` reads as 4.0.
 */
export function claudeModelRejectsAssistantPrefill(modelId: string | null | undefined): boolean {
  const match = CLAUDE_MODEL_VERSION.exec(String(modelId || ""));
  if (!match) return false;
  const major = Number(match[1]);
  return major > 4 || (major === 4 && Number(match[2] || 0) >= 6);
}
