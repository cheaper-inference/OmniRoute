import {
  getMitmAlias,
  getFreshAntigravityModelsForConnection,
} from "../../../src/lib/db/models.ts";
import { resolveAntigravityModelId } from "../../config/antigravityModelAliases.ts";

function flashTierIds(family: string): string[] {
  return ["high", "medium", "low"].map((tier) => `${family}-${tier}`);
}

/**
 * Flash ids whose wire id depends on the selected account, mapped to their family's shared
 * `-tiered` id. Google provisions Flash per account: some accounts list the tier ids, others
 * only `-tiered` (#16237, #21958). The tier stays in thinkingConfig, which the translator
 * derives from the requested id, so sending `-tiered` keeps the requested tier.
 */
const ACCOUNT_RESOLVED_FLASH_IDS: ReadonlyMap<string, string> = new Map([
  ...flashTierIds("gemini-3.7-flash").map((id) => [id, "gemini-3.7-flash-tiered"] as const),
  ...[...flashTierIds("gemini-3.8-flash"), "gemini-3.8-flash", "gemini-3.8-flash-tiered"].map(
    (id) => [id, "gemini-3.8-flash-tiered"] as const
  ),
]);

/** Fresh discovered model IDs for one active Antigravity connection, or an empty set. */
export async function getFreshAccountModelIds(connectionId?: string): Promise<ReadonlySet<string>> {
  if (!connectionId) return new Set();
  try {
    return new Set(
      (await getFreshAntigravityModelsForConnection(connectionId)).map((entry) => entry.id)
    );
  } catch {
    // An unavailable DB must retain the existing static-catalog fallback.
    return new Set();
  }
}

/** First id the account lists, in order: the requested id, its static alias, then `-tiered`. */
async function resolveAccountModel(model: string, connectionId?: string): Promise<string | null> {
  const tieredId = ACCOUNT_RESOLVED_FLASH_IDS.get(model);
  if (!connectionId || !tieredId) return null;
  const listed = await getFreshAccountModelIds(connectionId);
  if (listed.size === 0) return null;
  const candidates = [model, resolveAntigravityModelId(model), tieredId];
  return candidates.find((id) => listed.has(id)) ?? null;
}

/**
 * Strip provider prefixes (e.g. "antigravity/model" → "model").
 * Ensures the model name sent to the upstream API never contains a routing prefix.
 *
 * `modelIdOverride` (#3786): when the per-request Pro-family fallback chain forces a
 * specific upstream id, pass it here. It is an ALREADY-RESOLVED upstream id, so it bypasses
 * the MITM/static alias resolution and is used verbatim (after prefix stripping).
 */
export async function cleanModelName(
  model: string,
  modelIdOverride?: string,
  provider = "antigravity",
  connectionId?: string
): Promise<string> {
  if (modelIdOverride) {
    return modelIdOverride.includes("/") ? modelIdOverride.split("/").pop()! : modelIdOverride;
  }
  if (!model) return model;
  const stripped = model.includes("/") ? model.split("/").pop()! : model;
  const accountModel = await resolveAccountModel(stripped, connectionId);
  if (accountModel) return accountModel;
  const legacy = await resolveLegacyAlias(stripped, provider);
  return legacy === stripped ? resolveAntigravityModelId(stripped) : legacy;
}

async function resolveLegacyAlias(model: string, provider: string): Promise<string> {
  try {
    const mappings = await getMitmAlias(provider);
    if (!mappings || typeof mappings !== "object") return model;
    const alias = (mappings as Record<string, unknown>)[model];
    const prefix = `${provider}/`;
    // Agent Bridge saves its mappings here too, and those can name another provider or a combo.
    if (typeof alias !== "string" || !alias.startsWith(prefix)) return model;
    return alias.slice(prefix.length);
  } catch {
    // Preserve the static fallback when the DB or stored MITM JSON is unavailable.
    return model;
  }
}
