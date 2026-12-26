/**
 * Combo-level payload-logging opt-out.
 *
 * A combo carries `config.noLog === true` when the operator wants chat
 * requests routed through it to withhold request/response message content
 * from call logs. The flag lives in the combo's persisted `data` JSON, so
 * no schema migration is required.
 *
 * It is read off the combo record the router already loaded and handed to
 * handleChatCore as `comboNoLog`, never looked up by name: a direct
 * `openai/<model>` request must not inherit the setting of a combo that is
 * called "openai", and a combo renamed mid-request must keep its own.
 *
 * This adds a rung to the existing no-log circuit breaker. It never changes
 * the existing API-key or request-header controls.
 */

/** Minimal shape read off a persisted combo record. */
type ComboLike = {
  config?: unknown;
};

/** True only when the combo record itself carries `config.noLog === true`. */
export function readComboNoLogFlag(combo: ComboLike | null | undefined): boolean {
  if (!combo || typeof combo !== "object") return false;
  const config = combo.config;
  if (!config || typeof config !== "object" || Array.isArray(config)) return false;
  return (config as Record<string, unknown>).noLog === true;
}

/** A combo reached from another one: either combo turning Logging off is enough. */
export function eitherComboNoLog(
  outerNoLog: boolean | undefined,
  combo: ComboLike | null | undefined
): boolean {
  return outerNoLog === true || readComboNoLogFlag(combo);
}
