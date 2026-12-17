import type { FeatureFlagDefinition } from "../featureFlagTypes";

export default {
  key: "CLAUDE_OAUTH_SUMMARIZED_THINKING_UNREDACTED",
  label: "Claude OAuth Summarized Thinking",
  description:
    'Let a Claude OAuth request that asks for readable thinking (thinking.display "summarized") drop the redact-thinking-2026-02-12 Anthropic beta, which otherwise makes Anthropic return empty, signature-only thinking blocks. Off by default: that beta is part of the Claude Code OAuth wire fingerprint, so OAuth requests keep it unchanged. API-key Claude requests already honor summarized thinking without this flag; OMNIROUTE_REDACT_THINKING=false also reaches OAuth only when this flag is on.',
  descriptionI18nKey: "featureFlagClaudeOauthSummarizedThinkingUnredactedDescription",
  category: "runtime",
  defaultValue: "false",
  type: "boolean",
  requiresRestart: false,
  warningLevel: "caution",
} satisfies FeatureFlagDefinition;
