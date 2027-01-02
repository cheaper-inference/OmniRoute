import {
  accountQueueTurnMatchesConnection,
  getActiveAccountQueueTurn,
} from "@omniroute/open-sse/services/combo/accountQueueTurn.ts";
import { endpointKindFromPath } from "@omniroute/open-sse/services/modelAvailabilityEvidence.ts";
import { getProviderSearchPool } from "@omniroute/open-sse/services/providerConnectionPool.ts";
import { getProviderCredentialsWithQuotaPreflight } from "../services/auth";
import type { CredentialSelectionOptions } from "../services/credentialSelectionOptions";
import {
  createModelAvailabilitySelection,
  isPreselectedModelAvailabilityCurrent,
} from "../services/modelAvailabilitySelection";
import { resolveForcedConnectionForCredentialPool } from "../services/sessionAffinityPin";
import {
  comboStalledConnectionIds,
  type ComboStalledConnections,
} from "./chat/comboStalledConnections.ts";

export function modelAvailabilitySelectionOptions(
  endpointPath: string | undefined,
  requestedModel: string,
  probe: boolean
): CredentialSelectionOptions {
  // A bare model can be replaced by an account's default after selection.
  const endpointKind = requestedModel.includes("/") && endpointKindFromPath(endpointPath || "");
  return endpointKind ? { modelAvailability: createModelAvailabilitySelection(probe) } : {};
}

export function selectChatCredentials({
  provider,
  model,
  allowedConnections,
  options,
  excluded,
  forcedConnectionId,
  ownerConnectionId,
}: {
  provider: string;
  model: string;
  allowedConnections: string[] | null;
  options: CredentialSelectionOptions;
  excluded: Set<string>;
  forcedConnectionId: string | null;
  ownerConnectionId?: string;
}) {
  const effectiveForcedId = resolveForcedConnectionForCredentialPool({
    forcedConnectionId,
    excludedConnectionIds: excluded,
    connections: [],
    allowRateLimitedConnections:
      options.allowRateLimitedConnections || options.allowSuppressedConnections,
    bypassQuotaPolicy: options.bypassQuotaPolicy,
    isQuotaExhausted: () => false,
    isQuotaPolicyBlocked: () => false,
  });
  return getProviderCredentialsWithQuotaPreflight(provider, null, allowedConnections, model, {
    ...options,
    reportUnavailableModel: true,
    excludeConnectionIds: Array.from(excluded),
    ...(ownerConnectionId ||
    effectiveForcedId ||
    (options.comboPinnedSessionAdmission && !options.lease)
      ? { forcedConnectionId: ownerConnectionId || effectiveForcedId || forcedConnectionId }
      : {}),
  });
}

/**
 * A combo selects an account while it checks a step, and the step resolves its model again
 * when it is sent. Keep that account only when it belongs to the provider the step is sent to.
 */
export async function keepPreselectedOfProvider<T extends { provider?: string | null }>(
  credentials: T | null | undefined,
  provider: string
): Promise<T | null | undefined> {
  if (!credentials?.provider) return credentials;
  const pool = await getProviderSearchPool(provider);
  return pool.includes(credentials.provider) ? credentials : null;
}

export async function canReusePreselectedChatCredentials(
  credentials:
    | (Parameters<typeof isPreselectedModelAvailabilityCurrent>[0] & {
        connectionId?: string | null;
        provider?: string | null;
        useNotRecorded?: boolean;
      })
    | null
    | undefined,
  model: string,
  options: CredentialSelectionOptions
) {
  // An account chosen by a check has not been counted yet, so the dispatch chooses and counts.
  if (!credentials || credentials.useNotRecorded) return false;
  const activeTurn = getActiveAccountQueueTurn();
  if (
    activeTurn?.isHeld() &&
    !accountQueueTurnMatchesConnection(
      activeTurn,
      credentials.provider || "",
      credentials.connectionId,
      credentials.provider
    ) &&
    // The account strategy chose this account before the slot was reserved.
    !(await activeTurn.moveTo(credentials.connectionId))
  ) {
    return false;
  }
  if (!credentials.modelAvailabilityConnection) return true;
  return isPreselectedModelAvailabilityCurrent(credentials, model, options);
}

// Empty turns and combo target timeouts prefer an allowed sibling.
export function getChatCredentialExclusions(
  excluded: Set<string>,
  {
    provider,
    canUseSibling,
    emptyTurnConnectionId,
    stalled,
  }: {
    provider: string;
    canUseSibling: boolean;
    emptyTurnConnectionId?: string | null;
    stalled?: ComboStalledConnections | null;
  }
): Set<string> {
  const result = new Set(excluded);
  if (!canUseSibling) return result;
  if (emptyTurnConnectionId) result.add(emptyTurnConnectionId);
  for (const id of comboStalledConnectionIds(stalled, provider)) result.add(id);
  return result;
}
