import type { CREDENTIAL_PATTERNS } from "./credentialPatterns.ts";

export type CredentialCategory = (typeof CREDENTIAL_PATTERNS)[number]["name"] | "secret";
export type CredentialPolicy = Readonly<{
  enabled: boolean;
  source: "saved" | "environment" | "default";
}>;
export type CredentialDetection = Readonly<{ type: CredentialCategory; count: number }>;
export type CredentialScanResult = Readonly<{
  value: unknown;
  modified: boolean;
  detections: readonly CredentialDetection[];
  countsSaturated: boolean;
}>;
export type CredentialCarrier = "request" | "text";
export type CredentialSnapshot = { body?: unknown; effectiveInput?: unknown };
// A hook returns the protected envelope, or null/undefined when the copy must be dropped.
export type CredentialSnapshotHook = <T extends CredentialSnapshot>(
  snapshot: T,
  signal: AbortSignal | null
) => Promise<T | null | undefined>;
/** The envelope shape the chat handler attaches the hook to and the core reads. */
export type CredentialSnapshotCarrier = CredentialSnapshot & {
  credentialProtection?: { scanSnapshot?: CredentialSnapshotHook };
  /** How this copy was prepared for the log: scanned, policy off, or dropped after a failure. */
  credentialProtectionLogState?: "redacted" | "off" | "failed";
  signal?: AbortSignal | null;
  endpoint?: string;
};
export type CredentialScanOptions = Readonly<{
  signal: AbortSignal | null;
  carrier: CredentialCarrier;
}>;

const FAILURE_MARKER = Symbol.for("omniroute.credentialProtectionFailure");

export class CredentialProtectionFailure extends Error {
  readonly [FAILURE_MARKER] = true;
  readonly code = "credential_redaction_failed";

  constructor(cause?: unknown) {
    super("Credential protection could not complete");
    this.name = "CredentialProtectionFailure";
    // Retained for server-side diagnosis only; nothing serialises it into a response.
    if (cause !== undefined) this.cause = cause;
  }
}

export function isCredentialProtectionFailure(
  error: unknown
): error is CredentialProtectionFailure {
  return (
    error instanceof Error && Object.getOwnPropertyDescriptor(error, FAILURE_MARKER)?.value === true
  );
}

/** The fixed, content-free failure envelope. It carries no error text or request data. */
export function buildCredentialProtectionError(): Response {
  return new Response(
    JSON.stringify({
      error: {
        message: "Credential protection could not complete",
        type: "credential_redaction_failed",
        code: "credential_redaction_failed",
      },
    }),
    {
      status: 503,
      headers: { "content-type": "application/json; charset=utf-8" },
    }
  );
}
