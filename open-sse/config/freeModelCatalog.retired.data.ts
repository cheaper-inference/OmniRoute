// Historical quotas of free rows retired since RETIRED_LEDGER_SINCE. Counts from this ledger
// feed only computeRowSumMirror. An ended offer counts for 12 months after retirement. A revived
// row keeps its entry with revivedAt so the row-sum can use the larger of the two quotas.
// Providers listed in docs/reference/REMOVED_PROVIDERS.md are excluded.
// The catalog row of a retired offer stays in FREE_MODEL_BUDGETS as `discontinued` with
// `monthlyTokens: 0` and `creditTokens: 0` for at least one release cycle; its last quota lives
// only here. Invariants: tests/unit/free-catalog-retired-ledger.test.ts.

export interface RetiredFreeRow {
  provider: string;
  modelId: string;
  poolKey: string | null;
  /** Last published monthly quota, or zero when none was published. Retain the peak on revival. */
  lastListedMonthlyTokens: number;
  /** ISO date (YYYY-MM-DD) the row left the live catalog. */
  retiredAt: string;
  /** ISO date (YYYY-MM-DD) the row returned. Required when the same pair is live in the catalog. */
  revivedAt?: string;
  reason: "ended" | "no-models" | "paid-only" | "id-retired" | "unverifiable";
  /** Where the end of the offer was seen (URL or evidence class), reopened on the retirement day. */
  evidence: string;
}

export const RETIRED_LEDGER_SINCE = "2026-11-18";

/** Day the November 2026 re-audit reopened the sources and retired these rows. */
const NOV_2026_REAUDIT = "2026-11-23";
const NOV_2026_REVIVAL = "2026-11-27";

const NARA_RETIREMENT_EVIDENCE =
  'api-public https://router.bynara.id/api/plans (2026-11-23) — plan "free": "token_cap_daily":7000000 … "models":[]';
const XKIRO_RETIREMENT_EVIDENCE =
  "api-public https://api.xkiro.com/v1/models (2026-11-23) — the id is no longer listed among the 73 models";

// One block per retired offer: every model id of the block shares the pool, the last listed
// quota, the reason and the evidence.
function block(
  provider: string,
  poolKey: string | null,
  modelIds: string[],
  lastListedMonthlyTokens: number,
  reason: RetiredFreeRow["reason"],
  evidence: string,
  revivedAt?: string
): RetiredFreeRow[] {
  return modelIds.map((modelId) => ({
    provider,
    modelId,
    poolKey,
    lastListedMonthlyTokens,
    retiredAt: NOV_2026_REAUDIT,
    reason,
    evidence,
    ...(revivedAt === undefined ? {} : { revivedAt }),
  }));
}

// W05 and later waves record retired offers that carried no published monthly quota.
function retireUnmetered(
  provider: string,
  poolKey: string | null,
  modelIds: readonly string[],
  reason: RetiredFreeRow["reason"],
  evidence: string,
  retiredAt = "2026-12-02"
): RetiredFreeRow[] {
  return modelIds.map((modelId) => ({
    provider,
    modelId,
    poolKey,
    lastListedMonthlyTokens: 0,
    retiredAt,
    reason,
    evidence,
  }));
}

