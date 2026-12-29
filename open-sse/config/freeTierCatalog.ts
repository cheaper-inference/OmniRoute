/**
 * Free-tier monthly token budget catalog.
 *
 * Hand-seeded from the 2026-06-05 per-provider research snapshot. Each value is
 * the UPPER-BOUND of a provider's DOCUMENTED recurring monthly free tokens
 * (explicit daily/monthly token cap, or documented RPD × ~800 tokens × 30).
 *
 * Deliberately EXCLUDED (rate-limit-only, no published token cap — theoretical,
 * not granted): tencent, siliconflow, nvidia, baidu, publicai, sparkdesk,
 * gemini (no per-model limits published since 2025-12). Ollama Cloud ended its
 * free tier on 2026-11-09 (#19334).
 * One-time signup credits and discontinued tiers are excluded (do not recur).
 *
 * 2026-11-23 re-audit: each value is the pool-deduped recurring quota of the provider's
 * ungated rows in the per-model catalog (`freeModelCatalog.data.ts`), so the two catalogs
 * agree. Ended offers (mistral, llm7, bluesminds, arcee-ai, huggingchat,
 * huggingface) and doubao (no recurring quota in the per-model catalog) left this map.
 * The restored Nara and Navy quotas require Telegram and Discord, respectively, and stay outside this map.
 */
export type TosVerdict = "ok" | "caution" | "ambiguous" | "avoid" | "unknown";

export const FREE_TIER_BUDGETS: Record<string, number> = {
  groq: 24_000_000,
  "cloudflare-ai": 22_700_000,
  xkiro: 15_000_000,
  bazaarlink: 1_440_000,
  openrouter: 1_200_000,
  cohere: 800_000,
  sambanova: 480_000,
  morph: 160_000,
  kiro: 25_000,
  "zylo-api": 6_000_000,
  requesty: 4_800_000,
  routeway: 4_800_000,
  gitlawb: 3_600_000,
  onomeo: 3_456_000,
  dgrid: 2_400_000,
  "naga-ac": 2_400_000,
  "meganova-ai": 1_200_000,
  "free-ai": 800_000,
  kenari: 1_200_000,
  kiosapi: 1_200_000,
  plugsky: 7_500_000,
  septor: 1_200_000,
  meldport: 3_000_000,
  lucidity: 1_920_000,
  synap: 1_500_000,
  "bee-heossi": 2_000_000,
  miapi: 80_000,
  hanzo: 1_200_000,
  inferbase: 1_200_000,
  jamaibase: 3_000_000,
  dreamprompting: 15_000_000,
  rewind: 150_000,
};

/**
 * Providers whose terms PROHIBIT routing through a self-hosted proxy or forbid
 * non-personal use. Source: ToS attention table in docs/reference/FREE_TIERS.md.
 */
