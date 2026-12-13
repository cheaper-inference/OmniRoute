import { z } from "zod";

export const statuses = [
  "queued",
  "running",
  "paused",
  "handed_back",
  "waiting_input",
  "waiting_approval",
  "blocked",
  "interrupted",
  "failed",
  "cancel_requested",
  "cancelled",
  "completed",
  "skipped",
] as const;
export const sources = ["cloud-agent", "a2a", "conductor", "launcher"] as const;
export const ownerSchema = z.string().regex(/^[0-9a-f]{32}$/);
const id = z.string().regex(/^[a-zA-Z0-9_-][a-zA-Z0-9_.:-]{0,127}$/);
const count = z.number().int().nonnegative().safe();

// The launcher may publish only these summaries. Prompts, tool output, questions,
// paths and executable actions stay with the client that owns the run.
export const launcherActivitySchema = z
  .object({
    runId: id,
    revision: count,
    updatedAt: z
      .string()
      .max(40)
      .pipe(z.iso.datetime({ offset: true })),
    project: z
      .string()
      .trim()
      .min(1)
      .max(96)
      .regex(/^[\p{L}\p{M}\p{N} _.—-]+$/u),
    scheduled: z.boolean(),
    controller: z.enum(["checklist", "delegation"]).optional(),
    review: z.literal(true).optional(),
    resolved: z.literal(true).optional(),
    status: z.enum(statuses),
    reason: z
      .enum([
        "denied",
        "offline",
        "budget",
        "timeout",
        "network",
        "permission",
        "unsupported",
        "missed",
        "paused",
        "review",
      ])
      .optional(),
    action: z.enum(["read", "write", "run", "approve", "send"]).optional(),
    completedSteps: count.optional(),
    denials: count.optional(),
    noChange: z.boolean().optional(),
    quiet: z.boolean().optional(),
    result: z
      .object({
        evidenceId: id.optional(),
        changedFiles: count.optional(),
        tests: z.enum(["passed", "failed", "skipped"]).optional(),
        tokens: count.optional(),
        credits: z.number().finite().nonnegative().optional(),
      })
      .strict()
      .optional(),
  })
  .strict()
  .refine((row) => (row.scheduled ? !row.controller : !row.resolved && !row.review));
export type LauncherActivity = z.infer<typeof launcherActivitySchema>;
export const activitySchema = launcherActivitySchema.safeExtend({ source: z.enum(sources) });
export type Activity = z.infer<typeof activitySchema>;

export const activityAudienceSchema = z.object({
  owner: ownerSchema.nullable(),
  local: z.boolean(),
});
export const activityResponseSchema = activityAudienceSchema
  .extend({
    unavailable: z.boolean(),
    snapshot: z
      .object({
        version: z.literal(1),
        generation: count.positive(),
        count: count.max(256),
      })
      .strict()
      .optional(),
    events: z.array(launcherActivitySchema).max(256),
  })
  .strict()
  .refine(
    ({ snapshot, events, owner, local, unavailable }) =>
      !snapshot ||
      (!!owner &&
        local &&
        !unavailable &&
        snapshot.count === events.length &&
        new Set(events.map((row) => row.runId)).size === snapshot.count)
  );
export type ActivityResponse = z.infer<typeof activityResponseSchema>;

export function isOutstanding(row: LauncherActivity & { archived?: boolean }) {
  if (row.resolved || row.archived) return false;
  if (row.review) return true;
  return [
    "queued",
    "running",
    "waiting_input",
    "waiting_approval",
    "blocked",
    "cancel_requested",
  ].includes(row.status);
}

export function canAdvance(previous: LauncherActivity, next: LauncherActivity) {
  if (previous.revision >= next.revision || previous.resolved) return false;
  // A retained worktree can require review even after a successful check.
  if (next.resolved) return previous.scheduled && next.scheduled && previous.status === next.status;
  // The same checklist can reopen after its owner resumes it with changed files.
  if (previous.status === "completed" && previous.controller === "checklist")
    return next.controller === "checklist";
  if (previous.status === "cancel_requested") return next.status === "cancelled";
  return !["completed", "cancelled", "failed", "skipped", "handed_back"].includes(previous.status);
}

// Called only after revision checks. Keep the producer's cumulative total,
// including denied revisions a polling dashboard may have missed.
export function denialCount(previous: LauncherActivity | undefined, next: LauncherActivity) {
  if (next.denials !== undefined) return next.denials;
  const denied = next.status === "blocked" && next.reason === "denied";
  const distinct =
    previous?.status !== "blocked" ||
    previous.reason !== "denied" ||
    (!!next.action && !!previous.action && next.action !== previous.action);
  return Math.min(Number.MAX_SAFE_INTEGER, (previous?.denials ?? 0) + Number(denied && distinct));
}
