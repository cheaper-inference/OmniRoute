import { getDbInstance } from "./core";

export type Decision = "direct" | "fetch" | "other" | "unknown" | "followup" | "failed";
export type Snapshot = {
  working?: import("../../../open-sse/handlers/chatCore/workingContext.ts").WorkingStats;
  chatKey?: string; // Scoped fingerprint only, never the client session identifier.
  provider: string;
  model: string;
  limit: number | null;
  input: number;
  reclaimed: number;
  blocks: number;
  rolloverGroups?: number[];
  packedReferences?: number;
  packedGroups?: number;
  retainedAtCut?: number;
  originalChars?: number;
  referenceChars?: number;
  newReferences?: number;
  priorWindow?: number | null;
  trigger: number;
  reason: string;
  compacted: boolean;
  followup: boolean;
};
export type Result = {
  outcome: Decision;
  gatewayAttempts?: number;
  gatewayDelivered?: number;
  completion?: number | null;
  cache: number | null;
  prompt: number | null;
  ttft: number | null;
};
export type Sample = Snapshot & Result & { at: number; goalCount?: number; goalMax?: number };
const store = getDbInstance;
// Keep only numeric measurements, model identifiers and classifications. No message bodies or hashes.
export function beginSample(id: string, snapshot: Snapshot, at = Date.now()) {
  const db = store();
  db.prepare("INSERT OR REPLACE INTO rollover_samples (request_id,at,snapshot) VALUES (?,?,?)").run(
    id,
    at,
    JSON.stringify(snapshot)
  );
  db.prepare(
    "DELETE FROM rollover_samples WHERE seq <= (SELECT MAX(seq)-4096 FROM rollover_samples)"
  ).run();
}
export function finishSample(id: string, result: Result) {
  store()
    .prepare("UPDATE rollover_samples SET result=? WHERE request_id=? AND result IS NULL")
    .run(JSON.stringify(result), id);
}
export function readRolloverReport(range: string, now = Date.now()): Sample[] {
  const days = range === "all" ? null : range === "30d" ? 30 : range === "7d" ? 7 : 1;
  const rows = store()
    .prepare(
      "SELECT at,snapshot,result FROM rollover_samples WHERE at>=? ORDER BY seq DESC LIMIT 4096"
    )
    .all(days === null ? 0 : now - days * 86400000) as {
    at: number;
    snapshot: string;
    result: string | null;
  }[];
  return rows.map((row) => {
    const sample = {
      ...JSON.parse(row.snapshot),
      at: row.at,
      ...(row.result
        ? JSON.parse(row.result)
        : { outcome: "unknown", cache: null, prompt: null, ttft: null }),
    };
    // The dashboard only receives a count. Keep private call and memory details local.
    const { working, objective: _objective, objectives: _objectives, ...visible } = sample;
    if (working) {
      const n = working.activeGoals ?? (working.active ? 1 : 0);
      // Before the first registration assume 128 tokens per goal. Then use the
      // measured combined footprint, including the original requests and notes.
      const mean = n > 0 && working.goalTokens > 0 ? working.goalTokens / n : 128;
      visible.goalCount = n;
      visible.goalMax =
        visible.limit >= 128000
          ? Math.max(n, Math.floor((working.goalBudget ?? Math.floor(working.cap / 2)) / mean))
          : 1;
    }
    return visible;
  });
}
