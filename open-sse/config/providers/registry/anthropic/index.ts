import { claudeFixedSamplingCapabilities } from "../../claudeFixedSampling.ts";
import type { RegistryEntry } from "../../shared.ts";
import { ANTHROPIC_BETA_API_KEY, ANTHROPIC_VERSION_HEADER } from "../../shared.ts";

export const anthropicProvider: RegistryEntry = {
  id: "anthropic",
  alias: "anthropic",
  format: "claude",
  executor: "default",
  baseUrl: "https://api.anthropic.com/v1/messages",
  urlSuffix: "?beta=true",
  authType: "apikey",
  authHeader: "x-api-key",
  defaultContextLength: 200000,
  headers: {
    "Anthropic-Version": ANTHROPIC_VERSION_HEADER,
    "Anthropic-Beta": ANTHROPIC_BETA_API_KEY,
  },
  // Limits: https://platform.claude.com/docs/en/about-claude/models/overview
  // Effort levels: https://platform.claude.com/docs/en/build-with-claude/effort
  models: [
    {
      id: "claude-fable-5-2",
      name: "Claude Fable 5.2",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-fable-5-1",
      name: "Claude Fable 5.1",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-fable-5",
      name: "Claude Fable 5",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-opus-5-5",
      name: "Claude Opus 5.5",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-opus-5-6",
      name: "Claude Opus 5.6",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-opus-5",
      name: "Claude Opus 5",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-opus-4-8",
      name: "Claude Opus 4.8",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-opus-4-7",
      name: "Claude Opus 4.7",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-opus-4-6",
      name: "Claude Opus 4.6",
      contextLength: 1000000,
      maxOutputTokens: 128000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "max"],
      supportsXHighEffort: false,
      supportsVision: true,
    },
    {
      id: "claude-sonnet-5-5",
      name: "Claude Sonnet 5.5",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-sonnet-5-6",
      name: "Claude Sonnet 5.6",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-sonnet-5",
      name: "Claude Sonnet 5",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-sonnet-4-6",
      name: "Claude Sonnet 4.6",
      contextLength: 1000000,
      maxOutputTokens: 128000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "max"],
      supportsXHighEffort: false,
      supportsVision: true,
    },
    {
      id: "claude-haiku-5-5",
      name: "Claude Haiku 5.5",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-haiku-4-5-20251001",
      name: "Claude Haiku 4.5",
      contextLength: 200000,
      maxOutputTokens: 64000,
      supportsVision: true,
    },
  ],
};
