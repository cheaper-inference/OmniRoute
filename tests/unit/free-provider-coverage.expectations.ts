import type { FreeQuotaUnit } from "@omniroute/open-sse/config/freeModelCatalog.ts";

import type { ProviderExpectation, WaveRowExpectation } from "./_helpers/freeProviderWave.ts";

function daily(
  monthlyTokens: number,
  unit: FreeQuotaUnit,
  poolKey: string,
  models: string[],
  tos: WaveRowExpectation["tos"] | ((modelId: string) => WaveRowExpectation["tos"]),
  freeNote: RegExp,
  options: {
    trains?: string[];
    boost?: number;
    gates?: WaveRowExpectation["gates"];
    trainsOnPrompts?: boolean;
    hardStopGuaranteed?: boolean;
    lastWave?: string;
  } = {}
): ProviderExpectation {
  return {
    live: models.map((modelId) => ({
      modelId,
      monthlyTokens,
      creditTokens: 0,
      freeType: "recurring-daily",
      poolKey,
      tos: typeof tos === "function" ? tos(modelId) : tos,
      gates: options.gates,
      trainsOnPrompts: options.trains?.includes(modelId) ? true : options.trainsOnPrompts,
      hardStopGuaranteed: options.hardStopGuaranteed,
    })),
    unit,
    hasFree: true,
    freeNote,
    contribution: {
      real: options.gates ? 0 : monthlyTokens,
      firstMonth: options.gates ? 0 : monthlyTokens,
      gated: options.gates ? monthlyTokens : 0,
      socialGated: 0,
      boost: options.boost ?? 0,
      rowSumLive: unit === "tokens" ? monthlyTokens * models.length : 0,
      publishedPools: options.gates ? 0 : 1,
    },
    lastWave: options.lastWave ?? "E1a",
  };
}

function signup(
  poolKey: string,
  modelIds: string[],
  tos: WaveRowExpectation["tos"],
  creditTokens: number,
  gates: WaveRowExpectation["gates"]
): WaveRowExpectation[] {
  return modelIds.map((modelId) => ({
    modelId,
    monthlyTokens: 0,
    creditTokens,
    freeType: "one-time-initial",
    poolKey,
    tos,
    gates,
  }));
}

function e2(
  expectation: Omit<ProviderExpectation, "contribution" | "lastWave">
): ProviderExpectation {
  return {
    ...expectation,
    contribution: {
      real: 0,
      firstMonth: 0,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 0,
      publishedPools: 0,
    },
    lastWave: "E2",
  };
}

const requestyTraining = [
  "nvidia/nemotron-3.5-lightning-30b-a3b",
  "nvidia/muse-glimmer-30b",
  "nvidia/nemotron-3-ultra-550b-a55b",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
];

const requesty = daily(
  4_800_000,
  "requests",
  "requesty-free",
  [...requestyTraining, "google/gemma-4-31b-it"],
  (modelId) => (modelId.startsWith("nvidia/") ? "caution" : "ok"),
  /200 requests a day.*new organizations/i,
  { trains: requestyTraining }
);

const airforcePaidIds = [
  "x-ai/grok-3",
  "qwen/qwen3-32b",
  "moonshot/kimi-k2.6",
  "google/gemini-2.5-flash",
  "deepseek/deepseek-v3",
];

function w05(
  retiredGroups: ReadonlyArray<
    [string[], NonNullable<ProviderExpectation["retired"]>[number]["reason"]]
  >,
  options: Partial<Pick<ProviderExpectation, "live" | "hasFree" | "freeNote" | "absent">> = {}
): ProviderExpectation {
  const retired = retiredGroups.flatMap(([ids, reason]) =>
    ids.map((modelId) => ({ modelId, lastListedMonthlyTokens: 0, reason }))
  );
  return {
    ...e2({
      live: [],
      hasFree: false,
      discontinued: retired.map((row) => row.modelId),
      retired,
      ...options,
    }),
    lastWave: "W05",
  };
}

const lucidity = daily(
  1_920_000,
  "requests",
  "lucidity-daily-free",
  [
    "baidu/ernie-5.5-flash-preview:free",
    "google/gemma-4-26b-a4b-it:free",
    "liquid/lfm-3-1.7b:free",
    "nvidia/nemotron-3-ultra-550b-a55b:free",
    "nvidia/nemotron-3.5-lightning:free",
    "nvidia/nemotron-3.5-super-vl:free",
    "particle-ai/particle-1:free",
  ],
  "caution",
  /80 requests per day.*Synth has no daily cap.*training by default/i,
  { trainsOnPrompts: true, lastWave: "C1" }
);

function e4a(
  models: string[],
  poolKey: string,
  tos: WaveRowExpectation["tos"],
  freeNote: RegExp
): ProviderExpectation {
  return {
    ...e2({
      live: models.map((modelId) => ({
        modelId,
        monthlyTokens: 0,
        freeType: "recurring-uncapped",
        poolKey,
        tos,
      })),
      hasFree: models.length > 0,
      freeNote,
    }),
    lastWave: "E4a",
  };
}

function e4b(live: WaveRowExpectation[], freeNote: RegExp, signupTokens = 0): ProviderExpectation {
  const expectation = e2({
    live,
    hasFree: live.length > 0,
    freeNote,
    ...(signupTokens > 0 ? { unit: "tokens" } : {}),
  });
  return {
    ...expectation,
    contribution: { ...expectation.contribution, firstMonth: signupTokens },
    lastWave: "E4b",
  };
}

function uncapped(
  modelIds: string[],
  poolKey: string,
  tos: WaveRowExpectation["tos"],
  trainsOnPrompts?: true
): WaveRowExpectation[] {
  return modelIds.map((modelId) => ({
    modelId,
    monthlyTokens: 0,
    freeType: "recurring-uncapped",
    poolKey,
    tos,
    trainsOnPrompts,
  }));
}

function e5(
  expectation: Omit<ProviderExpectation, "contribution" | "lastWave">,
  contribution: Partial<ProviderExpectation["contribution"]> = {}
): ProviderExpectation {
  const defaults = e2(expectation);
  return {
    ...defaults,
    contribution: { ...defaults.contribution, ...contribution },
    lastWave: "E5",
  };
}

