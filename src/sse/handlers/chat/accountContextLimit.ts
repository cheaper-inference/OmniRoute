/**
 * An account can refuse a conversation by size because its 1M window is off
 * (longContextAccountLimit.ts), and the request then tries the next account. When that one is only
 * rate limited, its 429 does not replace the refusal, unless the client can wait it out: the
 * refused account only lacks credits and the wait is short. This is for a combo step that is free
 * to use any account; steps bound to one account follow the same rule in settleAccountLimits.
 * Outside a combo the last failure answers.
 */
import {
  isMissingCreditsLimit,
  isShortCreditsWait,
} from "@omniroute/open-sse/executors/base/longContextAccountLimit.ts";
import { isAccountContextLimit400 } from "@omniroute/open-sse/services/combo/comboPredicates.ts";
import { parseRetryAfterHeader } from "@omniroute/open-sse/utils/retryAfterInstant.ts";

interface AccountFailure {
  status?: number | null;
  error?: string | null;
  errorCode?: unknown;
  response?: Response;
}

interface CooldownState {
  retryAfter?: string;
  connectionsCount?: number;
}

export { isAccountContextLimit400 };

/** One per round of accounts. */
export function trackAccountContextLimit(isCombo: boolean) {
  let accounts = 0;
  let sizeRefusals = 0;
  /** When each rate limited account is back, as upstream told it. Null when it did not. */
  const waits: Array<string | null> = [];
  const allLong = () => waits.length > 0 && !waits.some((wait) => isShortCreditsWait(wait));

  return {
    /** The failure that answers the request if no account is left: this one or the earlier one. */
    after(earlier: AccountFailure, failure: AccountFailure): AccountFailure {
      accounts++;
      if (isAccountContextLimit400(failure.status ?? undefined, failure.error)) sizeRefusals++;
      if (failure.status !== 429) return failure;
      waits.push(parseRetryAfterHeader(failure.response?.headers));
      const { status, error } = earlier;
      if (!isCombo || !isAccountContextLimit400(status ?? undefined, error)) return failure;
      return isMissingCreditsLimit(error) && !allLong() ? failure : { status, error };
    },

    /**
     * Our own cooldown after a 429 can be seconds when upstream said days. Next to a size refusal,
     * upstream's word says how long the wait is, if every other account answered this request with
     * a 429. Any other failure can pass sooner, and a round without a size refusal keeps our own.
     */
    cooldown<T extends CooldownState | null | undefined>(credentials: T): T {
      const onlyWaits = sizeRefusals > 0 && sizeRefusals + waits.length === accounts;
      const known = isCombo && onlyWaits && credentials?.connectionsCount === accounts && allLong();
      return known ? { ...credentials, retryAfter: waits.toSorted()[0] } : credentials;
    },
  };
}
