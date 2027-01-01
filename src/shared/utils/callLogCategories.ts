/**
 * Hideable request categories for the /dashboard/logs persistent filter layer.
 *
 * Single source of truth shared by the frontend (RequestLoggerFilterLayer,
 * requestLoggerPreferences) and the backend (GET /api/usage/call-logs and the
 * SQL/JS classification in src/lib/usage/callLogs/classification.ts). Keep this
 * module a dependency-free leaf so both bundles can import it.
 */
export const CALL_LOG_HIDEABLE_CATEGORIES = [
  "embeddings",
  "rerank",
  "search",
  "images",
  "videos",
  "music",
  "chat",
  "responses",
  "messages",
  "completions",
  "classify",
] as const;

export type CallLogCategory = (typeof CALL_LOG_HIDEABLE_CATEGORIES)[number];

const CATEGORY_SET: ReadonlySet<string> = new Set(CALL_LOG_HIDEABLE_CATEGORIES);

export function isCallLogCategory(value: unknown): value is CallLogCategory {
  return typeof value === "string" && CATEGORY_SET.has(value);
}

/**
 * Deduplicates, trims/lowercases, and allowlists category values. The result is
 * always in canonical `CALL_LOG_HIDEABLE_CATEGORIES` order so serialized query
 * strings and persisted preferences are stable regardless of toggle order.
 */
export function normalizeExcludedCategories(input: unknown): CallLogCategory[] {
  if (!Array.isArray(input)) return [];
  const requested = new Set<string>();
  for (const value of input) {
    if (typeof value !== "string") continue;
    requested.add(value.trim().toLowerCase());
  }
  return CALL_LOG_HIDEABLE_CATEGORIES.filter((category) => requested.has(category));
}

/** Parses a comma-separated `excludeCategories` query value through the allowlist. */
export function parseExcludedCategoriesParam(raw: string | null | undefined): CallLogCategory[] {
  if (typeof raw !== "string" || raw.length === 0) return [];
  return normalizeExcludedCategories(raw.split(","));
}
