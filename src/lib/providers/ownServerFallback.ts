import { getProviderConnections } from "@/lib/db/providers";
import { getProbeConnectionId } from "@/shared/utils/probeOrigin";
import { usesOwnServer } from "./validation/savedAddress";

/** Answers of a server that does not have the endpoint or the model. */
const NOT_SERVED = new Set([404, 405, 501]);

export function isNotServed(status: number): boolean {
  return NOT_SERVED.has(status);
}

/**
 * Active accounts of the provider whose requests go to the provider itself, within the caller
 * key's scope. They take a request that the own server of another connection does not serve.
 * None for a model test, which asks about a single account, and only `pinned` when a combo
 * target names its account.
 */
export async function accountsWithoutOwnServer(
  provider: string,
  scope: string[] | null | undefined,
  pinned?: string | null
): Promise<string[]> {
  if (getProbeConnectionId()) return [];
  const connections = await getProviderConnections({ provider, isActive: true });
  return connections
    .filter((connection) => !usesOwnServer(provider, connection.providerSpecificData))
    .map((connection) => String(connection.id))
    .filter((id) => (!scope || scope.includes(id)) && (!pinned || pinned === id));
}

/** The server's own message, plus where the request went and what the person can do. */
export function notServedMessage(message: string, status: number): string {
  return (
    `${message} (HTTP ${status} from this connection's own base URL. To use the provider's ` +
    "service, add another connection without a base URL.)"
  );
}
