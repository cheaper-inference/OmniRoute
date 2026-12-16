import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const summary = {
  revision: 1,
  project: "Sample",
  updatedAt: "2026-12-12T09:59:59.000Z",
} as const;

export const pausedReview = {
  ...summary,
  runId: "paused-review",
  scheduled: true,
  status: "paused",
  review: true,
} as const;

export function checklistRows(paused: number) {
  return Array.from({ length: 256 }, (_, index) => ({
    ...summary,
    runId: "checklist:" + index,
    scheduled: false,
    controller: "checklist",
    status: index < paused ? "paused" : "waiting_input",
  }));
}

export function seedActivityInbox(data: string, owner: string, events: readonly object[]) {
  const dir = join(data, "launch", "activity");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = join(dir, owner + ".json");
  const document = { version: 1, owner, generation: events.length, events };
  writeFileSync(file, JSON.stringify(document), { mode: 0o600, encoding: "utf8" });
  return file;
}
