import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "NONSTREAM_REFUSED_REPLY_FAILURE_ACCOUNTING_ENABLED",
  label: "Non-Streaming: Refused Reply Accounting",
  description:
    "Record refused non-streaming replies as a single failure with billed tokens, count them toward key quotas, and retain the prior account error.",
  descriptionI18nKey: "featureFlagNonstreamRefusedReplyFailureAccountingEnabledDescription",
  type: "boolean",
  defaultValue: "false",
  category: "runtime",
  requiresRestart: false,
} satisfies FeatureFlagDefinition;
