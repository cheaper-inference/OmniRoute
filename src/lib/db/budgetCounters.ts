import { getDbInstance } from "./core";
import type { BudgetCounterStore, CounterKey } from "@/lib/budget/counterStore";
import type { BudgetPeriod } from "@/lib/budget/types";
import { windowStartMs } from "@/lib/budget/windows";

// Phase 1 keeps one row per window; `provider` is always ''.
const PERIODS: BudgetPeriod[] = ["daily", "weekly", "monthly"];

function args(k: CounterKey) {
  return [k.subjectType, k.subjectId, k.period, k.windowStart] as const;
}

function twoWindowsBack(period: BudgetPeriod, nowMs: number): number {
  const current = windowStartMs(period, nowMs);
  return windowStartMs(period, windowStartMs(period, current - 1) - 1);
}

type Db = ReturnType<typeof getDbInstance>;
type Stmt = ReturnType<Db["prepare"]>;
interface Statements {
  add: Stmt;
  set: Stmt;
  setIfAbsent: Stmt;
  markUnpriced: Stmt;
  read: Stmt;
  has: Stmt;
}

// Keyed by DB instance: a reset/new instance gets fresh statements, never a closed handle's.
const statementCache = new WeakMap<object, Statements>();

function statements(): { db: Db; st: Statements } {
  const db = getDbInstance();
  let st = statementCache.get(db);
  if (!st) {
    st = {
      add: db.prepare(
        `INSERT INTO budget_spend_counters (subject_type, subject_id, period, window_start, provider, spent_usd)
       VALUES (?, ?, ?, ?, '', ?)
       ON CONFLICT (subject_type, subject_id, period, window_start, provider)
       DO UPDATE SET spent_usd = spent_usd + excluded.spent_usd`
      ),
      set: db.prepare(
        `INSERT INTO budget_spend_counters (subject_type, subject_id, period, window_start, provider, spent_usd)
         VALUES (?, ?, ?, ?, '', ?)
         ON CONFLICT (subject_type, subject_id, period, window_start, provider)
         DO UPDATE SET spent_usd = excluded.spent_usd`
      ),
      setIfAbsent: db.prepare(
        `INSERT INTO budget_spend_counters (subject_type, subject_id, period, window_start, provider, spent_usd)
         VALUES (?, ?, ?, ?, '', ?)
         ON CONFLICT (subject_type, subject_id, period, window_start, provider) DO NOTHING`
      ),
      markUnpriced: db.prepare(
        `INSERT INTO budget_spend_counters (subject_type, subject_id, period, window_start, provider, spent_usd, unpriced_at)
       VALUES (?, ?, ?, ?, '', 0, ?)
       ON CONFLICT (subject_type, subject_id, period, window_start, provider)
       DO UPDATE SET unpriced_at = excluded.unpriced_at`
      ),
      read: db.prepare(
        `SELECT spent_usd, unpriced_at FROM budget_spend_counters
          WHERE subject_type = ? AND subject_id = ? AND period = ? AND window_start = ? AND provider = ''`
      ),
      has: db.prepare(
        `SELECT 1 FROM budget_spend_counters
          WHERE subject_type = ? AND subject_id = ? AND period = ? AND window_start = ? AND provider = ''`
      ),
    };
    statementCache.set(db, st);
  }
  return { db, st };
}

export const sqliteBudgetCounterStore: BudgetCounterStore = {
  add(keys, amountUsd) {
    if (keys.length === 0) return;
    const { db, st } = statements();
    const stmt = st.add;
    db.transaction(() => {
      for (const k of keys) stmt.run(...args(k), amountUsd);
    })();
  },

  set(key, spentUsd) {
    statements().st.set.run(...args(key), spentUsd);
  },

  setIfAbsent(key, spentUsd) {
    statements().st.setIfAbsent.run(...args(key), spentUsd);
  },

  has(key) {
    return statements().st.has.get(...args(key)) !== undefined;
  },

  markUnpriced(keys, atMs) {
    if (keys.length === 0) return;
    const { db, st } = statements();
    const stmt = st.markUnpriced;
    db.transaction(() => {
      for (const k of keys) stmt.run(...args(k), atMs);
    })();
  },

  read(key) {
    const row = statements().st.read.get(...args(key)) as
      { spent_usd: number; unpriced_at: number | null } | undefined;
    return { spentUsd: row?.spent_usd ?? 0, unpricedAt: row?.unpriced_at ?? null };
  },

  prune(nowMs) {
    const db = getDbInstance();
    const stmt = db.prepare(
      "DELETE FROM budget_spend_counters WHERE period = ? AND window_start < ?"
    );
    return db.transaction(() => {
      let removed = 0;
      for (const period of PERIODS)
        removed += stmt.run(period, twoWindowsBack(period, nowMs)).changes;
      return removed;
    })();
  },

  deleteSubject(subjectType, subjectId) {
    return getDbInstance()
      .prepare("DELETE FROM budget_spend_counters WHERE subject_type = ? AND subject_id = ?")
      .run(subjectType, subjectId).changes;
  },
};
