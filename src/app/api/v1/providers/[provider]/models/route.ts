import { getUnifiedModelsResponse as fetchUnifiedModels } from "@/app/api/v1/models/catalog";
import { catalogStringResponse } from "@/app/api/v1/models/catalogPagination";
import { getProviderNodeById } from "@/lib/db/providers/nodes";
import { getServiceModels } from "@/lib/db/serviceModels";
import { isServiceBackendPluginId } from "@/lib/services/serviceBackends";
import { AUTHZ_HEADER_AUTH_KIND } from "@/server/authz/headers";
import { isDashboardSessionAuthenticated } from "@/shared/utils/apiAuth";
import { DASHBOARD_SESSION_COOKIE } from "@/shared/utils/dashboardSessionToken";
import { extractApiKeyCandidates } from "@/sse/services/clientApiKeyResolver";
import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getSpeechProviderForConnection } from "@omniroute/open-sse/config/audioRegistry";
import { getProviderById, getProviderByAlias } from "@/shared/constants/providers";
import { isCompatibleProviderConnectionId } from "@/shared/utils/compatibleProviderId";
import { stripStaleEncodingHeaders } from "@omniroute/open-sse/utils/upstreamResponseHeaders.ts";

// Object field, not a live ESM binding: tests replace `load` so a planted
// upstream response reaches GET. Production leaves it pointing at the catalog.
export const unifiedModels = { load: fetchUnifiedModels };

const keyHeaders = ["Authorization", "X-API-Key", "X-Goog-API-Key"];

// Public lists stay combos-only. A provider picker needs the routable models,
// but a client credential takes precedence over a browser session.
async function isDashboardPicker(request: Request, provider: string) {
  const { headers } = request;
  const kind = headers.get(AUTHZ_HEADER_AUTH_KIND);
  if (kind && kind !== "dashboard_session") return false;
  if (keyHeaders.some((name) => headers.has(name)) || extractApiKeyCandidates(request).length)
    return false;
  // Other public routes, including Muse Code, reuse this handler.
  if (new URL(request.url).pathname !== `/api/v1/providers/${encodeURIComponent(provider)}/models`)
    return false;
  const cookies = headers.get("cookie")?.split(";");
  if (!cookies?.some((part) => part.trim().startsWith(`${DASHBOARD_SESSION_COOKIE}=`)))
    return false;
  return isDashboardSessionAuthenticated(request);
}

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

/**
 * GET /v1/providers/{provider}/models
 * Returns models for one provider with unprefixed ids.
 */
