/**
 * Connections whose transport decides what a request can carry.
 *
 * A Mistral Vibe connection on the ACP transport hands the agent one text
 * prompt: image parts and tool definitions never reach the model. The registry
 * describes the models, which accept both over HTTP, so the listing corrects
 * the rows from the connections instead of from the registry.
 */
import { readMistralVibeTransportMode } from "@omniroute/open-sse/config/mistralVibe.ts";

const MISTRAL_VIBE_PROVIDER_ID = "mistral-vibe";

/** True when the connection's transport relays text only. */
export function connectionRelaysTextOnly(connection: {
  provider?: unknown;
  providerSpecificData?: unknown;
}): boolean {
  return (
    connection.provider === MISTRAL_VIBE_PROVIDER_ID &&
    readMistralVibeTransportMode(connection.providerSpecificData) === "acp"
  );
}

/**
 * Provider ids, with their catalog aliases, that must not advertise image input
 * or tool calling. A request may land on any active connection of the provider,
 * so one text-only connection is enough.
 */
export function collectTextOnlyTransportProviders(
  connections: ReadonlyArray<{ provider: string; textOnlyTransport?: boolean }>,
  providerIdToAlias: Readonly<Record<string, string>>
): Set<string> {
  const providers = new Set<string>();
  for (const connection of connections) {
    if (!connection.textOnlyTransport) continue;
    providers.add(connection.provider);
    const alias = providerIdToAlias[connection.provider];
    if (alias) providers.add(alias);
  }
  return providers;
}
