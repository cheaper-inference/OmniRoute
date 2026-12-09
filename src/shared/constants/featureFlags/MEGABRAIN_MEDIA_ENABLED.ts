import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "MEGABRAIN_MEDIA_ENABLED",
  label: "MegaBrain Media Generation",
  description:
    "Route megabrain/<model> image, video and speech requests to MegaBrain's media queue. Each job is paid from the account's MegaBrain credits. Off by default: those requests are refused with 403 before any call reaches MegaBrain.",
  descriptionI18nKey: "featureFlagMegabrainMediaEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
