import { isKimiCoding } from "@omniroute/open-sse/services/kimiConcurrency.ts";

type ConnectionFields = Record<string, unknown>;

const REFUSED_STATUSES = new Set<unknown>(["banned", "deactivated"]);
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
 * A new Kimi Coding token or a late success is not evidence that Kimi lifted a refusal. Drop the
 * health fields of a write that would mark a refused connection active, and keep the rest of it,
 * such as the rotated tokens. Runs on the row read inside the write transaction, so a refusal
 * stored a moment earlier is seen. A new sign-in does not ask for this and still clears it.
 */
export function withoutRefusalReset(
  data: ConnectionFields,
  stored: ConnectionFields,
  opts: { keepRefusal?: boolean } | undefined
): ConnectionFields {
  if (
    !opts?.keepRefusal ||
    data.testStatus !== "active" ||
    !isKimiCoding(stored.provider) ||
    !REFUSED_STATUSES.has(stored.testStatus)
  ) {
    return data;
  }
  const kept = { ...data };
  for (const field of HEALTH_FIELDS) delete kept[field];
  return kept;
}
