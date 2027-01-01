import { getActiveVacuum } from "../../utils/activeVacuum.ts";
import {
  CREDENTIAL_REFRESH_NOT_STARTED_CODE,
  getTrustedLocalRateLimitError,
  markLocalRateLimitError,
} from "../rateLimitManager/errors.ts";

const MESSAGE =
  "OmniRoute is compacting its database, so this account's sign-in could not be renewed yet. " +
  "Try again in a minute.";

/**
 * A local refusal for a request whose token expired while a VACUUM kept it from being renewed.
 * Unlike the provider's 401, it says nothing about the account, which must stay active.
 */
export function refreshNotStartedError(): Error {
  return markLocalRateLimitError(new Error(MESSAGE), CREDENTIAL_REFRESH_NOT_STARTED_CODE);
}

/** For callers that only get `null` when a refresh did not run. */
export function throwIfVacuumBlocksRefresh(): void {
  if (getActiveVacuum() !== null) throw refreshNotStartedError();
}

export function isRefreshNotStartedError(error: unknown): boolean {
  return getTrustedLocalRateLimitError(error)?.code === CREDENTIAL_REFRESH_NOT_STARTED_CODE;
}
