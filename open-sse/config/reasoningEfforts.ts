/** Shared routing vocabulary; both engine recovery and the rules editor consume it. */
export const STANDARD_REASONING_EFFORTS = ["none", "low", "medium", "high", "xhigh"] as const;
export const EXTENDED_REASONING_EFFORTS = ["max", "ultra"] as const;

// Executor metadata cannot be supplied by a JSON client or serialized into a prompt.
export const ACP_SELECTED_EFFORT = Symbol.for("omniroute.acp.selectedEffort");

export function hasAcpSelection(value: unknown): value is { [ACP_SELECTED_EFFORT]: unknown } {
  return value !== null && typeof value === "object" && ACP_SELECTED_EFFORT in value;
}
