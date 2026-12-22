import {
  type CredentialProtectionAuditEntry,
  finalizeCredentialProtectionAudit,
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
 * The audit row is written exactly once, from the scope's `finally`, and the scope's single
 * finalization slot keeps a second call idempotent. A self-hop belongs to the request that produced
 * it — the model test marks itself with the header for exactly that reason — so it re-enters the
 * policy without writing a row of its own.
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
  // A self-hop is this process calling its own listener for a combo leg or a model test. Its
  // content was already protected and counted by the request that produced it, so it neither
  // protects again nor writes a second audit row. The scope it would open here is not visible to
  // the originating request: AsyncLocalStorage does not cross the socket the hop goes over.
  const selfHop = isOwnListenerSelfHop(request.headers.get(SELF_HOP_HEADER));
  return runWithCredentialProtection(async () => {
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
  }, resolve);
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
