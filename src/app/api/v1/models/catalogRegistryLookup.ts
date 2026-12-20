/**
 * Registry row for a catalog model id. For Command Code (`cmd`), a `:free` id
 * falls back to the registry row of its base id when no exact row exists.
 */
export function findCatalogRegistryModel<T extends { id?: string }>(
  providerModels: readonly T[],
  alias: string,
  modelId: string
): T | null {
  const exact = providerModels.find((model) => model?.id === modelId);
  if (exact) return exact;
  if (alias === "cmd" && /:free$/i.test(modelId)) {
    const baseFreeId = modelId.slice(0, -5);
    return providerModels.find((model) => model?.id === baseFreeId) || null;
  }
  return null;
}
