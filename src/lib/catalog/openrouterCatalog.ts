/**
 * openrouterCatalog.ts — Feature 09
 * OpenRouter catalog with a persistent cache in a local JSON file.
 *
 * - TTL configurable via the OPENROUTER_CATALOG_TTL_MS env var (default: 24h)
 * - Stale-if-error fallback: returns the last valid snapshot if the fetch fails
 * - Opportunistic background refresh (does not block the caller)
 */

import { invalidateModelCatalogCache } from "@/lib/db/readCache";
import { createOpenRouterCache } from "./openrouterCache";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/models";
const OPENROUTER_DECISIONS_API_URL = `${OPENROUTER_API_URL}?output_modalities=decisions`;
const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function getTTL(): number {
  const env = process.env.OPENROUTER_CATALOG_TTL_MS;
  return env ? parseInt(env, 10) : DEFAULT_TTL_MS;
}

const diskCache = createOpenRouterCache<CatalogEntry>("OpenRouterCatalog");

interface CatalogEntry {
  id: string;
  name?: string;
  description?: string;
  context_length?: number;
  pricing?: {
    prompt?: string;
    completion?: string;
    image?: string;
    request?: string;
  };
  top_provider?: {
    max_completion_tokens?: number;
    is_moderated?: boolean;
  };
  architecture?: {
    modality?: string;
    input_modalities?: string[];
    output_modalities?: string[];
    tokenizer?: string;
    instruct_type?: string;
  };
  supported_parameters?: string[];
  created?: number;
}

/**
 * Fetch fresh catalog from OpenRouter API.
 *
 * OpenRouter's default listing hides decisions models (System One: TypeSafe Jev,
 * Inception Mercury Decide, ...); they are only listed with
 * `output_modalities=decisions`. Both lists share this cache so /v1/systemone/models
 * can advertise them. A failed decisions listing keeps the default catalog.
 */
async function fetchFromAPI(): Promise<CatalogEntry[]> {
  const models = await fetchList(OPENROUTER_API_URL);
  let decisions: CatalogEntry[] = [];
  try {
    decisions = await fetchList(OPENROUTER_DECISIONS_API_URL);
  } catch (err) {
    console.warn("[OpenRouterCatalog] Decisions listing failed, keeping the default catalog:", err);
  }
  const known = new Set(models.map((model) => model?.id));
  return [...models, ...decisions.filter((model) => model?.id && !known.has(model.id))];
}

async function fetchList(url: string): Promise<CatalogEntry[]> {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "OmniRoute/2.0",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(15_000),
  });

  if (!res.ok) {
    throw new Error(`OpenRouter API returned ${res.status}: ${res.statusText}`);
  }

  const json = (await res.json()) as { data?: CatalogEntry[] };
  const models = Array.isArray(json.data) ? json.data : [];
  return models;
}

/**
 * Get OpenRouter model catalog.
 *
 * Returns { data, stale, cachedAt } where:
 * - data: list of models
 * - stale: true if data is from a stale cache (fetch failed)
 * - cachedAt: ISO string of when the data was cached (null if fresh fetch)
 */
export function getOpenRouterCatalog(): Promise<{
  data: CatalogEntry[];
  stale: boolean;
  cachedAt: string | null;
  fromCache: boolean;
}> {
  return diskCache.get(getTTL, fetchFromAPI);
}

/**
 * Force-refresh the catalog cache (ignores TTL).
 * Used by admin endpoints and manual refresh actions.
 */
export async function refreshOpenRouterCatalog(): Promise<{
  data: CatalogEntry[];
  ok: boolean;
  error?: string;
}> {
  try {
    const data = await fetchFromAPI();
    diskCache.write(data);
    invalidateModelCatalogCache();
    return { data, ok: true };
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    return { data: [], ok: false, error };
  }
}
