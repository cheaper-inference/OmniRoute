import { matchesSelectedKimiConnection } from "./kimiAccountPolicy.ts";
import {
  ExclusiveLeaseDispatchError,
  getRegisteredConnectionStore,
} from "../utils/registeredConnectionStore.ts";
import { resolvePersistedRetryCooldown } from "./combo/persistedConnectionCooldown.ts";

function unavailable() {
  return Object.assign(new Error("Kimi account is no longer available for this request"), {
    code: "KIMI_ACCOUNT_UNAVAILABLE",
    status: 409,
  });
}

/** The final transport calls this synchronously before recording or starting an HTTP send. */
export function assertKimiWireLease(
  connectionId: string | undefined,
  assertManagedLease?: (id: string | undefined) => void
): void {
  if (assertManagedLease) {
    assertManagedLease(connectionId);
    return;
  }
  const store = getRegisteredConnectionStore();
  if (!store) return;
  if (!connectionId || store.isExclusiveConnectionActivelyLeased?.(connectionId) !== false) {
    throw new ExclusiveLeaseDispatchError(
      "LEASE_CONNECTION_BUSY",
      "Connection is unavailable to this request"
    );
  }
}

/** Called for each physical attempt, including retries made inside a single executor call. */
export async function assertKimiWireEligibility(
  provider: string,
  connectionId: string | null | undefined,
  model: string,
  canDispatch?: () => Promise<boolean>
): Promise<void> {
  let eligible = true;
  if (canDispatch) {
    eligible = await canDispatch();
  } else if (connectionId) {
    const store = getRegisteredConnectionStore();
    // A standalone SDK consumer has no gateway-managed account.
    if (!store) return;
    const result = await resolvePersistedRetryCooldown(
      { connectionId, modelStr: model },
      async (id) => {
        const row = (await store.getProviderConnectionById(id)) as Record<string, unknown> | null;
        return matchesSelectedKimiConnection(provider, id, row) ? row : null;
      },
      true
    );
    eligible = !result.skipReason;
  }
  if (!eligible) throw unavailable();
}
