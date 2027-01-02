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
export type CredentialScanOptions = Readonly<{
  signal: AbortSignal | null;
  carrier: CredentialCarrier;
}>;
const FAILURE_MARKER = Symbol.for("omniroute.credentialProtectionFailure");

export type CredentialFailureReason =
  | "budget_exceeded"
  | "queue_full"
  | "queue_timeout"
  | "scan_error"
  | "scan_failed"
  | "state_missing";

export class CredentialProtectionFailure extends Error {
  readonly [FAILURE_MARKER] = true;
  readonly code = "credential_redaction_failed";
  readonly reason: CredentialFailureReason;

  constructor(reason: CredentialFailureReason = "scan_failed") {
    super("Credential protection could not complete");
    this.name = "CredentialProtectionFailure";
    this.reason = reason;
  }
}

export function isCredentialProtectionFailure(
  error: unknown
): error is CredentialProtectionFailure {
  return (
    error instanceof Error && Object.getOwnPropertyDescriptor(error, FAILURE_MARKER)?.value === true
  );
}
