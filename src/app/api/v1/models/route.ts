import { after } from "next/server";

import { withOmniRouteVersionHeader } from "@/domain/omnirouteResponseMeta";

import { getUnifiedModelsResponse } from "./catalog";
import { getFilteredCatalogResponse } from "./catalogDiscovery";
import { hasCatalogDiscoveryParams } from "./catalogFilters";
import { isCatalogLaunchView, launchSessionForRequest } from "./catalogLaunchView";

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

/**
 * HEAD /v1/models - availability probe (RFC 9110 §9.3.2: HEAD returns headers only)
 *
 * Explicit handler prevents Next.js auto-derived HEAD from streaming the full
 * GET body (200+ providers enumerated on-demand), which caused ~6s hang for
 * clients like the OpenAI SDK that use HEAD as a health/preflight probe.
 * See: https://github.com/cheaper-inference/OmniRoute/issues/6400
 */
export async function HEAD() {
  return new Response(null, {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

/**
 * GET /v1/models - OpenAI compatible models list
 *
 * Optional discovery filters: `capability` (repeatable / comma-separated),
 * `min_context`, `kind`, `q`. Without any of them the response is untouched.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const isDesktopCatalog = params.get("catalog") === "codex";
  let preserveLaunchViewOrder = false;
  const loadCatalog = async (catalogRequest: Request) => {
    const response = await getUnifiedModelsResponse(
      catalogRequest,
      {},
      { scheduleBackgroundRefresh: (task) => after(task) }
    );
    // Reuse the exact request's active-session memo from the catalog builder,
    // including when discovery filters created a separate request.
    if (response.ok && isDesktopCatalog) {
      preserveLaunchViewOrder = isCatalogLaunchView(launchSessionForRequest(catalogRequest)?.view);
    }
    return response;
  };
  const response = await (hasCatalogDiscoveryParams(params)
    ? getFilteredCatalogResponse(request, loadCatalog)
    : loadCatalog(request));
  if (!response.ok || !isDesktopCatalog) {
    return withOmniRouteVersionHeader(response);
  }

  const { codexDesktopCatalogResponse } = await import("@/lib/cliTools/codexDesktopCatalog");
  // Launch sessions can carry an explicitly ordered model view. Keep that order.
  return withOmniRouteVersionHeader(
    await codexDesktopCatalogResponse(response, !preserveLaunchViewOrder)
  );
}