export const RETIRED_FREE_ROWS: RetiredFreeRow[] = [
  ...retireUnmetered(
    "baichuan",
    "baichuan",
    ["Baichuan4"],
    "paid-only",
    "public-page https://platform.baichuan-ai.com/prices (2026-12-07) — Baichuan4: 0.1元/千tokens",
    "2026-12-07"
  ),
  ...retireUnmetered(
    "glm",
    "zhipu-flash-free",
    ["glm-4.7-flash", "glm-4.5-flash"],
    "unverifiable",
    "public-page https://docs.z.ai/devpack/overview (2026-12-07) — the Coding Plan is a subscription separate from the standard API prices at https://docs.z.ai/guides/overview/pricing.md",
    "2026-12-07"
  ),
  ...block(
    "mistral",
    "mistral",
    [
      "mistral-large-latest",
      "mistral-medium-3-5",
      "mistral-small-latest",
      "devstral-latest",
      "codestral-latest",
    ],
    1_000_000_000,
    "ended",
    'public-page https://docs.mistral.ai/admin/billing-usage/usage-limits (2026-11-23) — "Free mode includes a monthly usage budget for trying Vibe and Studio. It doesn\'t include API access."'
  ),
  ...block(
    "nara",
    "nara-free",
    [
      "agnes-2.0-flash",
      "laguna-s-2.1",
      "minimax-m3-free",
      "mistral-large",
      "mistral-medium-3-5",
      "qwen3.8-27b",
      "stepfun-3.7-flash",
    ],
    210_000_000,
    "no-models",
    NARA_RETIREMENT_EVIDENCE
  ),
  ...block(
    "nara",
    "nara-free",
    ["agnes-2.5-flash"],
    210_000_000,
    "no-models",
    NARA_RETIREMENT_EVIDENCE,
    NOV_2026_REVIVAL
  ),
  ...block(
    "navy",
    "navy-free",
    ["shared-pool"],
    4_500_000,
    "unverifiable",
    "https://api.navy/ (2026-11-23) — HTTP 403 (Cloudflare challenge) to get.mjs, curl and WebFetch; https://api.navy/v1/models publishes no free quota",
    "2026-12-01"
  ),
  // Keep the last quota LLM7 published. The catalog's former 150M had no supporting evidence.
  ...block(
    "llm7",
    "llm7-free",
    ["gpt-4o-mini-2024-07-18"],
    3_000_000,
    "unverifiable",
    "https://docs.llm7.io/limits listed 100,000 tokens per 24 hours on 2026-11-18 and answered 404 on 2026-11-23"
  ),
  ...block(
    "bluesminds",
    "bluesminds",
    [
      "gpt-4o",
      "gpt-4o-mini",
      "gpt-4.1",
      "gpt-4.1-mini",
      "gpt-4.1-nano",
      "claude-sonnet-4-5",
      "claude-haiku-4-5",
      "gemini-2.0-flash",
      "gemini-2.0-flash-exp",
      "deepseek-reasoner",
      "deepseek-chat",
      "qwen-plus",
      "qwen-turbo",
      "kimi-k2",
      "kimi-k2-thinking",
      "glm-4.7",
      "glm-4-flash",
      "minimax-m2.5",
      "claude-opus-4-5",
      "gemini-2.5-pro",
      "grok-3",
      "qwen-max",
    ],
    7_200_000,
    "ended",
    'api-public https://api.bluesminds.com/api/status (2026-11-23) — "contact for buying credit"; /api/pricing lists no zero-priced model'
  ),
  ...block(
    "arcee-ai",
    "arcee-free",
    ["arcee-ai/trinity-large-preview:free"],
    4_800_000,
    "paid-only",
    "public-page https://docs.arcee.ai/get-started/pricing (2026-11-23) — paid prices only; no free, trial or credit"
  ),
  ...block(
    "huggingface",
    "huggingface",
    [
      "meta-llama/llama-3.1-8b-instruct",
      "meta-llama/llama-3.2-11b-instruct",
      "mistralai/mistral-7b-instruct",
      "google/gemma-2-9b-it",
      "Qwen/Qwen2.5-7B-Instruct",
      "deepseek-ai/DeepSeek-V3",
    ],
    200_000,
    "paid-only",
    'public-page https://huggingface.co/docs/inference-providers/pricing (2026-11-23) — "Free Users None - yes (credits purchase required)"'
  ),
  ...block(
    "huggingchat",
    "huggingchat",
    [
      "baidu/ERNIE-4.5-VL-424B-A47B-Base-PT",
      "CohereLabs/c4ai-command-r7b-12-2024",
      "CohereLabs/command-a-reasoning-08-2025",
      "CohereLabs/command-a-vision-07-2025",
      "deepseek-ai/DeepSeek-V4-Pro",
      "deepseek-ai/DeepSeek-V4-Flash",
      "google/gemma-4-31B-it",
      "google/gemma-4-26B-A4B-it",
      "inclusionAI/Ling-2.6-1T",
      "meta-llama/Llama-4-Scout-17B-16E-Instruct",
      "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8",
      "MiniMaxAI/MiniMax-M3",
      "moonshotai/Kimi-K2.7-Code",
      "moonshotai/Kimi-K2.6",
      "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4",
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "Qwen/Qwen3.5-122B-A10B",
      "Qwen/Qwen3.5-397B-A17B",
      "Qwen/Qwen3.6-27B",
      "Qwen/Qwen3.6-35B-A3B",
      "stepfun-ai/Step-3.7-Flash",
      "XiaomiMiMo/MiMo-V2.5-Pro",
      "zai-org/GLM-5.2",
    ],
    500_000,
    "paid-only",
    'public-page https://huggingface.co/docs/inference-providers/pricing (2026-11-23) — "Free Users None - yes (credits purchase required)"'
  ),
  ...block(
    "xkiro",
    "xkiro-free",
    [
      "minimax/minimax-m2.7:free",
      "minimax/minimax-m2.7-highspeed:free",
      "minimax/minimax-m2.5:free",
      "minimax/minimax-m3:free",
      "minimax/minimax-m2.1-highspeed:free",
      "minimax/minimax-m2.5-highspeed:free",
      "minimax/minimax-m2.1:free",
      "minimax/minimax-m2:free",
      "deepseek/deepseek-v4-pro",
      "deepseek/deepseek-v3.2",
      "deepseek/deepseek-chat-v3.1",
      "sensenova/sensenova-6.7-flash-lite",
    ],
    150_000_000,
    "id-retired",
    XKIRO_RETIREMENT_EVIDENCE
  ),
  ...block(
    "xkiro",
    "xkiro-free",
    [
      "qwen/qwen3-vl-plus:free",
      "qwen/qwen3.5-flash:free",
      "qwen/qwen3.6-plus:free",
      "qwen/qwen3.5-397b-a17b:free",
      "qwen/qwen3.5-omni-flash:free",
      "qwen/qwen3.7-plus:free",
      "qwen/qwen3.6-max-preview:free",
      "qwen/qwen3.5-plus:free",
      "qwen/qwen3.5-omni-plus:free",
      "qwen/qwen3.8-max:free",
      "qwen/qwen3.7-max:free",
      "qwen/qwen3.6-27b:free",
      "qwen/qwen3.6-35b-a3b:free",
      "qwen/qwen3-max:free",
      "qwen/qwen3-coder-plus:free",
      "qwen/qwen-plus-2025-07-28:free",
      "qwen/qwen3-omni-flash:free",
    ],
    150_000_000,
    "id-retired",
    XKIRO_RETIREMENT_EVIDENCE,
    NOV_2026_REVIVAL
  ),
  ...block(
    "xkiro",
    "xkiro-free",
    ["deepseek/deepseek-v4-flash"],
    150_000_000,
    "paid-only",
    "api-public https://api.xkiro.com/v1/models (2026-11-23) — only the premium variant deepseek/deepseek-v4-flash-0731 is listed"
  ),
  ...[
    "mistralai/codestral-2508",
    "mistralai/devstral-medium",
    "mistralai/ministral-14b",
    "mistralai/ministral-3b",
    "mistralai/ministral-8b",
    "mistralai/mistral-large-2512",
    "mistralai/mistral-medium-3.5",
    "mistralai/mistral-small-2603",
  ].map((modelId): RetiredFreeRow => ({
    provider: "xkiro",
    modelId,
    poolKey: "xkiro-free",
    lastListedMonthlyTokens: 15_000_000,
    retiredAt: "2026-11-27",
    reason: "id-retired",
    evidence:
      "api-public https://api.xkiro.com/v1/models (2026-11-27) — the ID is absent from the public model list",
  })),
  ...block(
    "groq",
    null,
    ["qwen/qwen3.6-27b"],
    6_000_000,
    "id-retired",
    'public-page https://console.groq.com/docs/deprecations.md (2026-11-23) — "| qwen/qwen3.6-27b | 09/14/26 | qwen/qwen3.8-27b |"'
  ),
  ...block(
    "bazaarlink",
    "bazaarlink",
    [
      "claude-opus-4.7",
      "claude-sonnet-4.6",
      "claude-haiku-4.5",
      "gpt-5.5",
      "gpt-5.4",
      "gpt-5.4-mini",
      "gpt-5.4-nano",
      "grok-4.3",
      "grok-4.20",
      "gemini-3.1-pro-preview",
      "gemini-3-flash-preview",
      "gemini-3.1-flash-lite-preview",
      "gemma-4-31b-it",
      "gemma-4-26b-a4b-it",
      "deepseek-v3.2",
      "kimi-k2.6",
      "kimi-k2.5",
      "glm-5.1",
      "glm-5",
      "mimo-v2.5-pro",
      "mimo-v2.5",
      "minimax-m2.7",
      "minimax-m2.5",
      "llama-4-maverick",
      "llama-4-scout",
      "llama-3.3-70b-instruct",
      "qwen3.6-plus",
      "mistral-large-2512",
      "mistral-medium-3.1",
      "mistral-small-2603",
      "nemotron-3-super-120b-a12b",
    ],
    3_600_000,
    "id-retired",
    'public-page https://bazaarlink.ai/free (2026-11-23) — "Free Models Right Now 4"; the id is not on the free list'
  ),
  ...block(
    "api-airforce",
    "api-airforce",
    ["x-ai/grok-2-1212", "anthropic/claude-3.7-sonnet"],
    24_000_000,
    "id-retired",
    "api-public https://api.airforce/v1/models (2026-11-23) — grok-2-1212 and claude-3.7-sonnet are no longer listed"
  ),
  ...[
    "x-ai/grok-3",
    "qwen/qwen3-32b",
    "moonshot/kimi-k2.6",
    "google/gemini-2.5-flash",
    "deepseek/deepseek-v3",
  ].map((modelId): RetiredFreeRow => ({
    provider: "api-airforce",
    modelId,
    poolKey: "api-airforce",
    lastListedMonthlyTokens: 24_000_000,
    retiredAt: "2026-12-01",
    reason: "paid-only",
    evidence: "https://api.airforce/models/",
  })),
  ...block(
    "openrouter",
    "openrouter-free",
    ["auto"],
    1_200_000,
    "id-retired",
    'api-public https://openrouter.ai/api/v1/models (2026-11-23) — the id "auto" is not listed'
  ),
  ...block(
    "sambanova",
    "sambanova",
    ["DeepSeek-V3.2", "Meta-Llama-3.3-70B-Instruct", "DeepSeek-V3.1"],
    6_000_000,
    "id-retired",
    "public-page https://docs.sambanova.ai/docs/en/models/deprecations (2026-11-23) — DeepSeek-V3.1 and DeepSeek-V3.2 retired 11/3/2026, Meta-Llama-3.3-70B-Instruct 11/17/2026"
  ),

  ...retireUnmetered(
    "agy",
    "agy",
    [
      "gemini-3.8-flash-high",
      "gemini-3.8-flash-medium",
      "gemini-3.8-flash-low",
      "claude-opus-4-6-thinking",
      "claude-sonnet-4-6",
      "gpt-oss-120b-medium",
    ],
    "id-retired",
    "public-page https://antigravity.google/docs/models?app=antigravity (2026-12-02) — Gemini 3.8 Flash ❌ ❌ ❌ ✅; Claude 4.6 and GPT-OSS 120B are absent from the current reasoning table"
  ),
  ...retireUnmetered(
    "agy",
    "agy",
    ["gemini-pro-agent", "gemini-3.1-pro-low", "gemini-3.1-flash-lite"],
    "id-retired",
    'public-page https://antigravity.google/docs/models?app=antigravity (2026-12-05) — the "Free & Plus" selector lists Gemini 4 Hydrogen only; Gemini 3.1 Pro and Gemini 3.1 Flash Lite are absent from it and from the live agy model list',
    "2026-12-05"
  ),
  ...retireUnmetered(
    "baidu",
    "baidu",
    ["ernie-4.0-8k"],
    "paid-only",
    "public-page https://cloud.baidu.com/product/qianfan.html (2026-12-02) — 在线推理支持按量后付费、按量包、按 TPM"
  ),
  ...retireUnmetered(
    "blackbox",
    "blackbox",
    [
      "gpt-4o",
      "gemini-2.5-flash",
      "claude-sonnet-4",
      "deepseek-v3",
      "blackboxai",
      "blackboxai-pro",
    ],
    "ended",
    "public-page https://docs.blackbox.ai/enterprise/introduction (2026-12-02) — Each key is tied to the organisation and shares the organisation's credits."
  ),
  ...retireUnmetered(
    "friendliai",
    "friendliai",
    ["meta-llama-3.1-70b-instruct", "meta-llama-3.1-8b-instruct"],
    "paid-only",
    "public-page https://friendli.ai/docs/guides/suite/credits.md (2026-12-02) — Purchase credits ($10 minimum) to continue using the platform."
  ),
  ...retireUnmetered(
    "inference-net",
    "inference-net",
    ["meta-llama/Llama-3.3-70B-Instruct", "deepseek-ai/DeepSeek-R1", "Qwen/Qwen2.5-72B-Instruct"],
    "no-models",
    "api-public https://api.inference.net/v1/models (2026-12-02) — 72 models; the three former IDs are absent and all returned prompt and completion prices are positive"
  ),
  ...retireUnmetered(
    "kilo-gateway",
    "kilo-gateway-free",
    [
      "tencent/hy3:free",
      "stepfun/step-3.7-flash:free",
      "poolside/laguna-xs-2.1:free",
      "poolside/laguna-m.1:free",
      "cohere/north-mini-code:free",
      "nvidia/nemotron-3-super-120b-a12b:free",
      "nvidia/nemotron-3.5-content-safety:free",
      "kwaipilot/kat-coder-pro-v2.5:free",
    ],
    "id-retired",
    "api-public https://api.kilo.ai/api/gateway/models (2026-12-02) — 461 models; the eight former free IDs are absent from this response"
  ),
  ...retireUnmetered(
    "pollinations",
    "pollinations",
    [
      "openai",
      "openai-fast",
      "openai-large",
      "qwen-coder",
      "mistral",
      "gemini-flash-lite-3.1",
      "deepseek",
      "grok",
      "grok-large",
      "gemini-search",
      "perplexity-fast",
      "perplexity-reasoning",
      "kimi",
      "gemini-large",
      "nova-fast",
      "nova",
      "glm",
      "minimax",
      "mistral-large",
      "polly",
      "qwen-coder-large",
      "qwen-large",
      "qwen-vision",
      "qwen-safety",
    ],
    "ended",
    "public-page https://gen.pollinations.ai/docs (2026-12-02) — Use a secret key from enter.pollinations.ai for generation requests."
  ),
  ...retireUnmetered(
    "reka",
    "reka",
    ["reka-flash-3", "reka-edge-2603"],
    "paid-only",
    "public-page https://docs.reka.ai/resources/faqs (2026-12-02) — Add credits to your account before making requests."
  ),
  ...retireUnmetered(
    "agnes",
    "agnes-free",
    ["agnes-2.0-flash"],
    "id-retired",
    "public-page https://wiki.agnes-ai.com/en/docs/agnes-20-flash.md (2026-12-02) — Agnes 2.0 Flash (Deprecated)"
  ),
  ...retireUnmetered(
    "agnes",
    "agnes-free",
    ["agnes-2.5-flash"],
    "id-retired",
    "public-page https://wiki.agnes-ai.com/en/docs/pricing.md (2026-12-02) — Retires on November 30, 2026"
  ),
  ...retireUnmetered(
    "agnes",
    "agnes-free",
    ["agnes-3.0-flash"],
    "ended",
    "public-page https://wiki.agnes-ai.com/en/docs/pricing.md (2026-12-02) — apply only to model trials for default users"
  ),
  ...retireUnmetered(
    "agnes-cn",
    "agnes-cn-free",
    ["agnes-2.0-flash"],
    "id-retired",
    "public-page https://wiki.agnes-ai.cn/zh-Hans/docs/agnes-20-flash.md (2026-12-02) — Agnes 2.0 Flash（已废弃）"
  ),
  ...retireUnmetered(
    "agnes-cn",
    "agnes-cn-free",
    ["agnes-2.5-flash"],
    "id-retired",
    "public-page https://wiki.agnes-ai.cn/zh-Hans/docs/pricing.md (2026-12-02) — 计划于 2026-11-30 下线"
  ),
  ...retireUnmetered(
    "agnes-cn",
    "agnes-cn-free",
    ["agnes-3.0-flash"],
    "ended",
    "public-page https://wiki.agnes-ai.cn/zh-Hans/docs/pricing.md (2026-12-02) — 仅用于默认用户（`default`）试用模型"
  ),
  ...retireUnmetered(
    "aihorde",
    "aihorde-anon",
    [
      "aphrodite/TheDrummer/Cydonia-24B-v4.3",
      "aphrodite/TheDrummer/Skyfall-31B-v4.2",
      "google/gemma-4-31b",
    ],
    "id-retired",
    "api-public https://oai.aihorde.net/v1/models (2026-12-02) — The public worker feed no longer lists the three previous model IDs"
  ),
  ...retireUnmetered(
    "cerebras",
    "cerebras",
    ["zai-glm-4.7"],
    "id-retired",
    "public-page https://inference-docs.cerebras.ai/support/deprecation (2026-12-04) — Deprecated zai-glm-4.7",
    "2026-12-04"
  ),
  ...retireUnmetered(
    "iflytek",
    "iflytek",
    ["generalv3.5"],
    "id-retired",
    "public-page https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html (2026-12-04) — Max was retired and upgraded to Ultra; lite is the free model ID",
    "2026-12-04"
  ),
  ...retireUnmetered(
    "nvidia",
    "nvidia",
    ["google/gemma-4-31b-it", "openai/gpt-oss-20b"],
    "id-retired",
    "api-public https://integrate.api.nvidia.com/v1/models (2026-12-04) — Neither model ID appears in the public hosted-model feed",
    "2026-12-04"
  ),
  ...retireUnmetered(
    "publicai",
    "publicai",
    ["allenai/Olmo-3-32B-Think"],
    "id-retired",
    "public-page https://platform.publicai.co/models (2026-12-04) — The model ID is absent from the gateway catalog",
    "2026-12-04"
  ),
  ...retireUnmetered(
    "ovhcloud",
    "ovhcloud-anon",
    [
      "gpt-oss-120b",
      "gpt-oss-20b",
      "Qwen3.6-27B",
      "Mistral-Small-3.2-24B-Instruct-2506",
      "Qwen2.5-VL-72B-Instruct",
    ],
    "ended",
    "api-public https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions (2026-12-10) — Anonymous POST returned x-ratelimit-limit-year: 1 for Qwen3.6-27B and 429 with retry-after: 1819893 for the exhausted gpt-oss-20b. Anonymous access is capped at one request per model, IP and year.",
    "2026-12-10"
  ),
  ...retireUnmetered(
    "aihorde",
    "aihorde-anon",
    ["Qwen/Qwen3.8-Flash-Next"],
    "no-models",
    "api-public https://aihorde.net/api/v2/status/models?type=text (2026-12-10) — The worker feed does not list this model.",
    "2026-12-10"
  ),
];
