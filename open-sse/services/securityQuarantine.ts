import { z } from "zod";

export const quarantineIdSchema = z.string().min(1).max(200);
export const quarantineActorSchema = z
  .object({
    kind: z.enum(["dashboard", "cli", "internal_service", "access_token", "api_key"]),
    id: quarantineIdSchema,
  })
  .strict();
export type QuarantineActor = z.infer<typeof quarantineActorSchema>;
export const securityQuarantineLockSchema = z.object({
  origin: z.string().min(1).max(2048),
  incidentId: quarantineIdSchema,
  lockedAtMs: z.number().int().nonnegative(),
});
export type SecurityQuarantineLock = z.infer<typeof securityQuarantineLockSchema>;
export const quarantineOutcomeSchema = z.enum([
  "disabled",
  "left_inactive",
  "reactivated",
  "missing",
  "binding_changed",
  "still_locked",
  "originally_inactive",
]);
export const unlockMemberSchema = z.object({
  connectionId: quarantineIdSchema,
  outcome: quarantineOutcomeSchema.exclude(["disabled"]),
});
export type UnlockMember = z.infer<typeof unlockMemberSchema>;
export const quarantineResultSchema = securityQuarantineLockSchema.extend({
  created: z.boolean(),
  auditId: quarantineIdSchema.nullable(),
  addedConnectionIds: z.array(quarantineIdSchema),
  memberCount: z.number().int().nonnegative(),
});
export type QuarantineResult = z.infer<typeof quarantineResultSchema>;
export const unlockResultSchema = z.object({
  origin: z.string().min(1).max(2048),
  incidentId: quarantineIdSchema,
  auditId: quarantineIdSchema,
  retainedLegacyRows: z.number().int().nonnegative(),
  members: z.array(unlockMemberSchema),
});
export type UnlockResult = z.infer<typeof unlockResultSchema>;
export const securityQuarantineCauseSchema = z.enum([
  "locked",
  "reader_missing",
  "invalid_base_url",
  "target_missing",
  "unsupported_storage",
  "storage_unavailable",
]);
export type SecurityQuarantineCause = z.infer<typeof securityQuarantineCauseSchema>;

export class SecurityQuarantineError extends Error {
  readonly status = 503;
  readonly name = "SecurityQuarantineError";
  constructor(readonly code: SecurityQuarantineCause) {
    super("Connection unavailable under security isolation.");
  }
}

export function isSecurityQuarantineError(error: unknown): error is SecurityQuarantineError {
  return (
    error instanceof SecurityQuarantineError ||
    (error instanceof Error &&
      error.name === "SecurityQuarantineError" &&
      "status" in error &&
      error.status === 503 &&
      "code" in error &&
      securityQuarantineCauseSchema.safeParse(error.code).success)
  );
}

export class QuarantineInputError extends Error {
  readonly status: 400 | 404 | 409;
  constructor(
    readonly code: "invalid_input" | "target_missing" | "origin_missing" | "incident_conflict"
  ) {
    super("Security quarantine action could not be applied.");
    this.name = "QuarantineInputError";
    this.status = code === "invalid_input" ? 400 : code === "incident_conflict" ? 409 : 404;
  }
}
