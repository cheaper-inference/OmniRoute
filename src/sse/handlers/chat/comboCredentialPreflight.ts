import {
  accountQueueTurnMatchesConnection,
  getActiveAccountQueueTurn,
} from "@omniroute/open-sse/services/combo/accountQueueTurn.ts";
import { parseModel } from "@omniroute/open-sse/services/model.ts";
import type { getProviderCredentialsWithQuotaPreflight } from "../../services/auth";
import { getComboCredentialAvailability } from "../comboCredentialAvailability.ts";

type PreflightTarget = {
  connectionId?: string | null;
  executionKey?: string | null;
  pinnedSessionAdmission?: boolean;
};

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
    const credentials = comboPreselectedCredentials.get(key) as
      { connectionId?: string | null; provider?: string | null } | undefined;
    comboPreselectedCredentials.delete(key);
    const activeTurn = getActiveAccountQueueTurn();
    if (
      credentials &&
      activeTurn?.isHeld() &&
      !accountQueueTurnMatchesConnection(
        activeTurn,
        parseModel(modelString).provider || credentials.provider || "",
        credentials.connectionId,
        credentials.provider
      ) &&
      !activeTurn.canMoveTo(credentials.connectionId)
    ) {
      return undefined;
    }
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
