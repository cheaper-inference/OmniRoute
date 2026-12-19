/**
 * ModelScope (Alibaba 魔搭) and the Alibaba Model Studio family front the same
 * Aliyun account. Two upstream refusals are ACCOUNT facts, not model facts:
 *
 *  - `Aliyun account is not real-name verified` — the Aliyun account has not
 *    completed mainland real-name verification (实名认证);
 *  - `Please bind your Alibaba Cloud account` — the ModelScope account is not
 *    linked to an Aliyun account yet.
 *
 * Every model on the connection hits the same wall, so recording them as the
 * #3027 per-model `forbidden` lockout left the connection "active" while every
 * sibling model kept trying the dead account (#22817). Like Vertex
 * (`isVertexConnectionWidePermissionDenied`), only POSITIVE evidence of an
 * account-state body opts the 403 out of the per-model lockout; any other 403
 * keeps the safer per-model default — a genuine model-access refusal (#16824,
 * `invalid_model` / "The model does not exist or you do not have access to
 * it.") must stay model-scoped.
 *
 * Kept to its own module so the call site in
 * `./auth.ts::markAccountUnavailable()` stays thin wiring, without growing the
 * frozen `auth.ts` file (`config/quality/file-size-baseline.json`).
 */
import { isAlibabaModelStudioProvider } from "@omniroute/open-sse/services/alibabaFreeTier.ts";

// Bounded, non-overlapping patterns (ReDoS): literal phrases plus one optional
// hyphen class — no nested or unbounded quantifiers. The Chinese phrases are
// the wording ModelScope's own docs and error surfaces use for the two gates.
const ACCOUNT_STATE_PATTERNS: RegExp[] = [
  /not real[- ]?name verified/i,
  /please bind your alibaba cloud account/i,
  /绑定阿里云/u,
  /实名认证/u,
];

/** Positive evidence that a 403 body names the Aliyun account state, not a model. */
export function isAliyunAccountState403(errorText: string | null | undefined): boolean {
  if (!errorText) return false;
  return ACCOUNT_STATE_PATTERNS.some((pattern) => pattern.test(errorText));
}

/**
 * Providers whose upstream accounts are Aliyun accounts: ModelScope itself and
 * the Alibaba Model Studio family (which answers the same account-state 403s).
 */
export function isAliyunAccountStateProvider(provider: string | null | undefined): boolean {
  if (!provider) return false;
  if (provider.trim().toLowerCase() === "modelscope") return true;
  return isAlibabaModelStudioProvider(provider);
}
