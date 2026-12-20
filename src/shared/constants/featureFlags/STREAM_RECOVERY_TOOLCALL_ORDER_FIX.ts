import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "STREAM_RECOVERY_TOOLCALL_ORDER_FIX",
  label: "Tool-Call-Safe Continuation",
  description:
    "Make mid-stream continuation tool-call safe: never resume a cut stream once a tool call was emitted (in flight or already finished with finish_reason tool_calls), and close after one empty continuation instead of spending the whole budget. Off: release behavior.",
  descriptionI18nKey: "featureFlagStreamRecoveryToolcallOrderFixDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
