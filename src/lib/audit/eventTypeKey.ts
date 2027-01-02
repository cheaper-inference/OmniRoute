/**
 * `compliance.eventTypes` key of an audit action. A passkey lockout appends `.locked` to an
 * action that has a label of its own, and a nested message cannot be a label and a group at once.
 */
export function auditEventTypeKey(action: string): string {
  return action.startsWith("auth.passkey.") ? action.replace(/\.locked$/, "_locked") : action;
}
