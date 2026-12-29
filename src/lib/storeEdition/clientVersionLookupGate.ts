import { getProviderConnectionsCount } from "@/lib/db/providers";
import {
  setClientVersionLookupGate,
  type ClientVersionLookup,
} from "@/shared/utils/backgroundRefresh";

const PROVIDER_BY_LOOKUP: Record<ClientVersionLookup, string> = {
  "claude-code": "claude",
  "copilot-cli": "github",
  "codex-cli": "codex",
};

export function registerStoreEditionClientVersionLookupGate(
  countActiveConnections: (provider: string) => number = (provider) =>
    getProviderConnectionsCount({ provider, isActive: true })
): void {
  setClientVersionLookupGate((lookup) => {
    try {
      return countActiveConnections(PROVIDER_BY_LOOKUP[lookup]) > 0;
    } catch {
      return false;
    }
  });
}
