import { matchesSelectedKimiConnection } from "./kimiAccountPolicy.ts";
import { getRegisteredConnectionStore } from "../utils/registeredConnectionStore.ts";
import { resolvePersistedRetryCooldown } from "./combo/persistedConnectionCooldown.ts";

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
  if (!eligible) {
    throw Object.assign(new Error("Kimi account is no longer available for this request"), {
      code: "KIMI_ACCOUNT_UNAVAILABLE",
      status: 409,
    });
  }
}
