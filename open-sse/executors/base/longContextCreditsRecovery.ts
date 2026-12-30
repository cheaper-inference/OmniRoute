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
 * by size, so the reason the window is smaller is added to its message. Routing reads that reason
 * and tries the next account (longContextAccountLimit.ts). The reason goes on the answer that is
 * left after the other recoveries: any of them can send the request again.
 */
import { HTTP_STATUS } from "../../config/constants.ts";
import { raceClientAbort } from "../../utils/clientAbort.ts";
import { readErrorBodyText } from "../../utils/error.ts";
import { lruMap } from "../../utils/lruMap.ts";
import { retainHttpResponse } from "../../utils/providerHttpAttempts.ts";
import { CONTEXT_1M, dropBetas, hasBeta } from "./betaRejectionRecovery.ts";
import {
  creditsReason,
  REASON_BLOCKED,
  suffixSpendsBlockedUsage,
} from "./longContextAccountLimit.ts";

const CREDITS_REQUIRED =
  /\b(?:usage credits are|extra usage is) required for long context requests\b/i;
const OVERFLOW = /\bprompt is too long\b|\bcontext (?:limit|window|length)\b/i;
const REMEMBER_MS = 60 * 60 * 1000;
const BETAS = new Set([CONTEXT_1M]);

const refusedUntil = lruMap<number>(500);

interface RecoveryTarget {
  provider: string;
  connectionId?: string | null;
  model: string;
  credentials?: Parameters<typeof suffixSpendsBlockedUsage>[2];
  /** The model was asked for with a `[1m]` suffix. */
  extendedContext?: boolean;
  /** Aborts when the client leaves. */
  signal?: AbortSignal | null;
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

/**
 * The text of a refusal, "" when it cannot be read. A body that never closes takes the reader's whole
 * timeout, so a client that leaves ends the wait (AbortError).
 */
function refusalText(response: Response, signal: RecoveryTarget["signal"]): Promise<string> {
  return raceClientAbort(
    readErrorBodyText(response.clone()).catch(() => ""),
    signal
  );
}

/** Adds the reason to a size refusal, after its own text: Claude Code compacts on that text. */
async function explainOverflow(
  response: Response,
  reason: string,
  signal: RecoveryTarget["signal"]
): Promise<Response> {
  if (response.status !== HTTP_STATUS.BAD_REQUEST) return response;
  const text = await refusalText(response, signal);
  let body: { error?: { message?: unknown } } | null;
  try {
    body = JSON.parse(text);
  } catch {
    return response;
  }
  const message = body?.error?.message;
  if (!body || typeof message !== "string" || !OVERFLOW.test(message)) return response;

  void response.body?.cancel().catch(() => undefined);
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  const explained = new Response(
    JSON.stringify({ ...body, error: { ...body.error, message: `${message}. ${reason}` } }),
    { status: response.status, statusText: response.statusText, headers }
  );
  retainHttpResponse(response, explained);
  return explained;
}

/** One per client request, so its own retries never send the refused beta again. */
export function createLongContextCreditsRecovery(target: RecoveryTarget) {
  const { provider, connectionId, model, credentials, extendedContext, signal, log } = target;
  const blocked = !!extendedContext && suffixSpendsBlockedUsage(provider, model, credentials);
  const key = connectionId ? `${provider}::${connectionId}::${model}` : null;
  let refused = key !== null && (refusedUntil.get(key) ?? 0) > Date.now();
  /** Why this request went out without the beta it asked for, when it did. */
  let withheld: string | null = null;
  let blockLogged = false;

  return {
    /** The account blocks extra usage and the `[1m]` suffix could spend it: do not add the beta. */
    blocked,

    /** Leave the beta out when it is known to be refused. Mutates `headers`. */
    prepare(headers: Record<string, string>): void {
      withheld = refused && dropBetas(headers, BETAS).length > 0 ? creditsReason(model) : null;
      if (withheld || !blocked || hasBeta(headers, CONTEXT_1M)) return;
      withheld = REASON_BLOCKED;
      if (blockLogged) return;
      blockLogged = true;
      log?.info?.(
        "ANTHROPIC_BETA",
        `[1m] ignored for ${provider}/${model}: it can spend usage credits and this connection has "Block extra Claude usage" on`
      );
    },

    async recover({ response, url, headers, fetchOptions, fetchFn }: Attempt): Promise<Response> {
      const refusable = !refused && hasBeta(headers, CONTEXT_1M);
      if (response.status === HTTP_STATUS.RATE_LIMITED && refusable) {
        const text = await refusalText(response, signal);
        if (CREDITS_REQUIRED.test(text) && dropBetas(headers, BETAS).length > 0) {
          refused = true;
          withheld = creditsReason(model);
          if (key) refusedUntil.set(key, Date.now() + REMEMBER_MS);
          log?.info?.(
            "ANTHROPIC_BETA",
            `Upstream 429 asks for usage credits to use the 1M context window (${provider}/${model}), resending once without it`
          );
          void response.body?.cancel().catch(() => undefined);
          return fetchFn(url, { ...fetchOptions, headers });
        }
      }
      return response;
    },

    /** Say why the window is smaller when the request went out without the beta it asked for. */
    async explain(response: Response): Promise<Response> {
      return withheld ? explainOverflow(response, withheld, signal) : response;
    },
  };
}
