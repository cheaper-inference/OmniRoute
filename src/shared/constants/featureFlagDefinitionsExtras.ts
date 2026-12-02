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
    key: "NONSTREAM_REFUSED_REPLY_FAILURE_ACCOUNTING_ENABLED",
    label: "Non-Streaming: Refused Reply Accounting",
    description:
      "Record refused non-streaming replies as a single failure with billed tokens, count them toward key quotas, and retain the prior account error.",
    descriptionI18nKey: "featureFlagNonstreamRefusedReplyFailureAccountingEnabledDescription",
    type: "boolean",
    defaultValue: "false",
    category: "runtime",
    requiresRestart: false,
  },
  {
    key: "NONSTREAM_UPSTREAM_FAILURE_BILLED_USAGE_ENABLED",
    label: "Non-Streaming: Upstream Failure Usage",
    description:
      "Include provider-reported billed tokens in usage history for failed non-streaming upstream requests.",
    descriptionI18nKey: "featureFlagNonstreamUpstreamFailureBilledUsageEnabledDescription",
    type: "boolean",
    defaultValue: "false",
    category: "runtime",
    requiresRestart: false,
  },
  {
    key: "CLAUDE_NONSTREAM_EXTRA_USAGE_BACKGROUND_SYNC_ENABLED",
    label: "Claude Non-Streaming: Background Extra-Usage Sync",
    description: "Sync Claude extra-usage state in the background for non-streaming replies.",
    descriptionI18nKey: "featureFlagClaudeNonstreamExtraUsageBackgroundSyncEnabledDescription",
    type: "boolean",
    defaultValue: "false",
    category: "runtime",
    requiresRestart: false,
  },
  {
    key: "NONSTREAM_USAGE_NULL_TTFT_ENABLED",
    label: "Non-Streaming: Null Time to First Token",
    description:
      "Store a null time to first token for successful non-streaming replies so they are excluded from TTFT averages.",
    descriptionI18nKey: "featureFlagNonstreamUsageNullTtftEnabledDescription",
    type: "boolean",
    defaultValue: "false",
    category: "runtime",
    requiresRestart: false,
  },
  {
    key: "FAMILY_FALLBACK_BILL_SERVED_MODEL_ENABLED",
    label: "Family Fallback Billing",
    description:
      "Attribute usage, cost, quotas, call logs, and routing events to the model that served a request after a model-family fallback. Budget consumption may change because sibling models can have different prices.",
    descriptionI18nKey: "featureFlagFamilyFallbackBillServedModelEnabledDescription",
    type: "boolean",
    defaultValue: "false",
    category: "runtime",
    requiresRestart: false,
  },
  {
    key: "OPENAI_CHAT_STREAM_DROP_UNREQUESTED_USAGE_CHUNK_ENABLED",
    label: "Chat Completions: Drop Unrequested Usage Chunks",
    description:
      "In Chat Completions passthrough streams, omit the final usage-only chunk unless the client sets stream_options.include_usage to true. The router still requests usage from the provider for accounting.",
    descriptionI18nKey: "featureFlagOpenaiChatStreamDropUnrequestedUsageChunkEnabledDescription",
    type: "boolean",
    defaultValue: "false",
    category: "runtime",
    requiresRestart: false,
  },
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
];
