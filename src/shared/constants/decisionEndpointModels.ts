/** Count the catalogue entries each Decisions route serves. */
export function decisionEndpointModelCount<
  T extends { id: string; parent?: unknown; owned_by?: string; api_format?: string },
>(models: readonly T[], path: string): number {
  const seen = new Set<string>();
  for (const model of models) {
    if (model.parent) continue;
    const qualified = model.id.includes("/") ? model.id : `${model.owned_by}/${model.id}`;
    if (seen.has(qualified)) continue;
    const matches =
      path === "/v1/decisions"
        ? qualified === "openai/gpt-6-luna"
        : path === "/v1/systemone" &&
          (model.api_format === "systemone" || qualified.startsWith("typesafe/jev-"));
    if (matches) seen.add(qualified);
  }
  return seen.size;
}
