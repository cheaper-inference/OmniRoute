import { AGY_EFFORTS, getAgyEffortInventory } from "@/lib/db/models/agyEffort";
import { filterCatalogModelsForKey, isCatalogModelAllowedForKey } from "./catalogKeyFilter";

type Row = Record<string, any>;

/**
 * Per-key context. `keyFilter` is the same filter applied to the exact rows, so the
 * virtual base obeys forcedModel / catalogScope / allow-deny exactly like them.
 */
export type AgyEffortKeyContext = {
  apiKey: string;
  keyMeta: Parameters<typeof isCatalogModelAllowedForKey>[2] & {
    allowedConnections?: string[];
  } & Parameters<typeof filterCatalogModelsForKey>[2];
  deps: Parameters<typeof filterCatalogModelsForKey>[3];
};

// Virtual rows whose `effort_tiers` must survive metadata enrichment: routing only honours these.
const virtualFamilyRows = new WeakSet<Row>();

/** Restore the discovered tier list after enrichment may have replaced it with an override. */
export function keepAgyEffortFamilyTiers<T extends Row>(source: Row, listed: T): T {
  if (!virtualFamilyRows.has(source)) return listed;
  return {
    ...listed,
    capabilities: { ...listed.capabilities, effort_tiers: source.capabilities.effort_tiers },
  };
}

/**
 * Publish `agy/<family>` once per AGY effort family. Its `effort_tiers` are the exact tier
 * rows that survived every catalog filter, restricted to tiers some active AGY CLI account
 * lists (and the key may use). Dispatch resolves the same set in chat/agyEffortRouting.
 */
export async function appendAgyEffortFamilies(
  finalModels: Row[],
  allModels: Row[],
  opts: { isBaseHidden: (id: string) => boolean; key: AgyEffortKeyContext | null }
): Promise<Row[]> {
  const inventory = await getAgyEffortInventory();
  if (inventory.size === 0) return finalModels;
  const allById = new Map(allModels.map((row) => [row.id, row]));
  const added: Row[] = [];
  for (const [family, eligibleTiers] of inventory) {
    const baseId = `agy/${family}`;
    // A real (configured/discovered) base keeps its own metadata and routing.
    if (allById.has(baseId) || opts.isBaseHidden(baseId)) continue;
    const tiers: string[] = [];
    let template: Row | undefined;
    for (const effort of AGY_EFFORTS) {
      const row = allById.get(`${baseId}-${effort}`);
      const accounts = eligibleTiers.get(effort);
      if (!row || !accounts) continue;
      const key = opts.key;
      if (key) {
        const scope = key.keyMeta.allowedConnections;
        if (scope?.length && !accounts.some((id) => scope.includes(id))) continue;
        if (!(await isCatalogModelAllowedForKey(key.apiKey, row, key.keyMeta, key.deps))) continue;
      }
      tiers.push(effort);
      template ??= row;
    }
    if (!template) continue;
    const base = {
      ...template,
      id: baseId,
      name: family,
      root: family,
      parent: null,
      capabilities: { ...template.capabilities, effort_tiers: tiers },
    };
    virtualFamilyRows.add(base);
    const visible = opts.key
      ? await filterCatalogModelsForKey(
          opts.key.apiKey,
          [base],
          opts.key.keyMeta,
          opts.key.deps,
          async () => {}
        )
      : [base];
    added.push(...visible);
  }
  return added.length ? [...finalModels, ...added] : finalModels;
}
