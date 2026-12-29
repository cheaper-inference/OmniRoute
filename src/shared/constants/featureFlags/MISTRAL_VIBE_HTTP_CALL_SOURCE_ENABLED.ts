import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED",
  label: "Mistral Vibe HTTP Billing Attribution",
  description:
    'When a mistral-vibe connection runs the HTTP transport (not ACP) on a plan_type "chat" key, stamp top-level metadata.call_source = "vibe_code" on /chat/completions — the field Mistral\'s own Vibe CLI sends — so the request spends the plan\'s vibe_budget instead of its much smaller api_budget. Off by default: from 2026-12-01 Mistral bills third-party API calls to api_budget and accepts the ACP harness for the Vibe month, so the attribution is an explicit operator choice and never applies to Studio (plan_type "api") keys.',
  descriptionI18nKey: "featureFlagMistralVibeHttpCallSourceEnabledDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
