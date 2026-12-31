/**
 * A Claude account at its plan limit answers 429 with `anthropic-ratelimit-unified-*`. The
 * client 429 is a new answer, often built after the account loop has given up. So the last
 * plan refusal of each account is kept for the request, and the one that resets first is
 * copied onto the 429 that leaves `/v1/messages`, under the same per-key policy as on success.
 *
 * The account loop and the combo never see them: they are added after both are done.
 */
import { AsyncLocalStorage } from "node:async_hooks";
import { ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_FLAG } from "@omniroute/open-sse/handlers/chatCore/nonStreamingResponseHeaders.ts";
import {
  pickForwardableAnthropicAccountHeaders,
  type AnthropicAccountHeaderPolicyKeyInfo,
} from "@omniroute/open-sse/handlers/chatCore/upstreamAccountHeaders.ts";
import { isRegisteredFeatureFlagEnabled } from "@omniroute/open-sse/utils/registeredFeatureFlag.ts";

const UNIFIED_PREFIX = "anthropic-ratelimit-unified-";
/** An offer of slower service that only the operator can take, per account: not the client's. */
const SLOW_OFFER_PREFIX = `${UNIFIED_PREFIX}slow-`;

/**
 * Claude Code waits out a `retry-after` of up to 60 s and asks again, but signed in to a
 * Claude plan it stops at once on these headers. A short wait is another account coming back.
 */
const CLIENT_WAITS_UP_TO_SEC = 60;

/** One account's headers, kept whole so that they never mix with another account's. */
type PlanRefusal = { resetAt: number; headers: [string, string][] };
const planRefusals = new AsyncLocalStorage<Map<string, PlanRefusal>>();

/** Call after every upstream call: only the newest answer of an account counts. */
export function noteUpstreamAnswer(
  attempt: {
    provider: string;
    connectionId?: string | null;
    apiKeyInfo?: unknown;
    isCombo?: boolean;
  },
  result: { status?: unknown; rawUpstreamHeaders?: Headers; upstreamHeaders?: Headers }
): void {
  const refusals = planRefusals.getStore();
  if (!refusals) return;
  // A combo's 429 is about several targets, so it carries no account's limit.
  if (attempt.isCombo || attempt.provider !== "claude") {
    refusals.clear();
    return;
  }
  const upstream = result.rawUpstreamHeaders ?? result.upstreamHeaders;
  // Refused before any upstream call: the answers already kept still stand.
  if (!upstream) return;
  const account = attempt.connectionId ?? "";
  refusals.delete(account);
  // Any other status is a short burst limit, not the plan limit.
  if (result.status !== 429 || upstream.get(`${UNIFIED_PREFIX}status`) !== "rejected") return;
  const allowed = pickForwardableAnthropicAccountHeaders(
    Object.fromEntries(upstream),
    attempt.apiKeyInfo as AnthropicAccountHeaderPolicyKeyInfo | null | undefined,
    attempt.provider
  );
  refusals.set(account, {
    resetAt: Number(upstream.get(`${UNIFIED_PREFIX}reset`)) || Infinity,
    headers: Object.entries(allowed).filter(
      ([name]) => name.startsWith(UNIFIED_PREFIX) && !name.startsWith(SLOW_OFFER_PREFIX)
    ),
  });
}

/** `stream`: a non-stream answer has account headers only with its feature flag on. */
export async function withClaudeLimitHeaders(
  stream: boolean,
  answer: () => Promise<Response>
): Promise<Response> {
  const refusals = new Map<string, PlanRefusal>();
  const response = await planRefusals.run(refusals, answer);
  if (response.status !== 429 || refusals.size === 0) return response;
  if (!(Number(response.headers.get("retry-after")) > CLIENT_WAITS_UP_TO_SEC)) return response;
  if (!stream && !isRegisteredFeatureFlagEnabled(ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_FLAG))
    return response;
  const first = [...refusals.values()].reduce((a, b) => (b.resetAt < a.resetAt ? b : a));
  const headers = new Headers(response.headers);
  for (const [name, value] of first.headers) headers.set(name, value);
  return new Response(response.body, { status: response.status, headers });
}
