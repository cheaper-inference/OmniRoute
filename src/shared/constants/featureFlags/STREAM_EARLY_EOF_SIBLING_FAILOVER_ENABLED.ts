import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "STREAM_EARLY_EOF_SIBLING_FAILOVER_ENABLED",
  label: "Early-EOF Sibling Failover",
  description:
    "Fail over once to a sibling connection when an SSE stream closes before emitting any useful frame and the bounded same-connection retry is spent; with no usable sibling the original STREAM_EARLY_EOF 502 is returned. Off by default: early-EOF stays terminal after the same-connection retry.",
  descriptionI18nKey: "featureFlagStreamEarlyEofSiblingFailoverEnabledDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