export const FREE_TIER_TOS: Record<string, TosVerdict> = {
  // https://cheapllm.shop/terms (2026-11-27): free inference cannot be shared through a router.
  "cheapllm-shop": "avoid",
  // https://www.neosantara.xyz/en/terms (2026-12-04): the service includes the API and bars automated access.
  neosantara: "avoid",
  // https://literouter.com/terms (2026-12-04): free and credit-based models prohibit scripted pipelines and sharing access.
  literouter: "avoid",
  // https://doc.closeai-asia.com/tutorial/introduction.html (2026-12-07): forwards requests through paid official accounts.
  "closeai-proxy": "avoid",
  // https://doc.dmxapi.cn/jichu.html (2026-12-07): model accounts are shared across all users.
  dmxapi: "avoid",
  // https://libertai.io/terms section 9: pooled, relay, and API-resale services require prior written consent.
  libertai: "avoid",
  // https://apito.ai/en/terms/ (2026-12-07): §§2 and 4.4 prohibit external API relays.
  apito: "avoid",
  "duckduckgo-web": "avoid",
  // https://github.com/bilibili/Index-Translate#option-1-free-online-api-zero-gpu-setup (2026-12-07)
  // Bilibili documents free public access without publishing API-specific terms.
  "bilibili-index-translate": "caution",
  // Section 8.2 authorizes training with client data unless the user opts out (2026-12-02).
  // https://wiki.agnes-ai.com/en/docs/terms-of-service.md
  // https://wiki.agnes-ai.cn/zh-Hans/docs/terms-of-service.md
  agnes: "caution",
  "agnes-cn": "caution",
  agy: "avoid",
  antigravity: "avoid", // Both registered IDs use the same Antigravity integration.
  kiro: "avoid",
  "amazon-q": "avoid",
  "muse-spark-web": "avoid",
  "t3-web": "avoid",
  modal: "avoid",
  nlpcloud: "avoid",
  blackbox: "avoid",
  completions: "avoid",
  fireworks: "avoid",
  "featherless-ai": "avoid",
  friendliai: "avoid",
  ai21: "avoid",
  iflytek: "avoid",
  coze: "avoid",
  // https://docs.coze.cn/guides_terms-of-service.md (2026-12-26): personal, non-commercial use only,
  // and section 5.4 prohibits automated use.
  "coze-cn": "avoid",
  // GitHub Copilot: OmniRoute uses api.githubcopilot.com endpoints that are not
  // published as a general third-party inference API. Personal use via a self-hosted
  // proxy is neither expressly permitted nor expressly forbidden in GitHub's terms
  // (GitHub Terms for Additional Products and Features — GitHub Copilot section,
  // effective 2026-04-27). Classified "ambiguous" pending explicit authorization.
  // Source: github.com/customer-terms/github-copilot-product-specific-terms
  // and docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features
  // (accessed 2026-09-02).
  github: "ambiguous",
  "ghe-copilot": "ambiguous",
  // The provider forwards prompts to the model provider for processing.
  // https://www.jamaibase.com/privacy (2026-12-06), section 4.
  jamaibase: "ambiguous",
  wallaby: "caution",
  impossibl: "caution",
  gonkarouter: "caution",
  vectoree: "caution",
  routerplex: "caution",
  standardcompute: "ok",
  "hpc-ai": "caution",
  "the-grid": "caution",
  "reflection-ai": "caution",
  cometapi: "caution",
  "edenai-run": "caution",
  crusoecloud: "caution",
  "gmi-serving": "caution",
  aiand: "caution",
  coralbricks: "caution",
  cortecs: "ok",
  tensormesh: "caution",
  runanywhere: "caution",
  // https://www.aigocode.com/en/terms-of-service (2026-12-07): resale, aggregation, and proxying require authorization.
  aigocode: "avoid",
  bf16: "ok",
};

export interface FreeTierTotals {
  documentedMonthlyTokens: number;
  providerCount: number;
  byProvider: Array<{ id: string; monthlyTokens: number; tos: TosVerdict }>;
  headline: string;
}

function billions(n: number): string {
  return n >= 1e9 ? (n / 1e9).toFixed(2) + "B" : Math.round(n / 1e6) + "M";
}

/**
 * Sum the documented free-tier budgets. `excludeTosAvoid` drops providers whose
 * terms prohibit proxy use (not usable headroom).
 *
 * @deprecated Superseded by the per-MODEL catalog. Use
 * `computeFreeModelTotals()` from `./freeModelCatalog.ts` — it is the canonical
 * source behind `/api/free-tier/summary`. This per-provider aggregator is retained
 * only for reference; the
 * `FREE_TIER_TOS` map below is still used as the ToS source of truth.
 */
export function computeFreeTierTotals(opts: { excludeTosAvoid?: boolean } = {}): FreeTierTotals {
  const byProvider = Object.entries(FREE_TIER_BUDGETS)
    .map(([id, monthlyTokens]) => ({
      id,
      monthlyTokens,
      tos: (FREE_TIER_TOS[id] ?? "caution") as TosVerdict,
    }))
    .filter((p) => !(opts.excludeTosAvoid && p.tos === "avoid"))
    .sort((a, b) => b.monthlyTokens - a.monthlyTokens);

  const documentedMonthlyTokens = byProvider.reduce((s, p) => s + p.monthlyTokens, 0);
  return {
    documentedMonthlyTokens,
    providerCount: byProvider.length,
    byProvider,
    headline: `over ${billions(documentedMonthlyTokens)} documented free tokens/month across ${byProvider.length}+ providers`,
  };
}
