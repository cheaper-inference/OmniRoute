import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CODEBUDDY_PREFIX_STABLE_CONVERSATION_ID",
  label: "CodeBuddy: Conversation Id From First Message",
  description:
    "For CodeBuddy and CodeBuddy CN requests that carry no session identity (no session header, no body session field, no client conversation id), derive X-Conversation-ID from a hash of the first user message and the upstream account, so the turns of one chat keep one gateway conversation instead of a new one per request. Two chats on one account that open with the same message then share a conversation id. A request that has a session identity or a conversation id keeps today's id. Off by default: such a request gets a fresh id every time.",
  descriptionI18nKey:
    "featureFlags.definitions.CODEBUDDY_PREFIX_STABLE_CONVERSATION_ID.description",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
