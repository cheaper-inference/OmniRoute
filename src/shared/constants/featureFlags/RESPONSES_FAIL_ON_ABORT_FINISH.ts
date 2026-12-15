import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RESPONSES_FAIL_ON_ABORT_FINISH",
  label: "Responses: Fail Turns That End With an Abort Finish Reason",
  description:
    "End a Responses stream with response.failed (502 upstream_aborted) when the upstream turn ends with an abort finish reason such as Gemini FINISH_REASON_UNSPECIFIED or OTHER, instead of response.completed with partial text (#22154). A client may retry those turns. Off by default: such turns still end as completed, as before.",
  descriptionI18nKey: "featureFlagResponsesFailOnAbortFinishDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
