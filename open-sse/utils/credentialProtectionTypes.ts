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
export type CredentialCarrier = "request" | "response" | "text" | "tool-data";
export type CredentialProjectionKind =
  | "request-body"
  | "response-body"
  | "client-snapshot"
  | "session-turn"
  | "pipeline"
  | "diagnostic-text"
  | "tool-data";
export type CredentialScanOptions = Readonly<{
  signal: AbortSignal | null;
  purpose: "initial" | "derived" | "projection";
  carrier: CredentialCarrier;
}>;
export type CredentialProtectionDeps = Readonly<{
  policy: CredentialPolicy;
  protectContent: (body: unknown, signal: AbortSignal | null) => Promise<unknown>;
  protectProjection: (
    value: unknown,
    kind: CredentialProjectionKind,
    signal: AbortSignal | null
  ) => Promise<unknown>;
  assertHealthy: () => void;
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
