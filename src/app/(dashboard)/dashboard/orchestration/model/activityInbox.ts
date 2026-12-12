import { z } from "zod";
import type { A2ATask } from "@/lib/a2a/taskManager";
import type { CloudAgentTask } from "@/lib/cloudAgent/types";
import type { FleetSnapshot } from "@/lib/conductor/hubProxy";
import {
  activitySchema,
  canAdvance,
  denialCount,
  isOutstanding,
  ownerSchema,
  sources,
  statuses,
  type Activity,
} from "@/shared/orchestration/activity";

const itemSchema = activitySchema.extend({
  pinned: z.boolean(),
  unread: z.boolean(),
  denials: z.number().int().nonnegative(),
});
const auditSchema = z
  .object({
    updatedAt: z.iso.datetime({ offset: true }),
    source: z.enum(sources),
    status: z.enum(statuses),
    revision: z.number().int().nonnegative(),
    level: z.enum(["INFO", "WARNING", "ERROR", "DEBUG"]),
  })
  .strict();
const savedSchema = z
  .object({
    owner: ownerSchema,
    quiet: z.boolean(),
    notices: z.number().int().nonnegative().optional(),
    items: z.array(itemSchema).max(768),
    audit: z.array(auditSchema).max(256),
  })
  .strict();
export type ActivityItem = z.infer<typeof itemSchema>;
export type Inbox = z.infer<typeof savedSchema> & { notices: number };
export const blankInbox = (owner: string): Inbox => ({
  owner,
  quiet: false,
  items: [],
  audit: [],
  notices: 0,
});

export function parseInbox(owner: string, value: string | null): Inbox {
  try {
    if (value && value.length < 1_500_000) {
      const saved = savedSchema.safeParse(JSON.parse(value));
      if (saved.success && owner === saved.data.owner) return { ...saved.data, notices: 0 };
    }
  } catch {
    /* A corrupt cache must not block the next authenticated snapshot. */
  }
  return blankInbox(owner);
}

export function activityKey(row: Activity) {
  return (row.source === "conductor" ? "conductor:task" : row.source) + ":" + row.runId;
}