export async function GET(request: Request, { params }: { params: Promise<{ provider: string }> }) {
  const { provider: rawProvider } = await params;
  const query = new URL(request.url).searchParams;
  const speechOnly = query.get("subtype") === "speech";
  // A chat model and a dedicated service can share a bare ID. Only the
  // dashboard's grouped view needs both rows; preserve the original API shape.
  const services = !speechOnly && query.get("view") === "services";
  if (isServiceBackendPluginId(rawProvider)) {
    const models = getServiceModels(rawProvider).filter(
      (model) => model.available !== false && (!speechOnly || model.subtype === "speech")
    );
    return Response.json({
      object: "list",
      data: models.map((model) => ({
        object: model.object || "model",
        owned_by: rawProvider,
        ...model,
        id: model.id,
        parent: null,
      })),
    });
  }

  const providerEntry = getRegistryEntry(rawProvider);
  let providerId = rawProvider;
  let providerAlias = rawProvider;
  let compatiblePrefix: string | null = null;

  if (providerEntry) {
    providerId = providerEntry.id;
    providerAlias = providerEntry.alias || providerId;
  } else {
    // Fall back to the dashboard-facing provider catalog (covers LOCAL_PROVIDERS, SEARCH_PROVIDERS, etc.)
    const catalogEntry = getProviderById(rawProvider) ?? getProviderByAlias(rawProvider);
    if (catalogEntry) {
      providerId = catalogEntry.id;
      providerAlias = catalogEntry.alias || providerId;
    } else {
      // Allow fetching models by connection ID for compatible providers
      const isCompatibleConnectionId = isCompatibleProviderConnectionId(rawProvider);
      if (!isCompatibleConnectionId) {
        return Response.json(
          {
            error: {
              message: `Unknown provider: ${rawProvider}`,
              type: "invalid_request_error",
              code: "invalid_provider",
            },
          },
          { status: 400 }
        );
      }

      const compatibleNode = (await getProviderNodeById(rawProvider)) as {
        prefix?: unknown;
      } | null;
      compatiblePrefix =
        typeof compatibleNode?.prefix === "string" && compatibleNode.prefix.trim().length > 0
          ? compatibleNode.prefix.trim()
          : null;
    }
  }

  const picker = services || speechOnly;
  const response = await unifiedModels.load(
    request,
    {},
    {
      providerServices: services,
      ignoreExposeCombosOnly: picker && (await isDashboardPicker(request, rawProvider)),
    }
  );
  const payload = (await response
    .clone()
    .json()
    .catch(() => null)) as { object?: string; data?: Array<Record<string, any>> } | null;

  if (!response.ok || !payload || !Array.isArray(payload.data)) {
    return response;
  }

  const speechProvider = picker ? getSpeechProviderForConnection(providerId) : undefined;
  const speechPrefix = speechProvider && `${speechProvider.id}/`;
  const toUnprefixedModelId = (model: Record<string, any>) => {
    const root = typeof model.root === "string" && model.root.trim().length > 0 ? model.root : null;
    if (root) return root;

    const id = typeof model.id === "string" ? model.id : "";
    if (!id) return id;
    if (speechPrefix && model.subtype === "speech" && id.startsWith(speechPrefix))
      return id.slice(speechPrefix.length);
    if (id.startsWith(`${providerAlias}/`)) return id.slice(providerAlias.length + 1);
    if (id.startsWith(`${providerId}/`)) return id.slice(providerId.length + 1);
    if (compatiblePrefix && id.startsWith(`${compatiblePrefix}/`)) {
      return id.slice(compatiblePrefix.length + 1);
    }
    return id;
  };

  const acceptedOwners = new Set([providerId, providerAlias]);
  if (compatiblePrefix) acceptedOwners.add(compatiblePrefix);
  const filtered = payload.data.filter((model) => {
    if (typeof model?.owned_by !== "string") return false;
    const speech = model.type === "audio" && model.subtype === "speech";
    if (speechOnly && !speech) return false;
    return acceptedOwners.has(model.owned_by) || (speech && model.owned_by === speechProvider?.id);
  });
  const deduped = new Map<string, Record<string, any>>();

  for (const model of filtered) {
    const unprefixedId = toUnprefixedModelId(model);
    if (!unprefixedId) continue;
    const key = services ? JSON.stringify([model.type, model.subtype, unprefixedId]) : unprefixedId;
    if (deduped.has(key)) continue;
    deduped.set(key, {
      ...model,
      id: unprefixedId,
      ...(services ? { qualifiedId: model.object === "service" ? unprefixedId : model.id } : {}),
      ...(speechOnly ? { qualifiedId: speechPrefix ? speechPrefix + unprefixedId : model.id } : {}),
      parent: null,
    });
  }

  // Re-serialization changes the byte length, so the catalog's stale
  // content-length/content-encoding/transfer-encoding must not ride onto this
  // smaller body — a stale length makes the response never complete for the
  // client (the dashboard model picker hangs on "loading" forever, #14092).
  // Write through the same framed writer GET /v1/models uses, so the declared
  // length is computed from these exact bytes instead of left to the runtime
  // (#17196).
  const headers = stripStaleEncodingHeaders(response.headers);
  if (picker) {
    headers.set("cache-control", "private, no-store");
    headers.append("vary", ["Cookie", ...keyHeaders].join(", "));
  }

  return catalogStringResponse(
    JSON.stringify({
      object: payload.object || "list",
      data: [...deduped.values()],
    }),
    headers,
    response.status
  );
}
