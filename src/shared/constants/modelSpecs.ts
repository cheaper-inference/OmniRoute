/**
 * Centralized specifications for AI Models.
 * Contains maximum token caps and thinking budgets to prevent API errors
 * when clients request more than the model supports.
 */

import { resolveRegisteredFeatureFlag } from "@/shared/utils/featureFlagResolverBridge";
import {
  isForcedToolChoice,
  modelIdRejectsForcedToolChoice,
} from "@omniroute/open-sse/utils/toolChoice.ts";

export type GeminiThinkingLevel = "minimal" | "low" | "medium" | "high" | "xhigh";

export interface ModelSpec {
  maxInputTokens?: number;
  maxOutputTokens?: number;
  // Output limit of one non-streaming call, for a model whose upstream allows less there than
  // when streaming. Unset means `maxOutputTokens` applies to both.
  maxOutputTokensNonStreaming?: number;
  contextWindow?: number;
  defaultThinkingBudget?: number;
  thinkingBudgetCap?: number;
  thinkingOverhead?: number; // token buffer for thinking
  adaptiveMaxTokens?: number; // tokens available for output when thinking is active
  aliases?: string[]; // alternate IDs for this model
  supportsThinking?: boolean;
  supportsTools?: boolean;
  supportsVision?: boolean;
  supportsAudio?: boolean;
  supportsVideo?: boolean;
  // Model defaults to adaptive thinking and REJECTS an explicit `thinking.type:"disabled"`
  // (upstream returns 400). Used to normalize the request when a combo/route substitutes
  // this model after the client already chose `disabled`. See issue #3554.
  rejectsThinkingDisabled?: boolean;
  // Model ONLY supports adaptive thinking: manual extended thinking was removed. Sending
  // `thinking.type:"enabled"` or any `thinking.budget_tokens` returns HTTP 400; reasoning
  // is steered exclusively by `output_config.effort` (low/medium/high/xhigh/max). True for
  // Claude Opus 4.7 and later (Opus 4.7/4.8/5, Fable 5/5.1). Per Anthropic's migration guide,
  // any request that tries to set a fixed thinking budget gets a 400 error.
  adaptiveThinkingOnly?: boolean;
  // Feature flag that must be on for `rejectsThinkingDisabled` and `adaptiveThinkingOnly` to
  // apply. With it off, the request keeps the thinking the client sent (#22009).
  thinkingConstraintsFlag?: string;
  // The model rejects tool_choice values that require a tool call. Keep tools available,
  // but normalize a forced choice to the default auto behavior before dispatch. Fable 5.1 always runs
  // adaptive thinking, so forced tool use cannot be combined with any valid request.
  rejectsForcedToolChoice?: boolean;
  // Highest effort accepted while `thinking.type:"disabled"` is present. Claude Opus 5 and
  // Haiku 5.5 reject disabled thinking with xhigh/max, while accepting it through high.
  maxEffortWhenThinkingDisabled?: "high";
  // Explicit operator override for the no-thinking gateway alias (Fase 8.1). When unset,
  // the catalog auto-advertises a `no-think/…` variant for
  // Claude-family thinking-capable models that honor `disabled`. Set `true` to force the
  // variant on for any other model, or `false` to suppress it. See open-sse/utils/noThinkingAlias.ts.
  noThinkingAlias?: boolean;
  // Per-model default reasoning effort (#6879). When the incoming request carries no
  // `reasoning_effort` / `reasoning` / `thinking` field of any shape, the resolved
  // upstream model's `defaultReasoningEffort` is injected as `reasoning_effort` on the
  // OpenAI-format dispatch path before the request leaves the gateway. An explicit
  // client value — including one forwarded verbatim through a combo leg — always wins;
  // this is a no-op for it. Unset preserves current behavior (no injection). Lets an
  // operator strip-by-default a thinks-by-default model (measured: gemini-flash-lite
  // burns ~277 reasoning tokens on a plain request; `reasoning_effort:"none"` → 0)
  // without patching every client. See open-sse/services/defaultReasoningEffort.ts.
  //
  // `"auto"` (#13448) is the per-model opt-in into adaptive reasoning effort: the
  // literal value is injected here exactly like any other level, then
  // chatCore/adaptiveEffortWiring.ts's wireAdaptiveEffort() recognizes it as an
  // opt-in marker (never forwarded upstream verbatim) and resolves it to a
  // concrete low/medium/high from the turn's request-shape signals. Without
  // "auto" in this union, no operator could configure the per-model opt-in
  // through the typed catalog at all -- open-sse/services/adaptiveEffort.ts's
  // priority #3 and the wiring's modelDefaultAuto branch were unreachable
  // except by a test constructing the body literal directly.
  defaultReasoningEffort?: "none" | "low" | "medium" | "high" | "auto";
  // Gemini 3+ native reasoning control. Models that expose this list use
  // generationConfig.thinkingConfig.thinkingLevel instead of legacy numeric
  // thinkingBudget; Google rejects mixing the two controls.
  geminiThinkingLevels?: GeminiThinkingLevel[];
  defaultGeminiThinkingLevel?: GeminiThinkingLevel;
}

const BEDROCK_CLAUDE_ALIASES = (...modelIds: string[]) => [
  ...new Set(
    modelIds.flatMap((modelId) => [
      modelId,
      `anthropic.${modelId}`,
      `eu.anthropic.${modelId}`,
      `us.anthropic.${modelId}`,
      `global.anthropic.${modelId}`,
      `bedrock/anthropic.${modelId}`,
      `bedrock/eu.anthropic.${modelId}`,
      `bedrock/us.anthropic.${modelId}`,
      `bedrock/global.anthropic.${modelId}`,
    ])
  ),
];

