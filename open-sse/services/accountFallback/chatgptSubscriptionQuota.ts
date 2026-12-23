/**
 * #23854 — ChatGPT's "Subscription Sharing usage limit" is a renewing
 * account-wide quota window, not a request-shape error. OpenAI documents the
 * structured code `subscription_sharing_usage_limit_exceeded`; some surfaces
 * only relay the sentence, so both forms identify the same connection quota.
 *
 * Kept separate from quotaTextCooldowns.ts so the stream normalizer, the
 * request-scope predicates and the fallback engine can share one bounded
 * wording/code check without importing the fallback graph.
 */

export const CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE =
  "subscription_sharing_usage_limit_exceeded";

const CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_PHRASE = "subscription sharing usage limit";

function normalizedToken(value: unknown): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value).trim().toLowerCase()
    : "";
}

export function isChatGPTSubscriptionSharingQuotaCode(value: unknown): boolean {
  return normalizedToken(value) === CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE;
}

export function isChatGPTSubscriptionSharingQuotaText(text: unknown): boolean {
  if (typeof text !== "string") return false;
  const lower = text.toLowerCase();
  return (
    lower.includes(CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_PHRASE) ||
    lower.includes(CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE)
  );
}

function structuredCodeMatches(structured: unknown): boolean {
  if (!structured || typeof structured !== "object") return false;
  const record = structured as { code?: unknown; type?: unknown };
  return (
    isChatGPTSubscriptionSharingQuotaCode(record.code) ||
    isChatGPTSubscriptionSharingQuotaCode(record.type)
  );
}

function isChatGPTProvider(provider: unknown): boolean {
  return typeof provider === "string" && provider.trim().toLowerCase() === "chatgpt";
}

/**
 * Provider-scoped form. The structured code is unambiguous on any status; the
 * prose form only counts on a 429 so a 400 echoing caller text cannot match.
 */
export function isChatGPTSubscriptionSharingQuota(
  provider: string | null | undefined,
  status: number | null | undefined,
  errorText: unknown,
  structured?: unknown
): boolean {
  if (!isChatGPTProvider(provider)) return false;
  if (structuredCodeMatches(structured)) return true;
  return status === 429 && isChatGPTSubscriptionSharingQuotaText(errorText);
}

/** Provider-less form for normalized stream failures and HTTP error bodies. */
export function isChatGPTSubscriptionSharingQuotaFailure(
  status: number | null | undefined,
  errorText: unknown,
  structured?: unknown
): boolean {
  if (structuredCodeMatches(structured)) return true;
  return status === 429 && isChatGPTSubscriptionSharingQuotaText(errorText);
}
