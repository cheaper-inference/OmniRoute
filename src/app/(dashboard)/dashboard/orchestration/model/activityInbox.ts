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

const itemSchema = activitySchema.safeExtend({
  archived: z.literal(true).optional(),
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
    generation: z.number().int().positive().safe().optional(),
    items: z.array(itemSchema),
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

const PAGE_SIZE = 256;
const HISTORY_LIMIT = 768;
const MAX_CACHE_CHARS = 5_000_000;
const pagedSchema = savedSchema.omit({ items: true }).extend({
  version: z.literal(2),
  pages: z.array(z.array(itemSchema).max(PAGE_SIZE)),
});

// Commit all pages in a single storage operation. A failed write leaves the
// previous owner snapshot intact and the hook warns that updates are temporary.
export function serializeInbox({ items, ...state }: Inbox) {
  const pages: ActivityItem[][] = [];
  for (let start = 0; start < items.length; start += PAGE_SIZE)
    pages.push(items.slice(start, start + PAGE_SIZE));
  const serialized = JSON.stringify({ ...state, notices: 0, version: 2, pages });
  if (serialized.length > MAX_CACHE_CHARS) throw new Error("Activity cache is full");
  return serialized;
}

export function parseInbox(owner: string, value: string | null): Inbox {
  try {
    if (value && value.length <= MAX_CACHE_CHARS) {
      const raw: unknown = JSON.parse(value);
      if (raw && typeof raw === "object" && "version" in raw) {
        const { pages, version, ...saved } = pagedSchema.parse(raw);
        if (version === 2 && owner === saved.owner)
          return { ...saved, items: pages.flat(), notices: 0 };
        return blankInbox(owner);
      }
      const saved = savedSchema.safeParse(raw);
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
    prior.resolved !== next.resolved ||
    prior.review !== next.review ||
    (next.denials !== undefined && prior.denials !== next.denials) ||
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

// Drop the oldest read history first. Pins and unanswered questions can span
// additional pages until their owner unpins or resolves them.
function retainHistory(items: ActivityItem[]) {
  if (items.length <= HISTORY_LIMIT) return items;
  const evicted = new Set<ActivityItem>();
  for (const unread of [false, true]) {
    for (let i = items.length - 1; i >= 0 && items.length - evicted.size > HISTORY_LIMIT; i--) {
      const row = items[i];
      if (row.unread === unread && !row.pinned && !isOutstanding(row)) evicted.add(row);
    }
  }
  return items.filter((row) => !evicted.has(row));
}

function archiveMissing(entries: Map<string, ActivityItem>, events: Activity[]) {
  const present = new Set(events.map(activityKey));
  for (const [key, row] of entries) {
    if (row.source === "launcher" && !present.has(key) && isOutstanding(row))
      entries.set(key, { ...row, archived: true });
  }
}

function shouldNotify(inbox: Inbox, next: Activity, meaningful: boolean) {
  return meaningful && !inbox.quiet && !next.quiet;
}

function isMeaningful(prior: ActivityItem | undefined, next: Activity) {
  if (next.noChange && next.status === "completed" && !next.review) return false;
  return changed(prior, next);
}

// A websocket message requests a poll. Only a newer complete private snapshot
// can retire an entry whose resolution has already aged out of the source.
export function applyActivities(inbox: Inbox, events: Activity[], generation?: number): Inbox {
  const entries = new Map(inbox.items.map((row) => [activityKey(row), row]));
  const audit = [...inbox.audit];
  const fresh = generation !== undefined && generation > (inbox.generation ?? 0);
  if (fresh) archiveMissing(entries, events);
  const ignoreLauncher = inbox.generation !== undefined && !fresh;
  let notices = 0;
  for (const next of events) {
    if (ignoreLauncher && next.source === "launcher") continue;
    const key = activityKey(next);
    const prior = entries.get(key);
    if (prior && !canAdvance(prior, next)) continue;
    const meaningful = isMeaningful(prior, next);
    if (shouldNotify(inbox, next, meaningful)) notices++;
    entries.set(key, mergeItem(prior, next, meaningful));
    audit.push({
      updatedAt: next.updatedAt,
      source: next.source,
      status: next.status,
      revision: next.revision,
      level: auditLevel(next, meaningful),
    });
  }
  if (!fresh && audit.length === inbox.audit.length) return inbox;
  const items = [...entries.values()].sort(
    (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
  );
  return {
    ...inbox,
    generation: fresh ? generation : inbox.generation,
    items: retainHistory(items),
    audit: audit.slice(-256),
    notices,
  };
}

export function displayStatus(item: ActivityItem) {
  return item.resolved ? "resolved" : item.archived ? "archived" : item.status;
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
    if (filters.status && filters.status !== displayStatus(item)) continue;
    if (filters.schedule && item.scheduled !== (filters.schedule === "scheduled")) continue;
    const day = format.format(new Date(item.updatedAt));
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day)!.push(item);
  }
  return [...groups]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([day, rows]) => ({ day, projects: groupProjects(rows) }));
}
