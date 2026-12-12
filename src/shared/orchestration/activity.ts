import { z } from "zod";

export const statuses = [
  "queued",
  "running",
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
  .strict();
export type LauncherActivity = z.infer<typeof launcherActivitySchema>;
export const activitySchema = launcherActivitySchema.extend({ source: z.enum(sources) });
export type Activity = z.infer<typeof activitySchema>;

export const activityResponseSchema = z
  .object({
    owner: ownerSchema.nullable(),
    local: z.boolean(),
    unavailable: z.boolean(),
    events: z.array(launcherActivitySchema).max(256),
  })
  .strict();
export type ActivityResponse = z.infer<typeof activityResponseSchema>;

export function isOutstanding(status: Activity["status"]) {
  return [
    "queued",
    "running",
    "waiting_input",
    "waiting_approval",
    "blocked",
    "cancel_requested",
  ].includes(status);
}

export function canAdvance(previous: LauncherActivity, next: LauncherActivity) {
  if (previous.revision >= next.revision) return false;
  if (previous.status === "cancel_requested") return next.status === "cancelled";
  return !["completed", "cancelled", "failed", "skipped"].includes(previous.status);
}

// Called only after revision checks. Keep the producer's cumulative total,
// including denied revisions a polling dashboard may have missed.
export function denialCount(previous: LauncherActivity | undefined, next: LauncherActivity) {
  const increment = Number(next.status === "blocked" && next.reason === "denied");
  const observed = Math.min(Number.MAX_SAFE_INTEGER, (previous?.denials ?? 0) + increment);
  return Math.max(observed, next.denials ?? 0);
}
