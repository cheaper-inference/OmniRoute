/**
 * GET /v1/systemone/models — the decision-model catalog (#18838).
 *
 * One list for the decision wire formats, each row naming its own `api_format`:
 *   - `systemone`: the rows /v1/systemone serves (TypeSafe, OpenRouter, Cloudflare, Ollama);
 *   - `decisions`: native OpenAI Decisions models (`openai/gpt-6-luna`) present in the
 *     caller's catalog, served by POST /v1/decisions.
 *   - `gemini-decisions`: native Gemini Decisions, served by the same POST route.
 *
 * Both come from the caller's authorized unified catalog (API-key model allowlist and
 * connection scope already applied there), so this route reads no credential and calls no
 * upstream. `limit` / `after` page the final, deduplicated list; a stale or failed catalog
 * is reported as `partial`, or 503 `unavailable` when nothing survives.
 */
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { resolveOpenAiDecisionModel, projectOpenAiDecisionRows } from "@omniroute/open-sse/services/decision/native/openaiDecisions.ts";
import { getUnifiedModelsResponse } from "@/app/api/v1/models/catalog";
import { applyCatalogPage, parseCatalogPage } from "@/app/api/v1/models/catalogPagination";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { isSystemOneCatalogModel } from "@/app/api/v1/_shared/systemOneRoute";
import {
  GEMINI_DECISION_MODEL,
  GEMINI_DECISION_PUBLIC_MODEL,
  isGeminiDecisionsEnabled,
} from "@/shared/validation/schemas/geminiDecisions";

type CatalogRow = Record<string, unknown>;

export type DecisionCatalogStatus = "complete" | "partial" | "unavailable";

function isGeminiDecisionRow(row: CatalogRow): boolean {
  const id = row.root ?? row.id;
  return row.owned_by === "gemini" &&
    (id === GEMINI_DECISION_MODEL || id === GEMINI_DECISION_PUBLIC_MODEL);
}

function isNativeDecisionRow(row: CatalogRow): boolean {
  return isGeminiDecisionRow(row) ||
    (row.owned_by === "openai" && resolveOpenAiDecisionModel(row.root ?? row.id) !== null);
}

/** Native formats stay distinct even though both use /v1/decisions. */
export function buildDecisionCatalogRows(
  rows: readonly CatalogRow[],
  nativeOnly = false
): CatalogRow[] {
  const merged = new Map<string, CatalogRow>();
  if (!nativeOnly) {
    for (const row of rows) {
      if (typeof row.id !== "string" || isNativeDecisionRow(row) || !isSystemOneCatalogModel(row)) continue;
      merged.set(row.id, { ...row, api_format: "systemone" });
    }
  }
  for (const row of projectOpenAiDecisionRows(rows)) {
    merged.set(row.id as string, row);
  }
  if (isGeminiDecisionsEnabled() && rows.some(isGeminiDecisionRow)) {
    merged.set(GEMINI_DECISION_PUBLIC_MODEL, {
      id: GEMINI_DECISION_PUBLIC_MODEL,
      object: "model",
      owned_by: "gemini",
      type: "decisions",
      api_format: "gemini-decisions",
      supported_endpoints: ["decisions"],
      capabilities: { decision: true },
      pricing: null,
    });
  }
  return [...merged.values()].sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

/** The unified catalog without the client's paging: paging applies to the final list. */
function unpagedCatalogRequest(request: Request): Request {
  const url = new URL(request.url);
  url.searchParams.delete("limit");
  url.searchParams.delete("after");
  return new Request(url, { method: "GET", headers: request.headers });
}

function catalogWasDegraded(response: Response): boolean {
  const marker = response.headers.get("x-omniroute-catalog") || "";
  return (
    ["last-good", "stale", "build-timeout"].includes(marker) ||
    response.headers.get("X-OmniRoute-Catalog-Status") === "partial"
  );
}

export function decisionCatalogResponse(
  request: Request,
  rows: CatalogRow[],
  degraded: boolean
): Response {
  const status: DecisionCatalogStatus =
    degraded && rows.length === 0 ? "unavailable" : degraded ? "partial" : "complete";
  const page = parseCatalogPage(request);
  const paged = applyCatalogPage(rows, page);
  const paging =
    page.limit !== null || page.after
      ? { has_more: paged.hasMore, ...(paged.lastId ? { last_id: paged.lastId } : {}) }
      : {};
  const body =
    status === "unavailable"
      ? { object: "list", data: [], ...buildErrorBody(503, "Decision model catalog unavailable") }
      : { object: "list", data: paged.models, ...paging };
  return Response.json(body, {
    status: status === "unavailable" ? 503 : 200,
    headers: { "Cache-Control": "no-store", "X-OmniRoute-Catalog-Status": status },
  });
}

export async function getDecisionCatalog(request: Request, nativeOnly = false): Promise<Response> {
  const policy = await enforceApiKeyPolicy(request, null);
  if (policy.rejection) return policy.rejection;

  const catalog = await getUnifiedModelsResponse(unpagedCatalogRequest(request));
  // An auth or validation answer from the catalog is the caller's answer too.
  if (!catalog.ok && catalog.status < 500) return catalog;
  if (!catalog.ok) return decisionCatalogResponse(request, [], true);

  const payload = (await catalog.json()) as { data?: unknown };
  const rows = Array.isArray(payload.data) ? (payload.data as CatalogRow[]) : [];
  return decisionCatalogResponse(
    request,
    buildDecisionCatalogRows(rows, nativeOnly),
    catalogWasDegraded(catalog)
  );
}
