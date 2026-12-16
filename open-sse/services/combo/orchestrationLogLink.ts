import { getComboTrace } from "./decisionTrace.ts";

// A lookup uses the exact server-generated SQLite row ID, never a caller's correlation ID.
const MAX_CALL_LOG_LINKS = 8192;
const callLogLinks = new Map<string, string>();

export function recordOrchestrationCallLog(callLogId: string, invocationId: string): void {
  if (!getComboTrace(invocationId)) return;
  if (callLogLinks.size >= MAX_CALL_LOG_LINKS) {
    const oldest = callLogLinks.keys().next();
    if (!oldest.done) callLogLinks.delete(oldest.value);
  }
  callLogLinks.set(callLogId, invocationId);
}

export function getCallLogOrchestrationTraceId(callLogId: string): string | undefined {
  const invocationId = callLogLinks.get(callLogId);
  if (!invocationId) return undefined;
  const trace = getComboTrace(invocationId);
  if (!trace) callLogLinks.delete(callLogId);
  return trace?.orchestrationAttempts?.length ? invocationId : undefined;
}
