import { readFileSync, realpathSync } from "node:fs";
import { z } from "zod";
import { planSchema, resultSchema, scopeId } from "../../../src/lib/jobRegistry/projectPlan.ts";
import claude from "./adapters/claude.mjs";
import type { LaunchContext, LaunchPlan } from "./contract.d.ts";

const fields = planSchema
  .pick({ workspace: true, credits: true })
  .extend({
    version: z.literal(1),
    owner: scopeId,
    id: scopeId,
    revision: z.number().int().positive(),
    until: z.number().int().positive(),
    model: planSchema.shape.model.unwrap(),
    connection: planSchema.shape.connection.unwrap(),
  })
  .strict();
const request = z.discriminatedUnion("kind", [
  fields.extend({ kind: z.literal("preflight") }),
  fields.extend({ kind: z.literal("run"), task: planSchema.shape.task }),
]);
type Scope = Readonly<z.infer<typeof fields> & { cwd: string }>;
type Inspection = {
  scope: Scope;
  context: LaunchContext;
  active: boolean;
  oneCharge: boolean;
  holdsExternalActions: boolean;
  ownsProcessTree: boolean;
  remainingCredits: number;
  upperBound: number;
};
const stepResult = resultSchema.omit({ retained: true }).extend({
  status: z.enum(["continue", "waiting_approval", "failed", "completed", "interrupted", "blocked"]),
  credits: resultSchema.shape.credits.unwrap(),
});
type Step = z.infer<typeof stepResult>;

// A trusted launcher must fence each reservation atomically against the live
// lease and shared account budget. One reservation authorizes at most one call.
export interface ScheduledClaudeHost {
  inspect(scope: Scope): Promise<Inspection>;
  reserve(scope: Scope, key: string, maximum: number): Promise<boolean>;
  execute(scope: Scope, key: string, plan: LaunchPlan, task?: string): Promise<Step>;
  reconcile(scope: Scope, key: string, actual: number): Promise<void>;
}
function matches(scope: Scope, proof: Inspection) {
  const ctx = proof.context;
  if (
    !Object.keys(scope).every(
      (key) => proof.scope[key as keyof Scope] === scope[key as keyof Scope]
    )
  )
    return false;
  if (
    ctx.cwd !== scope.cwd ||
    ctx.model?.id !== scope.model ||
    ctx.view.rows.length !== 1 ||
    ctx.view.rows[0].id !== scope.model
  )
    return false;
  return localSession(ctx);
}
function localSession(ctx: LaunchContext) {
  const url = new URL(ctx.gateway.rootUrl);
  return (
    ["http:", "https:"].includes(url.protocol) &&
    ["127.0.0.1", "[::1]", "localhost"].includes(url.hostname) &&
    !url.username &&
    !url.password &&
    ctx.gateway.origin !== "remote" &&
    ctx.auth.source === "session" &&
    !!ctx.tool.version &&
    !ctx.tool.shell &&
    ctx.passthroughArgs.length === 0 &&
    Object.keys(ctx.passthroughJson).length === 0
  );
}
function supported(proof: Inspection) {
  return (
    proof.oneCharge === true &&
    proof.holdsExternalActions === true &&
    proof.ownsProcessTree === true &&
    Number.isFinite(proof.upperBound) &&
    proof.upperBound > 0 &&
    Number.isFinite(proof.remainingCredits) &&
    proof.remainingCredits >= 0
  );
}
async function prepare(host: ScheduledClaudeHost | undefined, scope: Scope) {
  if (!host) return { reason: "unsupported" } as const;
  const proof = await host.inspect(scope);
  if (!supported(proof)) return { reason: "unsupported" } as const;
  if (!matches(scope, proof)) return { reason: "permission" } as const;
  if (proof.active !== true) return { reason: "paused" } as const;
  if (Date.now() >= scope.until || realpathSync(".") !== scope.cwd)
    return { reason: "timeout" } as const;
  const plan = claude.plan({ ...proof.context, passthroughArgs: ["--print"] }) as LaunchPlan;
  return { proof, plan };
}

function withinCharge(actual: number, maximum: number, until: number) {
  return actual <= maximum && Date.now() < until;
}
async function reserve(
  host: ScheduledClaudeHost,
  scope: Scope,
  key: string,
  credits: number,
  proof: Inspection
) {
  const { upperBound, remainingCredits } = proof;
  return (
    credits + upperBound <= scope.credits &&
    upperBound <= remainingCredits &&
    (await host.reserve(scope, key, upperBound))
  );
}
function parseInput(input: unknown) {
  const parsed = request.parse(input);
  const { kind, ...rest } = parsed;
  const task = parsed.kind === "run" ? parsed.task : undefined;
  const scope: Scope = Object.freeze({ ...fields.strip().parse(rest), cwd: realpathSync(".") });
  return { kind, task, scope };
}
async function handle(input: unknown, host?: ScheduledClaudeHost) {
  const { kind, task, scope } = parseInput(input);
  const { model, connection } = scope;
  let credits = 0,
    tokens = 0;
  const state = () => ({ model, connection, credits, tokens });
  const review = () => ({ ...state(), status: "interrupted", reason: "review" });
  try {
    for (let step = 0; step < 64; step++) {
      const checked = await prepare(host, scope);
      const reason = checked.reason;
      if (!host || !checked.proof) {
        if (kind === "preflight") return { version: 1, approved: false, reason };
        return { ...state(), status: "blocked", reason };
      }
      const { remainingCredits, upperBound } = checked.proof;
      if (kind === "preflight") {
        if (upperBound > scope.credits) return { version: 1, approved: false, reason: "budget" };
        return {
          version: 1,
          model,
          connection,
          approved: true,
          local: true,
          enforcesCap: true,
          holdsExternalActions: true,
          remainingCredits,
        };
      }
      const key = [scope.owner, scope.id, scope.revision, step].join(":");
      if (!(await reserve(host, scope, key, credits, checked.proof)))
        return { ...state(), status: "blocked", reason: "budget" };
      if (Date.now() >= scope.until) return review();
      // Only the first step supplies input. The host owns the existing session
      // and never replays an uncertain reservation or creates a second parent.
      const raw = await host.execute(scope, key, checked.plan, step === 0 ? task : undefined);
      const actual = stepResult.shape.credits.parse(raw.credits);
      credits += actual;
      await host.reconcile(scope, key, actual);
      const result = stepResult.parse(raw);
      if (result.tokens !== undefined) tokens += result.tokens;
      if (!withinCharge(actual, upperBound, scope.until)) return review();
      if (result.status !== "continue") return { ...result, ...state() };
    }
    return review();
  } catch {
    if (kind === "preflight") return { version: 1, approved: false, reason: "unsupported" };
    return review();
  }
}

function log(level: "INFO" | "WARNING" | "ERROR" | "DEBUG", message: string) {
  process.stderr.write(new Date().toISOString() + " " + level + " " + message + "\n");
}
// An operator's controller entry point calls this once per stdin request.
// No built-in profile claims single-charge enforcement on an ordinary CLI.
export async function serveScheduledClaude(host?: ScheduledClaudeHost) {
  try {
    log("DEBUG", "Checking local schedule request");
    const reply = await handle(JSON.parse(readFileSync(0, "utf8")), host);
    log(
      "approved" in reply && !reply.approved ? "WARNING" : "INFO",
      "Local schedule request checked"
    );
    process.stdout.write(JSON.stringify(reply) + "\n");
  } catch {
    log("ERROR", "Invalid local schedule request");
    process.exitCode = 1;
  }
}