export const PROVIDER_EXPECTATIONS: Record<string, ProviderExpectation> = {
  scaledown: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote:
        /^Free starter tokens with no credit card\. Summarization and extraction task models\.$/,
    }),
    lastWave: "W20c",
  },
  "ant-ling": e5({ live: [], hasFree: true, freeNote: /¥10.*month.*Alipay/i }),
  alibaba: e5({
    live: signup("alibaba", ["qwen3.8-max", "qwen3.7-plus"], "caution", 1_000_000, [
      "card",
      "region",
      "new-accounts-only",
      "phone",
    ]).map((row) => ({ ...row, poolKey: null })),
    unit: "tokens",
    hasFree: true,
    freeNote: /Singapore.*1 million.*90 days/i,
  }),
  "alibaba-cn": e5({
    live: signup(
      "alibaba-cn",
      ["qwen3.8-max", "qwen3.7-plus", "kimi-k2.7-code"],
      "caution",
      1_000_000,
      ["kyc", "region", "new-accounts-only"]
    ).map((row) => ({ ...row, poolKey: null })),
    unit: "tokens",
    hasFree: true,
    freeNote: /Beijing.*1 million.*90 days/i,
  }),
  "qwen-cloud": e5({
    live: [],
    hasFree: true,
    freeNote: /Singapore.*1 million.*90 days.*payment/i,
  }),
  qiniu: e5({ live: [], hasFree: undefined, freeNote: /launch.*3 million.*billable/i }),
  baichuan: e5({
    live: [],
    discontinued: ["Baichuan4"],
    retired: [{ modelId: "Baichuan4", lastListedMonthlyTokens: 0, reason: "paid-only" }],
    hasFree: false,
    freeNote: /pay-as-you-go.*Baichuan4/i,
  }),
  orcarouter: e5({ live: [], hasFree: undefined, freeNote: /rotating.*voucher/i }),
  paraloncloud: e5({ live: [], hasFree: true, freeNote: /250,000.*5 images.*no card/i }),
  logfare: e5(
    {
      live: [
        "logfare/auto",
        "deepseek-v4.1-flash",
        "deepseek-v4.1-flash-1017",
        "stealth/psychotic-killer",
      ].map((modelId) => ({
        modelId,
        freeType: "recurring-daily",
        monthlyTokens: 60_000_000,
        poolKey: "logfare-regular",
        tos: "caution",
        gates: ["discord"],
      })),
      unit: "requests",
      hasFree: true,
      freeNote: /Discord.*no card.*2,500 requests\/day.*500\/hour.*20\/minute/i,
    },
    { socialGated: 60_000_000 }
  ),
  gigachat: e5(
    {
      live: [
        {
          modelId: "GigaChat-2-Pro",
          freeType: "recurring-monthly",
          monthlyTokens: 3_333_333,
          poolKey: "gigachat-pro",
          tos: "caution",
          gates: ["phone", "region"],
        },
        {
          modelId: "GigaChat-2-Max",
          freeType: "recurring-monthly",
          monthlyTokens: 2_083_333,
          poolKey: "gigachat-max",
          tos: "caution",
          gates: ["phone", "region"],
        },
      ],
      unit: "tokens",
      hasFree: true,
      freeNote: /365 million.*12 months.*non-commercial/i,
    },
    { gated: 5_416_666, rowSumLive: 5_416_666 }
  ),
  watsonx: e5({ live: [], hasFree: undefined, freeNote: /300,000.*\/ml\/gateway\/v1/i }),
  bigmodel: e5({
    live: uncapped(
      [
        "glm-4.7-flash",
        "glm-4-flash-250414",
        "glm-z1-flash",
        "glm-4.6v-flash",
        "glm-4v-flash",
        "glm-4.1v-thinking-flash",
      ],
      "bigmodel-flash-free",
      "caution"
    ).map((row) => ({ ...row, gates: ["phone"] })),
    absent: ["glm-5.3-flash", "glm-4.7-flashx", "glm-4.5-flash"],
    hasFree: true,
    freeNote: /standard API.*phone/i,
  }),
  glm: e5({
    live: [],
    discontinued: ["glm-4.7-flash", "glm-4.5-flash"],
    retired: [
      { modelId: "glm-4.7-flash", lastListedMonthlyTokens: 0, reason: "unverifiable" },
      { modelId: "glm-4.5-flash", lastListedMonthlyTokens: 0, reason: "unverifiable" },
    ],
    hasFree: false,
    freeNote: /Coding Plan.*standard Z\.AI API/i,
  }),
  inception: e5({ live: [], hasFree: false, freeNote: /December 28, 2026/i }),
  "nous-research": e4b([], /zero-priced models.*without a payment method/i),
  opper: e4b(
    uncapped(
      [
        "gemini/gemma-4-26b-moe",
        "gemini/gemma-4-31b",
        "poolside/laguna-s-2.1",
        "poolside/laguna-xs-2.1",
      ],
      "opper-free",
      "ok"
    ),
    /free API models.*without a card/i
  ),
  tokenrouter: e4b([], /zero-priced models.*without a top-up/i),
  typhoon: e4b(
    uncapped(["typhoon-v2.5-30b-a3b-instruct"], "typhoon", "caution", true),
    /5 requests per second and 200 per minute.*improve the model/i
  ),
  dahl: e4b(
    signup(
      "dahl",
      ["MiniMaxAI/MiniMax-M2.7", "deepseek-ai/DeepSeek-V4-Flash-0731", "zai-org/GLM-5.3-Flash"],
      "caution",
      100_000_000,
      ["new-accounts-only"]
    ),
    /100 million signup tokens.*7 days/i,
    100_000_000
  ),
  gonkarouter: {
    ...e4b(
      signup(
        "gonkarouter-signup",
        ["zai-org/GLM-5.3-Flash", "deepseek-ai/DeepSeek-V4-Flash-0731", "MiniMaxAI/MiniMax-M2.7"],
        "caution",
        1_000_000,
        ["new-accounts-only"]
      ),
      /1 million tokens once.*no card required.*operator/i,
      1_000_000
    ),
    lastWave: "N3",
  },
  regolo: e4b(
    signup("regolo-trial", ["gpt-oss-120b"], "ok", 30_000_000, ["new-accounts-only"]),
    /1 million weighted tokens per day for 30 days.*no card/i,
    30_000_000
  ),
  maritalk: e4b([], /S5-free.*no longer listed/i),
  beatapi: e4b([], /limited-time promotion/i),
  anyapi: e4a(
    [
      "qwen/qwen3.8-27b:free",
      "inclusionai/ling-3.0-flash-fin:free",
      "inclusionai/ling-3.0-flash-sante:free",
    ],
    "anyapi-free",
    "caution",
    /no card required.*undisclosed inference providers/i
  ),
  auriko: { ...e2({ live: [], hasFree: false, freeNote: /prepaid credits/i }), lastWave: "E4a" },
  empiriolabs: e4a(
    ["glm-4-7-flash", "glm-4-5-flash", "glm-4-6v-flash"],
    "empiriolabs-free",
    "caution",
    /free base tokens.*web search costs/i
  ),
  hetzner: { ...e2({ live: [], hasFree: false, freeNote: /bills by token/i }), lastWave: "E4a" },
  internlm: { ...e2({ live: [], hasFree: false, freeNote: /2027-01-26/i }), lastWave: "E4a" },
  literouter: {
    ...e2({ live: [], hasFree: false, freeNote: /interactive personal use.*scripted pipelines/i }),
    lastWave: "E4a",
  },
  "llm-kiwi": e4a(["auto"], "llmkiwi-free", "caution", /free without a card.*legal operator/i),
  mixlayer: e4a(["qwen/qwen3.5-4b-free"], "mixlayer-free", "ok", /no prepaid credit/i),

  // https://meldport.com/free-models (2026-12-04)
  meldport: {
    live: [
      "deepseek-v4.1-flash-1017:free",
      "deepseek-v4.1-flash:free",
      "glm-5.3-flash:free",
      "gpt-5.6-luna:free",
      "gpt-6-luna:free",
      "mistral-medium-3.5:free",
    ].map((modelId) => ({
      modelId,
      monthlyTokens: 3_000_000,
      creditTokens: 0,
      freeType: "recurring-monthly",
      poolKey: "meldport-free",
      tos: "caution",
      hardStopGuaranteed: true,
    })),
    unit: "tokens",
    hasFree: true,
    freeNote: /3,000,000 tokens per month.*undisclosed upstreams/i,
    contribution: {
      real: 3_000_000,
      firstMonth: 3_000_000,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 18_000_000,
      publishedPools: 1,
    },
    lastWave: "C1",
  },
  // https://composite.lucidity.sh/docs/features.html and /v1/models (2026-12-04)
  lucidity: {
    ...lucidity,
    live: [
      ...lucidity.live,
      {
        modelId: "lucidityai/synth-2.5-flash",
        monthlyTokens: 0,
        creditTokens: 0,
        freeType: "recurring-uncapped",
        poolKey: "lucidity-synth",
        tos: "caution",
        trainsOnPrompts: true,
      },
    ],
    absent: ["z-ai/glm-5.3-flash:free", "lucidityai/synth-2.5-pro:free"],
  },
  // https://inferbase.ai/pricing and billing docs (2026-12-06)
  inferbase: daily(
    1_200_000,
    "requests",
    "inferbase",
    ["auto"],
    "caution",
    /50 managed requests.*\$0\.50.*per day.*\$2.*million output tokens.*10.*requests per minute.*402.*free_plan_limit.*email or Google.*no card/i,
    { lastWave: "W10" }
  ),
  // https://www.jamaibase.com/pricing (2026-12-06)
  jamaibase: {
    live: [
      {
        modelId: "ellm/meta-llama/Llama-3.1-8B-Instruct",
        freeType: "recurring-monthly",
        monthlyTokens: 3_000_000,
        poolKey: "jamai-ellm",
        tos: "ambiguous",
      },
    ],
    unit: "tokens",
    hasFree: true,
    freeNote: /3,000,000 input and output tokens per month shared across ELLM-hosted chat models/i,
    contribution: {
      real: 3_000_000,
      firstMonth: 3_000_000,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 3_000_000,
      publishedPools: 1,
    },
    lastWave: "W11",
  },
  cherryin: {
    ...e2({ live: [], hasFree: false, freeNote: /paying users after their first payment/i }),
    lastWave: "C1",
  },
  neosantara: {
    ...e2({ live: [], hasFree: false, freeNote: /prohibit automated access/i }),
    lastWave: "C1",
  },
  "amazon-nova": {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /free developer access.*unsuitable for production/i,
    }),
    lastWave: "C1",
  },
  // https://github.com/bilibili/Index-Translate#option-1-free-online-api-zero-gpu-setup (2026-12-07)
  "bilibili-index-translate": {
    ...e2({ live: [], hasFree: true, freeNote: /no API key.*no usage cap/i }),
    lastWave: "N5",
  },
  // https://docs.hanzo.ai/docs/agents/ (2026-12-07)
  hanzo: {
    ...daily(
      1_200_000,
      "requests",
      "hanzo-free",
      ["enso-auto"],
      "caution",
      /50 chat requests a day through enso-auto.*one account per person/i,
      { lastWave: "N5" }
    ),
    absent: ["zen-free", "enso-free"],
  },
  unisound: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /2,500 points a week.*manual claim.*SMS and real-name verification/i,
    }),
    lastWave: "N5",
  },
  "infini-ai": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /charges for chat API usage.*embedding and reranking APIs are temporarily free/i,
    }),
    lastWave: "N5",
  },
  router9: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote:
        /10,000 credits a month.*five requests per four hours.*approve new accounts.*unconfirmed/i,
    }),
    lastWave: "N5",
  },
  shengsuanyun: {
    ...e2({ live: [], hasFree: false, freeNote: /available account balance/i }),
    lastWave: "C1",
  },
  "nabh-cloud": {
    ...e2({
      live: [
        {
          modelId: "gpt-oss-20b",
          monthlyTokens: 0,
          freeType: "recurring-daily",
          poolKey: "nabh-cloud-free",
          tos: "caution",
        },
      ],
      hasFree: true,
      freeNote:
        /50 free credits at signup.*50 more each month.*500 requests per day.*5 requests per minute.*no card/i,
    }),
    lastWave: "C2",
  },
  libertai: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prepaid credits.*prohibit relay without prior written consent/i,
    }),
    lastWave: "C2",
  },
  apertis: {
    ...e2({ live: [], hasFree: false, freeNote: /paid plans.*plan or pay-as-you-go balance/i }),
    lastWave: "C2",
  },
  modelverse: {
    ...e2({ live: [], hasFree: false, freeNote: /no free text quota.*5 free images per model/i }),
    lastWave: "C2",
  },
  kymaapi: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote:
        /\$0\.50 one-time free credit after email verification.*eligible free-tier models.*no card/i,
    }),
    lastWave: "C2",
  },
  "atria-asi": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /monthly free token allowance.*test period.*amount was not published/i,
    }),
    lastWave: "C2",
  },
  compactif: {
    ...e2({ live: [], hasFree: false, freeNote: /\$10 bonus after their first \$10 top-up/i }),
    lastWave: "C4",
  },
  helicone: {
    ...e2({ live: [], hasFree: false, freeNote: /sign-ups are closed.*Existing keys still work/i }),
    lastWave: "C4",
  },
  therouter: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /waives the routing fee.*\$1,000 a month of BYOK spend/i,
    }),
    lastWave: "C4",
  },
  hostinger: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /250 to 1,000 Hostinger Credits.*Trial credits cannot be spent/i,
    }),
    lastWave: "C4",
  },
  inferenceapis: {
    ...e2({ live: [], hasFree: false, freeNote: /prepaid credits.*no free usage is published/i }),
    lastWave: "C4",
  },
  parasail: {
    ...e2({ live: [], hasFree: false, freeNote: /prepay \$25 by card.*Approved AI startups/i }),
    lastWave: "C4",
  },
  prisminference: {
    ...e2({ live: [], hasFree: false, freeNote: /billed per token.*no free usage is published/i }),
    lastWave: "C4",
  },
  openinfer: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /free private beta by invitation, with no published cap/i,
    }),
    lastWave: "C4",
  },
  scx: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /Billed per token by model and volume.*no free usage is published/i,
    }),
    lastWave: "C4",
  },
  getnadir: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /first 50 routing requests each month.*\$0\.002 per request/i,
    }),
    lastWave: "C5",
  },
  "vispark-in": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prices at GET \/v1\/models.*no free API usage is published/i,
    }),
    lastWave: "C5",
  },
  zerogpu: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prepaid balance.*no free API usage is published/i,
    }),
    lastWave: "C5",
  },
  darkbloom: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /\$0\.50 minimum deposit.*no free hosted usage is published/i,
    }),
    lastWave: "C5",
  },
  clfaigateway: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prepaid and billed per token.*no free usage is published/i,
    }),
    lastWave: "C5",
  },
  pipellm: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prepaid balance.*no free Relay allowance is published/i,
    }),
    lastWave: "C6",
  },
  matrixorigin: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /1,000 Credits.*identity verification.*no expiry is published/i,
    }),
    lastWave: "C6",
  },
  jiekou: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prepaid balance.*welcome coupon requires a first top-up/i,
    }),
    lastWave: "C6",
  },
  tokenfactory: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /billed in CNY per model.*no free allowance is published/i,
    }),
    lastWave: "C6",
  },
  tokenplus: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /¥0 for a limited time.*30% bonus credit until 2026-12-31/i,
    }),
    lastWave: "C6",
  },
  tokenflux: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prepaid credits and 30-day plans.*no free allowance is published/i,
    }),
    lastWave: "C6",
  },
  merkium: {
    ...e2({
      live: uncapped(
        [
          "ganymede-1.1",
          "pluto-1.2-flash",
          "pluto-1.2-pro",
          "ceres-1.0",
          "ceres-1.0-pro",
          "pluto-1.1-flash",
          "pluto-1.1-pro",
        ],
        "merkium",
        "ok"
      ),
      hasFree: true,
      freeNote: /30 requests per minute.*no daily cap is published.*without a registered company/i,
    }),
    lastWave: "N4",
  },
  "gonka-broker": {
    ...e5(
      {
        live: [
          "MiniMaxAI/MiniMax-M2.7",
          "deepseek-ai/DeepSeek-V4-Flash-0731",
          "zai-org/GLM-5.3-Flash",
        ].map((modelId) => ({
          modelId,
          monthlyTokens: 1_000_000,
          creditTokens: 0,
          freeType: "recurring-monthly",
          poolKey: "gonka-broker-free",
          tos: "ok",
          gates: ["phone"],
        })),
        unit: "tokens",
        hasFree: true,
        freeNote: /mobile number by SMS.*at least 1M tokens a month.*no card/i,
      },
      { socialGated: 1_000_000, rowSumLive: 3_000_000 }
    ),
    lastWave: "N4",
  },
  moark: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /purchased packages.*100 calls a day.*real-name verification/i,
    }),
    lastWave: "N4",
  },
  munito: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /verified phone number.*spare capacity.*does not count/i,
    }),
    lastWave: "N4",
  },
  "experiential-labs": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /\$1 card verification.*1M tokens a day.*training or licensing/i,
    }),
    lastWave: "N4",
  },
  synap: daily(
    1_500_000,
    "tokens",
    "synap-free",
    ["qwen3-coder-30b"],
    "caution",
    /50,000 tokens and 10 requests per day from day 8/i,
    { lastWave: "N2" }
  ),
  "bee-heossi": {
    live: [
      {
        modelId: "bee-cell",
        freeType: "recurring-monthly",
        monthlyTokens: 2_000_000,
        poolKey: "bee-free",
        tos: "caution",
        trainsOnPrompts: true,
      },
    ],
    unit: "tokens",
    hasFree: true,
    freeNote: /5-hour.*2,000,000-token monthly ceiling/i,
    contribution: {
      real: 2_000_000,
      firstMonth: 2_000_000,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 2_000_000,
      publishedPools: 1,
    },
    lastWave: "N2",
  },
  miapi: {
    live: [
      {
        modelId: "miapi-grounded",
        freeType: "recurring-monthly",
        monthlyTokens: 80_000,
        poolKey: "miapi-free",
        tos: "caution",
      },
    ],
    unit: "requests",
    hasFree: true,
    freeNote: /100 queries per month/i,
    contribution: {
      real: 80_000,
      firstMonth: 80_000,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 0,
      publishedPools: 1,
    },
    lastWave: "N2",
  },
  simplellm: {
    ...e2({ live: [], hasFree: false, freeNote: /ended on December 1, 2026/i }),
    lastWave: "N2",
  },
  aihubmix: {
    ...e2({
      live: uncapped(["coding-kimi-k3-free"], "aihubmix-free", "caution"),
      hasFree: true,
      freeNote: /10 trial calls.*\$1.*100 requests and 1,000,000 tokens per day/i,
    }),
    lastWave: "N2",
  },
  infron: {
    ...e2({
      live: uncapped(["z-ai/glm-5.3:free"], "infron-free", "caution"),
      absent: ["qwen/qwen3.8-max-preview:free"],
      hasFree: true,
      freeNote: /\$5.*1,000 requests per day/i,
    }),
    lastWave: "N2",
  },
  zro: {
    ...e2({
      live: uncapped(["deepseek-v4.1-flash"], "zro-free", "ok"),
      hasFree: true,
      freeNote: /free daily.*may retain request content and logs/i,
    }),
    lastWave: "N2",
  },
  wallaby: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /\$0\.50.*once.*no card.*no expiration.*some models/i,
    }),
    lastWave: "N3",
  },
  impossibl: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /\$0\.05.*claiming.*\$1 once per person.*adjusted or expire/i,
    }),
    lastWave: "N3",
  },
  vectoree: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /\$5.*CLI.*link a project.*internal business or development/i,
    }),
    lastWave: "N3",
  },
  routerplex: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /verified.*\$1 once.*does not expire.*operator.*reselling raw API access/i,
    }),
    lastWave: "N3",
  },
  standardcompute: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /eligible new accounts.*\$0\.25.*one-time.*after activation.*no card/i,
    }),
    lastWave: "N3",
  },
  "hpc-ai": {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /new users.*trial credit.*\$2 at launch.*current amount.*expire or be revoked/i,
    }),
    lastWave: "N3",
  },
  "the-grid": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /charges per token.*signup bonus.*current value is unpublished/i,
    }),
    lastWave: "N3",
  },
  "reflection-ai": {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /Beam is free during the beta.*daily usage limits.*change or end/i,
    }),
    lastWave: "N3",
  },
  cometapi: {
    ...e2({
      live: [],
      hasFree: true,
      freeNote: /^Trial credit on first signup, no card; amount not published\.$/,
    }),
    lastWave: "C3",
  },
  "edenai-run": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /\$5 and \$10.*current pricing lists none/i,
    }),
    lastWave: "C3",
  },
  crusoecloud: {
    ...e2({ live: [], hasFree: true, freeNote: /\$5.*free credits.*no payment method/i }),
    lastWave: "C3",
  },
  "gmi-serving": {
    ...e2({ live: [], hasFree: false, freeNote: /credits only through.*selective SCALE/i }),
    lastWave: "C3",
  },
  aiand: {
    ...e2({ live: [], hasFree: false, freeNote: /credits only through.*selective startup/i }),
    lastWave: "C3",
  },
  coralbricks: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /credits only confirmed through.*selective startup/i,
    }),
    lastWave: "C3",
  },
  cortecs: {
    ...e2({ live: [], hasFree: false, freeNote: /pay-as-you-go.*no free credit/i }),
    lastWave: "C3",
  },
  tensormesh: {
    ...e2({ live: [], hasFree: false, freeNote: /no general free credit confirmed/i }),
    lastWave: "C3",
  },
  runanywhere: {
    ...e2({ live: [], hasFree: true, freeNote: /\$5.*first sign-in/i }),
    lastWave: "C3",
  },
  crazyrouter: {
    ...e2({
      live: signup("crazyrouter-signup", ["gpt-4o-mini"], "caution", 0, ["new-accounts-only"]),
      unit: "credits",
      hasFree: true,
      freeNote: /one-time US\$0\.20 signup credit/,
    }),
    lastWave: "Radar v2 09 W01",
  },
  dreamprompting: daily(
    15_000_000,
    "tokens",
    "dreamprompting-free",
    ["auto"],
    "caution",
    /5,000 requests and 500,000 input and output tokens combined.*No credit card/,
    { lastWave: "Radar v2 09 W01" }
  ),
  rewind: daily(
    150_000,
    "tokens",
    "rewind-free",
    ["qwen/qwen3.5-9b"],
    "caution",
    /5,000 tokens daily at 00:00 UTC and a one-time 10,000-token signup bonus/,
    { lastWave: "Radar v2 09 W01" }
  ),
  "siliconflow-cn": {
    ...e2({
      live: [
        {
          modelId: "Qwen/Qwen3.5-4B",
          freeType: "recurring-uncapped",
          monthlyTokens: 0,
          poolKey: "siliconflow-cn-free",
          tos: "caution",
          gates: ["kyc"],
        },
        ...signup("siliconflow-cn-signup", ["Qwen/Qwen3.5-9B"], "caution", 0, [
          "kyc",
          "new-accounts-only",
        ]),
      ],
      unit: "credits",
      hasFree: true,
      freeNote: /identity verification.*one-time ¥16 credit.*§2\.2\.3.*prohibits resale/,
    }),
    lastWave: "Radar v2 09 W01",
  },
  netwrck: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /inclusionai\/ling-3\.0-flash at US\$0 with no published quota.*§2\(b\)/,
    }),
    lastWave: "Radar v2 09 W01",
  },
  amux: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /amux-free.*deepseek\/deepseek-v4\.1-flash-free.*no published quota.*§6/,
    }),
    lastWave: "Radar v2 09 W01",
  },
  apimart: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /paid API.*§4.*without explicit authorization/,
    }),
    lastWave: "Radar v2 09 W01",
  },
  ifm: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /10,000,000 tokens per day per API key.*Pricing is not published/,
    }),
    lastWave: "Radar v2 09 W02",
  },
  ospreyai: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /follow the upstream providers’ terms and platform rules/,
    }),
    lastWave: "Radar v2 09 W02",
  },
  refuseless: {
    ...e2({
      live: [],
      hasFree: false,
    }),
    lastWave: "Radar v2 09 W02",
  },
  cubence: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prohibits resale or commercial redistribution of accounts and API keys/,
    }),
    lastWave: "Radar v2 09 W02",
  },
  fenno: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /resale only with express approval/,
    }),
    lastWave: "Radar v2 09 W02",
  },
  packycode: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /resale only with express approval from PackyMe/,
    }),
    lastWave: "Radar v2 09 W02",
  },
  "closeai-proxy": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /forwarding requests through paid official accounts/,
    }),
    lastWave: "Radar v2 09 W02",
  },
  dmxapi: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /model accounts are shared among all users/,
    }),
    lastWave: "Radar v2 09 W02",
  },
  "88api": {
    ...e2({ live: [], hasFree: false, freeNote: /Resale requires a partner agreement/ }),
    lastWave: "Radar v2 09 W05",
  },
  aicodewith: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote:
        /forwards requests to upstream providers.*prohibit sharing API keys with unauthorized third parties/,
    }),
    lastWave: "Radar v2 09 W05",
  },
  aigocode: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prior written authorization to proxy or aggregate/,
    }),
    lastWave: "Radar v2 09 W05",
  },
  aigc2d: {
    ...e2({ live: [], hasFree: false, freeNote: /documentation limits API use to prototyping/ }),
    lastWave: "Radar v2 09 W05",
  },
  "aicoming-top": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /reseller sites with configurable markups.*public terms could not be verified/,
    }),
    lastWave: "Radar v2 09 W05",
  },
  alltokens: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /routing across multiple upstream accounts.*Public terms could not be verified/,
    }),
    lastWave: "Radar v2 09 W05",
  },
  teamorouter: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prior written consent for resale.*"Free".*billed/,
    }),
    lastWave: "Radar v2 09 W03",
  },
  "uncensored-chat": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /only on paid plans.*Resale requires express written permission/,
    }),
    lastWave: "Radar v2 09 W03",
  },
  "lightning-ai": {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /5 signup credits.*compute, storage, and tokens/,
    }),
    lastWave: "Radar v2 09 W03",
  },
  apito: {
    ...e2({
      live: [],
      hasFree: false,
      freeNote: /prohibit packaging.*external API relay.*promotional credit only/,
    }),
    lastWave: "Radar v2 09 W04",
  },
  iflytek: {
    ...w05([[["generalv3.5"], "id-retired"]], {
      live: [
        {
          modelId: "lite",
          freeType: "recurring-uncapped",
          monthlyTokens: 0,
          poolKey: "iflytek",
          tos: "avoid",
        },
      ],
      hasFree: true,
      freeNote: /Spark Lite.*APIPassword/,
    }),
    lastWave: "W05b",
  },
  sparkdesk: {
    ...e2({
      live: [
        {
          modelId: "lite",
          freeType: "recurring-uncapped",
          monthlyTokens: 0,
          poolKey: "sparkdesk",
          tos: "caution",
        },
      ],
      hasFree: true,
      freeNote: /APIPassword.*phone verification/,
    }),
    lastWave: "W05b",
  },
  liquid: {
    ...e2({ live: [], hasFree: true, absent: ["liquid-lfm-40b"], freeNote: /limited-time \$2/i }),
    lastWave: "W05b",
  },
  nlpcloud: {
    ...e2({
      live: [
        {
          modelId: "chatdolphin",
          freeType: "recurring-uncapped",
          monthlyTokens: 0,
          poolKey: "nlpcloud",
          tos: "avoid",
        },
      ],
      absent: ["llama-3-8b-instruct"],
      hasFree: true,
      freeNote: /waitlist.*\$15/,
    }),
    lastWave: "W05b",
  },
  nvidia: {
    ...w05([[["google/gemma-4-31b-it", "openai/gpt-oss-20b"], "id-retired"]], {
      live: [
        "nvidia/nemotron-3.5-super-vl-120b-a12b",
        "poolside/laguna-xs-2.1",
        "nvidia/nemotron-3-ultra-550b-a55b",
        "nvidia/nemotron-3.5-lightning-30b-a3b",
        "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
        "moonshotai/kimi-k3.1-pro",
        "stepfun-ai/step-5-preview",
      ].map((modelId) => ({
        modelId,
        freeType: "recurring-uncapped",
        monthlyTokens: 0,
        poolKey: "nvidia",
        tos: "caution" as const,
        trainsOnPrompts: true,
      })),
      hasFree: true,
      freeNote: /Developer Program.*prototyping/,
    }),
    lastWave: "W05b",
  },
  // The Free key returned 402 paid_model_required for both advertised models on 2026-12-03.
  "api-airforce": {
    live: [],
    hasFree: false,
    freeNote: /Free plan is still advertised.*402 paid_model_required.*Free key.*2026-12-03/,
    absent: ["kimi-k2.7-code", "mistral-large-4"],
    discontinued: [...airforcePaidIds, "x-ai/grok-2-1212", "anthropic/claude-3.7-sonnet"],
    retired: airforcePaidIds.map((modelId) => ({
      modelId,
      lastListedMonthlyTokens: 24_000_000,
      reason: "paid-only",
    })),
    contribution: {
      real: 0,
      firstMonth: 0,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 0,
      publishedPools: 0,
    },
    lastWave: "W03c",
  },
  bluesminds: {
    live: [],
    hasFree: false,
    contribution: {
      real: 0,
      firstMonth: 0,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 0,
      publishedPools: 0,
    },
    lastWave: "W03c",
  },
  // https://developers.cloudflare.com/workers-ai/platform/pricing/ (2026-12-01).
  "cloudflare-ai": {
    live: [
      "@cf/zai-org/glm-4.7-flash",
      "@cf/mistral/mistral-7b-instruct-v0.2-lora",
      "@cf/qwen/qwen2.5-coder-32b-instruct",
      "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
      "@cf/google/gemma-4-26b-a4b-it",
      "@cf/mistralai/mistral-small-3.1-24b-instruct",
    ].map((modelId) => ({
      modelId,
      freeType: "recurring-daily",
      monthlyTokens: modelId === "@cf/zai-org/glm-4.7-flash" ? 22_700_000 : 0,
      poolKey: "cloudflare-ai",
      tos: "caution",
      hardStopGuaranteed:
        modelId === "@cf/mistralai/mistral-small-3.1-24b-instruct" ? true : undefined,
    })),
    discontinued: [
      "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b",
      "@cf/qwen/qwq-32b",
      "@cf/meta/llama-3.2-3b-instruct",
      "@cf/moonshotai/kimi-k2.6",
    ],
    unit: "neurons",
    hasFree: true,
    freeNote: /10K Neurons\/day/,
    contribution: {
      real: 22_700_000,
      firstMonth: 22_700_000,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 0,
      publishedPools: 1,
    },
    lastWave: "W03c",
  },
  // https://api.navy/#pricing, https://api.navy/docs/authentication and /v1/models (2026-12-01).
  navy: {
    live: [
      "shared-pool",
      "gemma-4-31b-it",
      "deepseek-v4-flash",
      "deepseek-chat",
      "mistral-small-latest",
    ].map((modelId) => ({
      modelId,
      freeType: "recurring-daily",
      monthlyTokens: modelId === "shared-pool" ? 4_500_000 : 0,
      poolKey: "navy-free",
      tos: "caution",
      gates: ["discord"],
    })),
    unit: "tokens",
    hasFree: true,
    freeNote: /150,000 shared tokens per day.*Discord/,
    contribution: {
      real: 0,
      firstMonth: 0,
      gated: 0,
      socialGated: 4_500_000,
      boost: 0,
      rowSumLive: 4_500_000,
      publishedPools: 0,
    },
    lastWave: "W03c",
  },
  // https://cheapllm.shop/terms (2026-11-27)
  "cheapllm-shop": {
    ...e2({ live: [], hasFree: false, freeNote: /bars sharing free access/i }),
    lastWave: "N1",
  },
  // https://gizmoplatforms.com/developers#billing (2026-11-27)
  gizmo: {
    ...e2({
      live: [
        "baidu/ernie-5.5-flash-preview:free",
        "liquid/lfm-3-1.7b:free",
        "nvidia/nemotron-3-ultra-550b-a55b:free",
        "nvidia/nemotron-3.5-lightning:free",
        "particle-ai/particle-1:free",
        "recursive/flint-v1.0:free",
      ].map((modelId) => ({
        modelId,
        monthlyTokens: 0,
        creditTokens: 0,
        freeType: "recurring-uncapped",
        poolKey: "gizmo-free",
        tos: "caution",
        gates: ["region"],
      })),
      hasFree: true,
      freeNote: /1,000.*per calendar month/i,
    }),
    lastWave: "N1",
  },
  // https://kiosapi.id/docs (2026-11-27)
  kiosapi: daily(
    1_200_000,
    "requests",
    "kiosapi-free",
    ["aisingapore/sea-lion-27b", "google/gemma-4-26b", "zai/glm-4.7-flash"],
    "caution",
    /50 requests a day.*verified email/i,
    { lastWave: "N1" }
  ),
  // https://plugsky.com/docs (2026-11-27)
  plugsky: daily(
    7_500_000,
    "tokens",
    "plugsky-free",
    ["plugsky-lite", "plugsky-micro"],
    "caution",
    /five-hour.*250,000 tokens a day/i,
    { hardStopGuaranteed: true, lastWave: "N1" }
  ),
  // https://septorlabs.com/pricing.md and https://septorlabs.com/models (2026-11-27)
  septor: daily(
    1_200_000,
    "requests",
    "septor-free",
    [
      "aya-expanse-32b-free",
      "aya-vision-32b-free",
      "codestral-2508-free",
      "command-a-free",
      "command-a-plus-free",
      "command-a-reasoning-free",
      "command-a-translate-free",
      "command-a-vision-free",
      "command-r-08-2024-free",
      "command-r-plus-08-2024-free",
      "command-r7b-12-2024-free",
      "deepseek-v4-flash-free",
      "deepseek-v4.1-flash-free",
      "dolphin-mistral-24b-venice-edition-free",
      "gemma-4-31b-it-free",
      "glm-5.3-flash-free",
      "gpt-oss-120b-free",
      "hermes-3-llama-3.1-405b-free",
      "kimi-k2.5-free",
      "laguna-s-2.1-free",
      "llama-3.2-1b-instruct-free",
      "mimo-v2.6-flash-free",
      "minimax-m2-free",
      "minimax-m2.5-free",
      "minimax-m3-free",
      "ministral-14b-2512-free",
      "ministral-3b-2512-free",
      "ministral-8b-2512-free",
      "mistral-large-2512-free",
      "mistral-medium-3-5-free",
      "mistral-small-2603-free",
      "north-mini-code-free",
      "north-small-translate-free",
      "qwen3-coder-free",
      "qwen3-next-80b-a3b-instruct-free",
      "qwen3.7-max-free",
      "qwen3.7-plus-free",
      "qwen3.8-27b-free",
      "qwen3.8-flash-free",
      "qwen3.8-max-free",
      "qwen3.8-omni-flash-free",
      "sensenova-6.8-flash-lite-free",
      "step-3.5-flash-free",
      "tiny-aya-earth-free",
      "tiny-aya-fire-free",
      "tiny-aya-global-free",
      "tiny-aya-water-free",
    ],
    "caution",
    /50 requests.*250,000 tokens.*independent upstreams/i,
    { boost: 4_800_000, lastWave: "N1" }
  ),
  // https://ai.byteplus.com/ark/region:ap-southeast-1/docs/free-inference-quota (2026-12-07)
  byteplus: {
    live: signup(
      "byteplus",
      [
        "dola-seed-2-1-turbo-260628",
        "seed-2-0-lite-260428",
        "seed-2-0-mini-260428",
        "seed-2-0-code-preview-260328",
        "seed-2-0-pro-260328",
        "deepseek-v4-1-flash-economy-261017",
        "deepseek-v4-1-flash-261017",
        "deepseek-v4-1-flash-260910",
        "deepseek-v4-pro-ga-260813",
        "deepseek-v4-flash-ga-260731",
        "deepseek-v4-flash-260425",
        "deepseek-v4-pro-260425",
        "glm-5-3-flash-260828",
        "glm-5-2-260617",
      ],
      "caution",
      500_000,
      ["kyc", "new-accounts-only"]
    ).map((row) => ({ ...row, poolKey: null })),
    unit: "tokens",
    hasFree: true,
    freeNote: /500,000 tokens per model.*identity verification.*Free Tokens Only/i,
    contribution: {
      real: 0,
      firstMonth: 0,
      gated: 0,
      socialGated: 0,
      boost: 0,
      rowSumLive: 0,
      publishedPools: 0,
    },
    lastWave: "E5",
  },
  // https://router.bynara.id/api/plans and https://router.bynara.id/docs (2026-11-27)
  nara: {
    live: [
      {
        modelId: "agnes-2.5-flash",
        freeType: "recurring-daily",
        monthlyTokens: 210_000_000,
        creditTokens: 0,
        poolKey: "nara-free",
        tos: "caution",
        gates: ["telegram"],
      },
    ],
    discontinued: [
      "agnes-2.0-flash",
      "laguna-s-2.1",
      "minimax-m3-free",
      "mistral-large",
      "mistral-medium-3-5",
      "qwen3.8-27b",
      "stepfun-3.7-flash",
    ],
    unit: "tokens",
    hasFree: true,
    freeNote: /7 million tokens a day.*Telegram/i,
    contribution: {
      real: 0,
      firstMonth: 0,
      gated: 0,
      socialGated: 210_000_000,
      boost: 0,
      rowSumLive: 210_000_000,
      publishedPools: 0,
    },
    lastWave: "E1c",
  },
  // https://openrouter.ai/api/v1/models and https://openrouter.ai/docs/api_reference/limits (2026-11-27)
  openrouter: {
    ...daily(
      1_200_000,
      "requests",
      "openrouter-free",
      [
        "baidu/ernie-5.5-flash-preview:free",
        "google/gemma-4-26b-a4b-it:free",
        "google/gemma-4-31b-it:free",
        "liquid/lfm-3-1.7b:free",
        "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
        "nvidia/nemotron-3-ultra-550b-a55b:free",
        "nvidia/nemotron-3.5-lightning:free",
        "nvidia/nemotron-3.5-super-vl:free",
        "particle-ai/particle-1:free",
        "recursive/flint-v1.0:free",
      ],
      "caution",
      /50 requests per day.*1,000/i,
      { boost: 24_000_000, lastWave: "E1c" }
    ),
    discontinued: ["auto", "liquid/lfm-2.5-2.6b:free", "stealth/ox-alpha"],
  },
  // https://api.xkiro.com/v1/models and https://xkiro.com/ (2026-11-27)
  xkiro: {
    ...daily(
      15_000_000,
      "tokens",
      "xkiro-free",
      [
        "cohere/aya-expanse-32b",
        "cohere/aya-vision-32b",
        "cohere/command-a",
        "cohere/command-a-plus",
        "cohere/command-a-reasoning",
        "cohere/command-a-translate",
        "cohere/command-a-vision",
        "cohere/command-r-08-2024",
        "cohere/command-r-plus-08-2024",
        "cohere/command-r7b-12-2024",
        "cohere/north-mini-code",
        "cohere/north-small-translate",
        "cohere/tiny-aya-earth",
        "cohere/tiny-aya-fire",
        "cohere/tiny-aya-global",
        "cohere/tiny-aya-water",
        "qwen/qwen-plus-2025-07-28:free",
        "qwen/qwen3-coder-plus:free",
        "qwen/qwen3-max:free",
        "qwen/qwen3-omni-flash:free",
        "qwen/qwen3-vl-plus:free",
        "qwen/qwen3.5-397b-a17b:free",
        "qwen/qwen3.5-flash:free",
        "qwen/qwen3.5-omni-flash:free",
        "qwen/qwen3.5-omni-plus:free",
        "qwen/qwen3.5-plus:free",
        "qwen/qwen3.6-27b:free",
        "qwen/qwen3.6-35b-a3b:free",
        "qwen/qwen3.6-max-preview:free",
        "qwen/qwen3.6-plus:free",
        "qwen/qwen3.7-flash:free",
        "qwen/qwen3.7-max:free",
        "qwen/qwen3.7-plus:free",
        "qwen/qwen3.8-max-preview:free",
        "qwen/qwen3.8-max:free",
        "qwen/qwen3.8-omni-flash:free",
        "sensenova/sensenova-6.8-flash-lite",
        "stealth/big-pickle",
      ],
      "caution",
      /500,000 tokens a day.*Telegram/i,
      { hardStopGuaranteed: true, lastWave: "E1c" }
    ),
    contribution: {
      real: 15_000_000,
      firstMonth: 15_000_000,
      gated: 0,
      socialGated: 15_000_000,
      boost: 0,
      // The 17 revived IDs carry their historical quotas in the retired reading.
      rowSumLive: 315_000_000,
      publishedPools: 1,
    },
    discontinued: [
      "deepseek/deepseek-chat-v3.1",
      "deepseek/deepseek-v3.2",
      "deepseek/deepseek-v4-flash",
      "deepseek/deepseek-v4-pro",
      "minimax/minimax-m2.1-highspeed:free",
      "minimax/minimax-m2.1:free",
      "minimax/minimax-m2.5-highspeed:free",
      "minimax/minimax-m2.5:free",
      "minimax/minimax-m2.7-highspeed:free",
      "minimax/minimax-m2.7:free",
      "minimax/minimax-m2:free",
      "minimax/minimax-m3:free",
      "mistralai/codestral-2508",
      "mistralai/devstral-medium",
      "mistralai/ministral-14b",
      "mistralai/ministral-3b",
      "mistralai/ministral-8b",
      "mistralai/mistral-large-2512",
      "mistralai/mistral-medium-3.5",
      "mistralai/mistral-small-2603",
      "sensenova/sensenova-6.7-flash-lite",
    ],
    retired: [
      "mistralai/codestral-2508",
      "mistralai/devstral-medium",
      "mistralai/ministral-14b",
      "mistralai/ministral-3b",
      "mistralai/ministral-8b",
      "mistralai/mistral-large-2512",
      "mistralai/mistral-medium-3.5",
      "mistralai/mistral-small-2603",
    ].map((modelId) => ({
      modelId,
      lastListedMonthlyTokens: 15_000_000,
      reason: "id-retired",
    })),
  },
  // https://zyloai.net/pricing and https://api.zyloai.net/v1/models (2026-11-27)
  "zylo-api": daily(
    6_000_000,
    "tokens",
    "zylo-basic",
    [
      "nemotron-3.5-lightning",
      "nemotron-3-omni",
      "laguna-xs-2.1",
      "nemotron-3.5-bolt",
      "nemotron-3.5-super-vl",
      "step-5-preview",
      "nemotron-3-ultra",
      "glm-5.3-flash",
      "minimax-m3.1-flash",
      "kimi-k3.1-pro",
    ],
    "caution",
    /200,000 tokens a day.*Basic and Mini/i
  ),
  // https://docs.requesty.ai/features/free-models.md and https://router.requesty.ai/v1/models (2026-11-27)
  requesty: {
    ...requesty,
    discontinued: [
      "openai/gpt-oss-120b",
      "mistral/leanstral-1-5",
      "nvidia/nemotron-3-nano-30b-a3b",
    ],
  },
  // https://docs.routeway.ai/getting-started/rate-limits.md and https://api.routeway.ai/v1/models (2026-11-27)
  routeway: {
    ...daily(
      4_800_000,
      "requests",
      "routeway-free",
      [
        "gemma-4-26b-a4b-it-chimerax:free",
        "gemma-4-26b-a4b-it-darksoul:free",
        "gemma-4-26b-a4b-it-luminous:free",
        "gemma-4-26b-a4b-it-moonlight:free",
        "gemma-4-26b-a4b-it-musica:free",
        "minimax-m3.1-flash:free",
        "gemma-4-26b-a4b-it-meromero:free",
      ],
      "caution",
      /200 requests a day.*testing/i
    ),
    discontinued: [
      "llama-3.3-70b-instruct:free",
      "nemotron-3-nano-30b-a3b:free",
      "nemotron-nano-9b-v2:free",
      "step-3.7-flash:free",
      "step-3.5-flash:free",
      "laguna-m.1:free",
      "laguna-xs.2:free",
      "llama-3.2-3b-instruct:free",
    ],
  },
  // https://twigpine.com/opengateway/docs (2026-11-27)
  gitlawb: daily(
    3_600_000,
    "requests",
    "twigpine-mimo-allowance",
    ["xiaomi/mimo-v2.6-pro"],
    "ok",
    /zero balance.*shared daily budget/i
  ),
  // https://onomeo.com/models and https://onomeo.com/api/info (2026-11-27), owner answer to Q22.
  onomeo: {
    ...daily(
      3_456_000,
      "requests",
      "onomeo",
      ["auto", "gemma-4-31b", "llama-4-scout", "mistral-small-3.1", "glm-4.7-flash", "glm-5.3"],
      "caution",
      /site-wide pool/i,
      { trains: ["glm-4.7-flash", "glm-5.3"] }
    ),
    absent: ["deepseek-v4.1-flash", "gpt-6-luna"],
    discontinued: [
      "deepseek-v4-flash",
      "glm-5.2",
      "gemini-3.1-flash-lite",
      "gpt-oss-20b",
      "muse-glimmer-30b",
      "glm-5.3-flash",
      "codestral-latest",
      "ministral-14b-latest",
      "hy4-preview",
      "glm-4.5-flash",
      "glm-4.6v-flash",
    ],
  },
  // https://docs.dgrid.ai/ai-gateway/free-models-router.md (2026-11-27), owner answer to Q4.
  dgrid: daily(
    2_400_000,
    "requests",
    "dgrid",
    ["dgridai/free"],
    "caution",
    /100 requests a day.*\$5.*1,000/i,
    { boost: 24_000_000 }
  ),
  // https://docs.naga.ac/build/rate-limits.md, https://api.naga.ac/v1/models and https://naga.ac/security (2026-11-27)
  "naga-ac": daily(
    2_400_000,
    "requests",
    "naga-free",
    [
      "inclusionai/ling-3.2-flash:free",
      "baidu/ernie-5.5-flash-preview:free",
      "liquid/lfm-3-1.7b:free",
      "particle-ai/particle-1:free",
      "recursive/flint-v1.0:free",
      "nvidia/nemotron-3.5-super-vl:free",
      "dots-studio/dots-3-note-preview:free",
      "nvidia/nemotron-3.5-lightning:free",
      "nvidia/nemotron-3-ultra-550b-a55b:free",
      "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "google/gemma-4-26b-a4b-it:free",
      "google/gemma-4-31b-it:free",
      "google/gemini-2.5-flash:free",
    ],
    "caution",
    /100 requests a day.*may retain/i
  ),
  // https://docs.meganova.ai/tiers/tier-1.md and https://api.meganova.ai/v1/models (2026-11-27)
  "meganova-ai": daily(
    1_200_000,
    "requests",
    "meganova-free",
    [
      "mistralai/Mistral-Small-3.2-24B-Instruct-2506",
      "meganova-ai/manta-mini-1.0",
      "meganova-ai/manta-flash-1.0",
      "Steelskull/L3.3-MS-Nevoria-70b",
      "Sao10K/L3-70B-Euryale-v2.1",
      "Sao10K/L3-8B-Stheno-v3.2",
      "BruhzWater/Sapphira-L3.3-70b-0.1",
      "FallenMerick/MN-Violet-Lotus-12B",
    ],
    "caution",
    /per-model quotas of 50 requests a day.*paid overage/i,
    { lastWave: "E1b" }
  ),
  // https://free.ai/api/ and https://api.free.ai/v1/models (2026-11-27)
  "free-ai": daily(
    800_000,
    "requests",
    "free-ai",
    [
      "qwen7b",
      "qwen-coder",
      "qwen3-coder",
      "deepseek-r1",
      "mistral",
      "qwen3-8b",
      "deepseek-r1-7b",
      "qwen-vl",
      "qwen25-vl",
      "moondream2",
    ],
    "ok",
    /30,000 tokens\/day.*1,000 API requests\/month/i,
    { trainsOnPrompts: false, lastWave: "E1b" }
  ),
  // https://www.aionlabs.ai/docs/rate-limits/ and https://api.aionlabs.ai/v1/models (2026-11-27)
  aion: {
    ...daily(
      600_000,
      "tokens",
      "aion-free",
      [
        "aion-labs/aion-2.0",
        "aion-labs/aion-3.0",
        "aion-labs/aion-3.0-mini",
        "aion-labs/aion-3.5",
        "aion-labs/aion-3.5-mini",
        "aion-labs/aion-rp-llama-3.1-8b",
      ],
      "ok",
      /20,000 tokens\/day.*payment card/i,
      { gates: ["card"], trainsOnPrompts: false, lastWave: "E1b" }
    ),
    discontinued: ["aion-labs/aion-2.5"],
  },
  // https://kenari.id/api/public/pricing and https://kenari.id/v1/models (2026-11-27)
  kenari: daily(
    1_200_000,
    "requests",
    "kenari-free",
    [
      "beam-1-0:free",
      "ernie-5-5-flash-preview:free",
      "flint-v1-0:free",
      "glm-4-6v-flash:free",
      "glm-4-7-flash:free",
      "hy4-flash:free",
      "laguna-xs-2-1:free",
      "lfm-3-1-7b:free",
      "longcat-2-5:free",
      "nemotron-3-5-lightning:free",
      "nemotron-3-5-super-vl:free",
      "nemotron-3-nano-omni-30b-a3b-reasoning:free",
      "nemotron-3-ultra-550b-a55b:free",
      "particle-1:free",
      "solar-mini4:free",
    ],
    "caution",
    /50 requests a day.*5 per minute.*third-party gateway/i,
    { hardStopGuaranteed: true, lastWave: "E1b" }
  ),

  // https://docs.bigmodel.cn/cn/coding-plan/overview.md (2026-11-27)
  "glm-cn": e5({
    live: [],
    discontinued: ["glm-4-flash", "glm-4.7-flash"],
    absent: ["glm-signup-bonus", "glm-4.5-flash"],
    hasFree: false,
    freeNote: /Coding Plan.*standard BigModel API.*glm-4-flash-250414/i,
  }),
  // https://docs.volcengine.com/docs/ark/free-inference-quota?lang=zh (2026-11-27)
  doubao: e2({
    live: signup(
      "doubao",
      ["doubao-seed-2-1-pro-260915", "doubao-seed-2-1-lite-260915", "doubao-seed-2-1-turbo-260628"],
      "ambiguous",
      0,
      ["region"]
    ),
    absent: ["doubao-pro-32k"],
    hasFree: true,
    freeNote: /per model.*console.*real-name/i,
  }),
  // https://longcat.chat/platform/docs/change-log (2026-11-27)
  longcat: e2({
    live: [],
    discontinued: ["LongCat-2.0"],
    hasFree: false,
    freeNote: /prepaid token packs.*2026-11-27/i,
  }),
  // https://www.hyperbolic.ai/docs/inference/overview (2026-11-27)
  hyperbolic: e2({
    live: [],
    discontinued: [
      "Qwen/QwQ-32B",
      "deepseek-ai/DeepSeek-R1",
      "deepseek-ai/DeepSeek-V3",
      "meta-llama/Llama-3.3-70B-Instruct",
      "meta-llama/Llama-3.2-3B-Instruct",
      "Qwen/Qwen2.5-72B-Instruct",
      "Qwen/Qwen2.5-Coder-32B-Instruct",
      "NousResearch/Hermes-3-Llama-3.1-70B",
    ],
    hasFree: false,
    freeNote: /\$5 deposit.*\$1.*phone verification/i,
  }),
  // https://docs.nscale.com/docs/manage/credit.md (2026-11-27)
  nscale: e2({
    live: [],
    discontinued: [
      "moonshotai/Kimi-K2.5",
      "Qwen/Qwen3-235B-A22B-Instruct-2507",
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "meta-llama/Llama-4-Scout-17B-16E-Instruct",
      "meta-llama/Llama-3.3-70B-Instruct",
    ],
    hasFree: false,
    freeNote: /prepaid credits.*2026-11-27/i,
  }),
  // https://api-docs.deepseek.com/quick_start/pricing/ (2026-11-27)
  deepseek: e2({
    live: [],
    discontinued: ["deepseek-v4-pro", "deepseek-flash"],
    absent: ["deepseek-v4-flash"],
    hasFree: false,
    freeNote: /no published signup grant.*2026-11-27/i,
  }),
  // https://deepinfra.com/pricing (2026-11-27)
  deepinfra: e2({
    live: [],
    discontinued: [
      "anthropic/claude-4-opus",
      "anthropic/claude-4-sonnet",
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "google/gemma-4-31B-it",
      "google/gemma-4-26B-A4B-it",
      "nvidia/NVIDIA-Nemotron-3-Super-120B-A12B",
      "nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning",
      "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8",
      "meta-llama/Llama-4-Scout-17B-16E-Instruct",
      "meta-llama/Llama-3.3-70B-Instruct-Turbo",
      "NousResearch/Hermes-3-Llama-3.1-405B",
      "deepseek-ai/DeepSeek-V4-Pro",
      "deepseek-ai/DeepSeek-V4-Flash",
      "zai-org/GLM-5.1",
      "moonshotai/Kimi-K2.6",
      "MiniMaxAI/MiniMax-M2.5",
      "Qwen/Qwen3.6-35B-A3B",
      "Qwen/Qwen3.5-397B-A17B",
      "Qwen/Qwen3.5-122B-A10B",
      "XiaomiMiMo/MiMo-V2.5-Pro",
      "XiaomiMiMo/MiMo-V2.5",
    ],
    hasFree: false,
    freeNote: /payment card or prepayment.*2026-11-27/i,
  }),
  // https://www.scaleway.com/en/generative-apis-signup/ (2026-11-27)
  scaleway: e2({
    live: signup(
      "scaleway",
      ["qwen3-235b-a22b-instruct-2507", "mistral-small-3.2-24b-instruct-2506", "gpt-oss-120b"],
      "ok",
      1_000_000,
      ["card"]
    ),
    absent: ["llama-3.1-70b-instruct", "llama-3.1-8b-instruct", "deepseek-v3-0324"],
    unit: "tokens",
    hasFree: true,
    freeNote: /1 million.*payment method.*billed/i,
  }),
  // https://docs.qoder.com/account/pricing.md (2026-11-27)
  qoder: e2({
    live: signup("qoder", ["deepseek-v4-pro"], "caution", 0, ["new-accounts-only"]),
    absent: [
      "qwen3.8-max-preview",
      "qwen3.7-max",
      "qwen3.7-plus",
      "kimi-k3",
      "kimi-k2.7-code",
      "glm-5.2",
      "deepseek-v4-flash",
      "minimax-m3",
    ],
    hasFree: true,
    freeNote: /300 tool credits.*14 days/i,
  }),
  // https://novita.ai/referral (2026-11-27)
  novita: e2({
    live: [],
    absent: ["ai-ai/llama-3.1-8b-instruct"],
    hasFree: true,
    freeNote: /\$10.*successful referral/i,
  }),
  // https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview (2026-11-27)
  vertex: e2({
    live: signup(
      "vertex",
      [
        "gemini-3.1-pro-preview",
        "gemini-3-flash-preview",
        "gemini-2.5-pro",
        "gemini-2.5-flash",
        "gemini-2.5-flash-lite",
      ],
      "caution",
      0,
      ["new-accounts-only"]
    ),
    discontinued: [
      "gemini-3.1-flash-lite",
      "gemini-3.7-flash",
      "gemini-3.6-flash",
      "gemini-3.5-flash",
      "gemini-3.5-flash-lite",
      "deepseek-ai/deepseek-v3.2-maas",
      "deepseek-ai/deepseek-v3.1-maas",
      "qwen/qwen3-next-80b-a3b-instruct-maas",
      "zai-org/glm-5-maas",
      "claude-opus-4-7",
      "claude-sonnet-4-6",
    ],
    hasFree: true,
    freeNote: /90 days.*no billing information/i,
  }),
  // https://www.ai21.com/pricing/ (2026-11-27)
  ai21: e2({
    live: signup("ai21", ["jamba-large-1.7", "jamba-mini-2"], "avoid", 0, ["new-accounts-only"]),
    hasFree: true,
    freeNote: /\$10.*7 days.*no credit card/i,
  }),
  // https://docs.fireworks.ai/faq-new/billing-pricing/how-does-billing-and-credit-usage-work (2026-11-27)
  fireworks: e2({
    live: [],
    discontinued: [
      "deepseek-v4-flash",
      "deepseek-v4-pro",
      "glm-5p1",
      "gpt-oss-120b",
      "gpt-oss-20b",
      "kimi-k2p5",
      "kimi-k2p6",
      "minimax-m2p5",
      "minimax-m2p7",
      "qwen3p6-plus",
    ],
    hasFree: false,
    freeNote: /prepaid credits.*2026-11-27/i,
  }),
  // https://docs.tokenfactory.nebius.com/other-capabilities/billing-new.md (2026-11-27)
  nebius: e2({
    live: [],
    discontinued: ["meta-llama/Llama-3.3-70B-Instruct"],
    hasFree: false,
    freeNote: /bank card.*Builder Program/i,
  }),

  baidu: w05([[["ernie-4.0-8k"], "paid-only"]]),
  blackbox: w05([
    [
      [
        "gpt-4o",
        "gemini-2.5-flash",
        "claude-sonnet-4",
        "deepseek-v3",
        "blackboxai",
        "blackboxai-pro",
      ],
      "ended",
    ],
  ]),
  friendliai: w05([[["meta-llama-3.1-70b-instruct", "meta-llama-3.1-8b-instruct"], "paid-only"]]),
  "inference-net": w05([
    [
      ["meta-llama/Llama-3.3-70B-Instruct", "deepseek-ai/DeepSeek-R1", "Qwen/Qwen2.5-72B-Instruct"],
      "no-models",
    ],
  ]),
  reka: w05([[["reka-flash-3", "reka-edge-2603"], "paid-only"]]),
  coze: w05([], { absent: ["claude-3-7-sonnet-20250514"] }),
  antigravity: w05([], { freeNote: /^Same Antigravity integration as agy$/ }),
  pollinations: w05([
    [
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
    ],
  ]),
  "kilo-gateway": w05(
    [
      [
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
      ],
    ],
    {
      hasFree: true,
      live: [
        "kilo-auto/free",
        "openrouter/free",
        "nvidia/nemotron-3-ultra-550b-a55b:free",
        "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
      ].map((modelId) => ({
        modelId,
        monthlyTokens: 0,
        poolKey: "kilo-gateway-free",
        freeType: "recurring-uncapped",
        tos: "caution",
        trainsOnPrompts: true,
      })),
    }
  ),
  aihorde: w05(
    [
      [
        [
          "aphrodite/TheDrummer/Cydonia-24B-v4.3",
          "aphrodite/TheDrummer/Skyfall-31B-v4.2",
          "google/gemma-4-31b",
        ],
        "id-retired",
      ],
    ],
    {
      hasFree: true,
      absent: ["koboldcpp/Llama-3.2-3B-Instruct-Q4_K_M"],
      live: ["koboldcpp/Apertus-v1.5-8B", "koboldcpp/Llama-3.2-3B-Instruct"].map((modelId) => ({
        modelId,
        monthlyTokens: 0,
        poolKey: "aihorde-anon",
        freeType: "keyless",
        tos: "ok",
      })),
    }
  ),
  agnes: w05([
    [["agnes-2.0-flash", "agnes-2.5-flash"], "id-retired"],
    [["agnes-3.0-flash"], "ended"],
  ]),
  "agnes-cn": w05([
    [["agnes-2.0-flash", "agnes-2.5-flash"], "id-retired"],
    [["agnes-3.0-flash"], "ended"],
  ]),
};
