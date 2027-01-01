// Exact upstream refusal identifiers. Azure OpenAI reports content_filter with the inner code
// ResponsibleAIPolicyViolation; Alibaba Model Studio reports DataInspectionFailed (also spelled
// data_inspection_failed); NewAPI proxies report sensitive_words_detected, as HTTP 500;
// OpenAI Images reports moderation_blocked.
const CONTENT_POLICY_REFUSAL_CODES: ReadonlySet<string> = new Set([
  "cyber_policy",
  "content_policy_violation",
  "content_filter",
  "responsibleaipolicyviolation",
  "datainspectionfailed",
  "data_inspection_failed",
  "sensitive_words_detected",
  "moderation_blocked",
]);

/**
 * The refusal code for a provider that reports a blocked prompt by status alone. Ant Ling answers
 * 428 when its moderation blocks a prompt, and documents the status for nothing else
 * (https://developer.ant-ling.com/en/docs/api-reference/api-guide/error-code/).
 */
export function contentPolicyCodeForStatus(
  provider: string | null | undefined,
  status: number
): string | null {
  return provider === "ant-ling" && status === 428 ? "content_filter" : null;
}

/** Exact upstream refusal identifiers, not text heuristics or account-health signals. */
export function isContentPolicyRefusal(error?: { code?: unknown; type?: unknown } | null): boolean {
  return [error?.code, error?.type].some(
    (value) => typeof value === "string" && CONTENT_POLICY_REFUSAL_CODES.has(value.toLowerCase())
  );
}
