import { isKimiCoding } from "@omniroute/open-sse/services/kimiConcurrency.ts";

type ConnectionFields = Record<string, unknown>;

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

/**
 * A Kimi Coding renewal, whether it works or fails, and a late success are not evidence that Kimi
 * lifted a refusal. Drop the health fields such a write would put over the refusal, and keep the
 * rest of it, such as the rotated tokens. Runs on the row read inside the write transaction, so a
 * refusal stored a moment earlier is seen. A new sign-in does not ask for this and still clears it.
 */
export function withoutRefusalReset(
  data: ConnectionFields,
  stored: ConnectionFields,
  opts: { keepRefusal?: boolean } | undefined
): ConnectionFields {
  if (
    !opts?.keepRefusal ||
    !RENEWAL_STATUSES.has(data.testStatus) ||
    !isKimiCoding(stored.provider) ||
    !REFUSED_STATUSES.has(stored.testStatus)
  ) {
    return data;
  }
  const kept = { ...data };
  for (const field of HEALTH_FIELDS) delete kept[field];
  return kept;
}
