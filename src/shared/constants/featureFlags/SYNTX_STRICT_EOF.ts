import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "SYNTX_STRICT_EOF",
  label: "SYNTX: Fail Replies Cut Before the Final Frame",
  description:
    "Treat a SYNTX reply that ends before its usage_final or [DONE] frame as a failed upstream read: a non-stream request answers 502 and a stream request errors, so a dropped connection can be retried or fall to the next combo target (#22162). Off by default: a cut reply is returned as a finished answer, as before.",
  descriptionI18nKey: "featureFlagSyntxStrictEofDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
