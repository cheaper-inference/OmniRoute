import type { FeatureFlagDefinition } from "./featureFlagTypes";
import QUOTA_SELF_PANEL_FLAG from "./featureFlags/QUOTA_SELF_PANEL";
import PROXY_REEGRESS_ON_QUOTA_429_FLAG from "./featureFlags/PROXY_REEGRESS_ON_QUOTA_429";
import QUOTA_DAILY_REVALIDATION_FLAG from "./featureFlags/QUOTA_DAILY_REVALIDATION";
import CODEBUDDY_TELEMETRY_ENABLED_FLAG from "./featureFlags/CODEBUDDY_TELEMETRY_ENABLED";
import AGENT_SESSION_MESSAGES_ENABLED_FLAG from "./featureFlags/AGENT_SESSION_MESSAGES_ENABLED";
import ANTIGRAVITY_GO_TLS_TRANSPORT_ENABLED_FLAG from "./featureFlags/ANTIGRAVITY_GO_TLS_TRANSPORT_ENABLED";

/**
 * Flags kept out of the generated index list because they arrived from split modules; kept as a
 * flat list so the migration test can compare every default against the registry.
 */
export const EXTRA_FEATURE_FLAG_DEFINITIONS: FeatureFlagDefinition[] = [
  QUOTA_SELF_PANEL_FLAG,
  PROXY_REEGRESS_ON_QUOTA_429_FLAG,
  QUOTA_DAILY_REVALIDATION_FLAG,
  CODEBUDDY_TELEMETRY_ENABLED_FLAG,
  AGENT_SESSION_MESSAGES_ENABLED_FLAG,
  ANTIGRAVITY_GO_TLS_TRANSPORT_ENABLED_FLAG,
];
