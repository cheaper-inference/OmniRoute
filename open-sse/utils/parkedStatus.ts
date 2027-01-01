/** Stored connection statuses. Keep the existing per-caller subsets distinct. */
export const TERMINAL_TEST_STATUSES = new Set([
  "banned",
  "expired",
  "deactivated",
  "credits_exhausted",
]);

/** Inputs that already use normalized statuses continue to use exact Set membership. */
export function isParkedTestStatus(value: unknown): boolean {
  return typeof value === "string" && TERMINAL_TEST_STATUSES.has(value.trim().toLowerCase());
}

/**
 * The upstream refused the whole account. Its switch can still be on (#21725), so a background job
 * that calls the upstream must check this as well as `isActive`.
 */
export function isBannedTestStatus(value: unknown): boolean {
  return typeof value === "string" && value.trim().toLowerCase() === "banned";
}

/** Rows without an `isActive` value count as switched on. */
export function isSwitchedOffOrBanned(connection: {
  isActive?: unknown;
  testStatus?: unknown;
}): boolean {
  const switchedOff = connection.isActive !== undefined && !connection.isActive;
  return switchedOff || isBannedTestStatus(connection.testStatus);
}

export const PARKED_WITH_QUOTA_EXCEPT_DEACTIVATED = new Set([
  "banned",
  "expired",
  "credits_exhausted",
]);
export const BANNED_OR_EXPIRED_STATUSES = new Set(["banned", "expired"]);
export const BANNED_EXPIRED_OR_DISABLED_STATUSES = new Set(["disabled", "banned", "expired"]);
