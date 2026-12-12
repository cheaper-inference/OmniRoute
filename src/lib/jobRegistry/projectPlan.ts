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
const pid = z.number().int().positive().max(2147483647);
const report = resultSchema.omit({ fingerprint: true }).extend({
  id: scopeId,
  at: z.number().int(),
  started: z.number().int(),
  dry: z.boolean(),
  noChange: z.boolean(),
});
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
    review: z.object({ worker: pid.optional(), controller: pid.optional() }).strict().nullish(),
    lease: z
      .object({
        id: scopeId,
        at: z.number().int(),
        started: z.number().int(),
        worker: pid.optional(),
        controller: pid.optional(),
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

export const deliverySchema = z
  .object({
    owner: scopeId,
    project: projectLabel,
    last: report,
    plan: planSchema.pick({ notify: true, destination: true }),
    resolved: z.boolean().optional(),
  })
  .strict();

// A fresh parse inside a fall-back hour can choose its second occurrence.
// Compare the local clock with the prior day, including half-hour transitions.
function localClock(timezone: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  });
  return (instant: number) => {
    const parts = Object.fromEntries(
      formatter.formatToParts(instant).map(({ type, value }) => [type, Number(value)])
    );
    return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  };
}

export function scheduleTimes(cron: string, timezone: string, now: number) {
  if (cron.trim().split(/\s+/).length !== 5 || cron.length > 80)
    throw new Error("Expected five cron fields");
  const wall = localClock(timezone);
  const fields = cron.trim().replace(/\s+/g, " ");
  const interval = CronExpressionParser.parse(fields, {
    tz: timezone,
    currentDate: new Date(now),
    hashSeed: fields + "@" + timezone,
  });
  const times: number[] = [];
  const day = 86_400_000;
  while (times.length < 3) {
    const candidate = interval.next().getTime();
    const local = wall(candidate);
    const shift = wall(candidate - day) + day - local;
    if (shift > 0 && wall(candidate - shift) === local) continue;
    times.push(candidate);
  }
  return times;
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
export function processStopped(pid: number | undefined, group = false) {
  if (!pid) return true;
  try {
    process.kill(group && process.platform !== "win32" ? -pid : pid, 0);
    return false;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "ESRCH";
  }
}
