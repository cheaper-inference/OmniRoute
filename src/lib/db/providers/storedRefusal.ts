import { isKimiCoding } from "@omniroute/open-sse/services/kimiConcurrency.ts";
import { isBanDisabled, keepDisableMarkers } from "@/lib/providers/operatorDisable";

type ConnectionFields = Record<string, unknown>;

type RefusalWriteOptions = { keepRefusal?: boolean; liftRefusal?: boolean; relogin?: boolean };

const REFUSED_STATUSES = new Set<unknown>(["banned", "deactivated"]);
/** What a renewal writes: "active", or "expired" when it fails on a login that needs a new one. */
const RENEWAL_STATUSES = new Set<unknown>(["active", "expired"]);
const HEALTH_FIELDS = [
  "testStatus",
  "lastError",
  "lastErrorAt",
  "lastErrorType",
  "lastErrorSource",
  "errorCode",
  "rateLimitedUntil",
  "backoffLevel",
];

function withoutHealthFields(data: ConnectionFields): ConnectionFields {
  const kept = { ...data };
  for (const field of HEALTH_FIELDS) delete kept[field];
  return kept;
}

/**
 * The upstream refused this account and the operator's setting left it switched on (#21725), so its
 * status is all that keeps it out of routing.
 */
function isRefusedButOn(stored: ConnectionFields): boolean {
  const switchedOn = stored.isActive === true || stored.isActive === 1;
  return switchedOn && REFUSED_STATUSES.has(stored.testStatus) && isBanDisabled(stored);
}

/**
 * Renewals, failed tests and cooldowns are not evidence that the upstream lifted the refusal, so
 * they keep the status and its mark. A write that sets the switch, as a passing connection test and
 * the dashboard toggle do, passes through. So does a new sign-in or an operator's edit, which then
 * counts as switching the account on, and that clears the mark.
 */
function keepRefusalWhileOn(
  data: ConnectionFields,
  stored: ConnectionFields,
  opts: RefusalWriteOptions | undefined
): ConnectionFields {
  if (typeof data.isActive === "boolean") return data;
  const replacesStatus = data.testStatus !== undefined && !REFUSED_STATUSES.has(data.testStatus);
  if (opts?.liftRefusal || opts?.relogin) {
    return replacesStatus ? { ...data, isActive: true } : data;
  }
  const kept = replacesStatus ? withoutHealthFields(data) : { ...data };
  if (kept.providerSpecificData && typeof kept.providerSpecificData === "object") {
    kept.providerSpecificData = keepDisableMarkers(
      stored.providerSpecificData,
      kept.providerSpecificData
    );
  }
  return kept;
}

/**
 * A Kimi Coding renewal, whether it works or fails, and a late success are not evidence that Kimi
 * lifted a refusal. Drop the health fields such a write would put over the refusal, and keep the
 * rest of it, such as the rotated tokens. Runs on the row read inside the write transaction, so a
 * refusal stored a moment earlier is seen. A new sign-in does not ask for this and still clears it.
 * An account of any provider that stayed switched on is covered by keepRefusalWhileOn.
 */
export function withoutRefusalReset(
  data: ConnectionFields,
  stored: ConnectionFields,
  opts: RefusalWriteOptions | undefined
): ConnectionFields {
  if (isRefusedButOn(stored)) return keepRefusalWhileOn(data, stored, opts);
  if (
    !opts?.keepRefusal ||
    !RENEWAL_STATUSES.has(data.testStatus) ||
    !isKimiCoding(stored.provider) ||
    !REFUSED_STATUSES.has(stored.testStatus)
  ) {
    return data;
  }
  return withoutHealthFields(data);
}
