import { deleteSessionModelHistory, getLastSessionModelUsage } from "@/lib/db/contextHandoffs";

/** The caller supplies the already scoped handoff session ID for both operations. */
export function readSessionModelPin(sessionId: string, comboName: string) {
  const usage = getLastSessionModelUsage(sessionId, comboName);
  if (!usage?.modelStr) return null;
  return {
    pinnedModel: usage.modelStr,
    pinnedModelUsedAtMs: usage.usedAtMs ?? null,
    pinnedModelSinceMs: usage.sinceMs ?? null,
  };
}

/** A storage failure must leave the recorded failure streak intact. */
export function clearSessionModelPinBestEffort(sessionId: string, comboName: string): void {
  try {
    deleteSessionModelHistory(sessionId, comboName);
  } catch {
    // A later failure streak can retry the same session-scoped clear.
  }
}
