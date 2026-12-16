export const MAX_ACTIVITY_EVENTS = 256;

interface ActivityState {
  runId: string;
  status: string;
  review?: boolean;
  resolved?: boolean;
  archived?: boolean;
}

const outstandingStatuses = new Set([
  "queued",
  "running",
  "waiting_input",
  "waiting_approval",
  "blocked",
  "cancel_requested",
]);

export function isOutstanding(row: ActivityState): boolean {
  if (row.resolved === true || row.archived === true) return false;
  return row.review === true || outstandingStatuses.has(row.status);
}

// Both publishers check ownership and revisions under the writer claim first.
// Choose a victim from prior rows only, even when the new report is complete.
export function prependActivity<T extends ActivityState>(events: readonly T[], next: T): T[] {
  const retained = events.filter((row) => row.runId !== next.runId);
  if (retained.length >= MAX_ACTIVITY_EVENTS) {
    const index = retained.findLastIndex((row) => !isOutstanding(row));
    if (index < 0) throw new Error("Activity inbox is full");
    retained.splice(index, 1);
  }
  return [next, ...retained];
}
