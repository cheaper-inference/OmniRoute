/**
 * Aliyun-family account-state 403s are connection-wide facts, not per-model
 * facts. When a ModelScope (api-inference.modelscope.cn) or Model Studio
 * (dashscope) connection's account itself is the problem — real-name
 * verification missing, or the required Alibaba Cloud account not bound —
 * every model on that connection fails the same way (#22817). Reported bodies:
 *
 * - `403 Aliyun account is not real-name verified`
 * - `403 Please bind your Alibaba Cloud account`
 *
 * Treating them as a per-model lockout parks one model, leaves the connection
 * "active", and labels the failure "per-model access/subscription" — sending
 * the operator looking for a per-model permission that does not exist.
 *
 * Only returns true on POSITIVE evidence of an account-state body; any other
 * text (including genuine model-access 403s like "无权访问模型 <id>") keeps the
 * existing per-model lockout behavior, which is the safer default and the
 * opposite case of #16824. Mirrors the extraction shape of
 * `./vertexErrorClassifier.ts` so the call site in
 * `./auth.ts::markAccountUnavailable()` stays thin wiring without growing the
 * frozen `auth.ts` file (`config/quality/file-size-baseline.json`).
 */
const ALIYUN_ACCOUNT_STATE_PATTERNS: ReadonlyArray<RegExp> = [
  /\bnot real[- ]name verified\b/i,
  /\bbind your (?:alibaba cloud|aliyun) account\b/i,
] as const;

/**
 * The Aliyun-family providers that front the same account-state checks:
 * ModelScope API-Inference, Model Studio (international + China), and the
 * Alibaba Token Plan coding key. Each of them can answer any 403 in this
 * family with one of the account-state bodies above.
 */
const ALIYUN_FAMILY_PROVIDER_IDS: ReadonlySet<string> = new Set([
  "modelscope",
  "alibaba",
  "alibaba-cn",
  "ali",
  "bailian-coding-plan",
]);

export function isAliyunFamilyProvider(provider: string | null | undefined): boolean {
  if (!provider) return false;
  return ALIYUN_FAMILY_PROVIDER_IDS.has(provider.toLowerCase());
}

export function isAliyunAccountStatePermissionDenied(
  provider: string | null | undefined,
  errorText: string | null | undefined
): boolean {
  if (!isAliyunFamilyProvider(provider) || !errorText) return false;
  return ALIYUN_ACCOUNT_STATE_PATTERNS.some((pattern) => pattern.test(errorText));
}
