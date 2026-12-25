import {
  type CredentialProtectionAuditEntry,
  finalizeCredentialProtectionAudit,
} from "@/lib/guardrails/credentialProtectionAudit";
import {
  buildCredentialProtectionError,
  getCredentialPolicy,
  markCredentialProtectionFailure,
  runWithCredentialPolicy,
  resolveCredentialPolicy,
  setCredentialProtectionRequestId,
} from "@/lib/guardrails/credentialProtectionScope";
import {
  type CredentialPolicy,
  isCredentialProtectionFailure,
} from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
export { isCredentialProtectionFailure };
import { SELF_HOP_HEADER, isOwnListenerSelfHop } from "@omniroute/open-sse/utils/selfHop.ts";
import { cloneBoundedForLog } from "@omniroute/open-sse/utils/requestLogger.ts";
import { injectHandoffIntoBody } from "@omniroute/open-sse/services/contextHandoff.ts";
import type { HandoffPayload } from "@/lib/db/contextHandoffs";
import type {
  CredentialSnapshot,
  CredentialSnapshotCarrier,
  CredentialSnapshotHook,
} from "@omniroute/open-sse/utils/credentialProtectionTypes.ts";
import { runWithTurnExecutionOwnership } from "@omniroute/open-sse/handlers/chatCore/turnExecutionContext.ts";
import { runWithRequestTokenVault } from "@/lib/pii/requestTokenVaultScope";
import {
  scanExposedSnapshot,
  protectDerivedCredentialBody,
} from "@/lib/guardrails/credentialProtectionScope";
import { protectCredentialContent } from "@omniroute/open-sse/utils/credentialStructuredScanner.ts";

export {
  expandAndRescanCredentialBody,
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
 * When protection is enabled, the `finally` block writes exactly one audit row while the scope is
 * open. A policy-resolution failure follows the opt-in default-off path and emits no audit row.
 * A nested self-hop re-enters the existing scope, so it neither re-resolves the policy nor
 * finalizes the outer request's history.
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
  const selfHop = isOwnListenerSelfHop(request.headers.get(SELF_HOP_HEADER));
  // A nested call (a combo leg or a sub-target) must rethrow so the strategy layer sees a
  // protection failure, not a provider 503 it can fail over past.
  if (getCredentialPolicy() !== null) return run();

  let policy: CredentialPolicy;
  try {
    policy = resolve ? await resolve() : await resolveCredentialPolicy();
  } catch {
    (audit.log ?? console).warn?.(
      "[guardrail] credential protection policy unavailable; leaving opt-in disabled"
    );
    policy = { enabled: false, source: "default" };
  }
  return runWithCredentialPolicy(policy, async () => {
    try {
      return await run();
    } catch (error) {
      if (isCredentialProtectionFailure(error)) {
        markCredentialProtectionFailure();
        logProtectionCause(audit, error);
        return buildCredentialProtectionError() as T;
      }
      throw error;
    } finally {
      if (!selfHop && policy.enabled)
        finalizeCredentialProtectionAudit({ ...audit, log: audit.log ?? console });
    }
  });
}

/** Record the server-generated request id once it exists inside the handler. */
export function noteChatRequestId(requestId: string): void {
  setCredentialProtectionRequestId(requestId);
}

/**
 * Wrap the admitted chat handler so protection failures become the fixed 503.
 *
 * The token vault and turn ownership scopes sit inside the protection scope: they were scoped
 * per client request before this feature existed and must keep spanning every retry.
 */
export function protectChatDispatch<A extends [Request, ...unknown[]]>(
  run: (...args: A) => Promise<Response>
): (...args: A) => Promise<Response> {
  return async (...args: A) => {
    try {
      return await withChatCredentialProtection(args[0], () =>
        runWithRequestTokenVault(() => runWithTurnExecutionOwnership(() => run(...args)))
      );
    } catch (error) {
      // Inside a request scope the outer scope owns the fixed 503 conversion.
      if (getCredentialPolicy() !== null) throw error;
      const response = credentialProtectionErrorResponse(error);
      if (response) return response;
      throw error;
    }
  };
}

/**
 * Attach the redacting snapshot hook the core reads for preview and persisted logs.
 *
 * The hook is an identity function for envelopes the handler already prepared; an unmarked
 * envelope from an out-of-tree caller is still scanned.
 */
