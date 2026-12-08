import dynamic from "next/dynamic";
import { SYSTEM_ONE_NODE_TYPE } from "@/shared/constants/systemOneProvider";

/** Loaded on demand, like the other provider modals of the page. */
export const SystemOneNodeModal = dynamic(() => import("./SystemOneNodeModal"), { ssr: false });

/** One card entry for an OpenAI/Anthropic/Claude Code compatible or System One provider. */
export function toCompatibleProviderEntry<P extends { id: string }, S>(
  provider: P,
  getStats: (providerId: string, authType: "apikey") => S
) {
  return {
    providerId: provider.id,
    provider,
    stats: getStats(provider.id, "apikey"),
    displayAuthType: "compatible" as const,
    toggleAuthType: "apikey" as const,
  };
}

type ProviderNodeRow = { id: string; name: string; type?: string; iconUrl?: string | null };

/** Card metadata for every custom System One provider node. */
export function systemOneProviderCards(nodes: readonly ProviderNodeRow[]) {
  return nodes.filter((node) => node.type === SYSTEM_ONE_NODE_TYPE).map(systemOneProviderCard);
}

function systemOneProviderCard(node: ProviderNodeRow) {
  return {
    id: node.id,
    name: node.name,
    color: "#2563EB",
    textIcon: "SO",
    iconUrl: node.iconUrl,
  };
}
