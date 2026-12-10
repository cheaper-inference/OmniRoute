import { once } from "node:events";
import { DatabaseSync } from "node:sqlite";
import { SharedOrchestrationLimitError } from "../../open-sse/services/orchestrationTaskBudget.ts";
import { createNodeSqliteAdapterFromDatabase } from "../../src/lib/db/adapters/nodeSqliteShared.ts";
import { createSharedOrchestrationAdmission } from "../../src/lib/db/orchestrationTasks.ts";

export type WorkerInput = Parameters<typeof createSharedOrchestrationAdmission>[0] & {
  filename: string;
  attemptId: string;
  endpoint: string;
  estimatedCost: number;
  clock?: number;
  action: "race" | "crash-before-send" | "crash-after-send";
};

const input = JSON.parse(process.argv[2]) as WorkerInput;
const raw = new DatabaseSync(input.filename);
raw.exec("PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;");
const db = createNodeSqliteAdapterFromDatabase(raw, input.filename);
const begin = once(process, "message");
process.send?.({ type: "ready" });
await begin;

try {
  const admission = createSharedOrchestrationAdmission(input, {
    database: () => db,
    now: () => input.clock ?? Date.now(),
  });
  if (!admission) throw new Error("Expected a shared admission policy.");
  const lease = admission.reserve({
    id: input.attemptId,
    requestId: input.attemptId,
    provider: "fixture",
    model: "fixture-model",
    estimatedCostUsd: input.estimatedCost,
  });
  if (input.action === "crash-before-send") process.exit(0);
  admission.beginSend(lease);
  const response = await fetch(input.endpoint, {
    method: "POST",
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error(`Expected the local receiver to accept ${response.status}.`);
  if (input.action === "crash-after-send") process.exit(0);
  admission.finish(lease, { outcome: "completed", status: response.status });
  process.send?.({ type: "allowed" });
} catch (error) {
  if (!(error instanceof SharedOrchestrationLimitError)) throw error;
  process.send?.({ type: "denied", code: error.code });
} finally {
  db.close();
  process.disconnect?.();
}
