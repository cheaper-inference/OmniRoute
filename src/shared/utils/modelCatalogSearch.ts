import { normalizeForSearch } from "./turkishText";

export type ModelCatalogSource = "system" | "custom" | "imported" | "fallback" | "alias" | "auto";

type ModelCatalogTarget = {
  modelId?: string | null;
  modelName?: string | null;
  alias?: string | null;
  provider?: string | null;
  source?: string | null;
};

function normalizeText(value: string | null | undefined): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function normalizeModelCatalogSource(source?: string | null): ModelCatalogSource {
  const normalized = normalizeText(source);

  if (
    normalized === "api-sync" ||
    normalized === "synced" ||
    normalized === "auto-sync" ||
    normalized === "imported"
  ) {
    return "imported";
  }
  if (normalized === "fallback") return "fallback";
  if (normalized === "alias") return "alias";
  // Models discovered live from a custom provider's upstream `/models` endpoint.
  if (normalized === "auto") return "auto";
  if (normalized === "custom" || normalized === "manual") {
    return "custom";
  }

  return "system";
}

export function getModelCatalogSourceLabel(source?: string | null): string {
  switch (normalizeModelCatalogSource(source)) {
    case "imported":
      return "Imported";
    case "custom":
      return "Custom";
    case "fallback":
      return "Fallback";
    case "alias":
      return "Alias";
    case "auto":
      return "Auto";
    case "system":
    default:
      return "Built-in";
  }
}

function getModelCatalogSourceSearchText(source?: string | null): string {
  switch (normalizeModelCatalogSource(source)) {
    case "imported":
      return "synced api imported discovered";
    case "custom":
      return "custom manual imported";
    case "fallback":
      return "fallback compatible";
    case "alias":
      return "alias shortcut";
    case "auto":
      return "auto fetched discovered upstream";
    case "system":
    default:
      return "built-in builtin official catalog";
  }
}

// Space, dot and hyphen count as one separator when comparing a query with a model.
function collapseSeparators(value: string): string {
  return value.replace(/[ .-]+/g, " ");
}

type ModelSearchField = string | null | undefined;

/**
 * Compiles a model search query. The returned function is true when every word of the query
 * appears somewhere in the given fields, in any order: "flash deepseek" finds
 * "DeepSeek V4.1 Flash". Case, accents and Turkish letters fold as in `matchesSearch`; an
 * empty query matches everything.
 */
export function createModelSearch(
  query: string | null | undefined
): (fields: readonly ModelSearchField[]) => boolean {
  const words = normalizeForSearch(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return () => true;

  const terms = words
    .map((exact) => ({ exact, loose: collapseSeparators(exact) }))
    .filter((term) => term.loose.trim());
  // A query made only of separators ("-", ".") looks for those characters as typed.
  if (terms.length === 0) {
    return (fields) => {
      const text = normalizeForSearch(fields.filter(Boolean).join("\n"));
      return words.every((word) => text.includes(word));
    };
  }

  return (fields) => {
    // The line break keeps a word from matching across the end of one field and the next.
    const text = normalizeForSearch(fields.filter(Boolean).join("\n"));
    const looseText = collapseSeparators(text);
    return terms.every((term) => text.includes(term.exact) || looseText.includes(term.loose));
  };
}

export function matchesModelCatalogQuery(query: string, target: ModelCatalogTarget): boolean {
  return createModelSearch(query)([
    target.modelId,
    target.modelName,
    target.alias,
    target.provider,
    getModelCatalogSourceSearchText(target.source),
  ]);
}
