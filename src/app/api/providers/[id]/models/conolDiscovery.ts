import { SAFE_OUTBOUND_FETCH_PRESETS, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import { resolveConolCredentials } from "@omniroute/open-sse/services/conolAuth.ts";
import {
  CONOL_FALLBACK_MODELS,
  discoverConolModels,
  type ConolModel,
} from "@omniroute/open-sse/services/conolModels.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { toDiscoveryFailure } from "@/shared/discovery/degradedCause";
import type { DiscoveryRouteOptions } from "./discoveryRouteOptions";

export async function maybeHandleConolModelDiscovery(
  options: DiscoveryRouteOptions<ConolModel>
): Promise<Response | null> {
  if (options.provider !== "conol-web" && options.provider !== "cnl") return null;

  const cachedResponse = options.maybeReturnCachedDiscovery();
  if (cachedResponse) return cachedResponse;

  const autoFetchDisabledResponse = options.maybeReturnAutoFetchDisabled();
  if (autoFetchDisabledResponse) return autoFetchDisabledResponse;

  const { cookie } = resolveConolCredentials({
    apiKey: options.apiKey,
    accessToken: options.accessToken,
    providerSpecificData: options.providerSpecificData,
  });
  const seedModels = CONOL_FALLBACK_MODELS.map((model) => ({
    id: model.id,
    name: model.name,
    supportsVision: model.supportsVision,
  }));
  if (!cookie) {
    const fallback = options.buildDiscoveryFallbackResponse({
      cacheWarning: "No Conol cookie configured — using cached catalog",
      localWarning: "No Conol cookie configured — using local catalog",
      failure: { code: "NO_CREDENTIAL" },
    });
    if (fallback) return fallback;
    return options.buildResponse({
      provider: options.provider,
      connectionId: options.connectionId,
      models: seedModels,
      source: "local_catalog",
      intentional: true,
      warning: "No Conol session cookie — using seed model list",
    });
  }

  try {
    const discovery = await discoverConolModels({
      cookie,
      fetchImpl: (url, init) =>
        safeOutboundFetch(url, {
          ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
          guard: getProviderOutboundGuard(),
          proxyConfig: options.proxy,
          ...init,
        }),
    });
    return options.buildApiDiscoveryResponse(discovery.models);
  } catch (error) {
    console.log("Error fetching models from conol-web", {
      error: sanitizeErrorMessage(error instanceof Error ? error.message : error),
    });
    const fallback = options.buildDiscoveryFallbackResponse({
      cacheWarning: "Conol model discovery failed — using cached catalog",
      localWarning: "Conol model discovery failed — using seed catalog",
      failure: toDiscoveryFailure(error),
    });
    if (fallback) return fallback;
    return options.buildResponse({
      provider: options.provider,
      connectionId: options.connectionId,
      models: seedModels,
      source: "local_catalog",
      intentional: true,
      warning: "API unavailable — using seed Conol model list",
    });
  }
}
