import { z } from "zod";
import { CREDENTIAL_PATTERNS } from "@omniroute/open-sse/utils/credentialPatterns.ts";
import { containsStandaloneCredentialToken } from "@omniroute/open-sse/utils/errorSanitization.ts";

export const quarantineIdSchema = z.string().min(1).max(200);
/** Key shapes this product mints or presents, plus the header form pasted by mistake. */
const ISSUED_KEY_PREFIX = /^(?:sk-|osk_|oma_live_|bearer\s)/i;

/**
 * An audit identity is an identifier, never the credential that authenticated the
 * call. A handler that reaches for the Authorization header by mistake must be
 * refused, because `actor_id` is stored in the clear and kept forever.
 *
 * Three sources, because none contains the others: this product's own key shapes,
 * the redaction catalogue, and the token scan that error sanitisation already
 * relies on (it covers GitLab, Slack sessions, AWS and `sk_` forms the catalogue
 * omits).
 */
function carriesCredential(value: string): boolean {
  if (ISSUED_KEY_PREFIX.test(value.trim())) return true;
  // The standalone form, not the glued one: an identifier ending in "sk-" is a
  // name ("ask-desk", "multitask-runner"), and refusing it would block the action.
  if (containsStandaloneCredentialToken(value)) return true;
  return CREDENTIAL_PATTERNS.some(({ regex }) => {
    regex.lastIndex = 0;
    return regex.test(value);
  });
}

const actorIdSchema = quarantineIdSchema.refine(
  (value) => !carriesCredential(value),
  "actor id must identify the caller, not carry its credential"
);

export const quarantineActorSchema = z
  .object({
    kind: z.enum(["dashboard", "cli", "internal_service", "access_token", "api_key"]),
    id: actorIdSchema,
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

/**
 * Duck-typed on purpose: the same module can be loaded twice under different
 * specifiers, so `instanceof` alone misses errors raised by the other copy. The
 * check widens error handling only; it never grants anything.
 */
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
