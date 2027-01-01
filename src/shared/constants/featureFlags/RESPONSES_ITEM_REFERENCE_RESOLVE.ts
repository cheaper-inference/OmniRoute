import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "RESPONSES_ITEM_REFERENCE_RESOLVE",
  label: "Responses: Resolve item_reference",
  description:
    "Keep the output items served on the Responses API for 7 days (1000 per API key, 64 KiB each) and expand a later input item_reference to the stored item, for the key that received it. The AI SDK sends earlier output this way by default. An unknown, expired, other-key or oversized id is dropped and logged. Items are stored whatever the call-log setting says, without its redaction. With auto-cleanup off they stay until Purge Call Logs or key deletion. Encrypted reasoning, no-log keys and requests without an API key are not stored or expanded. Off by default: nothing is stored and every item_reference is dropped.",
  descriptionI18nKey: "featureFlags.definitions.RESPONSES_ITEM_REFERENCE_RESOLVE.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
