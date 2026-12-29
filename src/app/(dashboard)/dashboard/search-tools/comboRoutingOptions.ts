/** Prefix marking a combo entry in Search Tools' shared provider/combo select. */
export const COMBO_SELECT_PREFIX = "combo:";

export interface SearchToolsCombo {
  name: string;
  isActive?: boolean;
  isHidden?: boolean;
  routes?: Record<string, { models?: unknown[] } | null | undefined> | null;
}

export function comboSelectValue(name: string): string {
  return `${COMBO_SELECT_PREFIX}${name}`;
}

export function comboNameFromSelectValue(value: string): string | null {
  if (!value.startsWith(COMBO_SELECT_PREFIX)) return null;
  return value.slice(COMBO_SELECT_PREFIX.length) || null;
}

/**
 * Combos with at least one saved step on the given capability route.
 * v1 scope: combos that hold route targets only in top-level `models` (no `routes`
 * entry for this capability) are intentionally not listed; `/api/v1/search` and
 * `/api/v1/web/fetch` still run them by name.
 */
export function combosForCapabilityRoute(
  combos: readonly SearchToolsCombo[] | undefined,
  endpoint: "search" | "web-fetch"
): SearchToolsCombo[] {
  if (!Array.isArray(combos)) return [];
  return combos.filter((combo) => {
    const models = combo?.routes?.[endpoint]?.models;
    return (
      typeof combo?.name === "string" &&
      combo.name.length > 0 &&
      combo.isActive !== false &&
      combo.isHidden !== true &&
      Array.isArray(models) &&
      models.length > 0
    );
  });
}

/** Map a select value to the exclusive routing fields accepted by search/fetch APIs. */
export function resolveRoutingSelection(value: string): { model?: string; provider?: string } {
  const comboName = comboNameFromSelectValue(value);
  if (comboName) return { model: comboName };
  if (value && value !== "auto") return { provider: value };
  return {};
}
