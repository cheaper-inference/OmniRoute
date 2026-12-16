import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";

const FLAG = "SESSION_AFFINITY_EXTRA_CLIENT_HEADERS_ENABLED";

// Headers real clients send once per session or conversation, in the order they are tried:
// Codex forks (session-id, thread-id), Goose, Cline, Grok Build, DeepSeek Harness, a LiteLLM
// style relay header, and the OpenAI-format pair Pi and OpenClaw send (session_id,
// x-session-affinity). x-client-request-id and x-request-id are not listed: generic clients
// send a new value on every request, which would give every request its own session key.
const EXTRA_CLIENT_SESSION_HEADERS = [
  "session-id",
  "thread-id",
  "agent-session-id",
  "x-task-id",
  "x-grok-conv-id",
  "x-grok-session-id",
  "x-deepseek-harness-session-id",
  "x-litellm-session-id",
  "session_id",
  "x-session-affinity",
] as const;

/** The extra session header names to read, or none while the opt-in flag is off. */
export function extraClientSessionHeaders(): readonly string[] {
  return isRegisteredFeatureFlagEnabled(FLAG) ? EXTRA_CLIENT_SESSION_HEADERS : [];
}
