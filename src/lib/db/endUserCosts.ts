import { getDbInstance } from "./core";

type EndUserCostRow = { endUserId: string | null; recordedCostUsd: number | null };
const maxRows = 100_000;

/** Return null on overflow rather than presenting a partial report as complete. */
export function readEndUserCostRows(
  keyIds: ReadonlySet<string>,
  start: string,
  end: string
): EndUserCostRow[] | null {
  if (keyIds.size < 1 || keyIds.size > 16) throw new RangeError("Invalid key scope");
  const placeholders = [...keyIds].map(() => "?").join(", ");
  const rows = getDbInstance()
    .prepare(
      `SELECT end_user_id AS endUserId,
              COALESCE(provider_cost_usd, calculated_cost_usd) AS recordedCostUsd
       FROM usage_history
       WHERE api_key_id IN (${placeholders}) AND timestamp >= ? AND timestamp < ?
       LIMIT ?`
    )
    .all(...keyIds, start, end, maxRows + 1) as EndUserCostRow[];
  return rows.length <= maxRows ? rows : null;
}
