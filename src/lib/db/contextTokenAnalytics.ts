import {
  CONTEXT_TOKEN_CATEGORIES,
  type ContextTokenBreakdown,
  type ContextTokenCounts,
  type ContextTokenWindow,
} from "@/shared/constants/contextTokenBreakdown";
import { getDbInstance } from "./core";
import { logicalCallSql } from "./logicalCallSql";

const measuredCalls = `
  ${logicalCallSql()} AND status >= 200 AND status < 300
  AND context_token_counts IS NOT NULL
`;
const categorySums = CONTEXT_TOKEN_CATEGORIES.map(
  (category) =>
    `COALESCE(SUM(json_extract(context_token_counts, '$.${category}')), 0) AS ${category}`
).join(", ");

function countOf(row: Record<string, unknown>, key: string): number {
  const value = Number(row[key]);
  return Number.isFinite(value) ? value : 0;
}

function averagesFor(totals: ContextTokenBreakdown["totals"], requests: number) {
  const averages = { ...totals };
  for (const key of [...CONTEXT_TOKEN_CATEGORIES, "input", "output"] as const) {
    averages[key] = requests ? totals[key] / requests : 0;
  }
  return averages;
}

export function getContextTokenBreakdown(window: ContextTokenWindow): ContextTokenBreakdown {
  const db = getDbInstance();
  const scope =
    window === "session"
      ? `session_tag = (
           SELECT session_tag FROM call_logs WHERE ${measuredCalls} AND session_tag IS NOT NULL
           ORDER BY timestamp DESC, id DESC LIMIT 1
         )`
      : "timestamp >= ?";
  const params =
    window === "session"
      ? []
      : [new Date(Date.now() - (window === "day" ? 1 : 7) * 86_400_000).toISOString()];
  const row = db
    .prepare(
      `SELECT COUNT(*) AS requests, COALESCE(SUM(tokens_out), 0) AS output, ${categorySums}
       FROM call_logs WHERE ${measuredCalls} AND ${scope}`
    )
    .get(...params) as Record<string, unknown>;

  const categories = {} as ContextTokenCounts;
  for (const category of CONTEXT_TOKEN_CATEGORIES) categories[category] = countOf(row, category);
  const { deferred, ...active } = categories;
  const totals = {
    ...active,
    deferred,
    input: Object.values(active).reduce((sum, count) => sum + count, 0),
    output: countOf(row, "output"),
  };
  const requests = countOf(row, "requests");
  return { requests, totals, averages: averagesFor(totals, requests) };
}