// Provider discovery/sync sources can under-report GLM-5.2 IDs as 128K.
// Keep native/bare Z.AI GLM-5.2 context authoritative, but do not blindly apply
// it to every provider-wrapped alias: hosted providers can and do cap lower.
const AUTHORITATIVE_CONTEXT_WINDOW_MODEL_IDS = new Set([
  "glm-5.3-flash",
  "glm-5.3",
  "glm-5.3-high",
  "glm-5.3-low",
  "glm-5.3-max",
  "glm-5.3-flash",
  "glm-5.3-flash-high",
  "glm-5.3-flash-low",
  "glm-5.3-flash-max",
  "glm-5.2",
  "glm-5.2-high",
  "glm-5.2-max",
]);
const AUTHORITATIVE_PROVIDER_CONTEXT_WINDOWS = new Map<string, number>([
  ["cloudflare-ai/@cf/zai-org/glm-5.2", 262144],
  // Hugging Face Router has 1M-capable backends, but bare routing can select
  // lower-context providers (notably Together at 262K), so advertise a safe floor
  // unless the caller can pin a 1M-capable backend.
  ["huggingface/zai-org/glm-5.2", 262144],
  ["opencode/glm-5.2", 1000000],
  ["opencode-zen/glm-5.2", 1000000],
  ["opencode-go/glm-5.2", 1000000],
  ["zenmux/z-ai/glm-5.2", 1000000],
  ["zenmux/z-ai/glm-5.2-free", 1000000],
  // models.dev under-reports Opencode's free Xiaomi MiMo rows at 200000 while
  // its own non-free siblings (mimo-v2.5, mimo-v2.6-flash) and its other free
  // row (mimo-v2-pro-free) all declare 1048576. The upstream serves the full
  // 1M window (sessions observed running past 718K), so the stale sync row
  // must not cap the advertised context at 200K.
  ["opencode/mimo-v2.5-free", 1048576],
  ["opencode-zen/mimo-v2.5-free", 1048576],
  ["opencode/mimo-v2.6-flash-free", 1048576],
  ["opencode-zen/mimo-v2.6-flash-free", 1048576],
  ["opencode-go/mimo-v2.6-flash-free", 1048576],
  // #16579: imported Go rows may already contain the provider's 200K
  // placeholder when the catalog enricher runs. Only authoritative windows
  // replace a non-empty context_length there. These exact Go routes have
  // upstream-confirmed limits; keep manual operator overrides highest priority.
  ["opencode-go/deepseek-v4.1-flash", 1000000],
  ["opencode-go/deepseek-flash", 1000000],
  ["opencode-go/minimax-m2.5", 204800],
  // #17386: Cursor's standard Grok 4.7 window is 256k (500k is the separate
  // `cursor-grok-4.7-<effort>-500k` variant). Without this row a bare `cursor/grok-4.7`
  // resolves to no window and falls back to the provider's 200000 default.
  // Mirrors GROK_47_CONTEXTS["256k"] (open-sse/config/providers/registry/cursor/grok47.ts).
  ["cursor/grok-4.7", 256000],
  // The opposite direction: models.dev lists OpenCode's free DeepSeek V4.1
  // Flash at 1M, but the free backend rejects prompts above ~330k tokens
  // (measured 2026-10-26). Advertising 1M stops clients from compacting and
  // long sessions hard-fail with 400 context_length_exceeded. The delisted
  // deepseek-v4-flash-free id is forwarded to v4.1 (modelDeprecation.ts), so it
  // shares the cap instead of inheriting deepseek-v4-flash's 1M spec.
  ["opencode/deepseek-v4.1-flash-free", 330000],
  ["opencode-zen/deepseek-v4.1-flash-free", 330000],
  ["opencode/deepseek-v4-flash-free", 330000],
  ["opencode-zen/deepseek-v4-flash-free", 330000],
]);

const GPT_5_6_MODEL_SPEC = {
  maxOutputTokens: 128000,
  contextWindow: 1050000,
  // Reserve 32K for visible response: thinking + response must both fit
  // under maxOutputTokens. A cap equal to maxOutputTokens leaves zero room
  // for the actual response when thinking consumes the full budget.
  thinkingBudgetCap: 96000,
  supportsThinking: true,
  supportsTools: true,
  supportsVision: true,
} satisfies ModelSpec;

const GEMINI_36_FLASH_MODEL_SPEC = {
  maxOutputTokens: 65536,
  contextWindow: 1048576,
  supportsThinking: false,
  supportsTools: true,
  supportsVision: true,
} satisfies ModelSpec;

// Gemini Helium exposes five thinking levels and rejects the legacy numeric
// `thinking_budget` with HTTP 400. HIGH is the documented default.
// https://docs.cloud.google.com/gemini/platform/models/gemini/helium
const GEMINI_HELIUM_MODEL_SPEC = {
  maxOutputTokens: 65536,
  contextWindow: 1048576,
  supportsThinking: true,
  supportsTools: true,
  supportsVision: true,
  geminiThinkingLevels: ["minimal", "low", "medium", "high", "xhigh"],
  defaultGeminiThinkingLevel: "high",
} satisfies ModelSpec;

