import { peekCodexClientVersion } from "@omniroute/open-sse/config/codexClient.ts";
import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import { getCodexPlanType } from "@omniroute/open-sse/services/codexPlanEligibility.ts";
import { isSyncedAtFresh } from "@/lib/db/models/syncedCatalogFreshness";
import { classifyCodexDiscoveryModel } from "@/shared/services/codexDiscoveryPolicy";

type Offer = {
  id: string;
  supportedInApi?: boolean;
  minimalClientVersion?: string;
  catalogOrigin?: string;
  discoverySource?: string;
  availableInPlans?: readonly string[];
};

function permitsPlan(offer: Offer, providerSpecificData: unknown) {
  const plan = getCodexPlanType(providerSpecificData);
  if (
    plan &&
    plan !== "unknown" &&
    offer.availableInPlans &&
    !offer.availableInPlans.some((planType) => getCodexPlanType({ planType }) === plan)
  )
    return false;
  return true;
}

// Static catalog entries describe a model, but account-scoped revisions need a
// matching offer before the client can even stage media for that connection.
export function allowsMediaModel(
  id: string,
  catalog: readonly Offer[] | undefined,
  connection: { syncedModelsAt: unknown; providerSpecificData: unknown },
  version = peekCodexClientVersion()
): boolean {
  const offer = catalog?.find((row) => row.id === id);
  if (!/^gpt-6\.3-astra(?:$|-|\s*\()/.test(id)) {
    return catalog?.length
      ? !!offer && offer.supportedInApi !== false
      : getProviderModels("codex").some((row) => row.id === id);
  }
  if (offer?.discoverySource !== "live" || offer.catalogOrigin === "registry") return false;
  const { syncedModelsAt, providerSpecificData } = connection;
  if (typeof syncedModelsAt !== "string" || !isSyncedAtFresh(syncedModelsAt)) return false;
  if (!permitsPlan(offer, providerSpecificData)) return false;
  return compatibleClient(offer, version);
}

function compatibleClient(offer: Offer, version: string): boolean {
  const triple = /^\d+\.\d+\.\d+$/;
  if (
    !triple.test(version) ||
    (offer.minimalClientVersion !== undefined && !triple.test(offer.minimalClientVersion))
  )
    return false;
  return (
    classifyCodexDiscoveryModel(offer, {
      source: "live",
      mode: "safe",
      implementedClientVersion: version,
    }).status === "active"
  );
}
