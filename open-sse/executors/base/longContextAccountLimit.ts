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
export const REASON_BLOCKED = `${WINDOW_OFF} ${BLOCKS_EXTRA_USAGE}. Turning off "Block extra Claude usage" on the connection allows it.`;
/** Newer models have a 1M window without the beta, so only the account's refusal is certain. */
const REASON_CREDITS_NATIVE = `The account refused the 1M context beta: ${NEEDS_CREDITS} it with this model.`;

export function creditsReason(model: string): string {
  return /claude-(?:opus|sonnet)-4-6(?!\d)/i.test(model) ? REASON_CREDITS : REASON_CREDITS_NATIVE;
}

/** A size refusal that belongs to the account that answered, not to the request. */
export function isAccountContextLimit(errorText: unknown): boolean {
  const text = String(errorText ?? "");
  return text.includes(NEEDS_CREDITS) || text.includes(BLOCKS_EXTRA_USAGE);
}

interface ClaudeAccount {
  apiKey?: string | null;
  accessToken?: string | null;
  providerSpecificData?: Record<string, unknown> | null;
}

/** The stored plan, from the login. A setup token has none, so it counts as unknown. */
function isProPlan(data: ClaudeAccount["providerSpecificData"]): boolean {
  return /^(?:claude_)?pro$/i.test(String(data?.organizationType || data?.plan || "").trim());
}

/**
 * Whether a `[1m]` suffix would spend usage credits on a subscription that blocks extra usage
 * (the default). Sonnet 4.6 spends them on every plan, Opus 4.6 only on Pro.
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
  return /^claude-opus-4-6(?:-|$)/i.test(model) && isProPlan(account.providerSpecificData);
}
