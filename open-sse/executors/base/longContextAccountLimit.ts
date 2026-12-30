/**
 * When a request that asked for the 1M context window went out without it because of the account
 * (no usage credits, or its own policy against extra usage), a size refusal is that account's
 * limit: the same request can fit on another account of the same model. The refusal carries one of
 * the reasons below, and routing reads it to try the next account instead of stopping.
 */
import { isClaudeExtraUsageBlockEnabled } from "@/lib/providers/claudeExtraUsage";

const NEEDS_CREDITS = "this Claude account needs usage credits to use";
const BLOCKS_EXTRA_USAGE = "this Claude account blocks extra usage";
const WINDOW_OFF = "The 1M context window is off for this request:";

const REASON_CREDITS = `${WINDOW_OFF} ${NEEDS_CREDITS} it with this model.`;
export const REASON_BLOCKED = `${WINDOW_OFF} ${BLOCKS_EXTRA_USAGE}. Turning off "Block extra Claude usage" on the connection allows it and can spend usage credits.`;
/** Newer models have a 1M window without the beta, so only the account's refusal is certain. */
const REASON_CREDITS_NATIVE = `The account refused the 1M context beta: ${NEEDS_CREDITS} it with this model.`;

export function creditsReason(model: string): string {
  return /claude-(?:opus|sonnet)-4-6(?!\d)/i.test(model) ? REASON_CREDITS : REASON_CREDITS_NATIVE;
}

/** The same limit told as the 429 it was, without the size text that makes a client compact. */
export const CREDITS_RATE_LIMIT = `${NEEDS_CREDITS} the 1M context window`;

/** The longest wait worth more than compacting, the same ceiling as a combo's own cooldown wait. */
const CREDITS_WAIT_MAX_MS = 5 * 60_000;

/** A wait the client can sit out. A 429 that came without a time counts as one. */
export function isShortCreditsWait(retryAt: unknown, now = Date.now()): boolean {
  return !(new Date((retryAt as string) ?? NaN).getTime() - now > CREDITS_WAIT_MAX_MS);
}

/** The account has no usage credits for the 1M window, which upstream answers with a 429. */
export function isMissingCreditsLimit(errorText: unknown): boolean {
  return String(errorText ?? "").includes(NEEDS_CREDITS);
}

/** A size refusal that belongs to the account that answered, not to the request. */
export function isAccountContextLimit(errorText: unknown): boolean {
  return isMissingCreditsLimit(errorText) || String(errorText ?? "").includes(BLOCKS_EXTRA_USAGE);
}

interface ClaudeAccount {
  apiKey?: string | null;
  accessToken?: string | null;
  providerSpecificData?: Record<string, unknown> | null;
}

/**
 * Whether the stored plan includes the 1M window on Opus: Max, Team and Enterprise do. The first
 * field that names a plan decides, the organization before an older copy. The login and the usage
 * refresh store `claude_max`, an imported credentials file `max` and `default_claude_max_5x`.
 * A setup token stores none of them, so it counts as not included.
 */
function planIncludesOpus1m(data: ClaudeAccount["providerSpecificData"]): boolean {
  for (const value of [
    data?.organizationType,
    data?.plan,
    data?.subscriptionType,
    data?.rateLimitTier,
  ]) {
    const plan = /(?:^|_)(free|pro|max|team|enterprise)(?:_|$)/i.exec(String(value ?? "").trim());
    if (plan) return !/^(?:free|pro)$/i.test(plan[1]);
  }
  return false;
}

/**
 * Whether a `[1m]` suffix could spend usage credits on a subscription that blocks extra usage
 * (the default). Sonnet 4.6 spends them on every plan, Opus 4.6 where the plan does not include
 * the window or is not known.
 * https://code.claude.com/docs/en/model-config
 */
export function suffixSpendsBlockedUsage(
  provider: string,
  model: string,
  account: ClaudeAccount | null | undefined
): boolean {
  if (!isClaudeExtraUsageBlockEnabled(provider, account?.providerSpecificData)) return false;
  if (!account?.accessToken && !account?.apiKey?.startsWith("sk-ant-oat")) return false;
  if (/^claude-sonnet-4-6(?:-|$)/i.test(model)) return true;
  return (
    /^claude-opus-4-6(?:-|$)/i.test(model) && !planIncludesOpus1m(account.providerSpecificData)
  );
}
