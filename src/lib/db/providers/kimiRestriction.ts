import {
  isKimiAccountRestricted,
  isKimiCodingProvider,
} from "@omniroute/open-sse/services/kimiAccountPolicy.ts";
import {
  isOperatorDisabled,
  OPERATOR_DISABLED_AT_KEY,
  BAN_DISABLED_AT_KEY,
  AUTO_DISABLED_AT_KEY,
} from "@/lib/providers/operatorDisable";

import { isExclusiveConnectionActivelyLeased } from "../exclusiveConnectionLeases";
import { parseCooldownUntilMs } from "./cooldownDeadline";

type Row = Record<string, unknown>;

// The same condition is checked by the targeted SQL clears at update time.
// SQLite columns can predate status normalization.
export const KIMI_CAN_CLEAR_HEALTH_SQL = `NOT (
  provider IN ('kimi-coding','kimi-coding-apikey')
  AND lower(trim(coalesce(test_status,''))) IN ('banned','deactivated')
)`;

export type KimiProbeConflict = "restricted" | "leased" | "unavailable";

export class KimiProbeDeferredError extends Error {
  constructor(readonly reason: KimiProbeConflict) {
    super("Kimi connection-test state changed during validation");
  }
}

/** Check the same database snapshot that the health write will commit. */
export function assertKimiProbeCanCommit(id: string, provider: string, current: Row): void {
  if (current.provider !== provider) throw new KimiProbeDeferredError("unavailable");
  if (isKimiAccountRestricted(provider, current.testStatus)) {
    throw new KimiProbeDeferredError("restricted");
  }
  if (isOperatorDisabled(current)) throw new KimiProbeDeferredError("unavailable");
  if (isExclusiveConnectionActivelyLeased(id)) throw new KimiProbeDeferredError("leased");
}

function metadata(value: unknown): Row {
  return value != null && typeof value === "object" && !Array.isArray(value) ? (value as Row) : {};
}

function retainFutureCooldown(current: Row, next: Row): void {
  const hold = parseCooldownUntilMs(current.rateLimitedUntil) ?? 0;
  if (hold <= Date.now()) return;
  if (hold > (parseCooldownUntilMs(next.rateLimitedUntil) ?? 0)) {
    next.rateLimitedUntil = current.rateLimitedUntil;
  }
  next.backoffLevel = Math.max(Number(current.backoffLevel) || 0, Number(next.backoffLevel) || 0);
}

function retainActivation(current: Row, next: Row, manuallyOff: boolean): void {
  next.isActive = manuallyOff ? false : current.isActive;
  const original = metadata(current.providerSpecificData);
  const result = { ...metadata(next.providerSpecificData) };
  for (const key of [OPERATOR_DISABLED_AT_KEY, BAN_DISABLED_AT_KEY, AUTO_DISABLED_AT_KEY]) {
    if (Object.hasOwn(original, key)) result[key] = original[key];
    else delete result[key];
  }
  next.providerSpecificData = result;
}

/** A token/metadata update may complete after a restriction or a manual switch-off. */
export function retainKimiDisposition(
  current: Row,
  next: Row,
  intent: { operatorSwitch?: boolean; operatorHealthReset?: boolean; permanentBan?: boolean } = {}
): void {
  if (!isKimiCodingProvider(current.provider)) return;
  const restricted = isKimiAccountRestricted(current.provider, current.testStatus);
  const manuallyOff = isOperatorDisabled(current);
  if (!restricted && !manuallyOff) return;

  if (restricted) retainFutureCooldown(current, next);
  if (restricted && !intent.operatorHealthReset) {
    for (const field of [
      "testStatus",
      "lastError",
      "lastErrorType",
      "lastErrorSource",
      "lastErrorAt",
      "errorCode",
    ]) {
      next[field] = current[field] ?? null;
    }
  }
  if (!intent.operatorSwitch && (!intent.permanentBan || manuallyOff)) {
    retainActivation(current, next, manuallyOff);
  }
}
