/**
 * A Claude account at its plan limit answers 429 with `anthropic-ratelimit-unified-*`. The
 * client 429 is a new answer, often built after the account loop has given up. So the headers
 * of the last upstream call are kept for the request and copied onto the 429 that leaves
 * `/v1/messages`, under the same per-key policy as on success.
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
const lastRefusal = new AsyncLocalStorage<{ headers: [string, string][] }>();

/** Call after every upstream call: only the newest answer counts. */
export function noteUpstreamAnswer(
  attempt: { provider: string; apiKeyInfo?: unknown; isCombo?: boolean },
  result: { status?: unknown; rawUpstreamHeaders?: Headers; upstreamHeaders?: Headers }
): void {
  const kept = lastRefusal.getStore();
  if (!kept) return;
  kept.headers = [];
  const upstream = result.rawUpstreamHeaders ?? result.upstreamHeaders;
  // A combo's 429 is about several targets, so it carries no account's limit.
  if (attempt.isCombo || attempt.provider !== "claude" || result.status !== 429 || !upstream)
    return;
  const allowed = pickForwardableAnthropicAccountHeaders(
    Object.fromEntries(upstream),
    attempt.apiKeyInfo as AnthropicAccountHeaderPolicyKeyInfo | null | undefined,
    attempt.provider
  );
  kept.headers = Object.entries(allowed).filter(([name]) => name.startsWith(UNIFIED_PREFIX));
}

/** `stream`: a non-stream answer has account headers only with its feature flag on. */
export async function withClaudeLimitHeaders(
  stream: boolean,
  answer: () => Promise<Response>
): Promise<Response> {
  const kept: { headers: [string, string][] } = { headers: [] };
  const response = await lastRefusal.run(kept, answer);
  if (response.status !== 429 || kept.headers.length === 0) return response;
  if (!stream && !isRegisteredFeatureFlagEnabled(ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_FLAG))
    return response;
  const headers = new Headers(response.headers);
  for (const [name, value] of kept.headers) headers.set(name, value);
  return new Response(response.body, { status: response.status, headers });
}
