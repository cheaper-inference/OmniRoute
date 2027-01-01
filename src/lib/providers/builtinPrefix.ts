import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getProviderConnectionsCount } from "@/lib/db/providers";

/** The built-in provider that has the prefix as its id or alias. */
export function builtinForPrefix(prefix: string): string | undefined {
  return Object.values(REGISTRY).find((entry) => entry.id === prefix || entry.alias === prefix)?.id;
}

/** Whether a connected built-in provider answers to the prefix, ahead of a node that has it. */
export function isAnsweredByBuiltin(prefix: string): boolean {
  const provider = builtinForPrefix(prefix);
  return provider !== undefined && getProviderConnectionsCount({ provider, isActive: true }) > 0;
}
