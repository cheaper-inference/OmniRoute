import { claudeFixedSamplingCapabilities } from "../../claudeFixedSampling.ts";
import type { RegistryEntry } from "../../shared.ts";
import {
  getClaudeCliHeaders,
  mapStainlessOs,
  mapStainlessArch,
  ANTHROPIC_BETA_CLAUDE_OAUTH,
  ANTHROPIC_VERSION_HEADER,
  CLAUDE_CLI_STAINLESS_PACKAGE_VERSION,
  CLAUDE_CLI_STAINLESS_RUNTIME_VERSION,
  resolvePublicCred,
} from "../../shared.ts";

export const claudeProvider: RegistryEntry = {
  id: "claude",
  alias: "cc",
  format: "claude",
  executor: "default",
  baseUrl: "https://api.anthropic.com/v1/messages",
  urlSuffix: "?beta=true",
  authType: "oauth",
  authHeader: "x-api-key",
  defaultContextLength: 200000,
  headers: getClaudeCliHeaders(),
  oauth: {
    clientIdEnv: "CLAUDE_OAUTH_CLIENT_ID",
    clientIdDefault: resolvePublicCred("claude_id"),
    tokenUrl: "https://api.anthropic.com/v1/oauth/token",
  },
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
      // Opus 4.7+/Fable 5 reject non-default temperature/top_p/top_k with a 400 (sampling
      // is fixed; reasoning is steered by output_config.effort). Strip them before dispatch.
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-opus-5",
      name: "Claude Opus 5",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    // Opus 5.5 and 5.6 are listed after Opus 5 so the cc/ Opus default stays on a model stale live
    // catalogs still accept (#14612).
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
      supportsXHighEffort: false,
      contextLength: 1000000,
      maxOutputTokens: 128000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "max"],
      supportsVision: true,
    },
    {
      id: "claude-sonnet-5",
      name: "Claude Sonnet 5",
      contextLength: 1000000,
      maxOutputTokens: 128000,
      // Sonnet 5 is the first Sonnet-tier model to support xhigh effort — do NOT copy
      // the `supportsXHighEffort: false` from the older claude-sonnet-4-6/4-5 entries.
      supportsXHighEffort: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
      supportsVision: true,
      // Sonnet 5 rejects non-default temperature/top_p/top_k with a 400 (adaptive-only;
      // reasoning steered by output_config.effort). Mirrors the Opus/Fable entries.
      unsupportedParams: ["temperature", "top_p", "top_k"],
    },
    {
      id: "claude-sonnet-5-5",
      name: "Claude Sonnet 5.5",
      contextLength: 1000000,
      maxOutputTokens: 128000,
      supportsXHighEffort: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
      supportsVision: true,
      unsupportedParams: ["temperature", "top_p", "top_k"],
    },
    {
      id: "claude-sonnet-5-6",
      name: "Claude Sonnet 5.6",
      contextLength: 1000000,
      ...claudeFixedSamplingCapabilities(),
    },
    {
      id: "claude-sonnet-4-6",
      name: "Claude Sonnet 4.6",
      supportsXHighEffort: false,
      contextLength: 1000000,
      maxOutputTokens: 128000,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "max"],
      supportsVision: true,
    },
    {
      id: "claude-haiku-4-5-20251001",
      name: "Claude Haiku 4.5",
      supportsXHighEffort: false,
      contextLength: 200000,
      maxOutputTokens: 64000,
      supportsVision: true,
    },
    {
      id: "claude-haiku-5-5",
      name: "Claude Haiku 5.5",
      contextLength: 1000000,
      maxOutputTokens: 128000,
      supportsXHighEffort: true,
      supportsReasoning: true,
      supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
      supportsVision: true,
      unsupportedParams: ["temperature", "top_p", "top_k"],
    },
  ],
};
