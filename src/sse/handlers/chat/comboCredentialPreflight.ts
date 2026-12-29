import type { getProviderCredentialsWithQuotaPreflight } from "../../services/auth";
import { getComboCredentialAvailability } from "../comboCredentialAvailability.ts";

/** The combo target fields the availability check reads. */
export type ComboAvailabilityTarget = {
  allowRateLimitedConnection?: boolean;
  ignoreCachedQuotaExhaustion?: boolean;
  connectionId?: string | null;
  expandedConnection?: boolean;
  pinnedSessionAdmission?: boolean;
  stickyConnection?: boolean;
  stickyPreferredConnectionId?: string | null;
  allowedConnectionIds?: string[] | null;
  executionKey?: string | null;
  providerId?: string | null;
  trafficType?: "production" | "shadow";
};

type PreflightTarget = Pick<
  ComboAvailabilityTarget,
  "connectionId" | "executionKey" | "pinnedSessionAdmission"
>;

/** Non-OAuth combo preflight credentials are cached only when no affinity binding is pending. */
const canCacheComboCredentials = (creds: object, affinityBindingPending: boolean) =>
  "authType" in creds && creds.authType !== "oauth" && !affinityBindingPending;

/** Keep availability and single-use credential selection scoped to the same request. */
export function createComboCredentialPreflight(
  comboPreselectedCredentials: Map<string, object>,
  affinityBindingPending: boolean,
  notePinnedSessionAdmissionBlocked: () => void
) {
  const getComboCredentialCacheKey = (modelString: string, target?: PreflightTarget) =>
    `${target?.executionKey || target?.connectionId || ""}:${modelString}`;
  const takeComboPreselectedCredentials = (modelString: string, target?: PreflightTarget) => {
    // Even another child combo can have left credentials under the same step key.
    if (target?.pinnedSessionAdmission === true) return undefined;
    const key = getComboCredentialCacheKey(modelString, target);
    const credentials = comboPreselectedCredentials.get(key);
    comboPreselectedCredentials.delete(key);
    return credentials;
  };
  const evaluateComboCredentials = (
    creds: Awaited<ReturnType<typeof getProviderCredentialsWithQuotaPreflight>>,
    modelString: string,
    target: PreflightTarget | undefined,
    recordState: boolean
  ) => {
    if (
      recordState &&
      creds &&
      "pinnedSessionAdmissionBlocked" in creds &&
      creds.pinnedSessionAdmissionBlocked
    )
      notePinnedSessionAdmissionBlocked();
    const availability = getComboCredentialAvailability(creds);
    if (availability !== true) return availability;
    // OAuth selection must happen atomically with occupancy reservation in the
    // actual dispatch. Availability preflight may finish well before a combo
    // target runs, so caching OAuth credentials here would reintroduce a race.
    // Affinity must likewise bind at dispatch, and opted-in configured pins
    // re-select because their running counts may have changed since preflight.
    if (
      canCacheComboCredentials(
        creds,
        affinityBindingPending || target?.pinnedSessionAdmission === true
      )
    )
      comboPreselectedCredentials.set(getComboCredentialCacheKey(modelString, target), creds);
    return true;
  };
  return { evaluateComboCredentials, takeComboPreselectedCredentials };
}
