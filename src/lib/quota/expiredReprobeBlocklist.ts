/**
 * Error types that must never be auto re-probed after an `expired` status:
 * real deactivations and unrecoverable refresh failures stay parked until an
 * operator intervenes. Shared by the recovery tick
 * (src/lib/quota/connectionRecovery.ts) and the explicit inactive probe
 * (src/sse/services/explicitInactiveProbe.ts) — leaf module so neither
 * imports the other. Single Set instance: importers compare identity.
 */
export const EXPIRED_REPROBE_BLOCKLIST = new Set([
  "account_deactivated",
  "invalid_grant",
  "unrecoverable_refresh_error",
  "provider_deprecated",
  "no_refresh_token",
]);