const sourceStates = new Map<string, Activity["status"]>([
  ["pending", "queued"],
  ["submitted", "queued"],
  ["working", "running"],
  ["scheduled", "running"],
  ["done", "completed"],
  ["succeeded", "completed"],
  ["error", "failed"],
  ["stopped", "interrupted"],
  ["awaiting_approval", "waiting_approval"],
  ["input-required", "waiting_input"],
  ["canceled", "cancelled"],
  ["cancelling", "cancel_requested"],
  ...statuses.map((status) => [status, status] as const),
]);
function projectName(repo?: string | null) {
  const last = repo
    ?.split(/[?#]/u, 1)[0]
    .split("/")
    .filter(Boolean)
    .at(-1)
    ?.replace(/\.git$/i, "");
  return last && activitySchema.shape.project.safeParse(last).success ? last : "—";
}

// Model only source-owned fields. A2A caller metadata and free-form error
// strings are never interpreted as approvals, denials or launcher messages.
export function sourceActivities(raw: {
  a2a: A2ATask[];
  cloudAgent: CloudAgentTask[];
  conductor: FleetSnapshot;
}) {
  const rows: Activity[] = [];
  const add = (
    source: Activity["source"],
    runId: string,
    state: string,
    updatedAt: string | null,
    project?: string | null,
    revision?: number,
    scheduled = false,
    remote = false
  ) => {
    if (!updatedAt) return;
    // Cloud Agent updates use SQLite UTC. Creation records already carry an offset.
    if (source === "cloud-agent" && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(updatedAt)) {
      updatedAt = updatedAt.replace(" ", "T") + "Z";
    }
    let status = sourceStates.get(state?.toLowerCase()) ?? "interrupted";
    // The Cloud Agent route only changes the local row when cancelling.
    if (remote && status === "cancelled") status = "cancel_requested";
    const value = activitySchema.safeParse({
      source,
      runId,
      status,
      project: projectName(project),
      scheduled,
      revision: revision ?? Date.parse(updatedAt),
      updatedAt,
    });
    if (value.success) rows.push(value.data);
  };
  for (const row of raw.a2a) add("a2a", row.id, row.state, row.updatedAt, null, row.events.length);
  for (const row of raw.cloudAgent)
    add(
      "cloud-agent",
      row.id,
      row.status,
      row.updatedAt,
      row.source?.repoName,
      undefined,
      false,
      !!row.externalId
    );
  for (const row of raw.conductor.tasks)
    add(
      "conductor",
      row.id,
      row.status,
      row.updated_at,
      row.repo,
      undefined,
      row.status === "scheduled"
    );
  return rows;
}

function changed(prior: ActivityItem | undefined, next: Activity) {
  if (!prior) return !["running", "queued"].includes(next.status);
  return (
    prior.status !== next.status ||
    prior.action !== next.action ||
    prior.reason !== next.reason ||
    prior.completedSteps !== next.completedSteps ||
    JSON.stringify(prior.result) !== JSON.stringify(next.result)
  );
}

function auditLevel(row: Activity, meaningful: boolean): z.infer<typeof auditSchema>["level"] {
  if (row.status === "failed") return "ERROR";
  if (["blocked", "interrupted"].includes(row.status)) return "WARNING";
  return meaningful ? "INFO" : "DEBUG";
}

function mergeItem(
  prior: ActivityItem | undefined,
  next: Activity,
  meaningful: boolean
): ActivityItem {
  const item = {
    ...next,
    denials: denialCount(prior, next),
    pinned: prior?.pinned ?? false,
    unread: meaningful || !!prior?.unread,
  };
  if (next.status === "blocked" && prior?.status === "blocked") {
    item.action ??= prior.action;
    item.completedSteps ??= prior.completedSteps;
  }
  return item;
}

// A WS signal invalidates the authorized snapshot. Only the subsequent poll
// can add an item. Its source revision also fences delayed reconnect responses.
export function applyActivities(inbox: Inbox, events: Activity[]): Inbox {
  const entries = new Map(inbox.items.map((row) => [activityKey(row), row]));
  const audit = [...inbox.audit];
  let notices = 0;
  for (const next of events) {
    const key = activityKey(next);
    const prior = entries.get(key);
    if (prior && !canAdvance(prior, next)) continue;
    const meaningful = changed(prior, next) && !(next.noChange && next.status === "completed");
    if (meaningful && !inbox.quiet && !next.quiet) notices++;
    entries.set(key, mergeItem(prior, next, meaningful));
    audit.push({
      updatedAt: next.updatedAt,
      source: next.source,
      status: next.status,
      revision: next.revision,
      level: auditLevel(next, meaningful),
    });
  }
  if (audit.length === inbox.audit.length) return inbox;
  const items = [...entries.values()].sort(
    (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
  );
  if (items.length > 768) {
    const protectedItem = (row: ActivityItem) => row.pinned || isOutstanding(row.status);
    items.sort((a, b) => Number(protectedItem(b)) - Number(protectedItem(a)));
    items.length = 768;
  }
  return { ...inbox, items, audit: audit.slice(-256), notices };
}

export interface ActivityFilter {
  project?: string;
  source?: string;
  status?: string;
  schedule?: string;
}

function groupProjects(rows: ActivityItem[]) {
  const groups = new Map<string, ActivityItem[]>();
  const sorted = rows.sort(
    (a, b) =>
      Number(b.pinned) - Number(a.pinned) || Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
  );
  for (const item of sorted) {
    const entries = groups.get(item.project) ?? [];
    entries.push(item);
    groups.set(item.project, entries);
  }
  return Array.from(groups, ([project, items]) => ({ project, items }));
}

export function activityGroups(items: ActivityItem[], filters: ActivityFilter, timeZone?: string) {
  const format = new Intl.DateTimeFormat("sv-SE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    numberingSystem: "latn",
    timeZone,
  });
  const groups = new Map<string, ActivityItem[]>();
  for (const item of items) {
    if (filters.project && filters.project !== item.project) continue;
    if (filters.source && filters.source !== item.source) continue;
    if (filters.status && filters.status !== item.status) continue;
    if (filters.schedule && item.scheduled !== (filters.schedule === "scheduled")) continue;
    const day = format.format(new Date(item.updatedAt));
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day)!.push(item);
  }
  return [...groups]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([day, rows]) => ({ day, projects: groupProjects(rows) }));
}
