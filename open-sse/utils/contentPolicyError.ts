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

/** Exact upstream refusal identifiers, not text heuristics or account-health signals. */
export function isContentPolicyRefusal(error?: { code?: unknown; type?: unknown } | null): boolean {
  return [error?.code, error?.type].some(
    (value) => typeof value === "string" && CONTENT_POLICY_REFUSAL_CODES.has(value.toLowerCase())
  );
}
