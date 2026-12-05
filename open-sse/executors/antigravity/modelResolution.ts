import { getMitmAlias } from "../../../src/lib/db/models.ts";
import { resolveAntigravityModelId } from "../../config/antigravityModelAliases.ts";

/**
 * Strip provider prefixes (e.g. "antigravity/model" → "model").
 * Ensures the model name sent to the upstream API never contains a routing prefix.
 */
export async function cleanModelName(model: string, provider = "antigravity"): Promise<string> {
  if (!model) return model;
  const stripped = model.includes("/") ? model.split("/").pop()! : model;
  const legacy = await resolveLegacyAlias(stripped, provider);
  return legacy === stripped ? resolveAntigravityModelId(stripped) : legacy;
}

async function resolveLegacyAlias(model: string, provider: string): Promise<string> {
  try {
    const mappings = await getMitmAlias(provider);
    if (!mappings || typeof mappings !== "object") return model;
    const alias = (mappings as Record<string, unknown>)[model];
    if (typeof alias !== "string" || !alias) return model;
    const prefix = `${provider}/`;
    return alias.startsWith(prefix) ? alias.slice(prefix.length) : alias;
  } catch {
    // Preserve the static fallback when the DB or stored MITM JSON is unavailable.
    return model;
  }
}
