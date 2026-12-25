import { createLazyConnectionView } from "@/lib/db/providers/lazyConnectionView";
import { getCachedRawProviderConnections } from "@/lib/db/readCache";
import { withEnvApiKeyCatalogConnections } from "@/lib/providers/envApiKey";
import { getConnectionExcludedModels } from "@/domain/connectionModelRules";
import { canUseQoderImageCredentials } from "@omniroute/open-sse/services/qoderCapabilities.ts";
import { isTerminalConnectionStatus } from "@/lib/providerAvailability";
import { connectionRelaysTextOnly } from "./catalogTextOnlyTransport";
import { persistentTransportForConnection } from "@omniroute/open-sse/services/persistentCapability.ts";

export async function loadCatalogConnections(
  providerIdToAlias: Record<string, string>,
  includeModels: boolean
) {
  let dashboardConnections: ReturnType<typeof createLazyConnectionView>[] = [];
  try {
    dashboardConnections = (await getCachedRawProviderConnections()).map(createLazyConnectionView);
  } catch (e) {
    // If the database is unavailable, keep the existing environment-key fallback.
    console.log("[catalog] Could not fetch providers:", e);
  }
  const activeConnections = dashboardConnections.filter(
    (connection) => connection.isActive !== false
  );
  const qoderProviderKeys = new Set(["qoder", providerIdToAlias.qoder]);
  // Catalog contexts and their callbacks can outlive this build. Keep only routing inputs.
  const connections = withEnvApiKeyCatalogConnections(activeConnections, dashboardConnections).map(
    (connection) => {
      const { id, provider, authType } = connection;
      const alias = providerIdToAlias[provider] || provider;
      return {
        id,
        provider,
        authType,
        providerSpecificData: {
          excludedModels: getConnectionExcludedModels(connection.providerSpecificData),
          baseUrl: (connection.providerSpecificData as { baseUrl?: unknown } | undefined)?.baseUrl,
        },
        persistentTransport: isTerminalConnectionStatus(connection)
          ? null
          : persistentTransportForConnection({
              id,
              provider,
              providerSpecificData: connection.providerSpecificData,
            }),
        qoderImageEligible:
          includeModels &&
          (qoderProviderKeys.has(provider) || qoderProviderKeys.has(alias)) &&
          canUseQoderImageCredentials(connection),
        textOnlyTransport: connectionRelaysTextOnly(connection),
      };
    }
  );
  return { connections, totalConnectionCount: dashboardConnections.length };
}
