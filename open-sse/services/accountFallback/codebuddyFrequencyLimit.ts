/**
 * accountFallback/codebuddyFrequencyLimit.ts: CodeBuddy CN frequency limit (code 6004).
 *
 * The gateway reports a frequency limit with `code: 6004` and a message that carries a
 * naive China Standard Time stamp ("... 2026-12-07 00:00:00"). It does not always arrive as
 * HTTP 429: a 403 or a relayed 200 error envelope was classified by status alone, so the
 * connection got the short transient cooldown and was hit again before the stated time.
 *
 * With a usable future stamp the connection cools down until then. Without one, or with a
 * stamp already past, the verdict is the ordinary rate-limit backoff the caller scales.
 * A 429 is not handled here: it keeps following the provider profile's retry-hint setting.
 */
import { parseIsoDateTimeResetMs } from "../quotaResetParsing.ts";
import { extractJsonErrorFields } from "../../utils/tencentEnvelope.ts";

const CODEBUDDY_CN_PROVIDERS = new Set(["codebuddy-cn", "cbcn"]);
const FREQUENCY_LIMIT_CODE = "6004";

/** True for a CodeBuddy CN frequency-limit body (code 6004, structured or in the JSON body). */
function isCodeBuddyFrequencyLimit(errorText: string, structuredCode?: string | null): boolean {
  if (structuredCode != null && String(structuredCode) === FREQUENCY_LIMIT_CODE) return true;
  try {
    return String(extractJsonErrorFields(JSON.parse(errorText)).errorCode) === FREQUENCY_LIMIT_CODE;
  } catch {
    return false;
  }
}

/**
 * The cooldown (ms) until the stamp in a CodeBuddy CN code-6004 error, `0` when the error is
 * a 6004 without a usable future stamp, or `null` when this is not a handled 6004 error.
 */
export function codeBuddyFrequencyLimitCooldownMs(
  provider: string | null | undefined,
  status: number,
  errorText: string,
  structuredCode: string | null | undefined,
  maxMs: number
): number | null {
  if (status === 429 || !provider || !CODEBUDDY_CN_PROVIDERS.has(provider.toLowerCase())) {
    return null;
  }
  if (!isCodeBuddyFrequencyLimit(errorText, structuredCode)) return null;
  return parseIsoDateTimeResetMs(errorText, maxMs, Date.now(), provider) ?? 0;
}
