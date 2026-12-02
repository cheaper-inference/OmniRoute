import { MODEL_AVAILABILITY_EVIDENCE_ENABLED_FLAG } from "./featureFlagDefinitionsModelAvailability";
import type { FeatureFlagDefinition } from "./featureFlagTypes";
import { CLAUDE_CODE_META_FEATURE_FLAG_DEFINITIONS } from "./featureFlagDefinitionsClaudeCodeMeta";
import { QUOTA_SELF_PANEL_FLAG } from "./featureFlagDefinitionsQuotaSelf";
import { PROXY_REEGRESS_ON_QUOTA_429_FLAG } from "./featureFlagDefinitionsProxyEgress";
import { QUOTA_DAILY_REVALIDATION_FLAG } from "./featureFlagDefinitionsQuotaRevalidation";
import { CODEBUDDY_TELEMETRY_ENABLED_FLAG } from "./featureFlagDefinitionsCodebuddy";
import { AGENT_SESSION_MESSAGES_ENABLED_FLAG } from "./agentSessionFeatureFlagDefinitions";
import { ANNOUNCEMENT_SEVERITY_ENABLED_FLAG } from "./featureFlagDefinitionsAnnouncementSeverity";
import { ELECTRON_LOCAL_PORT_FALLBACK_ENABLED_FLAG } from "./featureFlagDefinitionsElectronPortFallback";
import { PLUGIN_MARKETPLACE_INTEGRITY_ENABLED_FLAG } from "./featureFlagDefinitionsMarketplaceIntegrity";
import { STREAM_LENGTH_CONTINUATION_ENABLED_FLAG } from "./featureFlagDefinitionsStreamLengthContinuation";
import { MANAGED_UPDATE_ROLLBACK_FLAG } from "./featureFlagDefinitionsManagedUpdate";
import { COMBO_REASONING_HOLDBACK_ENABLED_FLAG } from "./featureFlagDefinitionsComboReasoningHoldback";
import { COMBO_STREAM_CHECKPOINT_ENABLED_FLAG } from "./featureFlagDefinitionsComboStreamCheckpoint";
import { RTK_STRUCTURAL_RENDERERS_ENABLED_FLAG } from "./featureFlagDefinitionsRtk";

/**
 * Flags kept out of featureFlagDefinitions.ts because that file sits at its file-size cap.
 * New flag modules join this list, so the registry file grows by one import and one spread
 * in total, however many modules land. Spread at the end of FEATURE_FLAG_DEFINITIONS.
 */
export const EXTRA_FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = [
  QUOTA_SELF_PANEL_FLAG,
  ...CLAUDE_CODE_META_FEATURE_FLAG_DEFINITIONS,
  PROXY_REEGRESS_ON_QUOTA_429_FLAG,
  QUOTA_DAILY_REVALIDATION_FLAG,
  CODEBUDDY_TELEMETRY_ENABLED_FLAG,
  AGENT_SESSION_MESSAGES_ENABLED_FLAG,
  {
    key: "AIHORDE_CATALOG_BACKGROUND_REFRESH_ENABLED",
    label: "AI Horde Image Catalog Background Refresh",
    description:
      "List AI Horde image models from the last successful snapshot while the catalog refreshes in the background. AI Horde image models are absent from the list until the first refresh succeeds. Off by default.",
    descriptionI18nKey:
      "featureFlags.definitions.AIHORDE_CATALOG_BACKGROUND_REFRESH_ENABLED.description",
    category: "runtime",
    defaultValue: "false",
    type: "boolean",
    requiresRestart: false,
    warningLevel: "info",
  },
  ANNOUNCEMENT_SEVERITY_ENABLED_FLAG,
  ELECTRON_LOCAL_PORT_FALLBACK_ENABLED_FLAG,
  PLUGIN_MARKETPLACE_INTEGRITY_ENABLED_FLAG,
  STREAM_LENGTH_CONTINUATION_ENABLED_FLAG,
  MANAGED_UPDATE_ROLLBACK_FLAG,
  COMBO_REASONING_HOLDBACK_ENABLED_FLAG,
  COMBO_STREAM_CHECKPOINT_ENABLED_FLAG,
  RTK_STRUCTURAL_RENDERERS_ENABLED_FLAG,
  MODEL_AVAILABILITY_EVIDENCE_ENABLED_FLAG,
  {
    key: "PII_CARD_LUHN_ENABLED",
    label: "Request Card Luhn Check",
    description:
      "With request PII masking on, mask 16-digit card matches only if they pass the Luhn check. This can leave mistyped card numbers visible.",
    descriptionI18nKey: "featureFlags.definitions.PII_CARD_LUHN_ENABLED.description",
    category: "security",
    defaultValue: "false",
    type: "boolean",
    requiresRestart: false,
    warningLevel: "caution",
  },
];
