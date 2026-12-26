import { NextResponse } from "next/server";

import { getSettings, resolveProxyForConnection } from "@/lib/db/settings";
import { getModelIsHidden, type SyncedAvailableModel } from "@/lib/db/models";
import {
  discoverDotHooshConnection,
  getDotHooshPublicCatalog,
} from "@/lib/providerModels/dothoosh";
import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import { SAFE_OUTBOUND_FETCH_PRESETS, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { applyDiscoveryDegradation } from "@/shared/discovery/degradedCause";
import { isProviderBlockedByIdOrAlias } from "@/shared/utils/noAuthProviders";
import { errorResponse } from "@omniroute/open-sse/utils/error";

export async function buildDotHooshPublicModelsResponse(refresh: boolean, excludeHidden: boolean) {
  if (isProviderBlockedByIdOrAlias("dothoosh", (await getSettings()).blockedProviders)) {
    return errorResponse(403, "Provider is disabled");
  }

  const { models, failure } = await getDotHooshPublicCatalog(refresh);
  return NextResponse.json(
    applyDiscoveryDegradation({
      provider: "dothoosh",
      models: excludeHidden ? models.filter(({ id }) => !getModelIsHidden("dothoosh", id)) : models,
      source: failure ? "cache" : "api",
      ...(failure ? { failure, warning: "DotHoosh public catalog refresh incomplete" } : {}),
    })
  );
}

type DotHooshModels = Awaited<ReturnType<typeof discoverDotHooshConnection>>["models"];

export async function buildDotHooshConnectionModelsResponse({
  apiKey,
  connectionId,
  cached,
  signal,
  respond,
  persistAndRespond,
}: {
  apiKey: string;
  connectionId: string;
  cached: SyncedAvailableModel[];
  signal: AbortSignal;
  respond: (payload: Record<string, unknown>) => Response;
  persistAndRespond: (models: DotHooshModels) => Promise<Response>;
}): Promise<Response> {
  if (!apiKey) {
    return respond({
      provider: "dothoosh",
      connectionId,
      models: cached,
      source: cached.length ? "cache" : "local_catalog",
      warning: "No DotHoosh key configured",
      failure: { code: "NO_CREDENTIAL" },
    });
  }

  const { proxy } = await resolveProxyForConnection(connectionId, undefined, "dothoosh");
  const { models, failure } = await discoverDotHooshConnection(apiKey, (url, init) =>
    safeOutboundFetch(url, {
      ...SAFE_OUTBOUND_FETCH_PRESETS.modelsDiscovery,
      ...init,
      guard: getProviderOutboundGuard(),
      proxyConfig: proxy,
      signal,
    })
  );
  if (!failure) return persistAndRespond(models);

  // A partial response must not replace the account entitlement snapshot or
  // be imported as a complete catalog. Show the verified subset on first use.
  return respond({
    provider: "dothoosh",
    connectionId,
    models: cached.length ? cached : models,
    source: cached.length ? "cache" : "local_catalog",
    warning: "DotHoosh connection catalog refresh incomplete",
    failure,
  });
}
