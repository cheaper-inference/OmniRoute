import type { RegistryEntry } from "../../shared.ts";

// The CLI gateway rejects params.max_tokens above this ceiling. The executor
// also uses it for flat Chat max_tokens and Responses max_output_tokens.
export const COMMAND_CODE_MAX_OUTPUT_TOKENS = 200_000;

const COMMAND_CODE_REASONING_EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;

export const command_codeProvider: RegistryEntry = {
  id: "command-code",
  alias: "cmd",
  format: "openai",
  executor: "command-code",
  baseUrl: "https://api.commandcode.ai",
  // Chat uses the documented /provider/v1/chat/completions (OpenAI-format)
  // endpoint — NOT the CLI-only /alpha/generate endpoint, which Command Code
  // version-gates and proxy-blocks for external callers (#10265). Discovery
  // already targets the sibling /provider/v1/models endpoint.
  chatPath: "/provider/v1/chat/completions",
  modelsUrl: "https://api.commandcode.ai/provider/v1/models",
  // The discovery response is a partial routing catalog; static registry
  // entries omitted from it can still be accepted by the gateway.
  liveCatalogAuthoritative: false,
  // Reasoning models (e.g. z-ai/glm-5.3-flash) exhaust small client budgets on
  // thinking before emitting content; default to a reasoning-safe budget.
  requestDefaults: { maxTokens: 16_384 },
  // Console Go / Command Code gateways buffer entire generations — no upstream
  // bytes flow until the model finishes thinking. Streaming needs a headers-wait
  // ceiling well above the 110s global cap for long reasoning generations.
  fetchStartTimeoutCapMs: 600_000,
  authType: "apikey",
  authHeader: "Authorization",
  authPrefix: "Bearer ",
  defaultContextLength: 200000,
  // `supportsVision` on the models below reflects Command Code's official model
  // matrix (https://commandcode.ai/docs/reference/cli/models, checked 2026-12-18)
  // and the live `/provider/v1/models?view=client` `inputModalities` field (the
  // default `/provider/v1/models` view omits it) (#22620).
  models: [
    {
      id: "claude-opus-4-7",
      name: "Claude Opus 4.7 (CC)",
      targetFormat: "claude",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 200000,
      maxOutputTokens: 32000,
    },
    {
      id: "claude-fable-5",
      name: "Claude Fable 5 (CC)",
      targetFormat: "claude",
      supportsVision: true,
    },
    {
      id: "claude-opus-4-6",
      name: "Claude Opus 4.6 (CC)",
      targetFormat: "claude",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 200000,
      maxOutputTokens: 32000,
    },
    {
      id: "claude-sonnet-5-5",
      name: "Claude Sonnet 5.5 (CC)",
      targetFormat: "claude",
      supportsVision: true,
    },
    {
      id: "claude-sonnet-4-6",
      name: "Claude Sonnet 4.6 (CC)",
      targetFormat: "claude",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 200000,
      maxOutputTokens: 16384,
    },
    {
      id: "claude-haiku-4-5-20251001",
      name: "Claude Haiku 4.5 (CC)",
      targetFormat: "claude",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 200000,
      maxOutputTokens: 8192,
    },
    {
      id: "gpt-5.5",
      name: "GPT-5.5 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 256000,
      maxOutputTokens: 128000,
    },
    {
      id: "gpt-5.4",
      name: "GPT-5.4 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 256000,
      maxOutputTokens: 128000,
    },
    {
      id: "gpt-5.3-codex",
      name: "GPT-5.3 Codex (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 256000,
      maxOutputTokens: 128000,
    },
    {
      id: "gpt-5.4-mini",
      name: "GPT-5.4 Mini (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 256000,
      maxOutputTokens: 128000,
    },
    {
      id: "deepseek/deepseek-v4-pro",
      name: "DeepSeek V4 Pro (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: false,
      contextLength: 1000000,
      maxOutputTokens: 131072,
    },
    {
      id: "deepseek/deepseek-v4-flash",
      name: "DeepSeek V4 Flash (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: false,
      contextLength: 1000000,
      maxOutputTokens: 131072,
    },
    // Experimental vision variant; remove if the gateway retires the `-exp` id.
    {
      id: "deepseek/deepseek-v4-flash-vision-exp",
      name: "DeepSeek V4 Flash Vision (exp) (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 131072,
    },
    // Id kept verbatim (capitalized) as advertised by /provider/v1/models; the
    // gateway matches it case-sensitively.
    {
      id: "moonshotai/Kimi-K3.1-Pro",
      name: "Kimi K3.1 Pro (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 1048576,
      maxOutputTokens: COMMAND_CODE_MAX_OUTPUT_TOKENS,
    },
    {
      id: "moonshotai/Kimi-K2.6",
      name: "Kimi K2.6 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 262144,
      maxOutputTokens: 65536,
    },
    {
      id: "moonshotai/Kimi-K2.5",
      name: "Kimi K2.5 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 262144,
      maxOutputTokens: 65536,
    },
    {
      id: "zai-org/GLM-5.1",
      name: "GLM-5.1 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: false,
      contextLength: 200000,
      maxOutputTokens: 32768,
    },
    {
      id: "zai-org/GLM-5",
      name: "GLM-5 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: false,
      contextLength: 200000,
      maxOutputTokens: 32768,
    },
    {
      id: "MiniMaxAI/MiniMax-M2.7",
      name: "MiniMax M2.7 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: false,
      contextLength: 1048576,
      maxOutputTokens: 65536,
    },
    {
      id: "MiniMaxAI/MiniMax-M2.5",
      name: "MiniMax M2.5 (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: false,
      contextLength: 1048576,
      maxOutputTokens: 65536,
    },
    {
      id: "Qwen/Qwen3.6-Max-Preview",
      name: "Qwen 3.6 Max (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: false,
      contextLength: 1000000,
      maxOutputTokens: 32768,
    },
    {
      id: "Qwen/Qwen3.6-Plus",
      name: "Qwen 3.6 Plus (CC)",
      supportsReasoning: true,
      supportedThinkingEfforts: COMMAND_CODE_REASONING_EFFORTS,
      supportsVision: true,
      contextLength: 1000000,
      maxOutputTokens: 32768,
    },
    // ── Models published by /provider/v1/models (#21978).
    // Vision flags reflect the matrix linked at the top of `models` (checked
    // 2026-12-18); reasoning/output metadata stays with sync.

    // Claude models route to the Messages wire format (#15543).
    {
      id: "claude-sonnet-5",
      name: "Claude Sonnet 5 (CC)",
      targetFormat: "claude",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "claude-fable-5-2",
      name: "Claude Fable 5.2 (CC)",
      targetFormat: "claude",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "claude-fable-5-1",
      name: "Claude Fable 5.1 (CC)",
      targetFormat: "claude",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "claude-opus-5-5",
      name: "Claude Opus 5.5 (CC)",
      targetFormat: "claude",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "claude-opus-5",
      name: "Claude Opus 5 (CC)",
      targetFormat: "claude",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "claude-opus-4-8",
      name: "Claude Opus 4.8 (CC)",
      targetFormat: "claude",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "claude-haiku-5-5",
      name: "Claude Haiku 5.5 (CC)",
      targetFormat: "claude",
      supportsVision: true,
      contextLength: 1000000,
    },

    // GPT models use the OpenAI-compatible chat/responses endpoints.
    {
      id: "gpt-6-astra",
      name: "GPT-6 Astra (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-6.2-astra",
      name: "GPT-6.2 Astra (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-6.2-sol",
      name: "GPT-6.2 Sol (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-6.1-sol",
      name: "GPT-6.1 Sol (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-6.1-terra",
      name: "GPT-6.1 Terra (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-6-sol",
      name: "GPT-6 Sol (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-6-luna",
      name: "GPT-6 Luna (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-5.6-sol",
      name: "GPT-5.6 Sol (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-5.6-terra",
      name: "GPT-5.6 Terra (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },
    {
      id: "gpt-5.6-luna",
      name: "GPT-5.6 Luna (CC)",
      supportsVision: true,
      contextLength: 1050000,
    },

    // DeepSeek family.
    {
      id: "deepseek/deepseek-v4-flash-fast",
      name: "DeepSeek V4 Flash Fast (CC)",
      supportsVision: false,
      contextLength: 1000000,
    },
    {
      id: "deepseek/deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash (latest) (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "deepseek/deepseek-v4.1-flash-fast",
      name: "DeepSeek V4.1 Flash Fast (latest) (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "deepseek/deepseek-v4.1-flash-ultrafast",
      name: "DeepSeek V4.1 Flash Ultrafast (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },

    // Moonshot family.
    {
      id: "moonshotai/Kimi-K3",
      name: "Kimi K3 (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "moonshotai/Kimi-K2.7-Code",
      name: "Kimi K2.7 Code (CC)",
      supportsVision: true,
      contextLength: 256000,
    },
    {
      id: "moonshotai/Kimi-K2.7-Code-Highspeed",
      name: "Kimi K2.7 Code HighSpeed (CC)",
      supportsVision: true,
      contextLength: 262000,
    },

    // Z.AI GLM flash models.
    {
      id: "z-ai/glm-5.3-flash",
      name: "GLM-5.3 Flash (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "z-ai/glm-5.3-flashx",
      name: "GLM-5.3 FlashX (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },

    // GLM family.
    {
      id: "zai-org/GLM-5.4",
      name: "GLM-5.4 (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "zai-org/GLM-5.3",
      name: "GLM-5.3 (CC)",
      supportsVision: false,
      contextLength: 1000000,
    },
    {
      id: "zai-org/GLM-5.2",
      name: "GLM-5.2 (CC)",
      supportsVision: false,
      contextLength: 1000000,
    },
    {
      id: "zai-org/GLM-5.2-Fast",
      name: "GLM-5.2 Fast (CC)",
      supportsVision: false,
      contextLength: 1000000,
    },

    // MiniMax family.
    {
      id: "minimax/minimax-m4",
      name: "MiniMax M4 (CC)",
      supportsVision: true,
      supportsVideo: true,
      contextLength: 1000000,
    },
    {
      id: "minimax/minimax-m3.1-flash",
      name: "MiniMax M3.1 Flash (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },

    // MiniMax family.
    {
      id: "MiniMaxAI/MiniMax-M3",
      name: "MiniMax M3 (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },

    // Qwen family.
    {
      id: "Qwen/Qwen4-Max",
      name: "Qwen 4 Max (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.8-Omni-Flash",
      name: "Qwen 3.8 Omni Flash (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.8-Max-Prime",
      name: "Qwen 3.8 Max Prime (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.8-Max-0902",
      name: "Qwen 3.8 Max 0902 (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.8-Max",
      name: "Qwen 3.8 Max (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.8-27B",
      name: "Qwen 3.8 27B (CC)",
      supportsVision: true,
      contextLength: 262144,
    },
    {
      id: "Qwen/Qwen3.8-Flash",
      name: "Qwen 3.8 Flash (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.7-Max",
      name: "Qwen 3.7 Max (CC)",
      supportsVision: false,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.7-Plus",
      name: "Qwen 3.7 Plus (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "Qwen/Qwen3.7-Flash",
      name: "Qwen 3.7 Flash (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },

    // Google Gemini models.
    {
      id: "google/gemini-4-carbon",
      name: "Gemini 4 Carbon (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "google/gemini-4-neon",
      name: "Gemini 4 Neon (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "google/gemini-4-argon",
      name: "Gemini 4 Argon (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "google/gemini-3.8-flash",
      name: "Gemini 3.8 Flash (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "google/gemini-3.7-flash",
      name: "Gemini 3.7 Flash (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "google/gemini-3.6-flash",
      name: "Gemini 3.6 Flash (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "google/gemini-3.5-flash",
      name: "Gemini 3.5 Flash (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "google/gemini-3.5-flash-lite",
      name: "Gemini 3.5 Flash Lite (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "google/gemini-3.1-flash-lite",
      name: "Gemini 3.1 Flash Lite (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },

    // xAI Grok family.
    {
      id: "xai/grok-4.5",
      name: "Grok 4.5 (CC)",
      supportsVision: true,
      contextLength: 500000,
    },
    {
      id: "xai/grok-4.6",
      name: "Grok 4.6 (CC)",
      supportsVision: true,
      contextLength: 500000,
    },
    {
      id: "xai/grok-4.7",
      name: "Grok 4.7 (CC)",
      supportsVision: true,
      contextLength: 500000,
    },

    // Meta Muse family.
    {
      id: "meta/muse-spark-1.1",
      name: "Muse Spark 1.1 (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "meta/muse-spark-1.2",
      name: "Muse Spark 1.2 (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "meta/muse-spark-1.2-contributor",
      name: "Muse Spark 1.2 Contributor (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "meta/muse-spark-1.3",
      name: "Muse Spark 1.3 (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "meta/muse-spark-1.3-contributor",
      name: "Muse Spark 1.3 Contributor (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "meta/muse-spark-open",
      name: "Muse Spark Open (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "meta/muse-wonder-1.0",
      name: "Muse Wonder (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "meta/muse-ember",
      name: "Muse Ember (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },

    // Amazon Ergo.
    {
      id: "amazon/ergo-1.0",
      name: "Ergo 1.0 (CC)",
      supportsVision: false,
      contextLength: 1048576,
    },

    // InclusionAI Ling family.
    {
      id: "inclusionai/ling-3.1-flash",
      name: "Ling 3.1 Flash (CC)",
      supportsVision: false,
      contextLength: 262144,
    },
    {
      id: "inclusionai/ling-3.1-flash-1019",
      name: "Ling 3.1 Flash 1019 (CC)",
      supportsVision: false,
      contextLength: 1000000,
    },

    // Meituan LongCat.
    {
      id: "meituan/LongCat-2.0",
      name: "LongCat 2.0 (CC)",
      supportsVision: false,
      contextLength: 1048576,
    },

    // Mistral family.
    {
      id: "mistral/mistral-large-4",
      name: "Mistral Large 4 (CC)",
      supportsVision: true,
      contextLength: 524288,
    },

    // NVIDIA Nemotron family.
    {
      id: "nvidia/nemotron-3-ultra-550b-a55b",
      name: "Nemotron 3 Ultra (CC)",
      supportsVision: false,
      contextLength: 1000000,
    },
    {
      id: "nvidia/nemotron-3.5-super-vl",
      name: "Nemotron 3.5 Super VL (CC)",
      supportsVision: true,
      contextLength: 262144,
    },

    // Ornith.
    {
      id: "ornith/ornith-1.5-122b",
      name: "Ornith 1.5 122B (CC)",
      supportsVision: true,
      contextLength: 262144,
    },

    // Recursive Flint (free tier).
    {
      id: "recursive/flint-v1.1:free",
      name: "Flint 1.1 (CC)",
      supportsVision: false,
      contextLength: 262144,
    },

    // Reflection Beam (free contributor tier).
    {
      id: "reflection/beam-contributor:free",
      name: "Beam 1.0 Contributor (CC)",
      supportsVision: false,
      contextLength: 1048576,
    },

    // Sakana Fugu.
    {
      id: "sakana/fugu-ultra",
      name: "Fugu Ultra (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },

    // Stealth models (free tier).
    {
      id: "stealth/glyph-cluster:free",
      name: "Glyph Cluster (CC)",
      supportsVision: false,
      contextLength: 256000,
    },
    {
      id: "stealth/tinsel-alpha:free",
      name: "Tinsel Alpha (CC)",
      contextLength: 1048576,
    },

    // StepFun family.
    {
      id: "stepfun/Step-5",
      name: "Step 5 (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "stepfun/Step-3.7-Flash",
      name: "Step 3.7 Flash (CC)",
      supportsVision: true,
      contextLength: 256000,
    },
    {
      id: "stepfun/Step-3.5-Flash",
      name: "Step 3.5 Flash (CC)",
      supportsVision: false,
      contextLength: 262144,
    },

    // Subquadratic.
    {
      id: "subquadratic/subq-savant-1.4",
      name: "SubQ Savant 1.4 (CC)",
      supportsVision: true,
      contextLength: 4194304,
    },

    // Tencent Hunyuan family.
    {
      id: "tencent/hy3-paid",
      name: "Tencent Hy3 (CC)",
      supportsVision: false,
      contextLength: 262144,
    },
    {
      id: "tencent/hy4",
      name: "Tencent Hy4 (CC)",
      supportsVision: true,
      contextLength: 1024000,
    },
    {
      id: "tencent/hy4-flash",
      name: "Tencent Hy4 Flash (CC)",
      supportsVision: true,
      contextLength: 1024000,
    },
    {
      id: "tencent/hy4-preview",
      name: "Tencent Hy4 Preview (CC)",
      supportsVision: false,
      contextLength: 1048576,
    },

    // Thinking Machines Inkling family.
    {
      id: "thinkingmachines/inkling",
      name: "Inkling (CC)",
      supportsVision: true,
      contextLength: 256000,
    },
    {
      id: "thinkingmachines/inkling-small",
      name: "Inkling Small (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },
    {
      id: "thinkingmachines/inkling-2-mini",
      name: "Inkling 2 Mini (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "thinkingmachines/inkling-2-small",
      name: "Inkling 2 Small (CC)",
      supportsVision: true,
      contextLength: 1000000,
    },

    // Xiaomi MiMo family.
    {
      id: "xiaomi/mimo-v2.6-pro",
      name: "MiMo V2.6 Pro (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "xiaomi/mimo-v2.6-pro-ultraspeed",
      name: "MiMo V2.6 Pro UltraSpeed (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
    {
      id: "xiaomi/mimo-v2.6-flash",
      name: "MiMo V2.6 Flash (CC)",
      supportsVision: true,
      contextLength: 1048576,
    },
  ],
};
