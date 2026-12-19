import {
  type CredentialProtectionAuditEntry,
  finalizeCredentialProtectionAudit,
  finalizeCredentialProtectionFailure,
} from "@/lib/guardrails/credentialProtectionAudit";
import {
  buildCredentialProtectionError,
  markCredentialProtectionFailure,
  runWithCredentialProtection,
  setCredentialProtectionRequestId,
} from "@/lib/guardrails/credentialProtectionScope";
import {
  type CredentialPolicy,
  isCredentialProtectionFailure,
} from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
import { SELF_HOP_HEADER, isOwnListenerSelfHop } from "@omniroute/open-sse/utils/selfHop.ts";

export {
  expandAndRescanCredentialBody,
  protectDerivedCredentialBody,
  protectInitialCredentialBody,
} from "@/lib/guardrails/credentialProtectionScope";

/**
 * Log the retained cause server-side.
 *
 * Branding keeps the response and the audit row fixed, which is correct, but on its own it also
 * hides what actually failed. The cause never travels to a client, so a store fault still needs to
 * appear somewhere an operator can read.
 */
function logProtectionCause(audit: { log?: Pick<Console, "warn"> }, error: unknown): void {
  const cause = (error as { cause?: unknown }).cause;
  const message =
    cause instanceof Error ? cause.message : cause === undefined ? undefined : String(cause);
  (audit.log ?? console).warn?.("[guardrail] credential protection failed", {
    cause: message,
  });
}

/**
 * Run one chat request inside the credential-protection scope.
 *
 * The audit row is written exactly once, by one of two mutually exclusive writers: the `finally`
 * below while the scope is open, and a standalone writer for a request whose policy never
 * resolved. `scopeOpened` is what makes them disjoint, and the scope's single finalization slot
 * keeps the first idempotent. A nested self-hop re-enters the existing scope, so it neither
 * re-resolves the policy nor finalizes the outer request's history.
 */
export async function withChatCredentialProtection<T>(
  request: Request,
  run: () => Promise<T>,
  audit: {
    write?: (entry: CredentialProtectionAuditEntry) => boolean;
    log?: Pick<Console, "warn">;
  } = {},
  resolve?: () => Promise<CredentialPolicy>
): Promise<T> {
  // A self-hop is this process calling its own listener for a combo leg. Its content was already
  // protected and counted by the request that produced it, so it neither protects again nor writes
  // a second audit row.
  const selfHop = isOwnListenerSelfHop(request.headers.get(SELF_HOP_HEADER));
  // `scopeOpened` separates the two failure shapes: a rejection from inside the scope has already
  // written its row from `finally`, while a rejection from policy resolution never reached it.
  // Without the flag the outer catch would write a second row for the same request.
  let scopeOpened = false;
  try {
    return await runWithCredentialProtection(
      request,
      async () => {
        scopeOpened = true;
        try {
          return await run();
        } catch (error) {
          // A protection failure is recorded before the audit row is written, so history reports
          // `failed` rather than the earlier `redacted`. The cause goes to the server log only: the
          // response and the audit row stay fixed-shape, but an operator still learns what broke.
          if (isCredentialProtectionFailure(error)) {
            markCredentialProtectionFailure();
            logProtectionCause(audit, error);
          }
          throw error;
        } finally {
          if (!selfHop) finalizeCredentialProtectionAudit(audit);
        }
      },
      resolve
    );
  } catch (error) {
    if (!selfHop && !scopeOpened && isCredentialProtectionFailure(error)) {
      finalizeCredentialProtectionFailure(audit);
      logProtectionCause(audit, error);
    }
    throw error;
  }
}

/** Record the server-generated request id once it exists inside the handler. */
export function noteChatRequestId(requestId: string): void {
  setCredentialProtectionRequestId(requestId);
}

/**
 * The terminal discriminator for protection failures.
 *
 * Returns the fixed, content-free 503 when the error is a credential-protection failure and
 * `null` otherwise, so the caller can keep its existing handling for every other error. Nothing
 * here inspects an error message.
 */
export function credentialProtectionErrorResponse(error: unknown): Response | null {
  return isCredentialProtectionFailure(error) ? buildCredentialProtectionError() : null;
}
