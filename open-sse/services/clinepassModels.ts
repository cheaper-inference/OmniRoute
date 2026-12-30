import { z } from "zod";

/**
 * Why the live catalog was not used: a code of the closed vocabulary, or an
 * HTTP status. Never a message, a body or an URL — the reason is published to
 * the operator, so it must not carry what the upstream sent.
 */
type DiscoveryFailure = { status?: number; code?: string };

// ClinePass live catalog resolver. Cline publishes the authoritative picker
// contents through the public recommended-models endpoint. OmniRoute exposes
// the subscription bucket on ClinePass and keeps recommended/free entries on
// the sibling Cline provider so the two catalogs remain clearly separated.

export const CLINEPASS_MODELS_ENDPOINT = "https://api.cline.bot/api/v1/ai/cline/recommended-models";
export const CLINE_MODELS_ENDPOINT = "https://api.cline.bot/api/v1/ai/cline/models";
const FETCH_TIMEOUT_MS = 5000;

export interface ClinepassModel {
  id: string;
  name: string;
  description?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function normalizeClinepassModel(entry: unknown): ClinepassModel | null {
  if (!isRecord(entry)) return null;
  if (typeof entry.id !== "string" || !entry.id.trim()) return null;

  const id = entry.id.trim();
  const name = typeof entry.name === "string" && entry.name.trim() ? entry.name.trim() : id;
  const description =
    typeof entry.description === "string" && entry.description.trim()
      ? entry.description.trim()
      : undefined;
  return { id, name, ...(description ? { description } : {}) };
}

function normalizeModelBucket(value: unknown): ClinepassModel[] {
  if (!isUnknownArray(value)) return [];
  return value.flatMap((entry) => {
    const normalized = normalizeClinepassModel(entry);
    return normalized ? [normalized] : [];
  });
}

function getModelList(payload: unknown): unknown[] {
  if (isUnknownArray(payload)) return payload;
  if (!isRecord(payload)) return [];
  if (isUnknownArray(payload.data)) return payload.data;
  return isUnknownArray(payload.models) ? payload.models : [];
}

function hasTextOnlyOutput(value: unknown): boolean {
  if (!isRecord(value)) return false;
  const architecture = value.architecture;
  if (!isRecord(architecture)) return false;

  const modality = architecture.modality;
  if (typeof modality !== "string") return false;
  const [, output] = modality.toLowerCase().split("->", 2);
  return output?.trim() === "text";
}

/**
 * Normalize only the official ClinePass subscription bucket.
 */
export function parseClinepassRecommendedModels(payload: unknown): ClinepassModel[] {
  if (!isRecord(payload)) return [];
  return normalizeModelBucket(payload.clinePass).filter((model) =>
    model.id.startsWith("cline-pass/")
  );
}

/** Normalize the recommendation and free buckets for the sibling Cline provider. */
export function parseClineRecommendedModels(payload: unknown): ClinepassModel[] {
  if (!isRecord(payload)) return [];
  const models: ClinepassModel[] = [];
  const seen = new Set<string>();
  for (const model of [
    ...normalizeModelBucket(payload.recommended),
    ...normalizeModelBucket(payload.free),
  ]) {
    if (seen.has(model.id)) continue;
    seen.add(model.id);
    models.push(model);
  }
  return models;
}

/** Normalize the full Cline catalog while keeping ClinePass subscription models separate. */
export function parseClineModels(payload: unknown): ClinepassModel[] {
  return getModelList(payload).flatMap((entry) => {
    if (!hasTextOnlyOutput(entry)) return [];
    const model = normalizeClinepassModel(entry);
    return model && !model.id.startsWith("cline-pass/") ? [model] : [];
  });
}

const discoveryModelSchema = z.object({ id: z.string().trim().min(1) }).passthrough();
const discoveryModelsSchema = z.array(discoveryModelSchema);
const fullCatalogSchema = z.union([
  discoveryModelsSchema,
  z.object({ data: discoveryModelsSchema }),
  z.object({ models: discoveryModelsSchema }),
]);
const recommendedCatalogSchema = z.object({
  free: discoveryModelsSchema,
  recommended: discoveryModelsSchema,
});

/**
 * Cline's full catalog omits the rotating cline-free/* picker ids. Resolve both
 * public catalogs as one snapshot: a failed/malformed half must not replace the
 * last complete cache with a paid-only list. Empty free buckets are valid.
 * Catalog presence does not grant API-key access or guarantee account billing.
 */
export async function resolveClineModels(
  fetchImpl: typeof fetch = fetch
): Promise<{ models: ClinepassModel[]; failure?: DiscoveryFailure }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const responses = await Promise.all(
      [CLINE_MODELS_ENDPOINT, CLINEPASS_MODELS_ENDPOINT].map((url) =>
        fetchImpl(url, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        })
      )
    );
    const failed = responses.find((response) => !response.ok);
    if (failed) return { models: [], failure: { status: failed.status } };
    const [fullPayload, recommendedPayload] = await Promise.all(
      responses.map((response): Promise<unknown> => response.json())
    );
    const full = fullCatalogSchema.safeParse(fullPayload);
    const recommended = recommendedCatalogSchema.safeParse(recommendedPayload);
    if (!full.success || !recommended.success) return { models: [], failure: {} };

    const models = new Map<string, ClinepassModel>();
    for (const model of [
      ...parseClineRecommendedModels({ free: recommended.data.free }),
      ...parseClineRecommendedModels({ recommended: recommended.data.recommended }),
      ...parseClineModels(full.data),
    ]) {
      if (model.id.startsWith("cline-pass/") || models.has(model.id)) continue;
      models.set(model.id, model);
    }
    return { models: [...models.values()] };
  } catch {
    return { models: [], failure: {} };
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}

/**
 * Filter a flat model list down to the ClinePass subscription namespace.
 */
export function filterClinepassModels(rawList: unknown): ClinepassModel[] {
  return normalizeModelBucket(rawList).filter((model) => model.id.startsWith("cline-pass/"));
}

/**
 * Resolve the live ClinePass catalog. The endpoint is public, so discovery no
 * longer depends on an API key or OAuth token. Returns null on failure so the
 * registry's generated fallback remains available offline.
 */
export async function resolveClinepassModels(
  _credentials?: { apiKey?: string | null; accessToken?: string | null },
  fetchImpl: typeof fetch = fetch
): Promise<{ models: ClinepassModel[] } | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetchImpl(CLINEPASS_MODELS_ENDPOINT, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) return null;

    const models = parseClinepassRecommendedModels(await response.json());
    return models.length ? { models } : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
