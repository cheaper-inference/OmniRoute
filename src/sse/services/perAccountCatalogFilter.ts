import { isModelAdvertisedByConnection } from "@/domain/connectionModelRules";
import { resolveAntigravityModelId } from "@omniroute/open-sse/config/antigravityModelAliases.ts";

/**
 * Hosted providers whose model entitlement differs PER ACCOUNT (plan/tier), so the
 * per-connection synced inventory is authoritative for routing. Antigravity: only
 * Ultra accounts are offered the 5.5 Claude models; the rest list 4.6 only and answer
 * 403/404/429 to a 5.5 request, burning a retry (and a cooldown) per account.
 * `agy` connections are served from the same account pool as `antigravity`, and a model can
 * be advertised only by them (Gemini 4 Argon), so both inventories are judged together.
 */
// Kiro: a free account lists 8 models (Sonnet/Haiku 4.5, DeepSeek, GLM, MiniMax, Qwen, auto)
// and answers 400 "Invalid model ID" to a paid one (Opus, Sonnet 5.x, GPT-5.6...). That 400 is
// not retried, so with fill-first a free account at the top made every paid model fail even
// with a Pro account in the pool.
const PER_ACCOUNT_CATALOG_PROVIDERS = new Set(["antigravity", "agy", "agy-acp", "kiro"]);

export function isPerAccountCatalogProvider(providerId: unknown): boolean {
  return typeof providerId === "string" && PER_ACCOUNT_CATALOG_PROVIDERS.has(providerId);
}

/**
 * Keep a provider's per-connection inventory only when at least one account really
 * advertises the requested model. If none does, the synced lists are stale or
 * incomplete (a hidden model, a sync that predates a plan upgrade): fail OPEN and
 * return an empty map so selection is unchanged instead of emptying the whole pool.
 */
export function inventoryOrFailOpen(
  requestedModel: string,
  inventory: Map<string, Set<string>>
): Map<string, Set<string>> {
  const rawModel = requestedModel.slice(requestedModel.lastIndexOf("/") + 1);
  // The synced inventory lists tier ids; a bare alias (gemini-4-carbon) matches its tier.
  const resolved = resolveAntigravityModelId(rawModel);
  for (const models of inventory.values()) {
    if (models.size === 0) continue;
    if (isModelAdvertisedByConnection(requestedModel, models)) return inventory;
    if (resolved !== rawModel && isModelAdvertisedByConnection(resolved, models)) return inventory;
  }
  return new Map();
}
