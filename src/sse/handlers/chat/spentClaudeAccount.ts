/**
 * Claude OAuth answers HTTP 400 `invalid_request_error` "You're out of extra usage" when the
 * account has no quota left, and also when it refuses the shape of a request (#1530, #9486).
 * The text is the same, so it proves nothing alone: moving on after a refused shape would pause
 * every login in turn. A usage reading under five minutes old with a spent session or weekly
 * window settles it. Without one the 400 goes back to the client, as any other 400 does.
 */
import { getClaudeQuotaPreflightResetAt, getQuotaCache } from "@/domain/quotaCache";
import type { ClaudeQuotaScopeDecision } from "@/domain/quotaCacheClaudeScope";
import { ACTIVE_TTL_MS } from "@/domain/quotaCacheState";

// Anchored: a 400 can echo the caller's own text further on.
const OUT_OF_EXTRA_USAGE_RE = /^\s*(?:\[400\]:\s*)?you['’]re out of extra usage\b/i;

/** Whether this is the "You're out of extra usage" refusal, as received or as stored on a login. */
export function isOutOfExtraUsageRefusal(
  provider: string,
  status: number | undefined,
  errorText: string
): boolean {
  return provider === "claude" && status === 400 && OUT_OF_EXTRA_USAGE_RE.test(errorText);
}

/** The pause for a Claude login whose refusal is confirmed by a spent window, or null. */
export function readSpentClaudeAccount(input: {
  provider: string;
  status: number | undefined;
  errorText: string;
  connectionId: string;
  providerSpecificData: unknown;
}): ClaudeQuotaScopeDecision | null {
  if (!isOutOfExtraUsageRefusal(input.provider, input.status, input.errorText)) return null;
  const now = Date.now();
  const reading = getQuotaCache(input.connectionId);
  if (!reading || now - reading.fetchedAt >= ACTIVE_TTL_MS) return null;
  // No model: a spent per-model window says nothing about the rest of the account.
  const resetAt = getClaudeQuotaPreflightResetAt(
    input.connectionId,
    null,
    input.providerSpecificData
  );
  if (!resetAt) return null;
  return {
    scope: "connection",
    evidence: "blocking",
    resetAt,
    cooldownMs: new Date(resetAt).getTime() - now,
  };
}
