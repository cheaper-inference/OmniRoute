import { ainetcafeGateway } from "./ainetcafe";
import { evrenGateway } from "./evren";
import { cheapaimodelGateway } from "./cheapaimodel";
import { hengpanGateway } from "./hengpan";
import { APIKEY_PROVIDERS_OBSCURIFY } from "./obscurify";
import { onomeoGateway } from "./onomeo";
import { unificallyGateway } from "./unifically";
/** APIKEY provider catalog — gateways family. Pure data; merged by apikey/index.ts via spread. */
export const APIKEY_PROVIDERS_GATEWAYS = {
  ...ainetcafeGateway,
  ...evrenGateway,
  ...cheapaimodelGateway,
  ...hengpanGateway,
  ...APIKEY_PROVIDERS_OBSCURIFY,
  ...onomeoGateway,
  ...unificallyGateway,
  martllm: {
    id: "martllm",
    alias: "mll",
    name: "MartLLM",
    icon: "hub",
    color: "#2563EB",
    textIcon: "ML",
    website: "https://martllm.com",
    serviceKinds: ["llm", "image"],
    passthroughModels: true,
  },
  voight: {
    id: "voight",
    alias: "vgt",
    name: "Voight",
    icon: "hub",
    color: "#111113",
    textIcon: "VG",
    website: "https://voight.xyz",
    serviceKinds: ["llm"],
    passthroughModels: true,
  },
  dothoosh: {
    id: "dothoosh",
    alias: "dh",
    name: "DotHoosh",
    icon: "tips_and_updates",
    color: "#F4600C",
    textIcon: "DH",
    website: "https://gateway.dothoosh.com",
    serviceKinds: ["llm"],
    passthroughModels: true,
  },
  uncloseai: {
    id: "uncloseai",
    alias: "unc",
    name: "UncloseAI",
    icon: "auto_awesome",
    color: "#8B5CF6",
    textIcon: "UN",
    website: "https://uncloseai.com",
    hasFree: false,
    passthroughModels: true,
    serviceKinds: ["llm"],
    toolCalling: "emulated",
    authHint:
      "Use an existing UncloseAI API key. The public beta and new key registration are closed.",
  },
  // 1min.ai (https://docs.1min.ai) — multi-model chat aggregator with its own
  // custom API (single `prompt` string + real SSE, not OpenAI-compatible).
  // OmniRoute's oneminai executor translates both directions.
  oneminai: {
    id: "oneminai",
    serviceKinds: ["llm"],
    alias: "1min",
    name: "1min.AI",
    icon: "hub",
    color: "#6366F1",
    textIcon: "1M",
    website: "https://1min.ai",
    authHint:
      "Create an API key at https://docs.1min.ai/docs/api/create-api-key, then paste it here.",
    apiHint:
      "1min.ai uses a proprietary chat API (single prompt string + SSE) instead of OpenAI chat/completions. OmniRoute flattens OpenAI messages into a labeled prompt and translates the SSE stream.",
    passthroughModels: true,
  },
  // Cheaper Inference (https://cheaperinference.com) — OSS-sponsor gateway.
  // Cost-ranked reseller of 42 upstream models (Anthropic/OpenAI/Google/Moonshot/
  // xAI/Z.AI/DeepSeek/MiniMax) behind one OpenAI-compatible surface, with a native
  // /v1/responses endpoint and 3 image models. Keys are `ir_live_…` bearer tokens.
  cheaperinference: {
    id: "cheaperinference",
    serviceKinds: ["llm"],
    alias: "cinf",
    name: "Cheaper Inference",
    icon: "savings",
    color: "#31f889",
    textIcon: "CI",
    website: "https://cheaperinference.com/?utm_source=omniroute",
    freeNote: "Wallet funding starts at $25. Selected models are listed at zero cost.",
    apiHint:
      "Create an API key at https://cheaperinference.com/?utm_source=omniroute (needs the `inference` scope), then paste the ir_live_… token here.",
    passthroughModels: true,
  },
  "charm-hyper": {
    id: "charm-hyper",
    serviceKinds: ["llm"],
    alias: "charm-hyper",
    name: "Charm Hyper",
    icon: "router",
    color: "#7C3AED",
    textIcon: "CH",
    passthroughModels: true,
    website: "https://hyper.charm.land",
    hasFree: true,
    freeNote: "100 free monthly Hypercredits on signup",
    apiHint: "Create an API key at https://hyper.charm.land, then paste it here as a Bearer token.",
  },
  agentrouter: {
    id: "agentrouter",
    serviceKinds: ["llm"],
    alias: "agentrouter",
    name: "AgentRouter",
    icon: "router",
    color: "#10B981",
    textIcon: "AR",
    passthroughModels: true,
    website: "https://agentrouter.org",
    hasFree: true,
    freeNote:
      "Daily $25 check-in credit; sign-ups with an invite code get $50 more (checked 2026-11-28).",
    apiHint:
      "Sign up at https://agentrouter.org/register. Daily $25 check-in credit; sign-ups with an invite code get $50 more (checked 2026-11-28).",
  },
  unorouter: {
    id: "unorouter",
    serviceKinds: ["llm"],
    alias: "unorouter",
    name: "UnoRouter",
    icon: "unorouter",
    color: "#8B5CF6",
    textIcon: "UR",
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "Models with the :free suffix cost nothing, at about 1 request/minute per model per user; no card required (https://unorouter.com/en, checked 2026-12-07).",
    website: "https://unorouter.com",
    apiHint: "Create an API key at https://unorouter.com, then paste it here as a Bearer token.",
  },
  crowllm: {
    id: "crowllm",
    serviceKinds: ["llm"],
    alias: "crowllm",
    name: "CrowLLM",
    icon: "crowllm",
    color: "#F59E0B",
    textIcon: "CL",
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "Free-account ids carry a :free suffix; the public /api/pricing feed marks which of them bill at zero (most do, and the shelf rotates). No card at signup. Per-account RPM/RPD is unpublished — a 429 is account-level.",
    website: "https://crowllm.com",
    apiHint:
      "Create an API key at https://crowllm.com/sign-up, then paste it here as a Bearer token.",
  },
  ttoken: {
    id: "ttoken",
    serviceKinds: ["llm"],
    alias: "ttoken",
    name: "TTOken",
    icon: "toll",
    color: "#FFB21A",
    textIcon: "TT",
    website: "https://ttoken.dev",
    passthroughModels: true,
    authHint: "Create an API key for the Gateway product in your TTOken dashboard.",
    notice: {
      apiKeyUrl: "https://ttoken.dev/dashboard/keys",
    },
  },
  lunomi: {
    id: "lunomi",
    serviceKinds: ["llm"],
    alias: "lunomi",
    name: "Lunomi",
    icon: "bolt",
    color: "#6366F1",
    textIcon: "LN",
    website: "https://lunomi.io",
    passthroughModels: true,
    authHint: "Create an API key at https://lunomi.io/keys, then paste it here as a Bearer token.",
    notice: {
      apiKeyUrl: "https://lunomi.io/keys",
    },
  },
  ainestra: {
    id: "ainestra",
    serviceKinds: ["llm"],
    alias: "ainestra",
    name: "Ainestra Cloud",
    icon: "router",
    color: "#0EA5E9",
    textIcon: "AC",
    website: "https://ainestracloud.com",
    passthroughModels: true,
    authHint:
      "Create an API key at https://api.ainestracloud.com, then paste it here as a Bearer token.",
    apiHint:
      "Pay-as-you-go multi-model AI gateway at https://api.ainestracloud.com/v1 supporting /chat/completions, /responses, /messages, and authenticated /v1/models discovery (including multi-group <route_slug>/<model> IDs).",
    notice: {
      apiKeyUrl: "https://api.ainestracloud.com",
    },
  },
  droprouter: {
    id: "droprouter",
    serviceKinds: ["llm"],
    alias: "droprouter",
    name: "DropRouter",
    icon: "bolt",
    color: "#111111",
    textIcon: "DR",
    website: "https://droprouter.com",
    passthroughModels: true,
    authHint: "Create an API key at https://droprouter.com, then paste it here as a Bearer token.",
    notice: {
      apiKeyUrl: "https://droprouter.com",
    },
  },
  "command-code": {
    id: "command-code",
    serviceKinds: ["llm"],
    alias: "cmd",
    name: "Command Code",
    icon: "terminal",
    color: "#111827",
    textIcon: "CC",
    website: "https://commandcode.ai/",
    freeNote:
      "Selected API models are free during promotions, with daily limits on some models. The API supports pay-as-you-go credits.",
    authHint:
      "Use a Command Code API key. Requests are sent to Command Code's /provider/v1/chat/completions endpoint.",
    apiHint: "Create or copy an API key from Command Code, then paste it here as a Bearer token.",
  },
  openrouter: {
    id: "openrouter",
    alias: "openrouter",
    name: "OpenRouter",
    icon: "router",
    color: "#F97316",
    textIcon: "OR",
    passthroughModels: true,
    website: "https://openrouter.ai",
    hasFree: true,
    freeNote:
      "Models ending in :free share 50 requests per day and 20 per minute. The higher tier gives 1,000 requests per day after $10 in lifetime credit purchases.",
    apiHint:
      "Use an OpenRouter API key and a model ID ending in :free from the live model list to use the shared free allowance.",
    serviceKinds: ["llm", "imageToText"],
  },
  // fal.ai's OpenRouter router — OpenAI-compatible chat endpoint serving the
  // OpenRouter catalog, billed through the fal account. fal has no /models
  // route, so discovery reads OpenRouter's public list (see providerModelsConfig).
  "fal-openrouter": {
    id: "fal-openrouter",
    serviceKinds: ["llm"],
    name: "fal.ai (OpenRouter router)",
    icon: "router",
    color: "#7C3AED",
    textIcon: "FAL",
    passthroughModels: true,
    website: "https://fal.ai",
    authHint: "Create an API key at https://fal.ai/dashboard/keys, then paste it here.",
    apiHint:
      "OpenAI-compatible endpoint at https://fal.run/openrouter/router/openai/v1. " +
      "Models are addressed as fal-openrouter/<openrouter-id>, e.g. " +
      "fal-openrouter/anthropic/claude-sonnet-5.5 or fal-openrouter/z-ai/glm-4.6.",
  },
  opper: {
    id: "opper",
    serviceKinds: ["llm"],
    alias: "opper",
    name: "Opper",
    icon: "router",
    color: "#6366F1",
    textIcon: "OP",
    passthroughModels: true,
    website: "https://opper.ai",
    hasFree: true,
    freeNote: "Free API models work without a card. Choose a free route for Gemma 4 or Laguna 2.1.",
    apiHint:
      "Create a card-free API key at https://platform.opper.ai and use the full provider/model ID, such as gemini/gemma-4-31b, on the OpenAI-compatible API.",
  },
  requesty: {
    id: "requesty",
    serviceKinds: ["llm"],
    alias: "requesty",
    name: "Requesty",
    icon: "router",
    color: "#6366F1",
    textIcon: "RQ",
    passthroughModels: true,
    website: "https://requesty.ai",
    hasFree: true,
    freeNote:
      "200 requests a day for new organizations, shared across free models. Some free models train on prompts.",
    apiHint:
      "Create an API key at https://app.requesty.ai. Use https://router.requesty.ai/v1 and check the free model list for prompt-training flags.",
  },
  "zylo-api": {
    id: "zylo-api",
    serviceKinds: ["llm"],
    alias: "zylo",
    name: "Zylo API",
    icon: "hub",
    color: "#2563EB",
    textIcon: "ZY",
    passthroughModels: true,
    website: "https://zyloai.net",
    hasFree: true,
    freeNote:
      "Basic includes 200,000 tokens a day for free models. Basic and Mini share the limit. The terms restrict multi-account abuse.",
    apiHint:
      "Create a Zylo API key at https://zyloai.net and use https://api.zyloai.net/v1 with a free Basic model.",
  },
  cloudgpu: {
    id: "cloudgpu",
    serviceKinds: ["llm"],
    alias: "cgpu",
    name: "CloudGPU",
    icon: "cloud",
    color: "#2563EB",
    textIcon: "CG",
    website: "https://cloudgpu.app/api",
  },
  fastrouter: {
    id: "fastrouter",
    serviceKinds: ["llm"],
    alias: "fastrouter",
    name: "FastRouter",
    icon: "speed",
    color: "#F97316",
    textIcon: "FR",
    passthroughModels: true,
    website: "https://fastrouter.ai",
    hasFree: true,
    freeNote:
      "Models with the :free suffix allow 10 requests/day per organization and model and require a paid balance above $1; availability may change (checked 2026-11-23).",
    apiHint:
      "Create a FastRouter API key, then use https://api.fastrouter.ai/api/v1 as the OpenAI-compatible base URL.",
  },
  anyapi: {
    id: "anyapi",
    serviceKinds: ["llm"],
    alias: "anyapi",
    name: "AnyAPI AI",
    icon: "hub",
    color: "#0EA5E9",
    textIcon: "AA",
    passthroughModels: true,
    website: "https://anyapi.ai",
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "Select models cost zero anyTokens, with no card required. API calls are limited, and prompts go to undisclosed inference providers.",
    apiHint:
      "Create an AnyAPI key and use https://api.anyapi.ai/v1. Check the model's price and use one account per person or organization.",
  },
  electronhub: {
    id: "electronhub",
    serviceKinds: ["llm"],
    alias: "electronhub",
    name: "Electron Hub",
    icon: "hub",
    color: "#22C55E",
    textIcon: "EH",
    passthroughModels: true,
    website: "https://www.electronhub.ai",
    hasFree: true,
    freeNote:
      "Free plan: 5 RPM, $0.25 weekly credits and 10 Neutrinos/day for :free models; family budgets also apply.",
    apiHint:
      "Create a free API key at https://app.electronhub.ai, then use https://api.electronhub.ai/v1 as the OpenAI-compatible base URL.",
  },
  llmgateway: {
    id: "llmgateway",
    serviceKinds: ["llm"],
    alias: "llmgateway",
    name: "LLM Gateway",
    icon: "router",
    color: "#6366F1",
    textIcon: "LG",
    passthroughModels: true,
    website: "https://llmgateway.io",
    hasFree: true,
    freeNote:
      "Hosted Free plan: free-priced models are limited to 5 requests per 10 minutes when the account has no credits.",
    apiHint:
      "Create an LLM Gateway API key, then use https://api.llmgateway.io/v1 as the OpenAI-compatible base URL.",
  },
  lyceum: {
    id: "lyceum",
    serviceKinds: ["llm"],
    alias: "lyceum",
    name: "Lyceum",
    icon: "router",
    color: "#4F46E5",
    textIcon: "LY",
    passthroughModels: true,
    website: "https://lyceum.technology",
    hasFree: true,
    freeNote:
      "New accounts get a one-time $20 credit after a card check; credits never expire (checked 2026-12-07).",
    apiHint:
      "Create a Lyceum API key (lk_…), then use https://api.lyceum.technology/openai/v1 as the OpenAI-compatible base URL.",
  },
  "llm-kiwi": {
    id: "llm-kiwi",
    serviceKinds: ["llm"],
    alias: "llmkiwi",
    name: "LLM.Kiwi",
    icon: "hub",
    color: "#84CC16",
    textIcon: "LK",
    passthroughModels: true,
    website: "https://llm.kiwi",
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "The auto route is free without a card and subject to rate limits. LLM.Kiwi does not name its legal operator in its terms.",
    apiHint:
      "Create a free LLM.Kiwi key and use https://api.llm.kiwi/v1 with model auto. Respect the limits returned by the API.",
  },
  literouter: {
    id: "literouter",
    serviceKinds: ["llm"],
    alias: "literouter",
    name: "LiteRouter",
    icon: "router",
    color: "#2563EB",
    textIcon: "LR",
    passthroughModels: true,
    website: "https://literouter.com",
    hasFree: false,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "LiteRouter reserves free and credit-based models for interactive personal use. Eqlyx may limit accounts to pay-as-you-go models if they run scripted pipelines or share access.",
    apiHint:
      "Create a LiteRouter API key and use https://api.literouter.com/v1. The terms restrict scripted workloads to pay-as-you-go models.",
  },
  greenpt: {
    id: "greenpt",
    serviceKinds: ["llm"],
    alias: "greenpt",
    name: "GreenPT",
    icon: "eco",
    color: "#15803D",
    textIcon: "GPT",
    passthroughModels: true,
    website: "https://greenpt.com",
    // Not a free tier. The published docs describe a free API subscription with
    // pay-per-token inference, which is a billing shape rather than free usage,
    // so this stays false and the note says only what the docs say (#12986).
    hasFree: false,
    freeNote:
      "API subscription is free to create; inference is billed per token. No free inference allowance is published.",
    apiHint:
      "Create a GreenPT API key, then use https://api.greenpt.ai/v1 as the OpenAI-compatible base URL. Review jurisdiction, privacy and regional data-transfer requirements before use.",
  },
  eurouter: {
    id: "eurouter",
    serviceKinds: ["llm"],
    alias: "eurouter",
    name: "EURouter",
    icon: "router",
    color: "#1D4ED8",
    textIcon: "EUR",
    passthroughModels: true,
    website: "https://eurouter.ai",
    // No free allowance is published, so no badge. A key was accepted but the
    // account had no credits, so nothing about pricing tiers is claimed here.
    hasFree: false,
    // Deliberately says routing, not residency. EURouter is a router: its own
    // catalog names the upstream that serves each model (claude-sonnet-5 ->
    // AWS Bedrock, and 19 models owned by openai, 9 by anthropic, 7 by amazon).
    // An EU-based router is a routing layer in the EU; where a model actually
    // executes, and under whose terms, is a per-upstream property (#12985).
    apiHint:
      "Create an EURouter API key, then use https://api.eurouter.ai/v1 as the OpenAI-compatible base URL. Models are served by third-party upstreams listed per model in the EURouter catalog; check each upstream jurisdiction, privacy and data-transfer terms before use.",
  },
  // Y-API (https://y-api.bestvirtualgoods.com) — API-key gateway over third-party
  // upstreams. Its own machine-readable catalog (models.json, synced 2026-09-29) defines
  // `vendor` as "who trained the model, not who serves it" and states every model there
  // is served by the gateway itself: a resale router, not an inference host. Its live
  // catalog endpoint GET /v1/models requires a key (401 anonymously), so discovery is
  // left to the user's own key rather than a seeded list.
  "y-api": {
    id: "y-api",
    serviceKinds: ["llm"],
    alias: "y-api",
    name: "Y-API",
    icon: "router",
    color: "#0891B2",
    textIcon: "YA",
    passthroughModels: true,
    website: "https://y-api.bestvirtualgoods.com",
    // Free in the sense the OpenRouter and UnoRouter entries above use: the publisher
    // prices a named subset of its catalog at 0 credit, so the badge is earned by those
    // models, not by a standing free tier. The note dates the snapshot and points at the
    // file rather than promising the subset survives. It quotes no cash figure: the
    // credit-to-cash conversion has changed before (1:20 promo → 1:10 on 2026-10-01).
    hasFree: true,
    freeNote:
      "4 of its 20 catalog models (deepseek/deepseek-v4-flash, minimax/minimax-m2.7, tencent/hy3, xiaomi/mimo-v2.5) are priced at 0 credit in the publisher's 2026-10-04 snapshot; the rest bill against prepaid credit, and signup grants a small credit whose amount is Y-API's to set. Y-API can withdraw a free model at any time — re-check https://y-api.bestvirtualgoods.com/pricing.json.",
    apiHint:
      "Create an API key at https://y-api.bestvirtualgoods.com, then use https://api.y-api.bestvirtualgoods.com/v1 as the OpenAI-compatible base URL. Models are served by this gateway from the third-party upstream vendors named per model in its catalog; check each upstream jurisdiction, privacy and data-transfer terms before use.",
  },
  "mnn-ai": {
    id: "mnn-ai",
    serviceKinds: ["llm"],
    alias: "mnn-ai",
    name: "MNN AI",
    icon: "hub",
    color: "#0F766E",
    textIcon: "MNN",
    passthroughModels: true,
    website: "https://mnnai.ru",
    hasFree: true,
    freeNote: "Free plan: $1 monthly credits, 10 RPM and access only to models marked Free.",
    apiHint:
      "Create an MNN AI API key, then use the primary https://api.mnnai.ru/v1 OpenAI-compatible endpoint. Review jurisdiction, privacy and regional data-transfer requirements before use.",
  },
  "meganova-ai": {
    id: "meganova-ai",
    serviceKinds: ["llm"],
    alias: "meganova-ai",
    name: "MegaNova AI",
    icon: "router",
    color: "#7C3AED",
    textIcon: "MN",
    passthroughModels: true,
    website: "https://meganova.ai",
    hasFree: true,
    freeNote:
      "Tier 1 has per-model quotas of 50 requests a day for eligible chat models, with no card required. Paid overage applies if you enable it. High-throughput use can lead to suspension.",
    apiHint:
      "Create a MegaNova API key and use https://api.meganova.ai/v1. Tier 1 chat quotas reset at 00:00 UTC.",
  },
  mixlayer: {
    id: "mixlayer",
    serviceKinds: ["llm"],
    alias: "mixlayer",
    name: "Mixlayer",
    icon: "router",
    color: "#0EA5E9",
    textIcon: "MX",
    passthroughModels: true,
    website: "https://www.mixlayer.com",
    hasFree: true,
    freeNote:
      "Qwen 3.5 4B Free requires no prepaid credit. Rate limits vary by organization and model.",
    apiHint:
      "Create a Mixlayer API key and use https://models.mixlayer.ai/v1. Select qwen/qwen3.5-4b-free for free inference.",
  },
  speka: {
    id: "speka",
    serviceKinds: ["llm"],
    alias: "speka",
    name: "Speka AI",
    icon: "router",
    color: "#DB2777",
    textIcon: "SP",
    passthroughModels: true,
    website: "https://speka.me",
    hasFree: true,
    freeNote:
      "New accounts get a 3-day trial with $1 of usage; a card is required (https://speka.me/, checked 2026-12-07).",
    apiHint:
      "Create a Speka API key, then use https://speka.me/v1 as the OpenAI-compatible base URL. Confirm current model availability and overage settings before use.",
  },
  tokenreply: {
    id: "tokenreply",
    serviceKinds: ["llm"],
    alias: "tokenreply",
    name: "TokenReply",
    icon: "router",
    color: "#3B82F6",
    textIcon: "TR",
    passthroughModels: true,
    website: "https://www.tokenreply.com",
    hasFree: true,
    freeNote:
      "Free-tagged models have model- and campaign-specific daily limits; no fixed global free quota is published.",
    apiHint:
      "Create a TokenReply token, then use https://api.tokenreply.com/v1 as the OpenAI-compatible base URL and confirm the selected model's current limit.",
  },
  "yolo-auto": {
    id: "yolo-auto",
    serviceKinds: ["llm"],
    alias: "yolo-auto",
    name: "Yolo-Auto",
    icon: "auto_awesome",
    color: "#F59E0B",
    textIcon: "YA",
    passthroughModels: true,
    website: "https://yolo-auto.com",
    hasFree: false,
    freeNote:
      "Free-tier requests are temporarily disabled (https://yolo-auto.com, checked 2026-12-07); API inference needs a paid plan.",
    apiHint:
      "Create a yolo_ API key, then use https://yolo-auto.com/v1 as the OpenAI-compatible base URL.",
  },
  dxnt: {
    id: "dxnt",
    serviceKinds: ["llm"],
    alias: "dxnt",
    name: "DXNT / DX Token",
    icon: "hub",
    color: "#111827",
    textIcon: "DX",
    passthroughModels: true,
    website: "https://www.dxnt.com",
    hasFree: false,
    freeNote: "The ¥10 signup bonus exists, but no model accepts it today (checked 2026-11-23).",
    apiHint:
      "Create a DXNT API key, then use https://www.dxnt.com/v1 as the OpenAI-compatible base URL.",
  },
  "cloudcode-one": {
    id: "cloudcode-one",
    serviceKinds: ["llm"],
    alias: "cloudcode-one",
    name: "CloudCode.ONE",
    icon: "router",
    color: "#6366F1",
    textIcon: "CC",
    passthroughModels: true,
    website: "https://cloudcode.one",
    hasFree: true,
    freeNote:
      "Published free models include glm-4.7-flash and glm-4.6v-flash; no numeric quota is published, and key creation may require credit or a coupon.",
    apiHint:
      "Create a CloudCode.ONE key, then use https://api.cloudcode.one/v1 as the OpenAI-compatible base URL. Key issuance may require credit or a coupon.",
  },
  ofoxai: {
    id: "ofoxai",
    serviceKinds: ["llm"],
    alias: "ofoxai",
    name: "OfoxAI",
    icon: "router",
    color: "#0F766E",
    textIcon: "OF",
    passthroughModels: true,
    website: "https://ofox.ai",
    hasFree: true,
    freeNote:
      "The current catalog advertises 10+ free models without a public numeric quota; review upstream provenance, retention and training terms before production use.",
    apiHint:
      "Create an OfoxAI Bearer key, then use https://api.ofox.ai/v1 as the OpenAI-compatible base URL. This integration covers the OpenAI surface only.",
  },
  zerolimitai: {
    id: "zerolimitai",
    serviceKinds: ["llm"],
    alias: "zerolimitai",
    name: "ZeroLimitAI",
    icon: "router",
    color: "#475569",
    textIcon: "ZL",
    passthroughModels: true,
    website: "https://www.zerolimitai.com",
    hasFree: true,
    freeNote:
      "Free trial API key: 25 calls/day for 7 days, no card required (https://www.zerolimitai.com/free-trial, checked 2026-12-07).",
    apiHint:
      "Create a ZeroLimitAI Bearer token, then use https://www.zerolimitai.com/api/v1 as the OpenAI-compatible base URL.",
  },
  chatanywhere: {
    id: "chatanywhere",
    serviceKinds: ["llm"],
    alias: "chatanywhere",
    name: "ChatAnywhere",
    icon: "router",
    color: "#2563EB",
    textIcon: "CA",
    passthroughModels: true,
    website: "https://chatanywhere.tech",
    hasFree: true,
    freeNote:
      "Personal, educational or research use only, never commercial traffic: the free key gets 50,000 points per week and 100 requests per day (https://github.com/chatanywhere/GPT_API_free, checked 2026-12-07).",
    apiHint:
      "Create a ChatAnywhere key linked to GitHub, then use https://api.chatanywhere.org/v1 outside China. Review the non-commercial terms before enabling it.",
  },
  helyxai: {
    id: "helyxai",
    serviceKinds: ["llm"],
    alias: "helyxai",
    name: "Helyx AI",
    icon: "hub",
    color: "#7C3AED",
    textIcon: "HX",
    passthroughModels: true,
    website: "https://helyxai.space",
    hasFree: true,
    freeNote:
      "Operational Free plan documents 100,000 tokens/day; the site's separate 2M+ marketing claim conflicts and is not treated as a quota guarantee.",
    apiHint:
      "Create a Helyx AI Bearer key, then use https://helyxai.space/v1 as the OpenAI-compatible base URL. Review terms and data retention first.",
  },
  auriko: {
    id: "auriko",
    serviceKinds: ["llm"],
    alias: "auriko",
    name: "Auriko",
    icon: "hub",
    color: "#0891B2",
    textIcon: "AU",
    passthroughModels: true,
    website: "https://www.auriko.ai",
    hasFree: false,
    freeNote:
      "The Free plan waives the platform fee. Hosted inference requires prepaid credits, and BYOK uses your own upstream account.",
    apiHint:
      "Create an Auriko key with the ak_ prefix and use https://api.auriko.ai/v1. Buy credits for hosted inference or connect your own upstream key.",
  },
  "poixe-ai": {
    id: "poixe-ai",
    serviceKinds: ["llm"],
    alias: "poixe-ai",
    name: "Poixe AI",
    icon: "router",
    color: "#EA580C",
    textIcon: "PX",
    passthroughModels: true,
    website: "https://poixe.com",
    hasFree: true,
    freeNote:
      "Current public free limits are small and model-group specific: 2 RPM/5 RPD for large-cup models and 20 RPM/50 RPD for small-cup models.",
    apiHint:
      "Create a Poixe Bearer key, then use https://api.poixe.com/v1 as the OpenAI-compatible base URL. Treat free model provenance and regional availability as experimental.",
  },
  "naga-ai": {
    id: "naga-ai",
    serviceKinds: ["llm"],
    alias: "naga-ai",
    name: "Naga AI",
    icon: "router",
    color: "#059669",
    textIcon: "NA",
    passthroughModels: true,
    website: "https://naga.ac",
    hasFree: false,
    freeNote:
      "Duplicate of the Naga.ac provider (same api.naga.ac endpoint); use Naga.ac instead (checked 2026-11-23).",
    apiHint:
      "Create a Naga AI Bearer key, then use https://api.naga.ac/v1 as the OpenAI-compatible base URL. Never send sensitive data to the free tier without accepting its training policy.",
    deprecated: true,
    deprecationReason: "Duplicate of naga-ac (same api.naga.ac endpoint)",
  },
  "chat-oripe": {
    id: "chat-oripe",
    serviceKinds: ["llm"],
    alias: "chat-oripe",
    name: "Chat Oripe",
    icon: "router",
    color: "#64748B",
    textIcon: "CO",
    passthroughModels: true,
    website: "https://api.oriper.com",
    hasFree: false,
    freeNote: "The API host returns HTTP 530; no free quota can be confirmed (checked 2026-11-23).",
    apiHint:
      "Use https://api.oriper.com/v1 only after confirming the provider's current documentation, terms and key issuance. No quota is guaranteed by this catalog.",
  },
  freeinference: {
    id: "freeinference",
    serviceKinds: ["llm"],
    alias: "freeinference",
    name: "FreeInference",
    icon: "science",
    color: "#8B5CF6",
    textIcon: "FI",
    passthroughModels: true,
    website: "https://freeinference.org",
    hasFree: true,
    freeNote:
      "Free research access without a card; non-Harvard applicants require manual approval and no numeric quota is publicly guaranteed.",
    apiHint:
      "Apply for a FreeInference key, then use https://freeinference.org/v1 as the OpenAI-compatible base URL. Terms allow prompt/response logging and possible publication of anonymized research data; never send sensitive or production data.",
  },
  "free-ai": {
    id: "free-ai",
    serviceKinds: ["llm"],
    alias: "free-ai",
    name: "Free.ai",
    icon: "hub",
    color: "#16A34A",
    textIcon: "FA",
    passthroughModels: true,
    website: "https://free.ai",
    hasFree: true,
    freeNote:
      "Free accounts get 30,000 tokens/day for self-hosted models after email verification, with a limit of 1,000 API requests/month. Premium external models are paid.",
    apiHint:
      "Confirm your email, create an sk-free- key, and use https://api.free.ai/v1/chat/. Choose a self-hosted model to use your daily allowance.",
  },

  dgrid: {
    id: "dgrid",
    serviceKinds: ["llm"],
    alias: "dgrid",
    name: "DGrid",
    icon: "router",
    color: "#65A30D",
    textIcon: "DG",
    passthroughModels: true,
    website: "https://dgrid.ai",
    hasFree: true,
    freeNote:
      "The free router allows 10 requests per minute and 100 requests a day. At least $5 in qualifying top-ups raises the daily limit to 1,000. The model can vary by request.",
    apiHint:
      "Create a DGrid API key at https://dgrid.ai and select dgridai/free at https://api.dgrid.ai/v1.",
  },
  qiniu: {
    id: "qiniu",
    serviceKinds: ["llm"],
    alias: "qiniu",
    name: "Qiniu",
    icon: "cloud",
    color: "#1E88E5",
    textIcon: "QN",
    passthroughModels: true,
    website: "https://www.qiniu.com",
    freeNote:
      "Qiniu advertises a launch offer of 3 million shared tokens for new inference customers. The package is issued after the first billable usage and expires on the date shown in the console.",
    apiHint:
      "Create a Qiniu AI inference API key at https://portal.qiniu.com/ai-inference/api-key, " +
      "then paste it here as a Bearer token. OpenAI-compatible endpoint " +
      "at https://api.qnaigc.com/v1, proxying DeepSeek, Claude, Kimi and more behind one key.",
  },
  orcarouter: {
    id: "orcarouter",
    serviceKinds: ["llm"],
    alias: "orcarouter",
    name: "OrcaRouter",
    icon: "router",
    color: "#0891B2",
    textIcon: "ORC",
    passthroughModels: true,
    website: "https://www.orcarouter.ai",
    freeNote:
      "OrcaRouter advertises a rotating selection of zero-priced models and vouchers. Open offers need an account. Partner offers can require a card, an eligible email or an invitation.",
    apiHint:
      "Create an API key (starts with sk-orca-) at https://www.orcarouter.ai, then paste it as a Bearer token. OpenAI-compatible endpoint at https://api.orcarouter.ai/v1.",
  },
  nodecode: {
    id: "nodecode",
    serviceKinds: ["llm"],
    alias: "nodecode",
    name: "Nodecode",
    icon: "router",
    color: "#DC2626",
    textIcon: "NC",
    passthroughModels: true,
    website: "https://nodecode.ai",
    apiHint:
      "Create an API key at https://nodecode.ai/account/keys, then paste it as a Bearer token. OpenAI-compatible endpoint at https://api.nodecode.ai/v1 (model nodecode-cyber-v1).",
  },
  fluence: {
    id: "fluence",
    serviceKinds: ["llm"],
    alias: "fluence",
    name: "Fluence",
    icon: "router",
    color: "#2F5BFF",
    textIcon: "FL",
    passthroughModels: true,
    website: "https://inference.fluence.cloud",
    apiHint:
      "Create an API key at https://inference.fluence.cloud/app/keys, then paste it as a Bearer token. OpenAI-compatible endpoint at https://api.fluence.cloud/v1.",
  },
  hopscotch: {
    id: "hopscotch",
    serviceKinds: ["llm"],
    alias: "hopscotch",
    name: "Hopscotch",
    icon: "router",
    color: "#1F2937",
    textIcon: "HS",
    passthroughModels: true,
    website: "https://hopscotchlabs.ai",
    apiHint:
      "Create an API key at https://platform.hopscotchlabs.ai/keys, then paste it as a Bearer token. OpenAI-compatible endpoint at https://api.hopscotchlabs.ai/v1. Model ids are provider/model, for example z-ai/glm-5.3.",
  },
  popnow: {
    id: "popnow",
    serviceKinds: ["llm"],
    alias: "popnow",
    name: "PopNow",
    icon: "router",
    color: "#FF5A5F",
    textIcon: "PN",
    passthroughModels: true,
    website: "https://popnow.ai",
    apiHint:
      "Create an API key at https://popnow.ai/api/console/keys, then paste it as a Bearer token. OpenAI-compatible endpoint at https://api.popnow.ai/v1 (pay-as-you-go USD; docs: https://popnow.ai/docs/chat).",
  },
  sparkray: {
    id: "sparkray",
    serviceKinds: ["llm"],
    alias: "sparkray",
    name: "SparkRay",
    icon: "router",
    color: "#FF5C1A",
    textIcon: "SR",
    passthroughModels: true,
    website: "https://sparkray.ai",
    apiHint:
      "Create an API key at https://sparkray.ai/console/keys, then paste it as a Bearer token. OpenAI-compatible endpoint at https://api.sparkray.ai/v1 (pay-as-you-go USD; docs: https://sparkray.ai/docs/openai-compatible).",
  },
  "api-airforce": {
    id: "api-airforce",
    serviceKinds: ["llm"],
    alias: "af",
    name: "Api.airforce",
    icon: "flight",
    color: "#1E3A5F",
    textIcon: "AF",
    website: "https://api.airforce",
    hasFree: false,
    freeNote:
      "The Free plan is still advertised. Both advertised free models returned HTTP 402 paid_model_required with a Free key (tested 2026-12-03).",
    apiHint:
      "Get your API key from https://panel.api.airforce — OpenAI-compatible endpoint at https://api.airforce/v1",
  },
  bazaarlink: {
    id: "bazaarlink",
    serviceKinds: ["llm"],
    alias: "bzl",
    name: "BazaarLink",
    icon: "storefront",
    color: "#6366F1",
    textIcon: "BZ",
    website: "https://bazaarlink.ai",
    hasFree: true,
    freeNote:
      "Free tier: 4M tokens/day per account with auto:free routing — zero-cost inference, no credit card required.",
    authHint:
      "Use your BazaarLink API key (starts with sk-bl-) in Authorization: Bearer <key>. OpenAI SDK works with base URL https://bazaarlink.ai/api/v1. Models use provider/model-name format.",
    apiHint:
      "Create a free API key at https://bazaarlink.ai — model 'auto:free' routes to zero-cost inference. All models use the provider/model-name format, e.g. xiaomi/mimo-v2.5-pro.",
  },
  synthetic: {
    id: "synthetic",
    serviceKinds: ["llm"],
    alias: "synthetic",
    name: "Synthetic",
    icon: "verified_user",
    color: "#6366F1",
    textIcon: "SY",
    website: "https://synthetic.new",
    passthroughModels: true,
  },
  "kilo-gateway": {
    id: "kilo-gateway",
    serviceKinds: ["llm"],
    alias: "kg",
    name: "Kilo Gateway",
    icon: "hub",
    color: "#617A91",
    textIcon: "KG",
    website: "https://kilo.ai",
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "Free routes share a limit of 200 requests per hour per IP. Availability changes with the live catalog.",
    apiHint:
      "Use a Kilo Gateway API key for paid routes. Free routes share a rate limit of 200 requests per hour per IP.",
  },
  wafer: {
    id: "wafer",
    serviceKinds: ["llm"],
    alias: "wafer",
    name: "Wafer AI",
    icon: "layers",
    color: "#6366F1",
    textIcon: "WF",
    website: "https://wafer.ai",
    apiHint: "API key from https://wafer.ai",
  },
  "opencode-zen": {
    id: "opencode-zen",
    serviceKinds: ["llm"],
    alias: "opencode-zen",
    name: "OpenCode Zen",
    icon: "opencode",
    color: "#6366f1",
    website: "https://opencode.ai/zen",
    // One credential fronts many upstream models (deepseek, glm, qwen, grok,
    // minimax, ...). A 402 means "this MODEL is not in the plan", not "the
    // account is out of credit", so it must reach the per-model lockout branch
    // instead of parking the whole connection (#12242).
    passthroughModels: true,
  },
  "opencode-go": {
    id: "opencode-go",
    serviceKinds: ["llm"],
    alias: "opencode-go",
    name: "OpenCode Go",
    icon: "opencode",
    color: "#6366f1",
    website: "https://opencode.ai/go",
    // One credential fronts many upstream models (deepseek, glm, qwen, grok,
    // minimax, ...). A 402 means "this MODEL is not in the plan", not "the
    // account is out of credit", so it must reach the per-model lockout branch
    // instead of parking the whole connection (#12242).
    passthroughModels: true,
  },
  dahl: {
    id: "dahl",
    serviceKinds: ["llm"],
    alias: "dahl",
    name: "Dahl",
    icon: "dahl",
    color: "#6B7280",
    textIcon: "DA",
    website: "https://inference.dahl.global",
    hasFree: true,
    freeNote:
      "Dahl grants 100 million signup tokens per account, which expire after 7 days without a request on an unfunded account. Allocate them to your own API key.",
    authHint: "Click 'Add Account' to auto-generate a token, or add a manual API key.",
    apiHint: "Generate a guest key or paste your own API key after allocating your signup tokens.",
    apiKeyUrl: "https://inference.dahl.global/tokens",
    passthroughModels: false,
    managedAccount: true,
    notice: {
      text: "Dahl auto-generates tokens via https://inference.dahl.global/tokens. No signup needed. Rate limits apply. You can also add your own API key.",
    },
  },
  freetheai: {
    id: "freetheai",
    serviceKinds: ["llm"],
    alias: "fta",
    name: "FreeTheAi",
    icon: "hub",
    color: "#22C55E",
    textIcon: "FTA",
    website: "https://freetheai.org",
    hasFree: false,
    freeNote:
      "No free tier for most accounts since 2026-11-10 (https://docs.freetheai.org/faq, checked 2026-12-07): the gateway is now a paid marketplace funded in crypto; a few older accounts keep free access.",
    passthroughModels: true,
    authHint:
      "Sign up at https://freetheai.org/signup and create an API key. Since 2026-11-10 most accounts need a crypto top-up before requests work; only a few older accounts keep free access.",
  },
  "g4f-groq": {
    id: "g4f-groq",
    serviceKinds: ["llm"],
    alias: "g4fgroq",
    name: "g4f.space — Groq",
    icon: "bolt",
    color: "#F97316",
    textIcon: "G4F",
    website: "https://g4f.space",
    hasFree: false,
    freeNote:
      "Anonymous access to Groq requires proof-of-work cake credits from g4f.dev/chat; alternatively, use a g4f.dev member API key. Limits vary.",
    passthroughModels: true,
    authHint:
      "Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html).",
    notice: {
      text: "Remote third-party gateway: prompts and request metadata leave OmniRoute and are handled by g4f.space. Its Terms and Privacy links were unavailable when last verified on 2026-08-27.",
      apiKeyUrl: "https://g4f.dev/members.html",
    },
  },
  "g4f-gemini": {
    id: "g4f-gemini",
    serviceKinds: ["llm"],
    alias: "g4fgem",
    name: "g4f.space — Gemini",
    icon: "bolt",
    color: "#F97316",
    textIcon: "G4F",
    website: "https://g4f.space",
    hasFree: false,
    freeNote:
      "Anonymous access to Gemini requires proof-of-work cake credits from g4f.dev/chat; alternatively, use a g4f.dev member API key. Limits vary.",
    passthroughModels: true,
    authHint:
      "Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html).",
    notice: {
      text: "Remote third-party gateway: prompts and request metadata leave OmniRoute and are handled by g4f.space. Its Terms and Privacy links were unavailable when last verified on 2026-08-27.",
      apiKeyUrl: "https://g4f.dev/members.html",
    },
  },
  "g4f-pollinations": {
    id: "g4f-pollinations",
    serviceKinds: ["llm"],
    alias: "g4fpol",
    name: "g4f.space — Pollinations",
    icon: "bolt",
    color: "#F97316",
    textIcon: "G4F",
    website: "https://g4f.space",
    hasFree: false,
    freeNote:
      "Anonymous access to Pollinations requires proof-of-work cake credits from g4f.dev/chat; alternatively, use a g4f.dev member API key. Limits vary.",
    passthroughModels: true,
    authHint:
      "Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html).",
    notice: {
      text: "Remote third-party gateway: prompts and request metadata leave OmniRoute and are handled by g4f.space. Its Terms and Privacy links were unavailable when last verified on 2026-08-27.",
      apiKeyUrl: "https://g4f.dev/members.html",
    },
  },
  "g4f-ollama": {
    id: "g4f-ollama",
    serviceKinds: ["llm"],
    alias: "g4foll",
    name: "g4f.space — Ollama",
    icon: "bolt",
    color: "#F97316",
    textIcon: "G4F",
    website: "https://g4f.space",
    hasFree: false,
    freeNote:
      "Anonymous access to hosted Ollama requires proof-of-work cake credits from g4f.dev/chat; alternatively, use a g4f.dev member API key. Limits vary.",
    passthroughModels: true,
    authHint:
      "Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html).",
    notice: {
      text: "Remote third-party gateway: prompts and request metadata leave OmniRoute and are handled by g4f.space. Its Terms and Privacy links were unavailable when last verified on 2026-08-27.",
      apiKeyUrl: "https://g4f.dev/members.html",
    },
  },
  "g4f-nvidia": {
    id: "g4f-nvidia",
    serviceKinds: ["llm"],
    alias: "g4fnv",
    name: "g4f.space — NVIDIA",
    icon: "bolt",
    color: "#F97316",
    textIcon: "G4F",
    website: "https://g4f.space",
    hasFree: false,
    freeNote:
      "Anonymous access to NVIDIA NIM requires proof-of-work cake credits from g4f.dev/chat; alternatively, use a g4f.dev member API key. Limits vary.",
    passthroughModels: true,
    authHint:
      "Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html).",
    notice: {
      text: "Remote third-party gateway: prompts and request metadata leave OmniRoute and are handled by g4f.space. Its Terms and Privacy links were unavailable when last verified on 2026-08-27.",
      apiKeyUrl: "https://g4f.dev/members.html",
    },
  },
  "vercel-ai-gateway": {
    id: "vercel-ai-gateway",
    serviceKinds: ["llm"],
    alias: "vag",
    name: "Vercel AI Gateway",
    icon: "route",
    color: "#111827",
    textIcon: "VAI",
    passthroughModels: true,
    website: "https://vercel.com/docs/ai-gateway",
  },
  llm7: {
    id: "llm7",
    serviceKinds: ["llm"],
    alias: "llm7",
    name: "LLM7.io",
    icon: "hub",
    color: "#6366F1",
    textIcon: "LM",
    website: "https://llm7.io",
    hasFree: false,
    freeNote: "No official free quota published (checked 2026-11-23).",
    authHint:
      "Use any non-empty key (for example 'unused'). If older built-in models return model_unavailable, use Available Models → Import from /models or Auto-Sync; verified live model: gemini-3.1-flash-lite.",
    apiHint:
      "OpenAI-compatible endpoint at https://api.llm7.io/v1. Get an API key at token.llm7.io; no official free quota is published (checked 2026-11-23).",
  },
  llamagate: {
    id: "llamagate",
    serviceKinds: ["llm"],
    alias: "llamagate",
    name: "LlamaGate",
    icon: "gate",
    color: "#16A34A",
    textIcon: "LG",
    website: "https://llamagate.ai",
    hasFree: false,
    subscriptionRisk: true,
    riskNoticeVariant: "deprecated",
    deprecated: true,
    deprecationReason:
      "llamagate.ai no longer exists and llamagate.dev did not answer (checked 2026-12-25).",
  },
  gitlawb: {
    id: "gitlawb",
    serviceKinds: ["llm"],
    alias: "glb",
    name: "Gitlawb Opengateway (MiMo)",
    icon: "hub",
    color: "#10B981",
    textIcon: "GLB",
    website: "https://twigpine.com/opengateway",
    hasFree: true,
    freeNote:
      "At zero balance, MiMo V2.6 Pro allows 30 requests per 5-hour window, subject to a shared daily budget.",
    apiHint:
      "Create an OpenGateway key at https://twigpine.com/opengateway and use https://api.twigpine.com/v1 with xiaomi/mimo-v2.6-pro.",
  },
  nanogpt: {
    id: "nanogpt",
    serviceKinds: ["llm"],
    alias: "nanogpt",
    name: "NanoGPT",
    icon: "chat",
    color: "#4F46E5",
    textIcon: "NG",
    website: "https://nano-gpt.com",
  },
  lunaroute: {
    id: "lunaroute",
    serviceKinds: ["llm"],
    alias: "lr",
    name: "LunaRoute",
    icon: "hub",
    color: "#7C3AED",
    textIcon: "LR",
    website: "https://lunaroute.com",
    authHint:
      "Create a LunaRoute API key in the dashboard, then paste the lr_ key here. OmniRoute sends it as a Bearer token.",
    apiHint:
      "LunaRoute serves /chat/completions, /completions, /responses (also root /responses), /messages, /messages/count_tokens, /embeddings, /rerank, /audio/transcriptions, /audio/preprocess, /audio/preprocess/capabilities, /systemone, /images/generations, /images/uploads, /images/edits, /images/{id}, and /images/{id}/content from https://gw.lunaroute.com. Live catalogs are available at /v1/models, /v1/embeddings/models, /v1/rerank/models, /v1/audio/transcriptions/models, and /v1/images/models.",
  },
  // NaN.Builders (https://nan.builders) — OpenAI-compatible /v1 covering chat, vision,
  // embeddings, STT, TTS, images and rerank; per-model token quotas feed the limits panel.
  nan: {
    id: "nan",
    serviceKinds: ["llm", "imageToText", "embedding", "stt", "tts", "image"],
    alias: "nan",
    name: "NaN.Builders",
    icon: "hub",
    color: "#6D5EF3",
    textIcon: "NaN",
    website: "https://nan.builders",
    apiHint:
      "Create an API key at https://cloud.nan.builders, then paste it here as a Bearer token. OpenAI-compatible base URL: https://api.nan.builders/v1.",
  },
  aimlapi: {
    id: "aimlapi",
    serviceKinds: ["llm", "webSearch", "webFetch"],
    alias: "aiml",
    name: "AI/ML API",
    icon: "hub",
    color: "#6366F1",
    textIcon: "AI",
    website: "https://aimlapi.com",
    hasFree: false,
    freeNote:
      "Free tier paused (2026) — AI/ML API is now pay-as-you-go only (min $20 top-up); no recurring free credits.",
    passthroughModels: true,
  },
  novita: {
    id: "novita",
    serviceKinds: ["llm"],
    alias: "novita",
    name: "Novita AI",
    icon: "auto_awesome",
    color: "#FF4081",
    textIcon: "NV",
    website: "https://novita.ai",
    passthroughModels: true,
    hasFree: true,
    freeNote: "Novita offers $10 in API credit to each side of a successful referral.",
    apiHint:
      "Create an API key and check your balance. Successful referrals earn $10 in API credit.",
  },
  piapi: {
    id: "piapi",
    serviceKinds: ["llm"],
    alias: "pi",
    name: "PiAPI",
    icon: "api",
    color: "#7C4DFF",
    textIcon: "PI",
    website: "https://piapi.ai",
    hasFree: true,
    freeNote:
      "New accounts start with $0.50 in free credits, once (https://piapi.ai, checked 2026-12-07).",
    passthroughModels: true,
  },
  getgoapi: {
    id: "getgoapi",
    serviceKinds: ["llm"],
    alias: "ggo",
    name: "GoAPI",
    icon: "rocket_launch",
    color: "#FF6D00",
    textIcon: "GO",
    website: "https://api.getgoapi.com",
    passthroughModels: true,
  },
  laozhang: {
    id: "laozhang",
    serviceKinds: ["llm"],
    alias: "lz",
    name: "LaoZhang AI",
    icon: "hub",
    color: "#FF1744",
    textIcon: "LZ",
    website: "https://api.laozhang.ai",
    passthroughModels: true,
  },
  thebai: {
    id: "thebai",
    serviceKinds: ["llm"],
    alias: "thebai",
    name: "TheB.AI",
    icon: "hub",
    color: "#3B82F6",
    textIcon: "TB",
    website: "https://theb.ai",
    authHint: "Bearer API key for the TheB.AI OpenAI-compatible gateway.",
    passthroughModels: true,
  },
  bai: {
    id: "bai",
    serviceKinds: ["llm"],
    alias: "bai",
    name: "b.ai",
    icon: "hub",
    color: "#6366F1",
    textIcon: "BA",
    website: "https://b.ai",
    authHint:
      "Bearer API key for the b.ai OpenAI-compatible LLM gateway (distinct from TheB.AI). " +
      "Create a key at https://docs.b.ai, then use https://api.b.ai/v1 as the OpenAI-compatible base URL.",
    passthroughModels: true,
  },
  fenayai: {
    id: "fenayai",
    serviceKinds: ["llm"],
    alias: "fenayai",
    name: "FenayAI",
    icon: "hub",
    color: "#FF9800",
    textIcon: "FN",
    website: "https://fenayai.com",
    authHint: "Bearer API key for the FenayAI OpenAI-compatible gateway.",
    passthroughModels: true,
  },
  empower: {
    id: "empower",
    serviceKinds: ["llm"],
    alias: "empower",
    name: "Empower",
    icon: "hub",
    color: "#14B8A6",
    textIcon: "EM",
    website: "https://docs.empower.dev",
    authHint: "Bearer API key for the Empower OpenAI-compatible endpoint.",
    apiHint:
      "Empower exposes OpenAI-compatible chat on https://app.empower.dev/api/v1 with tool-calling support on empower-functions.",
    passthroughModels: true,
  },
  poe: {
    id: "poe",
    serviceKinds: ["llm"],
    alias: "poe",
    name: "Poe",
    icon: "hub",
    color: "#F97316",
    textIcon: "PO",
    website: "https://creator.poe.com/api-reference",
    authHint: "Bearer API key for the Poe OpenAI-compatible API.",
    apiHint:
      "Poe exposes OpenAI-compatible chat and responses on https://api.poe.com/v1, with authenticated balance checks on /usage/current_balance.",
    passthroughModels: true,
  },
  chutes: {
    id: "chutes",
    alias: "chutes",
    name: "Chutes.ai",
    icon: "hub",
    color: "#06B6D4",
    textIcon: "CH",
    website: "https://chutes.ai",
    hasFree: false,
    freeNote:
      "No free tier as of 2026 — Chutes moved to pay-as-you-go (free Early Access ended 2026-03).",
    authHint: "Bearer API key for the Chutes OpenAI-compatible gateway.",
    passthroughModels: true,
    // dots.ocr (rednote-hilab/dots.ocr) is served via Chutes discovery — no static
    // model entry needed (passthroughModels). Declare imageToText alongside llm
    // (declaring serviceKinds means "llm" must be explicit too, see #10275).
    serviceKinds: ["llm", "imageToText"],
  },
  // Factory AI ("Factory Droids") subscription gateway — the same backend the
  // local `droid` CLI shells into, exposed here as an OpenAI-compatible HTTP
  // endpoint. Auth surface per https://github.com/Factory-AI/droid-sdk-typescript
  // is `FACTORY_API_KEY` (Bearer). Subscription tier uses app.factory.ai quota.
  factory: {
    id: "factory",
    serviceKinds: ["llm"],
    alias: "factory",
    name: "Factory",
    icon: "smart_toy",
    color: "#0F172A",
    textIcon: "FA",
    website: "https://factory.ai",
    authHint: "Bearer API key for the Factory OpenAI-compatible gateway.",
    apiHint:
      "Get your Factory API key at https://app.factory.ai/settings/api-keys, then paste it as a Bearer token. OpenAI-compatible endpoint at https://api.factory.ai/v1.",
    passthroughModels: true,
  },
  bluesminds: {
    id: "bluesminds",
    serviceKinds: ["llm"],
    alias: "bm",
    name: "BluesMinds",
    icon: "psychology",
    color: "#3B82F6",
    textIcon: "BM",
    website: "https://www.bluesminds.com",
    hasFree: false,
    freeNote: "No free credits; usage needs credit bought from the provider (checked 2026-11-23).",
    apiHint:
      "Get your API key at https://www.bluesminds.com. OpenAI-compatible endpoint at https://api.bluesminds.com/v1; usage needs purchased credit (checked 2026-11-23).",
  },
  "freemodel-dev": {
    id: "freemodel-dev",
    serviceKinds: ["llm"],
    alias: "fmd",
    name: "FreeModel.dev",
    icon: "auto_awesome",
    color: "#8B5CF6",
    textIcon: "FM",
    website: "https://freemodel.dev",
    hasFree: true,
    freeNote:
      "$300 free credits on signup — no credit card required. Access GPT-5.4 and GPT-5.5 (OpenAI's latest flagship models) through an OpenAI-compatible API.",
    apiHint:
      "Get $300 free API credits at https://freemodel.dev — no payment info required. OpenAI-compatible endpoint. GPT-5.4 and GPT-5.5 models available.",
  },
  freeaiapikey: {
    id: "freeaiapikey",
    serviceKinds: ["llm"],
    alias: "faik",
    name: "FreeAIAPIKey",
    icon: "vpn_key",
    color: "#F59E0B",
    textIcon: "FK",
    website: "https://freeaiapikey.com",
    apiHint:
      "Discounted API proxy for 40+ models including GPT-5, Claude Opus 4.6, Claude Sonnet 4.6, Qwen 3.5. Get your API key at https://freeaiapikey.com/dashboard. Base URL: https://freeaiapikey.com/v1.",
  },
  zenmux: {
    id: "zenmux",
    serviceKinds: ["llm"],
    alias: "zm",
    name: "ZenMux",
    icon: "neurology",
    color: "#7C3AED",
    textIcon: "ZM",
    website: "https://zenmux.ai",
    hasFree: true,
    freeNote:
      "Free tier includes access to Gemini 3 Flash, DeepSeek V3.2, Grok 4.1 Fast, Mistral Large, and more. Get your API key at https://zenmux.ai.",
    authHint:
      "Use your ZenMux API key in Authorization: Bearer <key>. ZenMux is fully OpenAI-compatible. Base URL: https://zenmux.ai/api/v1.",
    apiHint:
      "ZenMux exposes an OpenAI-compatible chat completions endpoint at /api/v1/chat/completions, plus Anthropic Messages (/api/anthropic/v1/messages) and Google Gemini (/api/vertex-ai) protocol surfaces. OmniRoute uses the OpenAI protocol.",
  },
  openadapter: {
    id: "openadapter",
    serviceKinds: ["llm"],
    alias: "oad",
    name: "OpenAdapter",
    icon: "hub",
    color: "#10B981",
    textIcon: "OD",
    website: "https://openadapter.dev",
    hasFree: true,
    freeNote:
      "Free tier with a generous quota and no credit card — 15+ open-source models with daily quota. Get your API key at https://dashboard.openadapter.in.",
    authHint:
      "Use your OpenAdapter API key in Authorization: Bearer sk-cv-<key>. Fully OpenAI-compatible. API base URL: https://api.openadapter.in/v1.",
    apiHint:
      "OpenAdapter exposes an OpenAI-compatible chat completions endpoint at https://api.openadapter.in/v1/chat/completions, aggregating 70+ open-source models (DeepSeek, Qwen, Kimi, MiniMax, GLM, Llama, Mistral, …). OmniRoute uses the OpenAI protocol.",
  },
  dit: {
    id: "dit",
    serviceKinds: ["llm"],
    alias: "dai",
    name: "DIT.ai",
    icon: "hub",
    color: "#0EA5E9",
    textIcon: "DT",
    website: "https://dit.ai",
    authHint:
      "Use your dit.ai API key in Authorization: Bearer <key>. Fully OpenAI-compatible — a drop-in replacement, just change the base URL to https://api.dit.ai/v1.",
    apiHint:
      "dit.ai (Distributed Intelligence Trade) is an OpenAI-compatible router/gateway with dynamic per-request pricing, exposing /v1/chat/completions at https://api.dit.ai/v1. OmniRoute uses the OpenAI protocol; spend/savings analytics live in the dit.ai dashboard.",
  },
  tokenrouter: {
    id: "tokenrouter",
    serviceKinds: ["llm"],
    alias: "trk",
    name: "TokenRouter",
    icon: "hub",
    color: "#F59E0B",
    textIcon: "TK",
    website: "https://tokenrouter.com",
    hasFree: false,
    freeNote:
      "TokenRouter lists zero-priced models, but its published API limits start at a positive balance. Access without a top-up is unconfirmed.",
    authHint:
      "Use your TokenRouter API key in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: https://api.tokenrouter.com/v1.",
    apiHint:
      "Use a TokenRouter API key at https://api.tokenrouter.com/v1. Check the wallet balance and live model pricing before sending requests.",
  },
  "token-kiosk": {
    id: "token-kiosk",
    serviceKinds: ["llm"],
    alias: "tk",
    name: "Token Kiosk",
    icon: "hub",
    color: "#6366F1",
    textIcon: "TKI",
    website: "https://agent-router.gaib.ai",
    authHint:
      "Use your Token Kiosk API key in Authorization: Bearer <key>. Fully OpenAI-compatible gateway. API base URL: https://agent-router.gaib.ai/v1.",
    apiHint:
      "Token Kiosk is a multi-provider agent LLM routing infrastructure exposing an OpenAI-compatible endpoint at https://agent-router.gaib.ai/v1/chat/completions with auto-fallback and latency routing.",
  },
  sumopod: {
    id: "sumopod",
    serviceKinds: ["llm"],
    alias: "sumopod",
    name: "SumoPod",
    icon: "router",
    color: "#2563EB",
    textIcon: "SP",
    passthroughModels: true,
    website: "https://ai.sumopod.com",
    authHint:
      "Use your SumoPod API key (sk-...) in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: https://ai.sumopod.com/v1.",
    apiHint:
      "SumoPod exposes an OpenAI-compatible chat completions endpoint at https://ai.sumopod.com/v1/chat/completions, plus a live /v1/models catalog. OmniRoute uses the OpenAI protocol and lists models via passthrough.",
  },
  x5lab: {
    id: "x5lab",
    serviceKinds: ["llm"],
    alias: "x5lab",
    name: "X5Lab",
    icon: "router",
    color: "#7C3AED",
    textIcon: "X5",
    passthroughModels: true,
    website: "https://x5lab.dev",
    authHint:
      "Use your X5Lab API key (x5-...) in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: https://api.x5lab.dev/v1.",
    apiHint:
      "X5Lab exposes an OpenAI-compatible chat completions endpoint at https://api.x5lab.dev/v1/chat/completions, plus a live /v1/models catalog. OmniRoute uses the OpenAI protocol and lists models via passthrough.",
  },
  chenzk: {
    id: "chenzk",
    serviceKinds: ["llm"],
    alias: "chenzk",
    name: "Chenzk API",
    icon: "hub",
    color: "#10B981",
    textIcon: "CZ",
    passthroughModels: true,
    website: "https://chenzk.top",
    hasFree: false,
    subscriptionRisk: true,
    riskNoticeVariant: "deprecated",
    deprecated: true,
    deprecationReason:
      "The chenzk.top domain expired (it now points to the registrar's expired-domain page) after the operator announced its retirement for 2026-10-31 (checked 2026-12-07).",
    apiHint:
      "Create an API key at https://chenzk.top/token, then paste it here as a Bearer token. " +
      "OpenAI-compatible endpoint at https://chenzk.top/v1, with a live /v1/models catalog.",
  },
  kenari: {
    id: "kenari",
    serviceKinds: ["llm"],
    alias: "kenari",
    name: "Kenari",
    icon: "hub",
    color: "#B5362A",
    textIcon: "KN",
    passthroughModels: true,
    website: "https://kenari.id",
    hasFree: true,
    subscriptionRisk: true,
    riskNoticeVariant: "unofficial-service",
    freeNote:
      "New accounts can make 50 requests a day and 5 per minute on :free models with a zero balance. Kenari is a third-party gateway whose upstream providers may restrict access.",
    authHint:
      "Use your Kenari API key (kn-...) in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: https://kenari.id/v1.",
    apiHint:
      "Use https://kenari.id/v1/chat/completions with your Kenari API key. Select a model ending in :free to use the zero-balance quota.",
  },
  tokenmarket: {
    id: "tokenmarket",
    serviceKinds: ["llm"],
    alias: "tokenmarket",
    name: "Token Market",
    icon: "hub",
    color: "#2563EB",
    textIcon: "TM",
    passthroughModels: true,
    website: "https://www.tokensmarket.ai",
    authHint:
      "Create an API key in the Token Market console, then paste it here as a Bearer token.",
    apiHint:
      "Token Market provides an OpenAI-compatible API at https://api.tokensmarket.ai/v1 and discovers its current model catalog from /v1/models.",
  },
  tokenharbor: {
    id: "tokenharbor",
    serviceKinds: ["llm"],
    alias: "tokenharbor",
    name: "Token Harbor",
    icon: "anchor",
    color: "#0EA5E9",
    textIcon: "TH",
    passthroughModels: true,
    website: "https://tokenharbor.ai",
    hasFree: true,
    authHint:
      "Create a Token Harbor account and copy your Universal Key from https://tokenharbor.ai/dashboard.",
    apiHint:
      "Token Harbor is OpenAI-compatible. Use the tokenharbor provider prefix with the exact model ID from its live /v1/models catalog; API base URL: https://tokenharbor.ai/v1.",
    freeNote:
      "Selected :free model IDs listed at https://tokenharbor.ai/models?category=free use a personal rolling 7-day list-price allowance and never charge the wallet; free routes have 60 RPM and 1,800 requests/hour per account. Enable free routes first; prompts and responses may be retained after opting in. Model availability can change.",
  },
  jembatanai: {
    id: "jembatanai",
    serviceKinds: ["llm"],
    alias: "jai",
    name: "JembatanAI",
    icon: "hub",
    color: "#047857",
    textIcon: "JA",
    website: "https://jembatanai.com",
    passthroughModels: true,
    authHint: "Get an API key from https://t.me/jembatanai_bot.",
    apiHint:
      "Use only Pay-per-use (PAYG), Token Plan, or Unlimited Reseller Gateway keys. " +
      "Use the full vendor/model ID from your account's catalog at https://freeai.jembatanai.com/v1.",
  },
  aigrow: {
    id: "aigrow",
    serviceKinds: ["llm"],
    alias: "aigrow",
    name: "AIGROW",
    icon: "hub",
    color: "#7C3AED",
    textIcon: "AG",
    passthroughModels: true,
    website: "https://aigrow.gg/ai-api",
    authHint:
      "Sign in at https://aigrow.gg/dashboard, open API access, create a key and paste it here as a Bearer token.",
    apiHint:
      "AIGROW sells prepaid credit for Claude, GPT, Gemini, Grok, Qwen and Kimi models behind an OpenAI-compatible API at https://aigrow.gg/v1. Use the aigrow provider prefix with the exact model ID from its /v1/models catalog.",
  },
  dagon: {
    id: "dagon",
    serviceKinds: ["llm"],
    alias: "dagon",
    name: "Dagon Inference",
    icon: "hub",
    color: "#7C3AED",
    textIcon: "DG",
    passthroughModels: true,
    website: "https://inference.dagon.so",
    authHint:
      "Use a prepaid Dagon Inference API key (it starts with gk_); see https://inference.dagon.so/docs.",
    apiHint:
      "OpenAI-compatible API at https://inference.dagon.so/v1 (Chat Completions and Responses) with Bearer authentication; " +
      "the Anthropic-compatible messages endpoint at https://inference.dagon.so/v1/messages accepts x-api-key. " +
      "The public /v1/models catalog lists each model's context window and maximum output tokens; " +
      "server-side web search is not supported.",
  },
  navy: {
    id: "navy",
    serviceKinds: ["llm"],
    alias: "navy",
    name: "NavyAI",
    icon: "hub",
    color: "#1E3A8A",
    textIcon: "NV",
    passthroughModels: true,
    website: "https://api.navy",
    hasFree: true,
    freeNote:
      "150,000 shared tokens per day on the Free plan. Sign in with Discord (checked 2026-12-01).",
    authHint: "Sign in with Discord, create an API key in the NavyAI dashboard, and paste it here.",
    apiHint:
      "OpenAI-compatible endpoint at https://api.navy/v1 with a live /v1/models catalog that exposes " +
      "per-model token_multiplier and premium flags. Upstream requires an explicit User-Agent header.",
  },
  ainative: {
    id: "ainative",
    serviceKinds: ["llm"],
    alias: "ainative",
    name: "AINative Studio",
    icon: "hub",
    color: "#7C3AED",
    textIcon: "AN",
    passthroughModels: true,
    website: "https://ainative.studio",
    hasFree: false,
    freeNote: "No free tier: the Hobbyist plan is $5/mo after a 3-day trial (checked 2026-11-23).",
    authHint: "Create an API key at ainative.studio, then paste it here as a Bearer token.",
    apiHint:
      "OpenAI-compatible endpoint at https://api.ainative.studio/api/v1 with a public /models catalog (84 models). OmniRoute lists models via passthrough.",
  },
  aion: {
    id: "aion",
    serviceKinds: ["llm"],
    alias: "aion",
    name: "Aion Labs",
    icon: "hub",
    color: "#0EA5E9",
    textIcon: "AI",
    passthroughModels: true,
    website: "https://www.aionlabs.ai",
    hasFree: true,
    freeNote:
      "The free API tier shares 20,000 tokens/day across models. Verify a payment card to activate your API key. Aion does not charge it for verification.",
    authHint:
      "Create an API key at aionlabs.ai and verify a payment card on the Billing page to activate the free tier (the card is never charged), then paste it here as a Bearer token.",
    apiHint:
      "Verify a payment card in Billing to activate your free API key, then use https://api.aionlabs.ai/v1 as your OpenAI-compatible base URL.",
  },
  routeway: {
    id: "routeway",
    serviceKinds: ["llm"],
    alias: "routeway",
    name: "Routeway",
    icon: "hub",
    color: "#F59E0B",
    textIcon: "RW",
    passthroughModels: true,
    website: "https://routeway.ai",
    hasFree: true,
    freeNote:
      "Free models share 200 requests a day. Routeway limits free use to development, testing and experimentation.",
    authHint: "Create a free API key at routeway.ai, then paste it here as a Bearer token.",
    apiHint:
      "Use https://api.routeway.ai/v1 with a model ID ending in :free from the live model list.",
  },
  nara: {
    id: "nara",
    serviceKinds: ["llm"],
    alias: "nara",
    name: "NaraRouter",
    icon: "hub",
    color: "#EC4899",
    textIcon: "NA",
    passthroughModels: true,
    website: "https://bynara.id",
    hasFree: true,
    freeNote:
      "Agnes 2.5 Flash gets 7 million tokens a day with no card. Link Telegram to use the API on the Free plan.",
    authHint:
      "Create a NaraRouter account and an API key. Link Telegram to unlock API requests on a Free account, then paste the key here.",
    apiHint:
      "Use https://router.bynara.id/v1 with agnes-2.5-flash. Free accounts must link Telegram before making API requests.",
  },
  xkiro: {
    id: "xkiro",
    serviceKinds: ["llm"],
    alias: "xkiro",
    name: "xKiro",
    icon: "hub",
    color: "#0EA5E9",
    textIcon: "XK",
    passthroughModels: true,
    website: "https://xkiro.com",
    hasFree: true,
    freeNote:
      "Free chat models share 500,000 tokens a day per account, or 1 million after Telegram verification. No card required.",
    authHint:
      "Create a free account at xkiro.com and paste the key here (Bearer; x-api-key also accepted).",
    apiHint:
      "Use https://api.xkiro.com/v1 and choose a chat model marked free in /v1/models. Free-model requests pause until the daily reset when the allowance runs out.",
  },
  regolo: {
    id: "regolo",
    serviceKinds: ["llm"],
    alias: "regolo",
    name: "Regolo AI",
    icon: "hub",
    color: "#6366F1",
    textIcon: "RG",
    website: "https://regolo.ai",
    passthroughModels: true,
    hasFree: true,
    freeNote:
      "The trial includes 1 million weighted tokens per day for 30 days and requires no card.",
    authHint: "Get your Regolo API key from regolo.ai, then paste it here as a Bearer token.",
    apiHint:
      "Create a trial API key without a card and use it at https://api.regolo.ai/v1. GPT OSS 120B uses one token of the daily allowance per token processed.",
  },
  "naga-ac": {
    id: "naga-ac",
    serviceKinds: ["llm"],
    alias: "naga",
    name: "Naga.ac",
    icon: "bolt",
    color: "#7C3AED",
    textIcon: "NA",
    website: "https://naga.ac",
    docsUrl: "https://docs.naga.ac",
    hasFree: true,
    freeNote:
      "Free models share 100 requests a day across all keys. The model provider may retain requests.",
    passthroughModels: true,
    authHint: "Get API key at naga.ac — Google/GitHub/Discord signup available.",
    apiHint:
      "Use https://api.naga.ac/v1 with a chat model ID ending in :free from the live model list.",
  },
  "void-ai": {
    id: "void-ai",
    serviceKinds: ["llm"],
    alias: "void-ai",
    name: "Void AI",
    icon: "science",
    color: "#111827",
    textIcon: "VA",
    passthroughModels: true,
    website: "https://voidai.app",
    hasFree: true,
    freeNote:
      "The public model catalog marks some models with a free plan requirement, but access is conditional and no numeric quota is confirmed.",
    apiHint:
      "Use https://api.voidai.app/v1 only after confirming authentication, account eligibility and terms. Treat this integration as experimental until the blocked documentation becomes public.",
  },
  helixmind: {
    id: "helixmind",
    serviceKinds: ["llm"],
    alias: "helixmind",
    name: "HelixMind",
    icon: "hub",
    color: "#4F46E5",
    textIcon: "HM",
    passthroughModels: true,
    website: "https://helixmind.online",
    hasFree: false,
    freeNote:
      "Previously circulated 3 RPM/50 RPD and no-card claims were not confirmed during the 2026-08-02 audit; current quota and billing require account verification.",
    apiHint:
      "Create a helix- key and use https://helixmind.online/v1. OpenAI requests use Bearer authentication; the Anthropic-compatible messages endpoint accepts x-api-key.",
  },
  // TabiToken (https://tabitoken.com) — NewAPI-based Claude gateway. Its public pricing
  // endpoint lists a Claude-only catalog (Opus 5 / 4.8, each with a -thinking variant),
  // every model accepting the Anthropic and OpenAI protocols.
  tabitoken: {
    id: "tabitoken",
    serviceKinds: ["llm"],
    alias: "tabitoken",
    name: "TabiToken",
    icon: "hub",
    color: "#F97316",
    textIcon: "TT",
    passthroughModels: true,
    website: "https://tabitoken.com",
    apiHint:
      "Create an sk- key at https://tabitoken.com and use https://tabitoken.com. The Anthropic-compatible /v1/messages endpoint (default) takes x-api-key; /v1/chat/completions takes Bearer.",
  },
  // SeekAi (https://seekai.cc) — QuantumNous New-API aggregator. Live-verified
  // 2026-09-02: GET /api/status → system_name=SeekAi, version=v1.0.0-rc.25,
  // quota_display_type=USD. OpenAI-compatible /v1; models discovered live.
  seekai: {
    id: "seekai",
    serviceKinds: ["llm"],
    alias: "ska",
    name: "SeekAi",
    icon: "hub",
    color: "#0D9488",
    textIcon: "SK",
    passthroughModels: true,
    website: "https://seekai.cc",
    hasFree: true,
    freeNote:
      "Signup credit toward available models; amount and eligibility are set by SeekAi, not OmniRoute.",
    authHint: "Create an API key at https://seekai.cc, then paste it here as a Bearer token.",
    apiHint:
      "Create an API key at https://seekai.cc, then paste it here as a Bearer token. OpenAI-compatible base URL: https://seekai.cc/v1.",
  },
  // Demon Route: OpenAI-compatible, key-gated account model discovery.
  demonroute: {
    id: "demonroute",
    serviceKinds: ["llm"],
    alias: "demonroute",
    name: "Demon Route",
    icon: "hub",
    color: "#6D28D9",
    textIcon: "DR",
    passthroughModels: true,
    website: "https://demonroute.com",
    freeNote:
      "The API uses a prepaid crypto balance. No card or identity verification is required.",
    apiHint:
      "Create an API key at https://demonroute.com, then paste it here as a Bearer token. OpenAI-compatible base URL: https://api.demonroute.com/v1.",
  },
  // DaoXE (https://daoxe.com) — QuantumNous New-API gateway. OpenAI-compatible /v1;
  // /v1/models is key-gated and account-scoped, so models are discovered live.
  daoxe: {
    id: "daoxe",
    serviceKinds: ["llm"],
    alias: "daoxe",
    name: "DaoXE",
    icon: "hub",
    color: "#0F766E",
    textIcon: "DX",
    passthroughModels: true,
    website: "https://daoxe.com",
    apiHint:
      "Create an API token at https://daoxe.com/token, then paste it here as a Bearer token. OpenAI-compatible base URL: https://api.daoxe.com/v1.",
  },
  // Gisoo (https://gisoo.pro) — prepaid multi-model relay. OpenAI-compatible /api/v1;
  // /api/v1/models is public, so models are discovered live. No free tier.
  gisoo: {
    id: "gisoo",
    serviceKinds: ["llm"],
    alias: "gisoo",
    name: "Gisoo",
    icon: "hub",
    color: "#FFC700",
    textIcon: "GS",
    passthroughModels: true,
    website: "https://gisoo.pro",
    freeNote:
      "Free chat is available in the Gisoo app with mobile sign-in. API requests use prepaid credit.",
    apiHint:
      "Create an API key in your Gisoo account, then paste it here as a Bearer token. OpenAI-compatible base URL: https://gisoo.pro/api/v1. Prepaid credit; no free tier.",
  },
  atlascloud: {
    id: "atlascloud",
    alias: "ac",
    name: "Atlas Cloud",
    icon: "cloud_queue",
    color: "#6D5EF5",
    textIcon: "AC",
    website: "https://www.atlascloud.ai",
    apiKeyUrl: "https://www.atlascloud.ai/console/api-keys",
    serviceKinds: ["llm"],
    passthroughModels: true,
  },
  llmtr: {
    id: "llmtr",
    serviceKinds: ["llm"],
    alias: "lt",
    name: "LLMTR",
    icon: "hub",
    color: "#121E40",
    textIcon: "LT",
    passthroughModels: true,
    website: "https://llmtr.com",
  },
  iteracompute: {
    id: "iteracompute",
    alias: "ic",
    name: "IteraCompute",
    icon: "hub",
    color: "#087DFF",
    textIcon: "IC",
    website: "https://iteracompute.com",
    apiKeyUrl: "https://iteracompute.com/api-keys",
    serviceKinds: ["llm"],
    passthroughModels: true,
  },
  // ModAPI (https://modapi.ai) — pay-as-you-go API gateway. OpenAI-compatible /v1;
  // /v1/models needs the key, so models are discovered live after the key is saved.
  modapi: {
    id: "modapi",
    serviceKinds: ["llm"],
    alias: "modapi",
    name: "ModAPI",
    icon: "hub",
    color: "#111827",
    textIcon: "MA",
    passthroughModels: true,
    website: "https://modapi.ai",
    apiKeyUrl: "https://modapi.ai/keys",
    apiHint:
      "Create an API key at https://modapi.ai/keys, then paste it here as a Bearer token. OpenAI-compatible base URL: https://modapi.ai/v1. Pay as you go, billed at a discount on each model's official rate.",
  },
  atlara: {
    id: "atlara",
    alias: "atl",
    name: "Atlara",
    icon: "cloud_queue",
    color: "#2563EB",
    textIcon: "AT",
    website: "https://atlara.ai",
    apiKeyUrl: "https://cloud.atlara.ai",
    serviceKinds: ["llm"],
    passthroughModels: true,
    apiHint:
      "Create an API key at cloud.atlara.ai, then paste it here as a Bearer token. Local-first, OpenAI-compatible API; base URL: https://api.atlara.ai/v1. API docs: https://cloud.atlara.ai/docs.",
  },
  scenepond: {
    id: "scenepond",
    serviceKinds: ["llm"],
    alias: "scenepond",
    name: "Scenepond",
    icon: "router",
    color: "#111827",
    textIcon: "SP",
    passthroughModels: true,
    website: "https://open.scenepond.ai",
    authHint:
      "Create an API key at https://open.scenepond.ai/keys, then paste it here as a Bearer token. OpenAI-compatible endpoint at https://open.scenepond.ai/v1.",
    apiHint:
      "Create an API key at https://open.scenepond.ai/keys, then paste it as a Bearer token. OpenAI-compatible endpoint at https://open.scenepond.ai/v1 (e.g. deepseek-flash, deepseek-v4-pro, gpt-6-luna, gpt-6.1-sol).",
    notice: {
      apiKeyUrl: "https://open.scenepond.ai/keys",
    },
  },
  // Sidehop (https://sidehop.com) — open-weight and uncensored models. OpenAI-compatible /v1;
  // /v1/models is public, so models are discovered live.
  sidehop: {
    id: "sidehop",
    serviceKinds: ["llm"],
    alias: "sidehop",
    name: "Sidehop",
    icon: "hub",
    color: "#111111",
    textIcon: "SH",
    passthroughModels: true,
    website: "https://sidehop.com",
    apiKeyUrl: "https://sidehop.com/dashboard/keys/",
    apiHint:
      "Create an API key at https://sidehop.com/dashboard/keys/, then paste it here as a Bearer token. OpenAI-compatible base URL: https://api.sidehop.com/v1.",
  },
  "aiapi-network": {
    id: "aiapi-network",
    alias: "aiapi-network",
    name: "AI API (aiapi.network)",
    icon: "router",
    color: "#0F766E",
    textIcon: "AP",
    website: "https://aiapi.network",
    apiKeyUrl: "https://aiapi.network/keys",
    serviceKinds: ["llm"],
    passthroughModels: true,
    apiHint:
      "Create an API key at https://aiapi.network/keys, then paste it here as a Bearer token. OpenAI-compatible API; base URL: https://api.aiapi.network/v1. API docs: https://docs.aiapi.network.",
  },
};
