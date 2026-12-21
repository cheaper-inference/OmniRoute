/**
 * Publicly known placeholder passwords, starting with the well-known default password (CHANGEME).
 * A dashboard bootstrapped with one is open to anyone who has read the README, so it is treated
 * as "no password chosen yet": login from a remote peer is refused, and it does not count as a
 * headless deploy that may skip the first-run wizard.
 *
 * Lives in shared constants (not `src/lib/auth/managementPassword.ts`) so the settings DB module
 * can read it without importing the auth module, which itself imports settings.
 */
/** The well-known default password (CHANGEME). Public by design. */
export const DEFAULT_PLACEHOLDER_PASSWORD = "CHANGEME";

export const INSECURE_DEFAULT_PASSWORDS: ReadonlySet<string> = new Set([
  DEFAULT_PLACEHOLDER_PASSWORD,
]);

/** True when `password` is one of the publicly known placeholders. */
export function isInsecureDefaultPassword(password: string | null | undefined): boolean {
  return typeof password === "string" && INSECURE_DEFAULT_PASSWORDS.has(password);
}
