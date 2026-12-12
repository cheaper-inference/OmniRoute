import { CronExpressionParser } from "cron-parser";
import { z } from "zod";

export const scopeId = z.string().regex(/^[a-f0-9]{32}$/);
const projectLabel = z
  .string()
  .trim()
  .min(1)
  .max(96)
  .regex(/^[\p{L}\p{M}\p{N} _.-]+$/u);
const runner = z.enum(["git", "controller"]);
const connection = z
  .string()
  .regex(/^[\w-]{1,96}$/u)
  .nullable();
const model = z
  .string()
  .regex(/^cx\/[a-zA-Z0-9._-]{1,96}$/)
  .nullable();
const amount = z.number().finite().min(0).max(100000);
export const grantSchema = z
  .object({
    owner: scopeId,
    project: scopeId,
    label: projectLabel,
    current: z.boolean(),
    runner,
    model,
    connection,
    limit: amount,
    seenAt: z.number().int(),
  })
  .strict();
export type RunnerGrant = z.infer<typeof grantSchema>;

export const planSchema = z
  .object({
    project: scopeId,
    task: z.string().trim().min(1).max(4000),
    runner,
    model,
    connection,
    workspace: z.enum(["current", "worktree"]),
    cron: z.string().trim().max(80),
    timezone: z.string().min(1).max(64),
    deadline: z.number().int().min(10).max(3600),
    credits: amount,
    notify: z.enum(["all", "quiet", "changes"]),
    destination: z.enum(["inbox", "file"]),
    missed: z.enum(["skip", "once"]),
  })
  .strict();
export type ProjectPlan = z.infer<typeof planSchema>;

export const resultSchema = z
  .object({
    status: z.enum([
      "completed",
      "failed",
      "blocked",
      "interrupted",
      "skipped",
      "waiting_approval",
    ]),
    reason: z
      .enum([
        "offline",
        "missed",
        "paused",
        "review",
        "permission",
        "budget",
        "timeout",
        "unsupported",
      ])
      .optional(),
    tests: z.enum(["passed", "failed", "skipped"]).optional(),
    changedFiles: z.number().int().nonnegative().optional(),
    tokens: z.number().int().nonnegative().optional(),
    credits: amount.optional(),
    fingerprint: z
      .string()
      .regex(/^[a-f0-9]{64}$/)
      .optional(),
    retained: z.boolean().optional(),
  })
  .strict();
export type ProjectResult = z.infer<typeof resultSchema>;
const report = resultSchema.omit({ fingerprint: true }).extend({
  id: scopeId,
  at: z.number().int(),
  started: z.number().int(),
  dry: z.boolean(),
  noChange: z.boolean(),
});
export type ProjectReport = z.infer<typeof report>;
export const stateSchema = z
  .object({
    id: z.string().regex(/^project:[0-9a-f]{32}:[0-9a-f]{32}$/),
    owner: scopeId,
    project: projectLabel,
    plan: planSchema,
    revision: z.number().int().positive(),
    sequence: z.number().int().positive(),
    paused: z.boolean(),
    approvedAt: z.number().int(),
    next: z.number().int(),
    catchup: z.boolean(),
    lease: z
      .object({
        id: scopeId,
        at: z.number().int(),
        started: z.number().int(),
        phase: z.enum(["pending", "running"]),
        dry: z.boolean(),
      })
      .strict()
      .nullable(),
    baseline: z.string().nullable(),
    last: report.nullable(),
    unreported: z.boolean(),
    history: z.array(report).max(20),
  })
  .strict();
export type Schedule = z.infer<typeof stateSchema>;

export function scheduleTimes(cron: string, timezone: string, now: number) {
  if (cron.trim().split(/\s+/).length !== 5 || cron.length > 80)
    throw new Error("Expected five cron fields");
  new Intl.DateTimeFormat("en", { timeZone: timezone });
  const interval = CronExpressionParser.parse(cron, { tz: timezone, currentDate: new Date(now) });
  return [interval.next().getTime(), interval.next().getTime(), interval.next().getTime()];
}
export function grantMatches(plan: ProjectPlan, grant: RunnerGrant, now: number) {
  return (
    grant.project === plan.project &&
    now >= grant.seenAt &&
    now - grant.seenAt < 20000 &&
    (plan.workspace === "worktree" || grant.current) &&
    plan.runner === grant.runner &&
    plan.connection === grant.connection &&
    plan.model === grant.model &&
    plan.credits <= grant.limit &&
    (plan.runner === "git"
      ? plan.credits === 0 && !plan.model && !plan.connection
      : plan.credits > 0 && !!plan.connection && !!plan.model)
  );
}
