/**
 * KooshaPari's plan on #8251: one shared source for model-scoped 400s, so
 * combo dispatch and account fallback quote the same patterns.
 * HouMinXi: a wrapped "invalid" / "Bad Request" that is really "this model is
 * not on this account" advances. A different account may still serve it.
 */

import { isAssistantPrefillUnsupportedError } from "./assistantPrefillError.ts";

export const MODEL_ACCESS_DENIED_PATTERNS = [
  /\binvalid model\b/i,
  /\bmodel.*not.*(?:available|found|supported|accessible)\b/i,
  /\bmodel.*(?:does not exist|doesn't exist)\b/i,
  /\bmodel\b[\s\S]{0,80}?\b(?:does\s+not\s+support|doesn't\s+support|unsupported)\b/i,
  /\b(?:does\s+not\s+support|doesn't\s+support|unsupported)\b[\s\S]{0,80}?\bmodel\b/i,
  /\bunsupported\s+model\b/i,
  /\baccess.*denied.*model\b/i,
  /\bmodel.*access.*denied\b/i,
  /\bplease select a different model\b/i,
  /\bunknown\s+provider\s+for\s+model\b/i,
  /\b(?:access|permission)[\s\S]{0,60}?\bmodel\b/i,
  /\bmodel[\s\S]{0,60}?\b(?:access|permission)\b/i,
];

/**
 * #21868: the Codex backend refuses a model when the CALLER's Codex client is older than the
 * model's minimum version ("The 'gpt-6-luna' model is not supported when using Codex with a
 * ChatGPT account."). The account is entitled and a current client serves the same model in the
 * same second, so this is a property of that single request — never a reason to lock the model
 * or the account for other callers. The sentence also matches {@link isModelScoped400}, so the
 * combo's model-scoped-400 branch has to carve it out explicitly.
 */
export function isClientVersionModelRefusal(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  return /\bis not supported when using codex with a chatgpt account\b/i.test(text);
}

/** #5249 / #2101: model-scoped 400s must not stop the combo. */
export function isModelScoped400(errorText: string | null | undefined): boolean {
  const text = String(errorText || "");
  if (!text) return false;
  // "This model does not support assistant message prefill" is a request-shape
  // rejection, not a missing model — it must never lock the model.
  if (isAssistantPrefillUnsupportedError(text)) return false;
  if (MODEL_ACCESS_DENIED_PATTERNS.some((pattern) => pattern.test(text))) return true;
  return (
    /\bmodel\b[\s\S]{0,80}?\b(?:not\s+supported|unsupported|unknown|unavailable)\b/i.test(text) ||
    /\b(?:not\s+supported|unsupported|unknown)\b[\s\S]{0,80}?\bmodel\b/i.test(text) ||
    /\bunsupported_api_for_model\b/i.test(text) ||
    /\bdoes\s+not\s+support\s+(?:the\s+)?responses\s+api\b/i.test(text)
  );
}
