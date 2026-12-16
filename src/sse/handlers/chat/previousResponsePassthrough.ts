import { getActiveExclusiveConnectionLease } from "@/lib/db/exclusiveConnectionLeases";
import { getProviderConnections } from "@/lib/db/providers";
import { isOpenAIResponsesStoreEnabled } from "@/lib/providers/requestDefaults";

/**
 * Server-only marker: the local continuation store could not resolve this `previous_response_id`, so
 * it goes to a connection that keeps Responses state upstream (`openaiStoreEnabled`). The route entry
 * discards a client-sent copy (see serverOnlyBodyFields.ts).
 */
export const PREVIOUS_RESPONSE_PASSTHROUGH_FIELD = "_omniroutePreviousResponsePassthrough";

/** Ids of active connections that opted into upstream Responses storage, inside the key's allowlist. */
export async function listStoreEnabledConnectionIds(
  provider: string | null,
  allowedConnections: readonly string[] | null | undefined
): Promise<string[]> {
  const rows = await getProviderConnections({ isActive: true, ...(provider ? { provider } : {}) });
  return rows
    .filter(
      (row: { id: string; providerSpecificData?: unknown }) =>
        isOpenAIResponsesStoreEnabled(row.providerSpecificData) &&
        (!allowedConnections?.length || allowedConnections.includes(row.id))
    )
    .map((row: { id: string }) => row.id);
}

/**
 * Narrow the routing allowlist of one target to its store-enabled connections when the request
 * carries the marker. Without the marker the allowlist comes back unchanged. An empty answer means
 * no such connection is selectable for this target. A managed (hard lease) request stays on its
 * leased connection: the body must never move the binding, so only that connection can remain,
 * and only when it is store-enabled.
 */
export async function narrowToStoreEnabledConnections(
  body: unknown,
  provider: string,
  allowedConnections: string[] | null,
  leaseOwnerId?: string | null
): Promise<string[] | null> {
  const marked = (body as Record<string, unknown> | null)?.[PREVIOUS_RESPONSE_PASSTHROUGH_FIELD];
  if (marked !== true) return allowedConnections;
  const ids = await listStoreEnabledConnectionIds(provider, allowedConnections);
  const bound = leaseOwnerId ? getActiveExclusiveConnectionLease(leaseOwnerId)?.connectionId : null;
  return bound ? ids.filter((id) => id === bound) : ids;
}