export const MODEL_SPECS: Record<string, ModelSpec> = {
  // Public API limits; Codex's smaller window lives in its provider registry.
  "openai/gpt-6.3-astra": {
    contextWindow: 1_050_000,
    maxInputTokens: 922_000,
    maxOutputTokens: 128_000,
  },
  "gpt-6.2-sol": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-6.2-sol"],
  },
  "gpt-6.2-astra": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-6.2-astra"],
  },
  "gpt-6.1-sol": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-6.1-sol"],
  },
  "gpt-6.1-terra": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-6.1-terra"],
  },
  // Public model limits; the Codex registry supplies its smaller OAuth window.
  // https://developers.openai.com/api/docs/models/gpt-6-astra
  "gpt-6-astra": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-6-astra"],
  },
  // #15023: Sol and Luna were missing from the spec map; the public API context
  // window is 1,050,000 (same as Astra). Without an entry, getModelSpec() returned
  // undefined and any spec-aware path (capability filter, compaction guard) fell
  // back to 128k, the same wrong value advertised by the importer.
  "gpt-6-sol": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-6-sol"],
  },
  "gpt-6-luna": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-6-luna"],
  },
  "gpt-5.6": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-5.6"],
  },
  "gpt-5.6-sol": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-5.6-sol"],
  },
  "gpt-5.6-terra": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-5.6-terra"],
  },
  "gpt-5.6-luna": {
    ...GPT_5_6_MODEL_SPEC,
    aliases: ["openai/gpt-5.6-luna"],
  },

  "gpt-5.5": {
    maxOutputTokens: 128000,
    contextWindow: 1050000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  "gpt-5.4": {
    maxOutputTokens: 131072,
    contextWindow: 409600,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["openai/gpt-5.4"],
  },

  // https://developers.openai.com/api/docs/models/gpt-5.4-mini and .../gpt-5.4-nano
  "gpt-5.4-mini": {
    maxOutputTokens: 128000,
    contextWindow: 400000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["openai/gpt-5.4-mini"],
  },
  "gpt-5.4-nano": {
    maxOutputTokens: 128000,
    contextWindow: 400000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["openai/gpt-5.4-nano"],
  },

  // ── GPT-4o family ──────────────────────────────────────────────
  "gpt-4o-mini": {
    maxOutputTokens: 16384,
    contextWindow: 128000,
    supportsThinking: false,
    supportsTools: true,
    supportsVision: true,
    aliases: ["openai/gpt-4o-mini"],
  },
  "gpt-4o": {
    maxOutputTokens: 16384,
    contextWindow: 128000,
    supportsThinking: false,
    supportsTools: true,
    supportsVision: true,
    aliases: ["openai/gpt-4o"],
  },

  // ── Gemini Decisions API ─────────────────────────────────────────
  "gemini-decision-1": {
    maxOutputTokens: 0,
    contextWindow: 262144,
    supportsThinking: false,
    supportsTools: false,
    supportsVision: true,
    aliases: ["gemini/gemini-decision-1"],
  },
  "gemini-decision-2": {
    maxOutputTokens: 0,
    contextWindow: 262144,
    supportsThinking: false,
    supportsTools: false,
    supportsVision: true,
    aliases: ["gemini/gemini-decision-2"],
  },

  // ── Gemini 2.5 Flash ─────────────────────────────────────────────
  "gemini-2.5-flash": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    // #3842: real Google max thinking budget for 2.5-flash is 24576; declaring the
    // cap makes capThinkingBudget() actually clamp instead of passing values through.
    thinkingBudgetCap: 24576,
    supportsThinking: false,
    supportsTools: true,
    supportsVision: true,
  },

  // Gemini 3.5 Flash-Lite uses Gemini 3 native thinking levels, not legacy
  // numeric thinking budgets. Minimal is the upstream default and is intended
  // for latency-sensitive, high-throughput micro tasks.
  "gemini-3.5-flash-lite": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    geminiThinkingLevels: ["minimal", "low", "medium", "high"],
    defaultGeminiThinkingLevel: "minimal",
  },

  // Gemini 3.7 Flash tiers: high 24.5k, medium 8k, low 1k thinking tokens.
  "gemini-3.7-flash-high": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 24576,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "gemini-3.7-flash-medium": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "gemini-3.7-flash-low": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 1024,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "gemini-3.7-flash": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["gemini-3.7-flash-tiered"],
  },
  "gemini-3.7-flash-tiered": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  // ── Gemini 3.8 Flash (current Antigravity/AGY live tiers) ─────────
  "gemini-3.8-flash-high": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 24576,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "gemini-3.8-flash-medium": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "gemini-3.8-flash-low": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 1024,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "gemini-3.8-flash": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["gemini-3.8-flash-tiered"],
  },
  "gemini-3.8-flash-tiered": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  // ── Gemini 4 Argon ──────────────────────────────────────────────
  "gemini-4-argon": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["gemini-4"],
  },

  // ── Gemini 4 Carbon ─────────────────────────────────────────────
  // 65,536 output tokens when streaming, 32,768 on a non-streaming REST call:
  // https://ai.google.dev/gemini-api/docs/long-decode?generate-content=true#default-output-limits
  "gemini-4-carbon": {
    maxOutputTokens: 65536,
    maxOutputTokensNonStreaming: 32768,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 24576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  // ── Gemini 4 Hydrogen ────────────────────────────────────────────
  "gemini-4-hydrogen": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    geminiThinkingLevels: ["low", "medium", "high", "xhigh"],
    defaultGeminiThinkingLevel: "high",
  },

  // ── Gemini 4 Neon ───────────────────────────────────────────────
  // Thinking levels low/medium/high/xhigh, default high:
  // https://aistudio.google.com/docs/models/gemini-4-neon
  "gemini-4-neon": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    geminiThinkingLevels: ["low", "medium", "high", "xhigh"],
    defaultGeminiThinkingLevel: "high",
  },

  // ── Gemini Helium ───────────────────────────────────────────────
  // Both the documented `gemini-helium` id and the `gemini-4-helium` alias
  // expose the same five thinking levels. Numeric thinking budgets are rejected
  // upstream, so translators must send only `thinkingLevel`.
  "gemini-helium": GEMINI_HELIUM_MODEL_SPEC,
  "gemini-4-helium": GEMINI_HELIUM_MODEL_SPEC,

  // Provider-neutral compatibility for providers that still serve Gemini 3.6.
  // Antigravity/AGY availability is governed by their own provider catalogs and
  // retirement filters; these shared specs must not be treated as an allowlist.
  "gemini-3.6-flash-high": { ...GEMINI_36_FLASH_MODEL_SPEC },
  "gemini-3.6-flash-medium": { ...GEMINI_36_FLASH_MODEL_SPEC },
  "gemini-3.6-flash-low": { ...GEMINI_36_FLASH_MODEL_SPEC },

  // ── Gemini 3 Flash series ───────────────────────────────────────
  "gemini-3-flash": {
    maxOutputTokens: 65536,
    contextWindow: 1048576,
    defaultThinkingBudget: 0,
    thinkingBudgetCap: 0,
    supportsThinking: false,
    supportsTools: true,
    supportsVision: true,
    aliases: ["gemini-3-flash-preview", "gemini-3.1-flash-lite-preview"],
  },

  // ── Gemini 3.1 Pro ───────────────────────────────────────────────
  "gemini-3.1-pro": {
    maxOutputTokens: 65535,
    contextWindow: 1048576,
    defaultThinkingBudget: 24576,
    thinkingBudgetCap: 32768,
    thinkingOverhead: 1000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: [
      "gemini-pro-agent",
      "gemini-3.1-pro-high",
      "gemini-3-pro-high",
      "gemini-3-pro-preview",
      "gemini-3.1-pro-preview",
      "gemini-3.1-pro-preview-customtools",
    ],
  },

  // ── Gemini 3.1 Pro Low (deprecated, kept for back-compat) ────────
  "gemini-3.1-pro-low": {
    maxOutputTokens: 65535,
    contextWindow: 1048576,
    defaultThinkingBudget: 8192,
    thinkingBudgetCap: 16000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["gemini-3-pro-low"],
  },

  // ── Claude Opus 4.5 ─────────────────────────────────────────────
  "claude-opus-4-5": {
    // https://platform.claude.com/docs/en/models/opus-4-5/overview
    maxOutputTokens: 64000,
    contextWindow: 200000,
    defaultThinkingBudget: 10000,
    thinkingBudgetCap: 32000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  // ── Claude Sonnet 4.5 ───────────────────────────────────────────
  "claude-sonnet-4-5": {
    maxOutputTokens: 64000,
    contextWindow: 200000,
    thinkingBudgetCap: 62000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-sonnet-4-5", "claude-sonnet-4-5-20250929"),
  },

  // ── Claude Opus 4.5 (full ID — overrides prefix match on claude-opus-4-5) ──
  "claude-opus-4-5-20251101": {
    maxOutputTokens: 64000,
    contextWindow: 200000,
    defaultThinkingBudget: 10000,
    thinkingBudgetCap: 32000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  // ── Claude Sonnet 4.6 ───────────────────────────────────────────
  "claude-sonnet-4-6": {
    maxOutputTokens: 64000,
    contextWindow: 1000000,
    thinkingBudgetCap: 62000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-sonnet-4-6", "claude-sonnet-4.6"),
  },

  // ── Claude Sonnet 5.6 ───────────────────────────────────────────
  // Before Sonnet 5: a dated id resolves by prefix, and the first match wins. Unlike Sonnet 5.5
  // it has no way to turn thinking off (`disabled` and `between_tools` both return 400).
  "claude-sonnet-5-6": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    rejectsThinkingDisabled: true,
    adaptiveThinkingOnly: true,
    rejectsForcedToolChoice: true,
    defaultReasoningEffort: "medium",
    aliases: BEDROCK_CLAUDE_ALIASES("claude-sonnet-5-6", "claude-sonnet-5.6"),
  },

  // ── Claude Sonnet 5 ─────────────────────────────────────────────
  "claude-sonnet-5": {
    // 1M context, 128K max output. Adaptive-thinking-only (manual
    // budget_tokens / thinking.type:"enabled" return 400; effort-steered);
    // unlike Fable 5 it still accepts thinking.type:"disabled".
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    adaptiveThinkingOnly: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-sonnet-5"),
  },

  // ── Claude Haiku 5.5 ────────────────────────────────────────────
  // Adaptive-thinking-only, like Sonnet 5.5: `thinking.type:"enabled"` returns
  // 400 ("use thinking.type.adaptive and output_config.effort"). Haiku 4.5 and
  // earlier still accept manual budgets, so this spec must NOT be widened to
  // the /haiku/ family. Limits from the gateway catalog (context 1M, output 128K).
  "claude-haiku-5-5": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    adaptiveThinkingOnly: true,
    maxEffortWhenThinkingDisabled: "high",
    aliases: BEDROCK_CLAUDE_ALIASES("claude-haiku-5-5", "claude-haiku-5.5"),
  },

  // ── Claude Sonnet 5.5 ───────────────────────────────────────────
  "claude-sonnet-5-5": {
    // Same shape as Sonnet 5, but it rejects thinking.type:"disabled"
    // (use between_tools) and forced tool_choice (any/tool).
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    adaptiveThinkingOnly: true,
    rejectsThinkingDisabled: true,
    rejectsForcedToolChoice: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-sonnet-5-5"),
  },

  // ── Claude Opus 4.6 ─────────────────────────────────────────────
  "claude-opus-4-6": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    // Anthropic accepts thinking.budget_tokens in [1024, 128000]; cap
    // a bit below to leave headroom for the visible response within
    // max_tokens (thinking + response must both fit under max_tokens).
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-opus-4-6", "claude-opus-4.6"),
  },

  // ── Claude Opus 4.7 ─────────────────────────────────────────────
  "claude-opus-4-7": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    // Opus 4.7 removed manual extended thinking: a fixed `thinking.budget_tokens`
    // (or `thinking.type:"enabled"`) returns 400. Reasoning is adaptive-only and
    // steered by `output_config.effort`. defaultThinkingBudget/thinkingBudgetCap
    // are retained only as caps for any legacy budget path; the request flow
    // collapses manual thinking to adaptive before dispatch (see adaptiveThinkingOnly).
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    adaptiveThinkingOnly: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-opus-4-7", "claude-opus-4.7"),
  },

  // ── Claude Fable 5.2 / 5.1 ──────────────────────────────────────
  "claude-fable-5-2": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    rejectsThinkingDisabled: true,
    adaptiveThinkingOnly: true,
    rejectsForcedToolChoice: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-fable-5-2"),
  },
  "claude-fable-5-1": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    rejectsThinkingDisabled: true,
    adaptiveThinkingOnly: true,
    rejectsForcedToolChoice: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-fable-5-1"),
  },

  // ── Claude Fable 5 ──────────────────────────────────────────────
  "claude-fable-5": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    // Fable 5 defaults to adaptive thinking and rejects `thinking.type:"disabled"` (#3554).
    rejectsThinkingDisabled: true,
    // …and, like Opus 4.7+, rejects manual budgets/`type:"enabled"` (adaptive-only).
    adaptiveThinkingOnly: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-fable-5"),
  },

  // ── Claude Opus 5.6 ─────────────────────────────────────────────
  "claude-opus-5-6": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    rejectsThinkingDisabled: true,
    adaptiveThinkingOnly: true,
    rejectsForcedToolChoice: true,
    defaultReasoningEffort: "medium",
    aliases: BEDROCK_CLAUDE_ALIASES("claude-opus-5-6", "claude-opus-5.6"),
  },

  // ── Claude Opus 5.5 ─────────────────────────────────────────────
  "claude-opus-5-5": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    rejectsThinkingDisabled: true,
    adaptiveThinkingOnly: true,
    rejectsForcedToolChoice: true,
    defaultReasoningEffort: "medium",
    aliases: BEDROCK_CLAUDE_ALIASES("claude-opus-5-5", "claude-opus-5.5"),
  },

  // ── Claude Opus 5 ───────────────────────────────────────────────
  "claude-opus-5": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    adaptiveThinkingOnly: true,
    maxEffortWhenThinkingDisabled: "high",
    aliases: BEDROCK_CLAUDE_ALIASES("claude-opus-5"),
  },

  // ── Claude Opus 4.8 ─────────────────────────────────────────────
  "claude-opus-4-8": {
    maxOutputTokens: 128000,
    contextWindow: 1000000,
    // Opus 4.8 inherits Opus 4.7's adaptive thinking constraints: no fixed
    // thinking budget requests, with effort controlled by output_config.
    defaultThinkingBudget: 32000,
    thinkingBudgetCap: 120000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    adaptiveThinkingOnly: true,
    aliases: BEDROCK_CLAUDE_ALIASES("claude-opus-4-8", "claude-opus-4.8", "claude-opus-4.8-fast"),
  },

  // ── Claude Sonnet 4.5 ───────────────────────────────────────────
  "claude-sonnet-4-5-20250929": {
    maxOutputTokens: 64000,
    contextWindow: 200000,
    thinkingBudgetCap: 62000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["claude-sonnet-4.5"],
  },

  // ── Claude Haiku 4.5 ────────────────────────────────────────────
  "claude-haiku-4-5-20251001": {
    maxOutputTokens: 64000,
    contextWindow: 200000,
    thinkingBudgetCap: 62000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["claude-haiku-4.5"],
  },

  // ── Kimi K3 (Moonshot API — 1M context/output, native vision) ────
  // `k3` is the Kimi Coding / kimi-coding-apikey wire id (#8250).
  "kimi-k3": {
    maxOutputTokens: 1048576,
    contextWindow: 1048576,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["k3"],
  },

  // ── Kimi K3.1 Pro (+ Highspeed) — 1M context, native vision/video ──
  // Separate from kimi-k3. The provider-neutral output cap is OpenCode Go's
  // published 131072; Moonshot / Kimi Coding raise it to 1M through their
  // registry rows (KIMI_K31_MODELS.maxOutputTokens) and the moonshot executor.
  "kimi-k3.1-pro": {
    maxOutputTokens: 131072,
    contextWindow: 1048576,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    supportsVideo: true,
    aliases: ["k3.1-pro", "kimi-k3.1-pro-highspeed", "k3.1-pro-highspeed"],
  },

  // https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart.md
  "kimi-k3.2-flash": {
    maxOutputTokens: 1048576,
    contextWindow: 1048576,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  // Fireworks spells Kimi K3.1 Pro as `kimi-k3p1-pro` and adds suffixes such as `-us`, so it is a
  // key, not an alias. https://fireworks.ai/models/fireworks/kimi-k3p1-pro
  "kimi-k3p1-pro": {
    maxOutputTokens: 1048576,
    contextWindow: 1048576,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  // ── Kimi K2.6 (Moonshot API — 262K native) ──────────────────────
  "kimi-k2.6": {
    maxOutputTokens: 262144,
    contextWindow: 262144,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["kimi-k2.6-thinking"],
  },

  // ── Kimi K2.8 Preview (Kimi Coding — 1M context, native vision) ──
  // #14003: Kimi Coding's stable wire ids `kimi-for-coding` and
  // `kimi-for-coding-highspeed` both resolve to Kimi K2.8 Preview, which
  // supports vision, tools, and thinking. The highspeed sibling must alias
  // this spec too, otherwise it silently falls back to default caps (no
  // vision) and the Vision-Bridge reroute bug reappears for that variant.
  "kimi-k2.8-preview": {
    maxOutputTokens: 131072,
    contextWindow: 1048576,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["kimi-for-coding", "kimi-for-coding-highspeed"],
  },

  // ── Kimi K2.7 Code (Moonshot — 262K native, parity with K2.6) ───
  // #3761: importing this via Ollama Cloud's sparse /v1/models gave it no caps, so it
  // fell back to the 128K/8K defaults and lost vision/thinking. Pin the real values.
  "kimi-k2.7-code": {
    maxOutputTokens: 262144,
    contextWindow: 262144,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["kimi-k2.7", "kimi-k2.7-code-thinking", "kimi-k2.7-code-highspeed"],
  },

  // ── Kimi K2.5 (Moonshot — 262K native, parity with K2.6) ────────
  "kimi-k2.5": {
    maxOutputTokens: 262144,
    contextWindow: 262144,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["kimi-k2.5-thinking"],
  },

  // ── Qwen3.x Plus / Max (Bailian — multimodal text/image/video, 1M context) ─
  "qwen3-max": {
    maxOutputTokens: 65536,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    aliases: ["qwen3.7-max", "qwen3-max-2026-01-23"],
  },
  // #14181: the GA `qwen3.8-max` is a distinct model served by opencode-go (and
  // listed bare by alibaba/qwen-cloud/kilocode/clinepass/xkiro) — it gets its own
  // spec row instead of aliasing to the preview, which remains a separate model.
  "qwen3.8-max": {
    maxOutputTokens: 65536,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "qwen3.8-max-preview": {
    maxOutputTokens: 65536,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  // Limits only: whether the next two read images differs between providers.
  // https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen3-7-plus
  "qwen3.7-plus": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    supportsThinking: true,
    supportsTools: true,
  },
  // https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen3-6-flash
  "qwen3.6-flash": {
    maxOutputTokens: 65536,
    contextWindow: 1000000,
    supportsThinking: true,
    supportsTools: true,
  },
  "qwen3.6-plus": {
    maxOutputTokens: 65536,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "qwen3.5-plus": {
    maxOutputTokens: 65536,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  // ── Xiaomi MiMo V2.5 / V2.6 (1M context, consensus across 7+ sync sources) ──
  // Vision: in the v2.5 generation only `mimo-v2.5` and `mimo-v2-omni` accept
  // images per Xiaomi's docs (mimo.mi.com .../image-understanding). The v2.5
  // `*-pro` chat models are TEXT-ONLY; models.dev mislabels them
  // (hermes-agent#18884) — a hard override in src/lib/modelCapabilities.ts
  // also beats that wrong synced attachment. The v2.6 generation flips the
  // `*-pro` rule (#14587): both `mimo-v2.6-pro` and `mimo-v2.6-flash` accept
  // image input.
  "mimo-v2.6-pro": {
    maxOutputTokens: 131072,
    contextWindow: 1048576,
    supportsTools: true,
    supportsVision: true,
  },
  "mimo-v2.6-flash": {
    maxOutputTokens: 131072,
    contextWindow: 1048576,
    supportsTools: true,
    supportsVision: true,
  },
  "mimo-v2.5-pro": {
    maxOutputTokens: 131072,
    contextWindow: 1048576,
    supportsTools: true,
    supportsVision: false,
  },
  "mimo-v2.5": {
    maxOutputTokens: 131072,
    contextWindow: 1048576,
    supportsTools: true,
    supportsVision: true,
  },
  "mimo-v2-pro": {
    maxOutputTokens: 131072,
    contextWindow: 262144,
    supportsTools: true,
    supportsVision: false,
  },
  "mimo-v2-omni": {
    maxOutputTokens: 131072,
    contextWindow: 262144,
    supportsTools: true,
    supportsVision: true,
  },
  "mimo-v2-flash": {
    maxOutputTokens: 65536,
    contextWindow: 262144,
    supportsTools: true,
  },

  // ── Z.AI GLM-5.3 (1M context mirrored from 5.2 — same base model; 128K max
  // output; effort via reasoning_effort param, tiers are OmniRoute aliases) ──
  "glm-5.3-flash": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  // Not a suffix of `glm-5.3-flash`, so it needs its own entry to keep the flash limits.
  "glm-5.3-flashx": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "glm-5.3": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: false,
  },
  "glm-5.3-high": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: false,
  },
  "glm-5.3-low": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: false,
  },
  "glm-5.3-max": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: false,
  },
  "glm-5.3-flash-high": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "glm-5.3-flash-low": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "glm-5.3-flash-max": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },

  // ── Z.AI GLM-5.2 (1M context, 128K max output, effort tiers) ────
  "glm-5.2": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
  },
  "glm-5.2-high": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
  },
  "glm-5.2-max": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
  },

  // ── Z.AI GLM-5.x (200K context, 128K max output) ─────────────────
  // https://docs.z.ai/guides/llm/glm-5.4.md. No source gives a thinking budget cap.
  "glm-5.4": {
    maxOutputTokens: 131072,
    contextWindow: 1000000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  // https://docs.z.ai/guides/vlm/glm-5v-turbo.md
  "glm-5v-turbo": {
    maxOutputTokens: 128000,
    contextWindow: 200000,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
  },
  "glm-5.1": {
    // Fireworks spells GLM 5.1 as `glm-5p1`.
    aliases: ["glm-5p1"],
    maxOutputTokens: 128000,
    contextWindow: 200000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
  },
  "glm-5": {
    maxOutputTokens: 128000,
    contextWindow: 200000,
    thinkingBudgetCap: 38912,
    supportsThinking: true,
    supportsTools: true,
  },

  // ── MiniMax M3 (1M context, 512K max output) ─────────────────────
  // max output verified against MiniMax docs / OpenRouter / Artificial
  // Analysis (Nov 2025 launch): 1,048,576-token context, up to 512K output.
  // Adaptive-thinking-only: MiniMax rejects manual budget_tokens /
  // thinking.type:"enabled" with 400 (2013) — "invalid thinking.type:
  // \"enabled\" (allowed: adaptive, disabled)" (#12132).
  "minimax-m3": {
    maxOutputTokens: 512000,
    contextWindow: 1048576,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    adaptiveThinkingOnly: true,
    aliases: ["MiniMax-M3", "MiniMaxAI/MiniMax-M3"],
  },
  // ── MiniMax M3.1 Flash (1M context, always-on adaptive thinking) ──
  // Tunable graduated effort (low|medium|high|xhigh|max). Rejects manual
  // `thinking.type:"enabled"` / `budget_tokens` (400 code 2013) as well as
  // explicit `thinking.type:"disabled"` because thinking is always on. Both
  // constraints apply only with MINIMAX_M31_FORCE_ADAPTIVE_THINKING on (off by
  // default): off, the request reaches MiniMax with the thinking the client sent.
  "minimax-m3.1-flash": {
    maxOutputTokens: 512000,
    contextWindow: 1000000,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    supportsVision: true,
    supportsVideo: true,
    adaptiveThinkingOnly: true,
    rejectsThinkingDisabled: true,
    thinkingConstraintsFlag: "MINIMAX_M31_FORCE_ADAPTIVE_THINKING",
    aliases: ["MiniMax-M3.1-Flash", "MiniMaxAI/MiniMax-M3.1-Flash"],
  },

  // ── MiniMax M2.x (200K context family) ───────────────────────────
  "minimax-m2.7": {
    maxOutputTokens: 131072,
    contextWindow: 204800,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    aliases: ["MiniMax-M2.7", "MiniMaxAI/MiniMax-M2.7"],
  },
  "minimax-m2.5": {
    maxOutputTokens: 131072,
    contextWindow: 204800,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
    aliases: ["MiniMax-M2.5"],
  },

  // ── DeepSeek V4 (1M context, 384K max output) ────────────────────
  "deepseek-v4-pro": {
    maxOutputTokens: 384000,
    contextWindow: 1000000,
    // Reserve 4K for visible response: thinking + response must both fit
    // under maxOutputTokens. A cap equal to maxOutputTokens leaves zero room
    // for the actual response when thinking consumes the full budget.
    thinkingBudgetCap: 380000,
    supportsThinking: true,
    supportsTools: true,
  },
  "deepseek-v4-flash": {
    maxOutputTokens: 384000,
    contextWindow: 1000000,
    thinkingBudgetCap: 380000,
    supportsThinking: true,
    supportsTools: true,
  },
  // Limits only: some providers serve this model without image input (#25171).
  // https://docs.modelstudio.console.alibabacloud.com/en/model-studio/deepseek-v4-1-flash
  "deepseek-v4.1-flash": {
    aliases: ["deepseek-v4.1-flash-1017"],
    maxOutputTokens: 384000,
    contextWindow: 1000000,
    thinkingBudgetCap: 380000,
    supportsThinking: true,
    supportsTools: true,
  },

  // ── Tencent Hunyuan 3 Preview ────────────────────────────────────
  "hy3-preview": {
    maxOutputTokens: 262144,
    contextWindow: 262144,
    thinkingBudgetCap: 32768,
    supportsThinking: true,
    supportsTools: true,
  },

  // Defaults
  __default__: {},
};

