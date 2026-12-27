import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_ENABLED",
  label: "Anthropic Account Headers on Non-Streaming Messages",
  description:
    "Also forward the upstream anthropic-ratelimit-* and anthropic-organization-id headers on non-streaming /v1/messages responses, under the same per-key policy as streaming (forward, auto or strip). Off by default: non-streaming responses carry no upstream Anthropic account headers, as before.",
  descriptionI18nKey: "featureFlagAnthropicNonstreamingAccountHeadersEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
