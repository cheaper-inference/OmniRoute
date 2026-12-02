import {
  getMitmAlias,
  getFreshAntigravityModelsForConnection,
} from "../../../src/lib/db/models.ts";
import { resolveAntigravityModelId } from "../../config/antigravityModelAliases.ts";

function flashTierWireIds(family: string): Array<[string, readonly string[]]> {
  return ["high", "medium", "low"].map((tier) => [
    `${family}-${tier}`,
    [`${family}-${tier}`, `${family}-tiered`],
  ]);
}

/**
 * Wire ids to try, in order, against the selected account's fresh live catalog. Google
 * provisions Flash per account: some accounts list the tier ids, others only the shared
 * `-tiered` id (#16237, #21958). The tier stays in thinkingConfig, which the translator
 * derives from the requested id, so sending `-tiered` keeps the requested tier.
 */
const ACCOUNT_FLASH_WIRE_IDS: ReadonlyMap<string, readonly string[]> = new Map([
  ...flashTierWireIds("gemini-3.7-flash"),
  ...flashTierWireIds("gemini-3.8-flash"),
  ["gemini-3.8-flash", ["gemini-3.8-flash-high", "gemini-3.8-flash-tiered"]],
  ["gemini-3.8-flash-tiered", ["gemini-3.8-flash-tiered", "gemini-3.8-flash-high"]],
]);

async function resolveAccountModel(model: string, connectionId?: string): Promise<string | null> {
  const candidates = ACCOUNT_FLASH_WIRE_IDS.get(model);
  if (!connectionId || !candidates) return null;
  try {
    const listed = new Set(
      (await getFreshAntigravityModelsForConnection(connectionId)).map((entry) => entry.id)
    );
    return candidates.find((id) => listed.has(id)) ?? null;
  } catch {
    // An unavailable DB must retain the existing MITM/static fallback.
  }
  return null;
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
    if (typeof alias !== "string" || !alias) return model;
    const prefix = `${provider}/`;
    return alias.startsWith(prefix) ? alias.slice(prefix.length) : alias;
  } catch {
    // Preserve the static fallback when the DB or stored MITM JSON is unavailable.
    return model;
  }
}
