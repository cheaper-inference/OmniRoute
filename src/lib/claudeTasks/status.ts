import { z } from "zod";

export const preferenceSchema = z.strictObject({ enabled: z.boolean() });

const count = z.number().int().nonnegative();
const reason = z
  .enum([
    "ready",
    "started",
    "resumed",
    "follow_up_requested",
    "child_returned",
    "pending_work",
    "user_paused",
    "no_authorized_step",
    "decision_required",
    "permission_denied",
    "usage_missing",
    "provider_quota",
    "token_limit",
    "deadline",
    "follow_up_limit",
    "event_limit",
    "no_progress",
    "provider_failure",
    "authorization_required",
    "authentication_failed",
    "oauth_org_not_allowed",
    "cloud_credential_error",
    "model_not_found",
    "invalid_request",
    "interrupted",
    "intervened",
    "restart",
    "session_ended",
    "model_changed",
    "scope_changed",
    "manual_review",
    "cancelled",
    "all_verified",
    "hooks_disabled",
    "unavailable",
    "stale",
    "unknown",
  ])
  .catch("unknown");

// Project names, counts and reason codes are the entire public projection of a checkpoint.
// Never forward arbitrary strings or extra fields from the private ledger.
export const statusSchema = z
  .object({
    project: z
      .string()
      .min(1)
      .max(100)
      .regex(/^[^/\\:\p{C}]+$/u),
    runId: z.union([z.uuid(), z.literal("")]),
    controller: z.enum(["checklist", "goal"]),
    state: z.enum([
      "active",
      "paused",
      "blocked",
      "quota",
      "verified",
      "cancelled",
      "inactive",
      "waiting",
    ]),
    reason,
    healthy: z.boolean(),
    updatedAt: count.max(8_640_000_000_000_000),
    deadline: count.max(8_640_000_000_000_000),
    verified: count,
    total: count,
    followUps: count,
    maxFollowUps: count,
    tokens: count.nullable(),
    maxTokens: count.positive(),
  })
  .refine(
    (s) =>
      (s.state === "inactive" || (!!s.runId && s.total > 0 && s.deadline > 0)) &&
      s.verified <= s.total &&
      (s.state !== "verified" || s.total === s.verified)
  );

export const taskPanelSchema = preferenceSchema.extend({
  status: statusSchema.nullable(),
  statusUnavailable: z.boolean().optional(),
});
export type TaskPanel = z.infer<typeof taskPanelSchema>;
export type TaskStatus = z.infer<typeof statusSchema>;

// Recheck in the browser too so a slow refresh cannot keep an active badge past expiry.
export function currentStatus(status: TaskStatus, now: number): TaskStatus {
  const stale = status.updatedAt > now || now - status.updatedAt > 120_000;
  const running = status.state === "active" || status.state === "waiting";
  if (running && now >= status.deadline)
    return { ...status, state: "inactive", reason: "deadline", healthy: false };
  if (stale || !status.healthy) {
    if (running || (status.state === "inactive" && status.reason === "ready")) {
      return {
        ...status,
        healthy: false,
        state: "inactive",
        reason: stale ? "stale" : "unavailable",
      };
    }
    return { ...status, healthy: false };
  }
  return status;
}
