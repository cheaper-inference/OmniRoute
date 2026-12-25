/**
 * A Claude subscription can answer a request that carries the long-context beta with
 *   429 Usage credits are required for long context requests
 * It is an entitlement check on that account and model, not a spent quota: the same request is
 * served without the beta, in the standard window. So it is sent again once without it, and the
 * account does not enter a cooldown.
 *
 * The refusal is remembered for an hour per connection AND model: a plan can include the window for
 * one model and ask for credits on another.
 *
 * Whoever asked for 1M may then send more than the standard window holds. The upstream refuses that
 * by size, so the reason the window is smaller is added to its message.
 */
import { HTTP_STATUS } from "../../config/constants.ts";
import { readErrorBodyText } from "../../utils/error.ts";
import { lruMap } from "../../utils/lruMap.ts";
import { CONTEXT_1M, dropBetas } from "./betaRejectionRecovery.ts";

const CREDITS_REQUIRED = /\busage credits are required for long context requests\b/i;
const OVERFLOW = /\bprompt is too long\b|\bcontext (?:limit|window|length)\b/i;
const WHY_SMALLER =
  "The 1M context window is off for this request: this Claude account needs usage credits to use it with this model.";
const REMEMBER_MS = 60 * 60 * 1000;
const BETAS = new Set([CONTEXT_1M]);

const refusedUntil = lruMap<number>(500);

interface RecoveryTarget {
  provider: string;
  connectionId?: string | null;
  model: string;
  log?: { info?: (tag: string, message: string) => void } | null;
}

interface Attempt {
  response: Response;
  url: string;
  /** Outbound headers (mutated: the beta is removed when it is refused). */
  headers: Record<string, string>;
  fetchOptions: RequestInit;
  fetchFn: (url: string, options: RequestInit) => Promise<Response>;
}

/** Adds the reason to a size refusal, after its own text: Claude Code compacts on that text. */
async function explainOverflow(response: Response): Promise<Response> {
  if (response.status !== HTTP_STATUS.BAD_REQUEST) return response;
  const text = await readErrorBodyText(response.clone()).catch(() => "");
  let body: { error?: { message?: unknown } } | null;
  try {
    body = JSON.parse(text);
  } catch {
    return response;
  }
  const message = body?.error?.message;
  if (typeof message !== "string" || !OVERFLOW.test(message)) return response;

  void response.body?.cancel().catch(() => undefined);
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  return new Response(
    JSON.stringify({ ...body, error: { ...body.error, message: `${message}. ${WHY_SMALLER}` } }),
    { status: response.status, statusText: response.statusText, headers }
  );
}

/** One per client request, so its own retries never send the refused beta again. */
export function createLongContextCreditsRecovery(target: RecoveryTarget) {
  const { provider, connectionId, model, log } = target;
  const key = connectionId ? `${provider}::${connectionId}::${model}` : null;
  let refused = key !== null && (refusedUntil.get(key) ?? 0) > Date.now();
  let withheld = false;

  return {
    /** Leave the beta out when it is known to be refused. Mutates `headers`. */
    prepare(headers: Record<string, string>): void {
      withheld = refused && dropBetas(headers, BETAS).length > 0;
    },

    async recover({ response, url, headers, fetchOptions, fetchFn }: Attempt): Promise<Response> {
      let answer = response;
      if (response.status === HTTP_STATUS.RATE_LIMITED && !refused) {
        const text = await readErrorBodyText(response.clone()).catch(() => "");
        if (CREDITS_REQUIRED.test(text) && dropBetas(headers, BETAS).length > 0) {
          refused = true;
          withheld = true;
          if (key) refusedUntil.set(key, Date.now() + REMEMBER_MS);
          log?.info?.(
            "ANTHROPIC_BETA",
            `Upstream 429 asks for usage credits to use the 1M context window (${provider}/${model}), resending once without it`
          );
          void response.body?.cancel().catch(() => undefined);
          answer = await fetchFn(url, { ...fetchOptions, headers });
        }
      }
      return withheld ? explainOverflow(answer) : answer;
    },
  };
}
