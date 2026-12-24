import type { FeatureFlagDefinition } from "../featureFlagTypes";

// Notes carried over from the module that defined this flag,
// src/shared/constants/featureFlagDefinitionsSystemOne.ts:
/**
 * Default-off flags for the System One decisions backends, the jev combo strategy and the
 * `decision` auto-router (#16676, #14667, #15279). Spread at the end of FEATURE_FLAG_DEFINITIONS;
 * kept apart only because featureFlagDefinitions.ts is at its file-size cap.
 */
export default {
  key: "SYSTEMONE_CLOUDFLARE_BACKEND_ENABLED",
  label: "System One: Cloudflare Workers AI Backend",
  description:
    "Let POST /v1/systemone serve the cloudflare-ai/<jev|clef|clef-flash> decisions models (alias cf/) on Cloudflare Workers AI through the existing cloudflare-ai connection (#16676). Jev on Cloudflare draws AI Gateway credits; Clef draws Workers AI neurons. Off by default: those model ids are refused with a 400 and no upstream call, as before.",
  descriptionI18nKey: "featureFlagSystemOneCloudflareBackendEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
