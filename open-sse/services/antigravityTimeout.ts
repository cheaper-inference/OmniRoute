import { ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE } from "../config/constants.ts";

/**
 * A confirmed exhausted response-header deadline, NOT an arbitrary HTTP 504.
 * Preserve the original error across URL and Pro fallback layers, so the
 * account selector can try a different eligible account instead of replaying.
 */
export function isAntigravityPreResponseTimeout(error: unknown): boolean {
  return (
    error !== null &&
    typeof error === "object" &&
    (error as { code?: unknown }).code === ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE
  );
}

/**
 * Antigravity answered 200 and failed before its first event. Like the deadline above, it
 * keeps its own status and cause across the Pro fallback layer.
 */
export class AntigravityFirstEventError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string
  ) {
    super(message);
    this.name = "AntigravityFirstEventError";
  }
}
