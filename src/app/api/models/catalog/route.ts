import { AI_PROVIDERS } from "@/shared/constants/providers";
import { getUnifiedModelsResponse } from "@/app/api/v1/models/catalog";
import { INTERNAL_PROXY_ERROR, getCatalogDiagnosticsHeaders } from "@/lib/modelMetadataRegistry";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getHiddenModelsByProvider } from "@/lib/db/models";
import { hasAnyHiddenModel } from "@/lib/db/models/hiddenModelPresence";
import { getCachedProviderNodes, getModelCatalogCacheVersion } from "@/lib/db/readCache";
import { createCatalogVisibilityAnnotator } from "@/lib/modelCatalogVisibility";

type CatalogRow = Record<string, unknown>;
type VisibilityAnnotator = ReturnType<typeof createCatalogVisibilityAnnotator>;

/**
 * `?includeHidden=1`: rebuild the catalog with operator-hidden models kept, and tag each
 * row with its visibility (`hidden`, plus the provider-models keys a toggle writes).
 * Returns null when the hidden-inclusive build fails, so the regular catalog is served.
 *
 * With nothing hidden both builds list the same rows, so `visibleRows` is reused. That holds
 * only while the catalog version is still `visibleVersion`, the one read before `visibleRows`
 * was built: after a write in between, the second build runs as usual.
 */
async function loadHiddenInclusiveRows(
  request: Request,
  visibleRows: CatalogRow[],
  visibleVersion: number,
  providerServices: boolean
): Promise<{ rows: CatalogRow[]; annotate: VisibilityAnnotator } | null> {
  let rows = visibleRows;
  if (hasAnyHiddenModel() || getModelCatalogCacheVersion() !== visibleVersion) {
    // Same opt-out as the regular management build: the hide/show view needs provider
    // rows even when /v1/models lists combos only.
    const revealed = await getUnifiedModelsResponse(
      request,
      {},
      { revealHidden: true, ignoreExposeCombosOnly: true, providerServices }
    );
    if (!revealed.ok) return null;
    const revealedBody = await revealed.json();
    rows = revealedBody.data || [];
  }
  let nodes: Awaited<ReturnType<typeof getCachedProviderNodes>> = [];
  try {
    nodes = await getCachedProviderNodes();
  } catch {
    // No compatible nodes known: prefix rows keep their public owner id.
  }
  const annotate = createCatalogVisibilityAnnotator(visibleRows, {
    nodes,
    getHiddenModels: getHiddenModelsByProvider,
  });
  return { rows, annotate };
}

/**
 * GET /api/models/catalog
 * Returns all models grouped by provider, with metadata (type, custom flag).
 * `?includeHidden=1` (management auth) also lists hidden models, tagged `hidden: true`.
 */
export async function GET(request: Request) {
  const diagnosticHeaders = getCatalogDiagnosticsHeaders({ request });
  const query = new URL(request.url).searchParams;
  const includeHidden = ["1", "true"].includes(query.get("includeHidden") || "");
  if (includeHidden) {
    const authError = await requireManagementAuth(request);
    if (authError) return authError;
  }
  try {
    // Use the same service projection for both builds so OCR visibility can
    // be compared without changing the default Models page.
    const providerServices = includeHidden && query.get("view") === "services";
    const visibleVersion = getModelCatalogCacheVersion();
    // Dashboard model pickers need provider rows even when /v1/models lists combos only.
    const response = await getUnifiedModelsResponse(
      request,
      {},
      { ignoreExposeCombosOnly: true, providerServices }
    );
    const body = await response.json();
    // The body is regrouped below, so forward only retry/status metadata, not
    // representation headers such as Content-Length or ETag from the core body.
    const headers = new Headers(diagnosticHeaders);
    for (const name of ["Retry-After", "x-omniroute-catalog"]) {
      const value = response.headers.get(name);
      if (value !== null) headers.set(name, value);
    }

    if (!response.ok) {
      return Response.json(body, {
        status: response.status,
        headers,
      });
    }

    let rows: CatalogRow[] = body.data || [];
    let annotate: VisibilityAnnotator | null = null;
    if (includeHidden) {
      const revealed = await loadHiddenInclusiveRows(
        request,
        rows,
        visibleVersion,
        providerServices
      );
      if (revealed) ({ rows, annotate } = revealed);
    }

    const catalog: Record<string, any> = {};
    for (const model of rows) {
      const providerId =
        typeof model.owned_by === "string" && model.owned_by.length > 0
          ? model.owned_by
          : "unknown";
      const bucket = catalog[providerId] || {
        provider: AI_PROVIDERS[providerId]?.name || providerId,
        active: providerId !== "unknown",
        models: [],
      };

      bucket.models.push({
        id: model.id,
        name: model.name || model.root || model.id,
        type: model.type || "chat",
        ...(typeof model.subtype === "string" ? { subtype: model.subtype } : {}),
        custom: model.custom === true,
        ...(model.free === true ? { free: true } : {}),
        ...(model.capabilities ? { capabilities: model.capabilities } : {}),
        ...(model.adapter_limits ? { adapter_limits: model.adapter_limits } : {}),
        ...(model.account_context_window === null ? { account_context_window: null } : {}),
        ...(typeof model.context_length === "number"
          ? { context_length: model.context_length }
          : {}),
        ...(typeof model.max_output_tokens === "number"
          ? { max_output_tokens: model.max_output_tokens }
          : {}),
        ...(Array.isArray(model.input_modalities)
          ? { input_modalities: model.input_modalities }
          : {}),
        ...(Array.isArray(model.output_modalities)
          ? { output_modalities: model.output_modalities }
          : {}),
        ...(Array.isArray(model.supported_endpoints)
          ? { supported_endpoints: model.supported_endpoints }
          : {}),
        ...(annotate ? annotate(model) : {}),
      });

      catalog[providerId] = bucket;
    }

    return Response.json(
      { catalog, catalogVersion: response.headers.get("X-Model-Catalog-Version") },
      { headers }
    );
  } catch (error) {
    return Response.json(
      {
        error: {
          message: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
          type: "server_error",
          code: INTERNAL_PROXY_ERROR,
        },
      },
      {
        status: 500,
        headers: {
          ...diagnosticHeaders,
        },
      }
    );
  }
}
