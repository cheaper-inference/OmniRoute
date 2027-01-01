import { isRegisteredFeatureFlagEnabled } from "../../../utils/registeredFeatureFlag.ts";

export const FORWARD_CLIENT_EXTRA_BODY_FLAG = "FORWARD_CLIENT_EXTRA_BODY";

// Fields the translator builds or guards itself. A client `extra_body` never replaces them:
// for example it drops `temperature` while thinking is on, and `thinking` after a forced tool.
const TRANSLATOR_OWNED_FIELDS = new Set([
  "model",
  "messages",
  "system",
  "tools",
  "tool_choice",
  "max_tokens",
  "stream",
  "temperature",
  "top_p",
  "stop_sequences",
  "thinking",
  "output_config",
  "metadata",
]);

/**
 * Opt-in (FORWARD_CLIENT_EXTRA_BODY): copy the keys of a plain-object `extra_body` onto the Claude
 * body as top-level fields, the way the OpenAI SDK merges `extra_body` into the request. The Claude
 * body is rebuilt from known fields, so these keys were dropped. Translator-owned fields and
 * internal `_` markers are never taken. Off: the body is untouched.
 */
export function forwardClientExtraBody(
  source: Record<string, unknown> | null | undefined,
  target: Record<string, unknown>
): void {
  const extra = source?.extra_body;
  if (!extra || typeof extra !== "object" || Array.isArray(extra)) return;
  if (!isRegisteredFeatureFlagEnabled(FORWARD_CLIENT_EXTRA_BODY_FLAG)) return;
  for (const [key, value] of Object.entries(extra)) {
    if (value === undefined || key.startsWith("_") || key in target) continue;
    if (TRANSLATOR_OWNED_FIELDS.has(key)) continue;
    target[key] = value;
  }
}
