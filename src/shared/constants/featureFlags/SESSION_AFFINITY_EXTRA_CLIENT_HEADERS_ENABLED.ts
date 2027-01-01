import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "SESSION_AFFINITY_EXTRA_CLIENT_HEADERS_ENABLED",
  label: "Session Affinity: Extra Client Session Headers",
  description:
    "Read the session headers real clients send (session-id, thread-id, agent-session-id, x-task-id, x-grok-conv-id, x-grok-session-id, x-deepseek-harness-session-id, x-litellm-session-id, session_id, x-session-affinity) as session-affinity keys and as the call-log client session id. They come after every key read today, so a request that has a key keeps it; x-client-request-id and x-request-id are never read. The Pi setup card also writes compat sendSessionAffinityHeaders and sessionAffinityFormat openrouter. A pin holds an account only while the session affinity TTL is above 0. Off by default.",
  descriptionI18nKey:
    "featureFlags.definitions.SESSION_AFFINITY_EXTRA_CLIENT_HEADERS_ENABLED.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
