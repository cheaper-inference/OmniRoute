import {
  fetchModelSyncInternal,
  getModelSyncInternalBaseUrl,
} from "../../shared/services/modelSyncScheduler";

function forwardAuthHeaders(request: Request): Record<string, string> {
  const headers: Record<string, string> = {};
  const cookie = request.headers.get("cookie");
  const authorization = request.headers.get("authorization");
  if (cookie) headers.cookie = cookie;
  if (authorization) headers.authorization = authorization;
  return headers;
}

function catalogModels(body: unknown): unknown[] {
  if (body === null) throw new TypeError("Expected a non-null model catalog");
  if (Array.isArray(body)) return body;
  if (typeof body !== "object") return [];

  const data = "data" in body ? body.data : undefined;
  const models = data || ("models" in body ? body.models : undefined);
  return Array.isArray(models) ? models : [];
}

export async function loadProfileCatalog(
  request: Request,
  fetchCatalog: typeof fetch = fetchModelSyncInternal,
  getBaseUrl = getModelSyncInternalBaseUrl
): Promise<{ ok: true; models: unknown[]; baseUrl: string } | { ok: false; reason: string }> {
  const baseUrl = getBaseUrl().replace(/\/$/, "");
  const res = await fetchCatalog(`${baseUrl}/v1/models`, {
    headers: forwardAuthHeaders(request),
    redirect: "error",
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    return { ok: false, reason: `catalog_http_${res.status}` };
  }

  const models = catalogModels(await res.json());
  return { ok: true, models, baseUrl };
}
