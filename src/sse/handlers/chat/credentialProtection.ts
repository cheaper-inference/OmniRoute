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
 * Log a fixed reason code server-side; never log raw exception text or request data.
 *
 * Branding keeps the response and the audit row fixed, which is correct, but on its own it also
 * hides what actually failed. The reason code never travels to a client, so an operator can still
 * tell budget exhaustion from a scanner error.
 */
function logProtectionCause(audit: { log?: Pick<Console, "warn"> }, error: unknown): void {
  const reason = (error as { reason?: unknown })?.reason;
  (audit.log ?? console).warn?.("[guardrail] credential protection failed", {
    reason: typeof reason === "string" ? reason : "scan_failed",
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
  // A self-hop is this process calling its own listener for a combo leg or a model test, and its
  // row belongs to the request that produced it. This hop does open a scope of its own — a socket
  // starts a fresh async context, so nothing here can see the originator's — but it does not write
  // a row, because the originator's row already accounts for this content.
  const selfHop = isOwnListenerSelfHop(request.headers.get(SELF_HOP_HEADER));
  return runWithCredentialProtection(async () => {
    try {
      return await run();
    } catch (error) {
      // A protection failure is recorded before the audit row is written, so history reports
      // `failed` rather than the earlier `redacted`. The fixed reason code goes to the server log only: the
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
