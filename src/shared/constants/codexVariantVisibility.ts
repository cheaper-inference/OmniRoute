/** Keep exact discovered models when the same provider has no unsuffixed sibling. */
export function visibleCodexModels<T extends { id?: unknown; owned_by?: unknown }>(
  rows: T[],
  providerPage = false
): T[] {
  const isCodex = (row: T) => providerPage || row.owned_by === "codex";
  const ids = new Set(rows.filter(isCodex).map((row) => row.id));
  return rows.filter((row) => {
    if (!isCodex(row) || typeof row.id !== "string") return true;
    const match =
      /^(.+?)(?:-(?:none|minimal|low|medium|high|xhigh|max|ultra)|\((?:max|ultra)\))$/.exec(row.id);
    return !match || !ids.has(match[1]);
  });
}

/**
 * The /v1/models rows under the operator's setting. Call it after the API-key scope: a key that
 * may use only a fixed-level model then keeps that model in its list.
 */
export function applyCodexVariantVisibility<T extends { id?: unknown; owned_by?: unknown }>(
  rows: T[],
  settings: { codexHideForcedReasoningModels?: unknown }
): T[] {
  return settings.codexHideForcedReasoningModels === true ? visibleCodexModels(rows) : rows;
}
