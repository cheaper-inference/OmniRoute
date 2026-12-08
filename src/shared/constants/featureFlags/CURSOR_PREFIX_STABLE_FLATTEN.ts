import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CURSOR_PREFIX_STABLE_FLATTEN",
  label: "Cursor: Prefix-Stable History Layout",
  description:
    "Make the Cursor prompt of call N a byte prefix of call N+1, so a growing conversation only appends. The first user message stays plain text, exactly as in a single-message request today, and every later message keeps its User, Assistant and Tool label. Today the first message gets a User label once a second message exists, which changes the start of the prompt. The trailing output-constraints block (response_format, max_tokens, stop) is still appended last, so a request that sets one is not a prefix of the next. Off by default: that first message is labeled once the conversation has more than one.",
  descriptionI18nKey: "featureFlags.definitions.CURSOR_PREFIX_STABLE_FLATTEN.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "info",
} satisfies FeatureFlagDefinition;
