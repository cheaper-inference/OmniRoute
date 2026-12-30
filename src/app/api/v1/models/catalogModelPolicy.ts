import { hasNoRunnableEndpointAdapter } from "@/lib/providerModels/endpointAdapterAvailability";
import { isModelEndpointCapabilityGateEnabled } from "@/lib/providerModels/endpointCapabilityGateFlag";
import { getModelEndpointDecision } from "@omniroute/open-sse/services/modelEndpointPolicy";
import { isModelSelectable } from "@omniroute/open-sse/services/modelLifecycle";

type CatalogModelPolicyInput = {
  id: string;
  supportedEndpoints?: readonly string[];
  endpointCapabilitySource?: string;
};

type ConnectionsOf = (
  provider: string
) => ReadonlyArray<{ providerSpecificData?: { baseUrl?: unknown } }>;

/**
 * Whether some connection of the provider still answers for the model: the vendor's API
 * until the shutdown date, and a connection pointed at another server after it too.
 */
export function isCatalogModelServed(
  provider: string,
  modelId: string,
  connectionsOf: ConnectionsOf = () => []
): boolean {
  const servedAt = (baseUrl?: unknown) =>
    isModelSelectable(provider, modelId, { includeDeprecated: true, baseUrl });
  return (
    servedAt() ||
    connectionsOf(provider).some((connection) => servedAt(connection.providerSpecificData?.baseUrl))
  );
}

export function isUnifiedChatSourceModelSelectable(
  provider: string,
  model: CatalogModelPolicyInput,
  connectionsOf?: ConnectionsOf
): boolean {
  if (!isCatalogModelServed(provider, model.id, connectionsOf)) return false;
  const endpointDecision = getModelEndpointDecision(provider, model.id, model.supportedEndpoints);
  if (endpointDecision.reason === "provider-policy") return false;
  if (endpointDecision.reason === "codex-live-registry") return true;

  // #16929 (opt-in, MODEL_ENDPOINT_CAPABILITY_GATE_ENABLED): a discovered tag is a
  // capability statement, not evidence of an executable provider handler. With the
  // flag on, known-unrunnable models are not advertised in /v1/models. Legacy and
  // defaulted tags preserve the existing fallback. Flag off = tip listing.
  if (
    model.supportedEndpoints?.length &&
    isModelEndpointCapabilityGateEnabled() &&
    hasNoRunnableEndpointAdapter(provider, model)
  ) {
    return false;
  }
  return true;
}
