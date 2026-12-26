import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "PROXY_STRICT_POST_REPLAY_ENABLED",
  label: "Proxy Fetch: Strict POST Replay",
  description:
    "For a non-idempotent request (POST, PUT, PATCH, DELETE), resend after a transport error (fresh socket, proxy fallback, native fallback) only when the error proves nothing was sent: ECONNREFUSED, ENOTFOUND, EAI_AGAIN, ENETUNREACH or a connect timeout. A socket error after the write can mean the upstream accepted the request, so a resend could generate and bill it twice. Off by default: a replayable body is resent once on any transport error, which also recovers a stale pooled socket.",
  descriptionI18nKey: "featureFlagProxyStrictPostReplayEnabledDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