// #8697-adjacent: getCanonicalModelSpecId() re-scanned Object.keys/entries(MODEL_SPECS)
// up to 3 times per call (exact ci, alias ci, prefix) — the top hotspot in a full
// catalog-rebuild profile once the pricing-path bottlenecks were fixed. MODEL_SPECS is
// a static module constant (never mutated at runtime), so the lowercase index below is
// built once, lazily, on first use and never invalidated. Iteration order for the
// prefix-match candidates is preserved exactly (same Object.keys() insertion order) so
// resolution outcomes for ambiguous prefixes are unchanged.
let modelSpecIndex: {
  exactCi: Map<string, string>;
  aliasCi: Map<string, string>;
  aliasExact: Map<string, string>;
  prefixCandidates: Array<[lowerKey: string, canonical: string]>;
} | null = null;

function getModelSpecIndex() {
  if (modelSpecIndex) return modelSpecIndex;
  const exactCi = new Map<string, string>();
  const aliasCi = new Map<string, string>();
  const aliasExact = new Map<string, string>();
  const prefixCandidates: Array<[string, string]> = [];
  for (const [canonical, spec] of Object.entries(MODEL_SPECS)) {
    const lowerCanonical = canonical.toLowerCase();
    if (!exactCi.has(lowerCanonical)) exactCi.set(lowerCanonical, canonical);
    for (const alias of spec.aliases || []) {
      const lowerAlias = alias.toLowerCase();
      if (!aliasCi.has(lowerAlias)) aliasCi.set(lowerAlias, canonical);
      if (!aliasExact.has(alias)) aliasExact.set(alias, canonical);
    }
    if (canonical !== "__default__") prefixCandidates.push([lowerCanonical, canonical]);
  }
  modelSpecIndex = { exactCi, aliasCi, aliasExact, prefixCandidates };
  return modelSpecIndex;
}

