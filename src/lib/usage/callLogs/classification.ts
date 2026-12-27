/**
 * Call-log row classification for the /dashboard/logs persistent filter layer.
 *
 * Every predicate is declared ONCE as static clauses and rendered both to SQL (for
 * `getCallLogs()`) and to a JS matcher (for the in-memory active/completed rows merged
 * by GET /api/usage/call-logs), so SQLite and in-memory filtering cannot drift apart.
 *
 * Parity rules mirrored from SQLite:
 * - Nullable columns are wrapped in `COALESCE(col, '')`; JS treats null/undefined as "".
 *   Without COALESCE, `NOT (NULL = 'x' OR ...)` evaluates to NULL (falsy) and silently
 *   drops ordinary rows whose request_type/source_format is NULL.
 * - `=` is case-sensitive (BINARY collation) → JS strict equality.
 * - `LIKE` is ASCII case-insensitive and `%` matches any run (including "/") → JS
 *   ASCII-lowercased regex with `%` → `.*`.
 * - No user input is ever interpolated: every value below is a hardcoded constant and
 *   categories are allowlisted through `normalizeExcludedCategories` first.
 */
import {
  normalizeExcludedCategories,
  type CallLogCategory,
} from "@/shared/utils/callLogCategories";

type ClassifiedColumn = "request_type" | "path" | "source_format";
type ClauseOp = "eq" | "like" | "notLike";
type Clause = { column: ClassifiedColumn; op: ClauseOp; value: string };
/** OR of terms; each term is an AND of clauses. */
type Predicate = Clause[][];

export type ClassifiableCallLogRow = {
  requestType?: string | null;
  path?: string | null;
  sourceFormat?: string | null;
};

const ROW_FIELD: Record<ClassifiedColumn, keyof ClassifiableCallLogRow> = {
  request_type: "requestType",
  path: "path",
  source_format: "sourceFormat",
};

const eq = (column: ClassifiedColumn, value: string): Clause[] => [{ column, op: "eq", value }];
const like = (column: ClassifiedColumn, value: string): Clause[] => [{ column, op: "like", value }];

export const INTERNAL_CALL_LOG_REQUEST_TYPES = [
  "model-sync",
  "connection-test",
  "model-test",
  "combo-test",
] as const;

// Explicit negative predicate — never a `/v1/%` allowlist, so legitimate traffic on
// /v1beta/*, /responses, /chat/completions, /codex/*, /api/cursor-cli/* stays visible.
// Never match on `model`: it carries the caller's model name. Connection-test and
// model-sync rows are always written with one of the paths below.
const INTERNAL_PREDICATE: Predicate = [
  ...INTERNAL_CALL_LOG_REQUEST_TYPES.map((type) => eq("request_type", type)),
  eq("path", "/api/providers/test"),
  like("path", "/api/providers/%/models"),
  like("path", "/api/providers/%/sync-models"),
  eq("source_format", "test"),
];

const CATEGORY_PREDICATES: Record<CallLogCategory, Predicate> = {
  embeddings: [
    eq("request_type", "embeddings"),
    eq("path", "/v1/embeddings"),
    like("path", "%/embeddings"),
  ],
  rerank: [eq("request_type", "rerank"), eq("path", "/v1/rerank"), like("path", "%/rerank")],
  search: [eq("request_type", "search"), eq("path", "/v1/search"), like("path", "%/search")],
  images: [like("path", "%/images/%")],
  videos: [eq("path", "/v1/videos"), like("path", "%/videos/%")],
  music: [eq("path", "/v1/music"), like("path", "%/music/%")],
  chat: [
    like("path", "%/chat/completions"),
    like("path", "%/api/chat"),
    like("path", "%/v1beta/models/%"),
    like("path", "%/antigravity%"),
    eq("source_format", "antigravity"),
  ],
  responses: [
    eq("request_type", "responses_websocket"),
    like("path", "%/responses"),
    like("path", "%/responses/%"),
    like("path", "/codex/%"),
    eq("source_format", "openai-responses"),
  ],
  messages: [like("path", "%/messages"), eq("source_format", "claude")],
  completions: [
    [
      { column: "path", op: "like", value: "%/completions" },
      { column: "path", op: "notLike", value: "%/chat/completions" },
    ],
  ],
  classify: [like("path", "%/classify"), like("path", "%/segment")],
};

// ── SQL rendering ──────────────────────────────────────────────────────────

const SQL_OPERATOR: Record<ClauseOp, string> = { eq: "=", like: "LIKE", notLike: "NOT LIKE" };

function sqlLiteral(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

function renderSqlPredicate(predicate: Predicate): string {
  return predicate
    .map((term) => {
      const rendered = term.map(
        ({ column, op, value }) =>
          `COALESCE(cl.${column}, '') ${SQL_OPERATOR[op]} ${sqlLiteral(value)}`
      );
      return rendered.length === 1 ? rendered[0] : `(${rendered.join(" AND ")})`;
    })
    .join(" OR ");
}

/** `NOT (...)` clause excluding internal/system rows (model-sync, tests, probes). */
export function buildHideInternalSqlCondition(): string {
  return `NOT (${renderSqlPredicate(INTERNAL_PREDICATE)})`;
}

/**
 * `NOT (...)` clause excluding every allowlisted category, or `null` when no valid
 * category remains after normalization (unknown/malicious strings are dropped).
 */
export function buildExcludeCategoriesSqlCondition(categories: unknown): string | null {
  const allowed = normalizeExcludedCategories(categories);
  if (allowed.length === 0) return null;
  const merged = allowed.flatMap((category) => CATEGORY_PREDICATES[category]);
  return `NOT (${renderSqlPredicate(merged)})`;
}

// ── JS mirror ──────────────────────────────────────────────────────────────

const likeRegexCache = new Map<string, RegExp>();

function asciiLower(value: string): string {
  return value.replace(/[A-Z]/g, (ch) => ch.toLowerCase());
}

function likeRegex(pattern: string): RegExp {
  let regex = likeRegexCache.get(pattern);
  if (!regex) {
    const body = asciiLower(pattern)
      .split("%")
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join(".*");
    regex = new RegExp(`^${body}$`, "s");
    likeRegexCache.set(pattern, regex);
  }
  return regex;
}

function columnValue(row: ClassifiableCallLogRow, column: ClassifiedColumn): string {
  const value = row?.[ROW_FIELD[column]];
  return typeof value === "string" ? value : "";
}

function clauseMatches(row: ClassifiableCallLogRow, { column, op, value }: Clause): boolean {
  const actual = columnValue(row, column);
  if (op === "eq") return actual === value;
  const matched = likeRegex(value).test(asciiLower(actual));
  return op === "like" ? matched : !matched;
}

function predicateMatches(row: ClassifiableCallLogRow, predicate: Predicate): boolean {
  return predicate.some((term) => term.every((clause) => clauseMatches(row, clause)));
}

export function isInternalCallLogRow(row: ClassifiableCallLogRow): boolean {
  return predicateMatches(row, INTERNAL_PREDICATE);
}

export function matchesCallLogCategory(
  row: ClassifiableCallLogRow,
  category: CallLogCategory
): boolean {
  if (!Object.hasOwn(CATEGORY_PREDICATES, category)) return false;
  return predicateMatches(row, CATEGORY_PREDICATES[category]);
}

export function matchesAnyCallLogCategory(
  row: ClassifiableCallLogRow,
  categories: unknown
): boolean {
  return normalizeExcludedCategories(categories).some((category) =>
    matchesCallLogCategory(row, category)
  );
}
