import { getProcessStore } from "@/shared/utils/processSingleton";
import type { RuleId } from "@/lib/guardrails/inboundToolGuard/types";

export type LocalToolRefusalReason = Readonly<{
  code: "inbound_tool_call_blocked" | "inbound_tool_guard_error";
  rule: RuleId;
}>;

export interface LocalToolRefusalState {
  reason: LocalToolRefusalReason | null;
}

// A provider may already have produced side effects. Keep its marker distinct
// from a local refusal: only the latter changes provider health accounting.
const noReplayResponses = getProcessStore("noReplayResponses", () => new WeakSet<object>());
const localToolRefusalStates = getProcessStore(
  "localToolRefusalStates",
  () => new WeakMap<object, LocalToolRefusalState>()
);

export function markNoReplayResponse<T extends Response | null | undefined>(response: T): T {
  if (response) noReplayResponses.add(response);
  return response;
}

export function bindLocalToolRefusal<T extends Response | null | undefined>(
  response: T,
  state: LocalToolRefusalState
): T {
  if (response && !localToolRefusalStates.has(response)) localToolRefusalStates.set(response, state);
  return response;
}

export function markLocalToolRefusal<T extends Response | null | undefined>(
  response: T,
  reason: LocalToolRefusalReason
): T {
  if (!response) return response;
  const state = localToolRefusalStates.get(response) ?? { reason: null };
  state.reason ??= Object.freeze({ code: reason.code, rule: reason.rule });
  return bindLocalToolRefusal(response, state);
}

export function getLocalToolRefusalReason(response: unknown): LocalToolRefusalReason | undefined {
  if (typeof response !== "object" || response === null) return undefined;
  return localToolRefusalStates.get(response)?.reason ?? undefined;
}

export function isNoReplayResponse(response: unknown): boolean {
  return (
    typeof response === "object" &&
    response !== null &&
    (noReplayResponses.has(response) || getLocalToolRefusalReason(response) !== undefined)
  );
}

export function inheritNoReplayResponse(source: Response, destination: Response): Response {
  if (noReplayResponses.has(source)) markNoReplayResponse(destination);
  // A stream may refuse after the wrapper has already been published.
  const state = localToolRefusalStates.get(source);
  return state ? bindLocalToolRefusal(destination, state) : destination;
}