/**
 * Exact + alias case-insensitive lookup only (no prefix phase) — shared by
 * modelCapabilities.ts's getStaticSpecCanonicalModelId(), which tries multiple id
 * candidates and never wanted prefix matching. Reuses the same lazy index as
 * getCanonicalModelSpecId() below instead of each caller maintaining its own cache
 * over the same static MODEL_SPECS table.
 *
 * Contract: returns `null` for `__default__` (never a real canonical id), for an
 * unrecognized `modelId`, or for an empty string. Matching is case-insensitive on
 * both the canonical id and its aliases; there is no prefix-matching phase (unlike
 * getCanonicalModelSpecId() below) — callers that need prefix matching should use
 * that function instead.
 */
export function findModelSpecIdByExactOrAlias(
  modelId: string,
  options?: { stripNamespace?: boolean }
): string | null {
  const slash = modelId.indexOf("/");
  if (options?.stripNamespace !== false && slash > 0 && slash < modelId.length - 1) {
    const unnamespaced = modelId.slice(slash + 1);
    const hit = findModelSpecIdByExactOrAlias(unnamespaced);
    if (hit) return hit;
  }
  const lower = modelId.toLowerCase();
  const index = getModelSpecIndex();
  const exactHit = index.exactCi.get(lower);
  if (exactHit && exactHit !== "__default__") return exactHit;
  const aliasHit = index.aliasCi.get(lower);
  if (aliasHit && aliasHit !== "__default__") return aliasHit;
  return null;
}

