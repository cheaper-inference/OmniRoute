import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLOUDFLARE_AI_FULL_TEXT_ERROR_RULES_ENABLED",
  label: "Cloudflare Workers AI Full-Text Error Rules",
  description:
    'Let the built-in Cloudflare Workers AI error rule match on the full upstream error text, so the 429 "daily free allocation" body is classified as quota exhausted instead of a short rate limit. Off by default: the rule only sees the structured error code, exactly as before.',
  descriptionI18nKey: "featureFlagCloudflareAiFullTextErrorRulesEnabledDescription",
  category: "network",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
