import { isChatGPTSubscriptionSharingQuota } from "../services/accountFallback/chatgptSubscriptionQuota.ts";
import { isMinimaxSpentWindow } from "../services/quotaTextCooldowns.ts";
import { parseDetailedRetryHintFromJsonBody } from "../services/retryAfterJson.ts";
import { readErrorBodyText } from "../utils/error.ts";

/**
 * Upper bound (ms) on an upstream 429 retry hint for which the executor's
 * intra-URL retry still makes sense. At the default RETRY_CONFIG (2 attempts x
 * 2 s) both same-account retries land within 4 s of the first 429; when the
 * upstream says "retry in 37s" (Gemini free-tier RetryInfo, or a Retry-After
 * header), both retries are guaranteed to hit the same throttle window. They
 * only add two wasted upstream calls and ~4 s of dead wait before the caller
 * gets to rotate to the next account or lock the model with the hint.
 */
export const INTRA_RETRY_MAX_HINT_MS = 4_000;

/** The wait (ms) in the `Retry-After` header, or null when it carries none. */
export function retryAfterHeaderMs(headers: Headers | null | undefined): number | null {
  const raw = headers?.get?.("retry-after");
  if (!raw) return null;
  const seconds = Number(raw.trim());
  if (Number.isFinite(seconds)) return seconds > 0 ? seconds * 1000 : null;
  const at = Date.parse(raw);
  if (!Number.isFinite(at)) return null;
  const waitMs = at - Date.now();
  return waitMs > 0 ? waitMs : null;
}

/**
 * Read the retry hint (ms) a 429 response carries: the `Retry-After` header
 * first, then a JSON body hint (google.rpc.RetryInfo.retryDelay, retry_after_ms,
 * resets_at...). Returns null when the response carries no hint. Reads a clone,
 * so the caller can still consume the original body.
 */
export async function readRateLimitRetryHintMs(response: Response): Promise<number | null> {
  return retryAfterHeaderMs(response.headers) ?? bodyHintMs(await readBodyCopy(response));
}

// Capped at 64 KiB and 5 s like every upstream error body, or at `timeoutMs`. Over the cap gives no
// hint. After a stall only the text read so far is parsed, so a partial body usually gives no hint.
async function readBodyCopy(response: Response, timeoutMs?: number): Promise<string> {
  return readErrorBodyText(response.clone(), undefined, timeoutMs).catch(() => "");
}

function bodyHintMs(text: string): number | null {
  if (!text) return null;
  return parseDetailedRetryHintFromJsonBody(text, Number.MAX_SAFE_INTEGER)?.retryAfterMs ?? null;
}

/**
 * True when a 429 tells us to wait longer than the intra-URL retry window, or names a
 * spent plan window, so the same-account retry should be skipped and the response handed
 * back to the caller (account rotation / model lockout honors the hint from there). The
 * plan limit of a ChatGPT account carries no hint and lasts for hours (#23854).
 */
export async function shouldSkipIntraRetryFor429(
  response: Response,
  provider?: string | null
): Promise<boolean> {
  const headerMs = retryAfterHeaderMs(response.headers);
  // The body may stay open for seconds, so it is read once, and only when the header leaves a doubt.
  if (headerMs !== null && headerMs > INTRA_RETRY_MAX_HINT_MS) return true;
  if (headerMs !== null && provider !== "chatgpt") return false;
  // With a wait in the header, the read ends with it: the caller counts that time as part of the wait.
  const text = await readBodyCopy(response, headerMs ?? undefined);
  if (isChatGPTSubscriptionSharingQuota(provider, response.status, text)) return true;
  const hintMs = headerMs ?? bodyHintMs(text);
  if (hintMs !== null) return hintMs > INTRA_RETRY_MAX_HINT_MS;
  return isMinimaxSpentWindow(provider, text);
}

/**
 * True when the upstream answered `x-should-retry: false` (or `0`): sending the same request
 * again cannot succeed, so the executor must not repeat it against the same target. Only the
 * executor's own repeats read this; whether the caller moves on to another account or combo
 * target is still decided from the status and body.
 */
export function upstreamDeclinesRetry(response: { headers?: Headers | null }): boolean {
  const hint = response.headers?.get?.("x-should-retry")?.trim().toLowerCase();
  return hint === "false" || hint === "0";
}