export function getCanonicalModelSpecId(
  modelId: string,
  options?: { stripNamespace?: boolean }
): string | null {
  if (MODEL_SPECS[modelId]) return modelId;

  // Strip provider/prefix namespace if present (e.g. "vertex/gemini-4-argon" -> "gemini-4-argon",
  // "agy/gemini-3.8-flash-high" -> "gemini-3.8-flash-high") so provider-qualified IDs match canonical specs.
  const slash = modelId.indexOf("/");
  if (options?.stripNamespace !== false && slash > 0 && slash < modelId.length - 1) {
    const unnamespaced = modelId.slice(slash + 1);
    const unnamespacedHit = getCanonicalModelSpecId(unnamespaced);
    if (unnamespacedHit) return unnamespacedHit;
  }

  // Case-insensitive lookups: upstream model ids are often capitalized
  // (e.g. "MiniMax-M2.7") while specs/aliases use lowercase ids (#3141).
  const lower = modelId.toLowerCase();
  const index = getModelSpecIndex();

  // Exact match (case-insensitive)
  const exactHit = index.exactCi.get(lower);
  if (exactHit) return exactHit;

  // Buscas por alias (case-insensitive)
  const aliasHit = index.aliasCi.get(lower);
  if (aliasHit) return aliasHit;

  // `claude-sonnet-5.5` is the same model as `claude-sonnet-5-5`.
  const dashed = lower.replace(/(claude-[a-z]+-\d)\.(\d)/, "$1-$2");
  const dashedHit = index.exactCi.get(dashed);
  if (dashedHit) return dashedHit;

  // Prefix matching (case-insensitive) — same insertion-order iteration as before,
  // first match wins. The prefix must end at a name boundary (`glm-5.4` is not `glm-5`), and a
  // mini or nano variant is a smaller model, not a suffix of the base one.
  for (const [lowerKey, canonical] of index.prefixCandidates) {
    if (!dashed.startsWith(lowerKey)) continue;
    const rest = dashed.slice(lowerKey.length);
    if (/^($|[@:([]|\.0(?!\d)|-(?!(?:mini|nano)\b))/.test(rest)) return canonical;
  }

  return null;
}

export function getModelSpec(
  modelId: string,
  options?: { stripNamespace?: boolean }
): ModelSpec | undefined {
  const canonical = getCanonicalModelSpecId(modelId, options);
  return canonical ? MODEL_SPECS[canonical] : undefined;
}

export function getAuthoritativeContextWindow(modelId: string | null | undefined): number | null {
  if (typeof modelId !== "string" || modelId.length === 0) return null;
  const normalized = modelId.toLowerCase();
  for (const canonical of AUTHORITATIVE_CONTEXT_WINDOW_MODEL_IDS) {
    if (canonical.toLowerCase() === normalized)
      return MODEL_SPECS[canonical]?.contextWindow ?? null;
  }
  return null;
}

export function getAuthoritativeProviderContextWindow(
  provider: string | null | undefined,
  modelId: string | null | undefined
): number | null {
  if (typeof provider !== "string" || typeof modelId !== "string") return null;
  const key = `${provider}/${modelId}`.toLowerCase();
  return AUTHORITATIVE_PROVIDER_CONTEXT_WINDOWS.get(key) ?? null;
}

/**
 * True when a spec's thinking constraints apply: always, unless the spec names a
 * `thinkingConstraintsFlag` that is off.
 */
function thinkingConstraintsApply(spec: ModelSpec): boolean {
  return (
    !spec.thinkingConstraintsFlag || resolveRegisteredFeatureFlag(spec.thinkingConstraintsFlag)
  );
}

export function rejectsThinkingDisabled(modelId: string): boolean {
  const spec = getModelSpec(modelId);
  return spec?.rejectsThinkingDisabled === true && thinkingConstraintsApply(spec);
}

/**
 * Normalize a request's `thinking` field against the (possibly combo-substituted) target model.
 *
 * A combo/route can swap the upstream model AFTER the client already chose its `thinking`
 * value. Claude Code sends `thinking:{type:"disabled"}` for internal title/name-generation
 * calls — valid for opus/sonnet, but claude-fable-5 defaults to adaptive thinking and rejects
 * `type:"disabled"` with an upstream 400. When the resolved target model is flagged
 * `rejectsThinkingDisabled`, drop the now-invalid `thinking` so the model uses its adaptive
 * default instead of hard-failing. Models that accept `disabled` are left untouched, and any
 * non-`disabled` thinking (enabled/adaptive) is always preserved. See issue #3554.
 */
export function normalizeThinkingForModel<T extends Record<string, unknown>>(
  body: T,
  modelId: string
): T {
  const thinking = body?.thinking as Record<string, unknown> | undefined;
  if (
    thinking &&
    typeof thinking === "object" &&
    thinking.type === "disabled" &&
    rejectsThinkingDisabled(modelId)
  ) {
    const { thinking: _omitted, ...rest } = body as Record<string, unknown>;
    return normalizeForcedToolChoiceForModel(rest as T, modelId);
  }
  return normalizeForcedToolChoiceForModel(body, modelId);
}

// Opus/Sonnet 5.5 and 5.6, Fable 5.1/5.2 and Mythos 5.1 answer 400 to a forced tool_choice. The
// spec table resolves only some spellings of these ids: a dotted id (`claude-fable-5.1`), a dated
// or `@`-versioned id, a Bedrock `-v1:0` id and Mythos (no spec row) fall through to a sibling that
// accepts forced choices. Match the id itself (shared with the open-sse engine) so every host that
// serves the model is covered.
export function modelRejectsForcedToolChoice(modelId: string): boolean {
  return (
    getModelSpec(modelId)?.rejectsForcedToolChoice === true ||
    modelIdRejectsForcedToolChoice(modelId)
  );
}

/**
 * Normalize tool-choice constraints that a resolved model cannot accept.
 *
 * Claude Fable 5.1 always uses adaptive thinking and rejects tool choices that force
 * either any tool or one named tool. Preserve the declared tools and every unrelated
 * request field, but drop the choice to select the default `auto` behavior so routing a
 * request to Fable 5.1 does not turn a recoverable preference into an upstream 400.
 */
export function normalizeForcedToolChoiceForModel<T extends Record<string, unknown>>(
  body: T,
  modelId: string
): T {
  if (!modelRejectsForcedToolChoice(modelId)) return body;
  if (!isForcedToolChoice(body.tool_choice)) return body;

  const { tool_choice: _omitted, ...rest } = body;
  return rest as T;
}

export function capMaxOutputTokens(modelId: string, requested?: number): number | undefined {
  const spec = getModelSpec(modelId);
  const cap = spec?.maxOutputTokens;
  const hasRequested = typeof requested === "number" && Number.isFinite(requested);
  if (typeof cap !== "number") return hasRequested ? requested : undefined;
  return hasRequested ? Math.min(requested, cap) : cap;
}

export function getDefaultThinkingBudget(modelId: string): number {
  return getModelSpec(modelId)?.defaultThinkingBudget ?? 0;
}

/**
 * True when the resolved model only supports adaptive thinking and rejects manual
 * extended thinking. For these models (Claude Opus 4.7+/Fable 5) a `thinking.type:"enabled"`
 * or any `thinking.budget_tokens` is a hard 400 — reasoning must be steered via
 * `output_config.effort`. Used by the request flow to collapse manual thinking to
 * `{type:"adaptive"}` before dispatch. Matches dated/Bedrock aliases via getModelSpec.
 */
export function isAdaptiveThinkingOnly(modelId: string | null | undefined): boolean {
  if (typeof modelId !== "string" || modelId.length === 0) return false;
  const spec = getModelSpec(modelId);
  return spec?.adaptiveThinkingOnly === true && thinkingConstraintsApply(spec);
}

export function getMaxEffortWhenThinkingDisabled(
  modelId: string | null | undefined
): "high" | null {
  if (typeof modelId !== "string" || modelId.length === 0) return null;
  return getModelSpec(modelId)?.maxEffortWhenThinkingDisabled ?? null;
}

export function capThinkingBudget(modelId: string, budget: number): number {
  const cap = getModelSpec(modelId)?.thinkingBudgetCap ?? budget;
  return Math.min(budget, cap);
}

// #8697-adjacent: rescanned Object.entries(MODEL_SPECS) on every call, unconditionally
// once per model in a catalog rebuild — verified 1:1 call ratio (no early
// short-circuit). Case-sensitive exact match (Array.includes(), no .toLowerCase()) —
// deliberately NOT reusing the case-insensitive aliasCi index above, which would
// silently broaden matches and change behavior.
export function resolveModelAlias(modelId: string): string {
  const hit = getModelSpecIndex().aliasExact.get(modelId);
  return hit ?? modelId;
}
