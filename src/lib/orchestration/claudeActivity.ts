import { z } from "zod";
import type { LauncherActivity } from "../../shared/orchestration/activity.ts";
import { publishLauncherActivity } from "./launcherActivity.ts";

const count = z.number().int().nonnegative().safe();
const receipt = z
  .object({
    version: z.literal(1),
    kind: z.enum(["checklist", "delegation"]),
    id: z.uuid(),
    revision: count,
    at: count.max(8_640_000_000_000_000),
    state: z.enum([
      "active",
      "paused",
      "waiting",
      "blocked",
      "interrupted",
      "cancelled",
      "verified",
      "quota",
      "handed_back",
    ]),
    reason: z.string().regex(/^[a-z_]{1,64}$/),
    completedSteps: count,
    denials: count.optional(),
    tokens: count.optional(),
  })
  .strict();

function outcome(row: z.infer<typeof receipt>): Pick<LauncherActivity, "status" | "reason"> {
  switch (row.state) {
    case "active":
      return { status: "running" };
    case "waiting":
      return { status: row.reason === "pending_work" ? "running" : "waiting_input" };
    case "blocked":
      return {
        status: "blocked",
        reason: ["denied", "permission_denied"].includes(row.reason) ? "denied" : "review",
      };
    case "quota":
      return { status: "blocked", reason: "budget" };
    case "verified":
      if (row.kind !== "checklist" || row.reason !== "all_verified")
        throw new Error("Missing checklist verification");
      return { status: "completed" };
    case "handed_back":
      if (row.kind !== "delegation") throw new Error("Invalid handback");
      return { status: "handed_back", reason: "review" };
    default:
      return { status: row.state };
  }
}

// Only the linked local launcher supplies the destination. The client retains
// the question, answer, tool authority, workspace identity and all proof text.
export function publishClaudeActivity(dataDir: string, owner: string, input: unknown) {
  const parsed = receipt.safeParse(input);
  if (!parsed.success) throw new Error("Invalid Claude activity summary");
  const row = parsed.data;
  publishLauncherActivity(dataDir, owner, {
    runId: row.kind + ":" + row.id,
    revision: row.revision,
    updatedAt: new Date(row.at).toISOString(),
    controller: row.kind,
    project: row.kind === "checklist" ? "Claude Code checklist" : "Claude Code delegation",
    scheduled: false,
    ...outcome(row),
    completedSteps: row.completedSteps,
    denials: row.denials,
    result: row.tokens !== undefined ? { tokens: row.tokens } : undefined,
  });
}
