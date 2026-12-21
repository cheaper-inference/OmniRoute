import type { RegistryEntry } from "../../../shared.ts";

const CLAUDE_WEB_EFFORTS = ["low", "medium", "high", "xhigh", "max"];

// The only models Claude Web serves: what a free claude.ai account can pick, in its
// picker order, with the limits, effort levels and thinking the picker reports
// (claude.ai bootstrap, 2026-12-07). Sonnet 5.5 and Haiku 5.5 have no thinking off switch. Opus 3 needs a
// paid plan and has no thinking; it is listed because Claude Code does not offer it.
export const claude_webProvider: RegistryEntry = {
  id: "claude-web",
  alias: "cw",
  format: "openai",
  executor: "claude-web",
  baseUrl: "https://claude.ai/api/organizations",
  authType: "apikey",
  authHeader: "cookie",
  models: [
    {
      id: "claude-sonnet-5-5",
      name: "Claude Sonnet 5.5 (web)",
      toolCalling: false,
      supportsReasoning: true,
      alwaysReasons: true,
      supportedThinkingEfforts: CLAUDE_WEB_EFFORTS,
      supportsXHighEffort: true,
      supportsVision: true,
      contextLength: 950000,
    },
    {
      id: "claude-haiku-5-5",
      name: "Claude Haiku 5.5 (web)",
      toolCalling: false,
      supportsReasoning: true,
      alwaysReasons: true,
      supportedThinkingEfforts: CLAUDE_WEB_EFFORTS,
      supportsXHighEffort: true,
      supportsVision: true,
      contextLength: 950000,
    },
    {
      id: "claude-sonnet-5",
      name: "Claude Sonnet 5 (web)",
      toolCalling: false,
      supportsReasoning: true,
      supportedThinkingEfforts: CLAUDE_WEB_EFFORTS,
      supportsXHighEffort: true,
      supportsVision: true,
      contextLength: 950000,
    },
    {
      id: "claude-3-opus-20240229",
      name: "Claude Opus 3 (web)",
      toolCalling: false,
      supportsReasoning: false,
      contextLength: 190000,
    },
  ],
};