export function attachClientSnapshotHook(clientRawRequest: unknown): void {
  if (!clientRawRequest || typeof clientRawRequest !== "object") return;
  // Every producer marks the envelope before attaching, so this is normally an identity hook;
  // an unmarked envelope (an out-of-tree caller) still gets scanned.
  const hook = (<T extends CredentialSnapshot>(snapshot: T, signal: AbortSignal | null) => {
    if ((snapshot as { credentialProtectionLogState?: string }).credentialProtectionLogState)
      return Promise.resolve(snapshot);
    return scanExposedSnapshot(snapshot, signal) as Promise<T | null | undefined>;
  }) satisfies CredentialSnapshotHook;
  (clientRawRequest as CredentialSnapshotCarrier).credentialProtection = {
    scanSnapshot: hook,
  };
}

/**
 * Redact a client envelope that some routes build from their own parse, so the persisted call
 * log carries the same bytes the request would. Scans only when the body is not the object the
 * handler already protected.
 */
export async function redactRawClientBody(
  envelope: unknown,
  scannedBody: unknown,
  signal: AbortSignal | null
): Promise<void> {
  if (!envelope || typeof envelope !== "object") return;
  if (getCredentialPolicy()?.enabled !== true) {
    // Protection is off: the log copy stays exactly as the baseline left it.
    (envelope as { credentialProtectionLogState?: string }).credentialProtectionLogState = "off";
    return;
  }
  const raw = (envelope as { body?: unknown }).body;
  const effective = (envelope as { effectiveInput?: unknown }).effectiveInput;
  try {
    // A log copy may be redacted more broadly than the dispatched body: data mode descends
    // tool declarations too. The direct call keeps it out of the request's audit counters,
    // and a failure drops the copy rather than the request.
    if (raw !== undefined && raw !== scannedBody) {
      // Redact the full body before building the bounded log clone: splicing a long string to
      // 64 KiB first can cut a credential in half and leave both fragments behind.
      const result = await protectCredentialContent(scannedBody ?? raw, {
        signal,
        carrier: "text",
      });
      (envelope as { body?: unknown }).body = cloneBoundedForLog(result.value);
    }
    // `effectiveInput` is a separate field on the log copy; the dispatched scan covered only
    // envelope keys, so it needs the same data-mode pass before the marker can claim redacted.
    if (effective !== undefined) {
      const result = await protectCredentialContent(effective, { signal, carrier: "text" });
      (envelope as { effectiveInput?: unknown }).effectiveInput = result.value;
    }
  } catch {
    (envelope as { body?: unknown }).body = null;
    (envelope as { effectiveInput?: unknown }).effectiveInput = null;
    (envelope as { credentialProtectionLogState?: string }).credentialProtectionLogState = "failed";
    return;
  }
  // Both body and effectiveInput now derive from the scanned body, so the snapshot hook can
  // reuse the envelope instead of rescanning it.
  (envelope as { credentialProtectionLogState?: string }).credentialProtectionLogState = "redacted";
}

/** Prepare an envelope built before the scan, then attach the hook the core reads. */
export async function installClientSnapshotHook(
  envelope: unknown,
  scannedBody: unknown,
  signal: AbortSignal | null
): Promise<void> {
  // The log copy may be scanned more broadly than the dispatched body (data mode). Off-policy
  // leaves it byte-identical.
  await redactRawClientBody(envelope, scannedBody, signal);
  attachClientSnapshotHook(envelope);
}

/** Inject a context-relay handoff, then protect it: it arrives after the request scan. */
export async function protectHandoff<T>(
  body: T,
  handoff: HandoffPayload,
  sourceFormat: unknown,
  signal: AbortSignal | null = null
): Promise<T> {
  const injected = injectHandoffIntoBody(
    body as Record<string, unknown>,
    handoff,
    undefined,
    sourceFormat as never
  ) as T;
  // The handoff body is a request envelope: request mode redacts the injected text and
  // leaves tool declarations alone.
  return protectDerivedCredentialBody(injected, signal, "request");
}

/** Protect restored Responses history, which was stored before this request's scan. */
export async function protectRestoredInput(
  body: Record<string, unknown>,
  input: unknown[],
  signal: AbortSignal | null
): Promise<Record<string, unknown>> {
  const value = await protectDerivedCredentialBody(input, signal);
  return { ...body, input: value };
}

/**
 * The terminal discriminator for protection failures.
 *
 * Returns the fixed, content-free 503 when the error is a credential-protection failure and
 * `null` otherwise, so the caller can keep its existing handling for every other error. Nothing
 * here inspects an error message.
 */
function credentialProtectionErrorResponse(error: unknown): Response | null {
  return isCredentialProtectionFailure(error) ? buildCredentialProtectionError() : null;
}
