// HAND-CURATED free-tier catalog — there is no generator; edit the entries below directly.
// Provenance: seeded by the 2026-06-17 per-provider free-tier research pass (50-agent web research +
// adversarial verification); 2026-07-20 added the free tiers of providers we could already route but had
// never mapped (requesty, ovhcloud, agnes, glm), plus two new providers (navy, aihorde), and reconciled
// kilo-gateway against its live /models list; 2026-09-02 re-audited gemini, ollama-cloud, groq, nara and
// mistral against the providers' own pages; 2026-11-23 re-audited every row with a quota, every retired
// offer and the card gates against the providers' own pages (config/quality/free-catalog-evidence.json).
// Retired rows stay here as `discontinued` (0 tokens) for at least one release; their last quota lives in
// freeModelCatalog.retired.data.ts.
// Evidence: every numeric block MUST carry an `// evidence:` comment naming its source class —
//   public-page (a provider page anyone can read), api-public (an unauthenticated provider endpoint), or
//   console-verified <date> por <who> (visible only inside an account console). No evidence ⇒ no number
//   and no new recurring-uncapped claim. New uncapped rows require the per-model evidence ledger in
//   config/quality/free-catalog-evidence.json; frozen legacy debt is not proof of free access.
// Methodology: honest pool-deduped recurring tokens. "recurring-uncapped" = permanently free but no
// published token cap (rate/concurrency-limited) — NOT summed into the steady headline (see freeModelCatalog.ts).
// Deposit-unlock boosts (e.g. OpenRouter $10 -> 1000 RPD) live in FREE_TIER_BOOSTS, not per-record.
// Bump FREE_CATALOG_CURATED_AT on every change to the entries below.
import type { FreeModelBudget } from "./freeModelCatalog.ts";

/**
 * Date this catalog was last curated against provider documentation.
 *
 * Deliberately a literal instead of the data file's mtime: a standalone build
 * rewrites file timestamps on every deploy, which would report a months-old
 * catalog as "updated today". Bump this whenever the entries below change.
 */
export const FREE_CATALOG_CURATED_AT = "2027-01-01";

export const FREE_MODEL_BUDGETS: FreeModelBudget[] = [
  // evidence: api-public https://agentrouter.org/api/status (2026-11-28), the JSON the signup page reads — FAQ
  // "Top-up": "Not supported. Earn: Daily $25 check-in, $50/invite, email bonus draws, official promos.";
  // quota_for_invitee 25000000 at quota_per_unit 500000 (= US$ 50 with an invite). The plain signup value is not
  // published. A dollar credit never becomes tokens here, so creditTokens stays 0 (owner decision 2026-11-21, D53:
  // the provider stays free, tos caution). https://agentrouter.org/api/pricing lists only gpt-6.1-sol and
  // gpt-5.6-sol, so the two Claude ids are discontinued (no quota, no ledger row).
  { provider: "agentrouter", modelId: "claude-opus-4-8", displayName: "Claude Opus 4.8", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agentrouter", tos: "caution" },
  { provider: "agentrouter", modelId: "claude-opus-5", displayName: "Claude Opus 5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agentrouter", tos: "caution" },
  { provider: "agentrouter", modelId: "gpt-5.6-sol", displayName: "GPT-5.6 Sol", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "agentrouter", tos: "caution" },
  // evidence: public-page https://antigravity.google/docs/models?app=antigravity (2026-12-05), "Free & Plus" tab
  // Gemini 4 Hydrogen (Low, Medium, High, Extra) is the only selectable model on the Free & Plus plans:
  // "Greyed-out models are shown for reference and require a paid Google AI Pro or Google AI Ultra plan."
  // Gemini 4 Neon, Gemini 4 Carbon and Claude 5.5 are marked "Paid Pro". No token cap is published; the
  // plan is metered by a weekly and a five-hour limit.
  { provider: "agy", modelId: "gemini-4-hydrogen-xhigh", displayName: "Gemini 4 Hydrogen (XHigh)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-4-hydrogen-high", displayName: "Gemini 4 Hydrogen (High)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-4-hydrogen-medium", displayName: "Gemini 4 Hydrogen (Medium)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-4-hydrogen-low", displayName: "Gemini 4 Hydrogen (Low)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "agy", tos: "avoid" },
  // Left the consumer Antigravity roster: absent from the "Free & Plus" selector on the same page and from
  // the live `agy models` list (CLI 1.5.25, 2026-12-05). Gemini 3.8 Flash remains Enterprise-only.
  { provider: "agy", modelId: "gemini-3.8-flash-high", displayName: "Gemini 3.8 Flash (High)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-3.8-flash-medium", displayName: "Gemini 3.8 Flash (Medium)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-3.8-flash-low", displayName: "Gemini 3.8 Flash (Low)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-pro-agent", displayName: "Gemini 3.1 Pro (High)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-3.1-pro-low", displayName: "Gemini 3.1 Pro (Low)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gemini-3.1-flash-lite", displayName: "Gemini 3.1 Flash Lite", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "claude-opus-4-6-thinking", displayName: "Claude Opus 4.6 (Thinking)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "claude-sonnet-4-6", displayName: "Claude Sonnet 4.6 (Thinking)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  { provider: "agy", modelId: "gpt-oss-120b-medium", displayName: "GPT-OSS 120B (Medium)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agy", tos: "avoid" },
  // evidence: public-page https://www.ai21.com/pricing/ (2026-11-27)
  // “$10 credits for 7 days.”
  { provider: "ai21", modelId: "jamba-large-1.7", displayName: "jamba-large-1.7", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "ai21", tos: "avoid", gates: ["new-accounts-only"] },
  { provider: "ai21", modelId: "jamba-mini-2", displayName: "jamba-mini-2", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "ai21", tos: "avoid", gates: ["new-accounts-only"] },
  // evidence: public-page https://api.airforce/models/ (2026-12-01) lists five formerly free IDs as paid.
  // A Free key returned HTTP 402 (paid_model_required) for both remaining advertised models on 2026-12-03.
  { provider: "api-airforce", modelId: "x-ai/grok-3", displayName: "Grok-3 (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "api-airforce", tos: "caution" },
  { provider: "api-airforce", modelId: "x-ai/grok-2-1212", displayName: "Grok-2 1212 (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "api-airforce", tos: "caution" },
  { provider: "api-airforce", modelId: "anthropic/claude-3.7-sonnet", displayName: "Claude 3.7 Sonnet (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "api-airforce", tos: "caution" },
  { provider: "api-airforce", modelId: "qwen/qwen3-32b", displayName: "Qwen3 32B (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "api-airforce", tos: "caution" },
  { provider: "api-airforce", modelId: "moonshot/kimi-k2.6", displayName: "Kimi K2.6 (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "api-airforce", tos: "caution" },
  { provider: "api-airforce", modelId: "google/gemini-2.5-flash", displayName: "Gemini 2.5 Flash (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "api-airforce", tos: "caution" },
  { provider: "api-airforce", modelId: "deepseek/deepseek-v3", displayName: "DeepSeek V3 (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "api-airforce", tos: "caution" },
  // evidence: public-page https://docs.arcee.ai/get-started/pricing (2026-11-23) — paid prices only, no free,
  // trial or credit. Retired on 2026-11-23 (reason paid-only); last quota in freeModelCatalog.retired.data.ts.
  { provider: "arcee-ai", modelId: "arcee-ai/trinity-large-preview:free", displayName: "Arcee Trinity Large Preview (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "arcee-free", tos: "caution" },
  // evidence: public-page https://platform.baichuan-ai.com/prices (2026-12-07) — Baichuan4 costs 0.1元/千tokens.
  { provider: "baichuan", modelId: "Baichuan4", displayName: "Baichuan 4", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "baichuan", tos: "ambiguous" },
  // evidence: public-page https://cloud.baidu.com/product/qianfan.html (2026-12-02)
  // “在线推理支持按量后付费、按量包、按 TPM”
  { provider: "baidu", modelId: "ernie-4.0-8k", displayName: "ERNIE 4.0 8K", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "baidu", tos: "caution" },
  // evidence: public-page https://bazaarlink.ai/free (2026-11-23) — "No credit: 10 RPM and 60 weighted units/day.
  // … Shared across free models." The home page routes model = "auto:free" to the free models; none of the named
  // ids below is on the free list ⇒ discontinued. 60 units × 800 tokens × 30 = 1.44M, one pool, in requests.
  { provider: "bazaarlink", modelId: "auto:free", displayName: "Auto Free (Zero Cost)", monthlyTokens: 1440000, creditTokens: 0, freeType: "recurring-daily", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "claude-opus-4.7", displayName: "Claude Opus 4.7", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "claude-sonnet-4.6", displayName: "Claude Sonnet 4.6", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "claude-haiku-4.5", displayName: "Claude Haiku 4.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gpt-5.5", displayName: "GPT-5.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gpt-5.4", displayName: "GPT-5.4", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gpt-5.4-mini", displayName: "GPT-5.4 Mini", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gpt-5.4-nano", displayName: "GPT-5.4 Nano", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "grok-4.3", displayName: "Grok 4.3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "grok-4.20", displayName: "Grok 4.20", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gemini-3.1-pro-preview", displayName: "Gemini 3.1 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gemini-3-flash-preview", displayName: "Gemini 3 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gemini-3.1-flash-lite-preview", displayName: "Gemini 3.1 Flash Lite", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gemma-4-31b-it", displayName: "Gemma 4 31B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "gemma-4-26b-a4b-it", displayName: "Gemma 4 26B A4B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "deepseek-v3.2", displayName: "DeepSeek V3.2", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "kimi-k2.6", displayName: "Kimi K2.6", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "kimi-k2.5", displayName: "Kimi K2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "glm-5.1", displayName: "GLM 5.1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "glm-5", displayName: "GLM 5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "mimo-v2.5-pro", displayName: "MiMo-V2.5-Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "mimo-v2.5", displayName: "MiMo-V2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "minimax-m2.7", displayName: "MiniMax M2.7", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "minimax-m2.5", displayName: "MiniMax M2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "llama-4-maverick", displayName: "Llama 4 Maverick", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "llama-4-scout", displayName: "Llama 4 Scout", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "llama-3.3-70b-instruct", displayName: "Llama 3.3 70B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "qwen3.6-plus", displayName: "Qwen 3.6 Plus", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "mistral-large-2512", displayName: "Mistral Large 3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "mistral-medium-3.1", displayName: "Mistral Medium 3.1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "mistral-small-2603", displayName: "Mistral Small 4", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  { provider: "bazaarlink", modelId: "nemotron-3-super-120b-a12b", displayName: "Nemotron 3 Super", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bazaarlink", tos: "caution" },
  // evidence: public-page https://docs.blackbox.ai/enterprise/introduction (2026-12-02)
  // “Each key is tied to the organisation and shares the organisation's credits.”
  { provider: "blackbox", modelId: "gpt-4o", displayName: "GPT-4o", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "blackbox", tos: "avoid" },
  { provider: "blackbox", modelId: "gemini-2.5-flash", displayName: "Gemini 2.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "blackbox", tos: "avoid" },
  { provider: "blackbox", modelId: "claude-sonnet-4", displayName: "Claude Sonnet 4", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "blackbox", tos: "avoid" },
  { provider: "blackbox", modelId: "deepseek-v3", displayName: "DeepSeek V3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "blackbox", tos: "avoid" },
  { provider: "blackbox", modelId: "blackboxai", displayName: "Blackbox AI", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "blackbox", tos: "avoid" },
  { provider: "blackbox", modelId: "blackboxai-pro", displayName: "Blackbox AI Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "blackbox", tos: "avoid" },
  // evidence: public-page https://bluesminds.com and api-public https://api.bluesminds.com/api/status (2026-11-23)
  // — no free offer; the status notice says "contact for buying credit", and /api/pricing has no zero-priced
  // model. Retired on 2026-11-23 (reason ended); last quota in freeModelCatalog.retired.data.ts.
  { provider: "bluesminds", modelId: "gpt-4o", displayName: "GPT-4o", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "gpt-4o-mini", displayName: "GPT-4o Mini", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "gpt-4.1", displayName: "GPT-4.1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "gpt-4.1-mini", displayName: "GPT-4.1 Mini", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "gpt-4.1-nano", displayName: "GPT-4.1 Nano", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "claude-sonnet-4-5", displayName: "Claude Sonnet 4.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "claude-haiku-4-5", displayName: "Claude Haiku 4.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "gemini-2.0-flash", displayName: "Gemini 2.0 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "gemini-2.0-flash-exp", displayName: "Gemini 2.0 Flash (Exp)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "deepseek-reasoner", displayName: "DeepSeek Reasoner", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "deepseek-chat", displayName: "DeepSeek Chat", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "qwen-plus", displayName: "Qwen Plus", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "qwen-turbo", displayName: "Qwen Turbo", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "kimi-k2", displayName: "Kimi K2", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "kimi-k2-thinking", displayName: "Kimi K2 Thinking", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "glm-4.7", displayName: "GLM 4.7", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "glm-4-flash", displayName: "GLM 4 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "minimax-m2.5", displayName: "MiniMax M2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "claude-opus-4-5", displayName: "Claude Opus 4.5 (VIP)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "gemini-2.5-pro", displayName: "Gemini 2.5 Pro (VIP)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "grok-3", displayName: "Grok-3 (VIP)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  { provider: "bluesminds", modelId: "qwen-max", displayName: "Qwen Max (VIP)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "bluesminds", tos: "ambiguous" },
  // evidence: public-page https://ai.byteplus.com/ark/region:ap-southeast-1/docs/free-tokens-only-mode (2026-12-07).
  // "In this mode, calls to the inference API consume only the 500k free tokens granted by the platform."
  // https://ai.byteplus.com/ark/region:ap-southeast-1/docs/free-inference-quota:
  // "Free inference quota is calculated separately for different models and shared under the primary account."
  // Only verified new accounts qualify. Free Tokens Only mode is opt-in, so the catalog does not promise a hard stop.
  { provider: "byteplus", modelId: "dola-seed-2-1-turbo-260628", displayName: "Dola Seed 2.1 Turbo", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "seed-2-0-lite-260428", displayName: "Seed 2.0 Lite", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "seed-2-0-mini-260428", displayName: "Seed 2.0 Mini", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "seed-2-0-code-preview-260328", displayName: "Seed 2.0 Code Preview", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "seed-2-0-pro-260328", displayName: "Seed 2.0 Pro", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "deepseek-v4-1-flash-economy-261017", displayName: "DeepSeek V4.1 Flash Economy", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "deepseek-v4-1-flash-261017", displayName: "DeepSeek V4.1 Flash", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "deepseek-v4-1-flash-260910", displayName: "DeepSeek V4.1 Flash (260910)", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "deepseek-v4-pro-ga-260813", displayName: "DeepSeek V4 Pro GA", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "deepseek-v4-flash-ga-260731", displayName: "DeepSeek V4 Flash GA", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "deepseek-v4-flash-260425", displayName: "DeepSeek V4 Flash", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "deepseek-v4-pro-260425", displayName: "DeepSeek V4 Pro", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "glm-5-3-flash-260828", displayName: "GLM 5.3 Flash", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  { provider: "byteplus", modelId: "glm-5-2-260617", displayName: "GLM 5.2", monthlyTokens: 0, creditTokens: 500000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "new-accounts-only"] },
  // evidence: public-page https://docs.bytez.com/model-api/docs/billing.md (2026-12-04).
  // The Free plan publishes $1 in credits and "Credits refresh every 4 weeks."
  // This is a currency balance for inference by the second. The authenticated model list is required
  // to verify Free-plan access for the exact Mistral ID; retain the existing unmetered row.
  { provider: "bytez", modelId: "mistralai/Mistral-7B-Instruct-v0.3", displayName: "mistralai/Mistral-7B-Instruct-v0.3", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-credit", poolKey: "bytez", tos: "ambiguous" },
  // evidence: public-page https://inference-docs.cerebras.ai/support/deprecation (2026-12-04)
  // lists zai-glm-4.7 as deprecated; the shared catalog still lists GPT OSS 120B.
  // https://www.cerebras.ai/pricing: the $5 promotion requires a payment method and expires after
  // 30 days. Access pauses on expiry or exhaustion, and paid usage is not activated automatically.
  // Keep the existing signup row at zero tokens. Q7 excludes new rows for the promotion.
  { provider: "cerebras", modelId: "zai-glm-4.7", displayName: "GLM 4.7", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "cerebras", tos: "caution" },
  { provider: "cerebras", modelId: "gpt-oss-120b", displayName: "GPT OSS 120B", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "cerebras", tos: "caution", gates: ["card"], hardStopGuaranteed: true },
  // evidence: public-page https://developers.cloudflare.com/workers-ai/platform/pricing/ (2026-12-01) — "Our free
  // allocation allows anyone to use a total of 10,000 Neurons per day at no charge." The allocation is shared, so it
  // sits on one row: @cf/zai-org/glm-4.7-flash at "5500 neurons per M input tokens 36400 neurons per M output
  // tokens" ⇒ 22.7M tokens/month at a 3:1 input/output mix (llama-3.3-70b-instruct-fp8-fast would be 4.2M, so it
  // carries 0). Published in neurons (FREE_QUOTA_UNIT). Free accounts hit an error at the cap.
  // https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/ lists four IDs
  // below that return HTTP 410 since 2026-11-20. They carried no quota of their own.
  { provider: "cloudflare-ai", modelId: "@cf/mistral/mistral-7b-instruct-v0.2-lora", displayName: "Mistral 7B (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/qwen/qwen2.5-coder-32b-instruct", displayName: "Qwen 2.5 Coder 32B (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b", displayName: "DeepSeek R1 Distill 32B (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", displayName: "Llama 3.3 70B (FP8 Fast 🆓 ~150 resp/day)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/meta/llama-3.2-3b-instruct", displayName: "Llama 3.2 3B (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/qwen/qwq-32b", displayName: "QwQ 32B (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/zai-org/glm-4.7-flash", displayName: "GLM 4.7 Flash (🆓)", monthlyTokens: 22700000, creditTokens: 0, freeType: "recurring-daily", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/moonshotai/kimi-k2.6", displayName: "Kimi K2.6 (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/google/gemma-4-26b-a4b-it", displayName: "Gemma 4 26B (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "cloudflare-ai", tos: "caution" },
  { provider: "cloudflare-ai", modelId: "@cf/mistralai/mistral-small-3.1-24b-instruct", displayName: "Mistral Small 3.1 24B (🆓)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "cloudflare-ai", tos: "caution", hardStopGuaranteed: true },
  // evidence: public-page https://docs.cohere.com/docs/rate-limits (2026-11-23) — "Trial keys … are limited to
  // 1,000 API calls a month." 1,000 × 800 = 800K, one pool, in requests.
  { provider: "cohere", modelId: "command-a-reasoning-08-2025", displayName: "Command A Reasoning (Aug 2025)", monthlyTokens: 800000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "cohere", tos: "caution", trainsOnPrompts: true },
  { provider: "cohere", modelId: "command-a-vision-07-2025", displayName: "Command A Vision (Jul 2025)", monthlyTokens: 800000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "cohere", tos: "caution", trainsOnPrompts: true },
  { provider: "cohere", modelId: "command-a-03-2025", displayName: "Command A (Mar 2025)", monthlyTokens: 800000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "cohere", tos: "caution", trainsOnPrompts: true },
  { provider: "cohere", modelId: "command-r7b-12-2024", displayName: "Command R7B (Dec 2024)", monthlyTokens: 800000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "cohere", tos: "caution", trainsOnPrompts: true },
  { provider: "cohere", modelId: "command-r-plus-08-2024", displayName: "Command R Plus (Aug 2024)", monthlyTokens: 800000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "cohere", tos: "caution", trainsOnPrompts: true },
  { provider: "cohere", modelId: "command-r-08-2024", displayName: "Command R (Aug 2024)", monthlyTokens: 800000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "cohere", tos: "caution", trainsOnPrompts: true },
  // evidence: api-public https://api.coze.com/v1/chat/completions (2026-12-02)
  // "The requested API endpoint POST /v1/chat/completions does not exist." Coze documents an agent API.
  // evidence: public-page https://deepinfra.com/pricing (2026-11-27)
  // “To get started, add a card or pre-pay.”
  { provider: "deepinfra", modelId: "anthropic/claude-4-opus", displayName: "anthropic/claude-4-opus", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "anthropic/claude-4-sonnet", displayName: "anthropic/claude-4-sonnet", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "openai/gpt-oss-120b", displayName: "openai/gpt-oss-120b", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "openai/gpt-oss-20b", displayName: "openai/gpt-oss-20b", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "google/gemma-4-31B-it", displayName: "google/gemma-4-31B-it", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "google/gemma-4-26B-A4B-it", displayName: "google/gemma-4-26B-A4B-it", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "nvidia/NVIDIA-Nemotron-3-Super-120B-A12B", displayName: "nvidia/NVIDIA-Nemotron-3-Super-120B-A12B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning", displayName: "nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8", displayName: "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "meta-llama/Llama-4-Scout-17B-16E-Instruct", displayName: "meta-llama/Llama-4-Scout-17B-16E-Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "meta-llama/Llama-3.3-70B-Instruct-Turbo", displayName: "meta-llama/Llama-3.3-70B-Instruct-Turbo", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "NousResearch/Hermes-3-Llama-3.1-405B", displayName: "NousResearch/Hermes-3-Llama-3.1-405B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "deepseek-ai/DeepSeek-V4-Pro", displayName: "deepseek-ai/DeepSeek-V4-Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "deepseek-ai/DeepSeek-V4-Flash", displayName: "deepseek-ai/DeepSeek-V4-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "zai-org/GLM-5.1", displayName: "zai-org/GLM-5.1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "moonshotai/Kimi-K2.6", displayName: "moonshotai/Kimi-K2.6", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "MiniMaxAI/MiniMax-M2.5", displayName: "MiniMaxAI/MiniMax-M2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "Qwen/Qwen3.6-35B-A3B", displayName: "Qwen/Qwen3.6-35B-A3B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "Qwen/Qwen3.5-397B-A17B", displayName: "Qwen/Qwen3.5-397B-A17B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "Qwen/Qwen3.5-122B-A10B", displayName: "Qwen/Qwen3.5-122B-A10B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "XiaomiMiMo/MiMo-V2.5-Pro", displayName: "XiaomiMiMo/MiMo-V2.5-Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  { provider: "deepinfra", modelId: "XiaomiMiMo/MiMo-V2.5", displayName: "XiaomiMiMo/MiMo-V2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepinfra", tos: "caution" },
  // evidence: public-page https://api-docs.deepseek.com/quick_start/pricing/ (2026-11-27)
  // “The corresponding fees will be directly deducted from your topped-up balance or granted balance”
  // Pricing lists deepseek-flash as the current API ID and does not promise a signup grant.
  { provider: "deepseek", modelId: "deepseek-v4-pro", displayName: "DeepSeek V4 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepseek", tos: "ok" },
  { provider: "deepseek", modelId: "deepseek-flash", displayName: "DeepSeek Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "deepseek", tos: "ok" },
  // evidence: public-page https://docs.volcengine.com/docs/ark/free-inference-quota?lang=zh (2026-11-27)
  // “免费推理额度，不同模型分别计算，主账号下共享。”
  { provider: "doubao", modelId: "doubao-seed-2-1-pro-260915", displayName: "Doubao Seed 2.1 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "doubao", tos: "ambiguous", gates: ["region"] },
  { provider: "doubao", modelId: "doubao-seed-2-1-lite-260915", displayName: "Doubao Seed 2.1 Lite", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "doubao", tos: "ambiguous", gates: ["region"] },
  { provider: "doubao", modelId: "doubao-seed-2-1-turbo-260628", displayName: "Doubao Seed 2.1 Turbo", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "doubao", tos: "ambiguous", gates: ["region"] },
  { provider: "duckduckgo-web", modelId: "gpt-5.4-mini", displayName: "GPT-5.4 Mini", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "duckduckgo-web", tos: "avoid" },
  { provider: "duckduckgo-web", modelId: "gpt-5.6-luna", displayName: "GPT-5.6 Luna", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "duckduckgo-web", tos: "avoid" },
  { provider: "duckduckgo-web", modelId: "claude-haiku-4-5", displayName: "Claude Haiku 4.5", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "duckduckgo-web", tos: "avoid" },
  { provider: "duckduckgo-web", modelId: "mistral-small-2603", displayName: "Mistral Small 4", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "duckduckgo-web", tos: "avoid" },
  { provider: "duckduckgo-web", modelId: "tinfoil/gpt-oss-120b", displayName: "gpt-oss 120B", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "duckduckgo-web", tos: "avoid" },
  { provider: "duckduckgo-web", modelId: "tinfoil/gemma4-31b", displayName: "Gemma 4 31B", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "duckduckgo-web", tos: "avoid" },
  // evidence: public-page https://docs.fireworks.ai/faq-new/billing-pricing/how-does-billing-and-credit-usage-work (2026-11-27)
  // “Add a valid payment method and billing address, then purchase credits.”
  { provider: "fireworks", modelId: "deepseek-v4-flash", displayName: "DeepSeek V4 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "deepseek-v4-pro", displayName: "DeepSeek V4 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "glm-5p1", displayName: "GLM 5.1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "gpt-oss-120b", displayName: "OpenAI gpt-oss-120b", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "gpt-oss-20b", displayName: "OpenAI gpt-oss-20b", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "kimi-k2p5", displayName: "Kimi K2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "kimi-k2p6", displayName: "Kimi K2.6", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "minimax-m2p5", displayName: "MiniMax M2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "minimax-m2p7", displayName: "MiniMax M2.7", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "fireworks", modelId: "qwen3p6-plus", displayName: "Qwen3.6 Plus", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "fireworks", tos: "avoid" },
  { provider: "freemodel-dev", modelId: "gpt-5.5", displayName: "GPT-5.5", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "freemodel-dev", tos: "unknown" },
  { provider: "freemodel-dev", modelId: "gpt-5.4", displayName: "GPT-5.4", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "freemodel-dev", tos: "unknown" },
  { provider: "freemodel-dev", modelId: "gpt-5.4-mini", displayName: "GPT-5.4 Mini", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "freemodel-dev", tos: "unknown" },
  { provider: "freemodel-dev", modelId: "gpt-5.3-codex", displayName: "GPT-5.3 Codex", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "freemodel-dev", tos: "unknown" },
  // evidence: public-page https://friendli.ai/docs/guides/suite/credits.md (2026-12-02)
  // “Purchase credits ($10 minimum) to continue using the platform.”
  { provider: "friendliai", modelId: "meta-llama-3.1-70b-instruct", displayName: "meta-llama-3.1-70b-instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "friendliai", tos: "avoid" },
  { provider: "friendliai", modelId: "meta-llama-3.1-8b-instruct", displayName: "meta-llama-3.1-8b-instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "friendliai", tos: "avoid" },
  // evidence: public-page https://ai.google.dev/gemini-api/docs/rate-limits (2026-08-18) — the per-model
  // free-tier table was removed on 2025-12-23; the page now only says limits "can be viewed in Google AI
  // Studio" and are "applied per project". No published token/RPD figure ⇒ recurring-uncapped (listed,
  // never summed). Re-verify if Google republishes a table.
  { provider: "gemini", modelId: "gemini-2.5-flash", displayName: "Gemini 2.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gemini-free", tos: "caution", trainsOnPrompts: true },
  { provider: "gemini", modelId: "gemini-2.5-flash-lite", displayName: "Gemini 2.5 Flash-Lite", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gemini-free", tos: "caution", trainsOnPrompts: true },
  { provider: "gemini", modelId: "gemini-3-flash-preview", displayName: "Gemini 3 Flash Preview", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gemini-free", tos: "caution", trainsOnPrompts: true },
  { provider: "gemini", modelId: "gemini-3.1-flash-lite", displayName: "Gemini 3.1 Flash-Lite", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gemini-free", tos: "caution", trainsOnPrompts: true },
  // Google Gemini Developer API pricing lists Standard Free Tier
  // input/output as free of charge for the current Flash generations below.
  // Keep them in the shipped decision catalog so importFreeModelsOnly does not
  // discard freshly auto-discovered models and make the authoritative live
  // catalog reject otherwise valid Gemini API models.
  { provider: "gemini", modelId: "gemini-3.5-flash-lite", displayName: "Gemini 3.5 Flash-Lite", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gemini-free", tos: "caution", trainsOnPrompts: true },
  { provider: "gemini", modelId: "gemini-3.6-flash", displayName: "Gemini 3.6 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gemini-free", tos: "caution", trainsOnPrompts: true },
  { provider: "gemini", modelId: "gemini-3.8-flash", displayName: "Gemini 3.8 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gemini-free", tos: "caution", trainsOnPrompts: true },
  // evidence: public-page https://docs.bigmodel.cn/cn/coding-plan/overview.md (2026-11-27)
  // “所有套餐均支持 **GLM-5.4**、GLM-5.3、GLM-5.3-Flash。”
  // Free Flash pricing applies to the standard API. Reconcile those routes under bigmodel in W12.
  { provider: "glm-cn", modelId: "glm-4-flash", displayName: "GLM-4-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "glm-cn", tos: "ok" },
  { provider: "glm-cn", modelId: "glm-4.7-flash", displayName: "GLM-4.7-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "glm-cn", tos: "ok" },
  // evidence: public-page https://console.groq.com/docs/rate-limits.md (2026-11-23) — "| openai/gpt-oss-120b | 30 |
  // 1K | 8K | 200K |" … "| qwen/qwen3.8-27b | 30 | 1K | 8K | 200K |": 200K TPD per model for the four live models
  // below. 200K × 30 = 6M per model; the cap is per model, so each row counts on its own (poolKey null).
  // https://console.groq.com/docs/deprecations.md (2026-11-23) — "qwen/qwen3.6-27b | 09/14/26 | qwen/qwen3.8-27b"
  // ⇒ discontinued. hardStopGuaranteed: same rate-limits page — "When you exceed rate limits, our API returns a 429
  // Too Many Requests"; https://console.groq.com/docs/billing-faqs — the Free tier has no payment method on file.
  // Retired earlier (deprecations): llama-4-scout and qwen3-32b (2026-07-17), llama-3.3-70b-versatile (2026-08-16)
  // — deliberately absent below.
  { provider: "groq", modelId: "openai/gpt-oss-120b", displayName: "GPT-OSS 120B", monthlyTokens: 6000000, creditTokens: 0, freeType: "recurring-daily", poolKey: null, tos: "caution", hardStopGuaranteed: true },
  { provider: "groq", modelId: "openai/gpt-oss-20b", displayName: "GPT-OSS 20B", monthlyTokens: 6000000, creditTokens: 0, freeType: "recurring-daily", poolKey: null, tos: "caution", hardStopGuaranteed: true },
  { provider: "groq", modelId: "openai/gpt-oss-safeguard-20b", displayName: "GPT-OSS Safeguard 20B", monthlyTokens: 6000000, creditTokens: 0, freeType: "recurring-daily", poolKey: null, tos: "caution", hardStopGuaranteed: true },
  { provider: "groq", modelId: "qwen/qwen3.6-27b", displayName: "Qwen3.6 27B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution", hardStopGuaranteed: true },
  { provider: "groq", modelId: "qwen/qwen3.8-27b", displayName: "Qwen3.8 27B", monthlyTokens: 6000000, creditTokens: 0, freeType: "recurring-daily", poolKey: null, tos: "caution", hardStopGuaranteed: true },
  // evidence: public-page https://huggingface.co/docs/inference-providers/pricing (2026-11-23) — "Free Users None
  // - yes (credits purchase required)". Retired on 2026-11-23 (reason paid-only); last quota in
  // freeModelCatalog.retired.data.ts.
  { provider: "huggingchat", modelId: "baidu/ERNIE-4.5-VL-424B-A47B-Base-PT", displayName: "ERNIE 4.5 VL 424B A47B Base PT", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "CohereLabs/c4ai-command-r7b-12-2024", displayName: "Command R7B 12-2024", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "CohereLabs/command-a-reasoning-08-2025", displayName: "Command A Reasoning 08-2025", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "CohereLabs/command-a-vision-07-2025", displayName: "Command A Vision 07-2025", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "deepseek-ai/DeepSeek-V4-Pro", displayName: "DeepSeek V4 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "deepseek-ai/DeepSeek-V4-Flash", displayName: "DeepSeek V4 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "google/gemma-4-31B-it", displayName: "Gemma 4 31B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "google/gemma-4-26B-A4B-it", displayName: "Gemma 4 26B A4B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "inclusionAI/Ling-2.6-1T", displayName: "Ling 2.6 1T", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "meta-llama/Llama-4-Scout-17B-16E-Instruct", displayName: "Llama 4 Scout 17B 16E Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8", displayName: "Llama 4 Maverick 17B 128E Instruct FP8", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "MiniMaxAI/MiniMax-M3", displayName: "MiniMax M3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "moonshotai/Kimi-K2.7-Code", displayName: "Kimi K2.7 Code", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "moonshotai/Kimi-K2.6", displayName: "Kimi K2.6", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-NVFP4", displayName: "NVIDIA Nemotron 3 Ultra 550B A55B NVFP4", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "openai/gpt-oss-120b", displayName: "GPT-OSS 120B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "openai/gpt-oss-20b", displayName: "GPT-OSS 20B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "Qwen/Qwen3.5-122B-A10B", displayName: "Qwen3.5 122B A10B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "Qwen/Qwen3.5-397B-A17B", displayName: "Qwen3.5 397B A17B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "Qwen/Qwen3.6-27B", displayName: "Qwen3.6 27B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "Qwen/Qwen3.6-35B-A3B", displayName: "Qwen3.6 35B A3B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "stepfun-ai/Step-3.7-Flash", displayName: "Step 3.7 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "XiaomiMiMo/MiMo-V2.5-Pro", displayName: "MiMo V2.5 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  { provider: "huggingchat", modelId: "zai-org/GLM-5.2", displayName: "GLM 5.2", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingchat", tos: "caution" },
  // evidence: same page as huggingchat (2026-11-23) — "Free users can use Inference Providers by purchasing
  // credits, or by upgrading to PRO". Retired on 2026-11-23 (reason paid-only).
  { provider: "huggingface", modelId: "meta-llama/llama-3.1-8b-instruct", displayName: "Llama 3.1 8B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingface", tos: "caution" },
  { provider: "huggingface", modelId: "meta-llama/llama-3.2-11b-instruct", displayName: "Llama 3.2 11B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingface", tos: "caution" },
  { provider: "huggingface", modelId: "mistralai/mistral-7b-instruct", displayName: "Mistral 7B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingface", tos: "caution" },
  { provider: "huggingface", modelId: "google/gemma-2-9b-it", displayName: "Gemma 2 9B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingface", tos: "caution" },
  { provider: "huggingface", modelId: "Qwen/Qwen2.5-7B-Instruct", displayName: "Qwen 2.5 7B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingface", tos: "caution" },
  { provider: "huggingface", modelId: "deepseek-ai/DeepSeek-V3", displayName: "DeepSeek V3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "huggingface", tos: "caution" },
  // evidence: public-page https://www.hyperbolic.ai/docs/inference/overview (2026-11-27)
  // “Personal accounts on the Free Tier can’t use inference. To upgrade, make a one-time deposit of $5 or more.”
  // The phone-verification credit is usable only after upgrading a personal account to Pro.
  { provider: "hyperbolic", modelId: "Qwen/QwQ-32B", displayName: "QwQ 32B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  { provider: "hyperbolic", modelId: "deepseek-ai/DeepSeek-R1", displayName: "DeepSeek R1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  { provider: "hyperbolic", modelId: "deepseek-ai/DeepSeek-V3", displayName: "DeepSeek V3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  { provider: "hyperbolic", modelId: "meta-llama/Llama-3.3-70B-Instruct", displayName: "Llama 3.3 70B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  { provider: "hyperbolic", modelId: "meta-llama/Llama-3.2-3B-Instruct", displayName: "Llama 3.2 3B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  { provider: "hyperbolic", modelId: "Qwen/Qwen2.5-72B-Instruct", displayName: "Qwen 2.5 72B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  { provider: "hyperbolic", modelId: "Qwen/Qwen2.5-Coder-32B-Instruct", displayName: "Qwen 2.5 Coder 32B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  { provider: "hyperbolic", modelId: "NousResearch/Hermes-3-Llama-3.1-70B", displayName: "Hermes 3 70B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "hyperbolic", tos: "ok" },
  // evidence: public-page https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html (2026-12-04).
  // The OpenAI-compatible API requires APIPassword. Model lite is free; generalv3.5 was the Max plan.
  { provider: "iflytek", modelId: "generalv3.5", displayName: "General V3.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "iflytek", tos: "avoid" },
  { provider: "iflytek", modelId: "lite", displayName: "Spark Lite", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "iflytek", tos: "avoid" },
  // evidence: api-public https://api.inference.net/v1/models (2026-12-02)
  // All 72 returned models list positive input and output prices. The former IDs are absent.
  { provider: "inference-net", modelId: "meta-llama/Llama-3.3-70B-Instruct", displayName: "meta-llama/Llama-3.3-70B-Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "inference-net", tos: "caution" },
  { provider: "inference-net", modelId: "deepseek-ai/DeepSeek-R1", displayName: "deepseek-ai/DeepSeek-R1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "inference-net", tos: "caution" },
  { provider: "inference-net", modelId: "Qwen/Qwen2.5-72B-Instruct", displayName: "Qwen/Qwen2.5-72B-Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "inference-net", tos: "caution" },
  // evidence: api-public https://api.kilo.ai/api/gateway/models (2026-12-02)
  // Eight previously listed IDs left the feed. The four surviving IDs still list zero token prices.
  { provider: "kilo-gateway", modelId: "kilo-auto/free", displayName: "Kilo Auto Free (auto-router)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "tencent/hy3:free", displayName: "Tencent Hy3 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "stepfun/step-3.7-flash:free", displayName: "StepFun Step 3.7 Flash (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "openrouter/free", displayName: "OpenRouter Free Models Router", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "poolside/laguna-xs-2.1:free", displayName: "Poolside Laguna XS 2.1 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "poolside/laguna-m.1:free", displayName: "Poolside Laguna M.1 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "cohere/north-mini-code:free", displayName: "Cohere North Mini Code (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "nvidia/nemotron-3-ultra-550b-a55b:free", displayName: "NVIDIA Nemotron 3 Ultra (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "nvidia/nemotron-3-super-120b-a12b:free", displayName: "NVIDIA Nemotron 3 Super (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", displayName: "NVIDIA Nemotron 3 Nano Omni (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "nvidia/nemotron-3.5-content-safety:free", displayName: "NVIDIA Nemotron 3.5 Content Safety (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilo-gateway", modelId: "kwaipilot/kat-coder-pro-v2.5:free", displayName: "Kwaipilot KAT-Coder-Pro V2.5 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "kilo-gateway-free", tos: "caution", trainsOnPrompts: true },
  // evidence: api-public https://api.kilo.ai/api/openrouter/models (2026-12-15)
  // Twelve rows carry isFree:true and zero prompt/completion prices on the kilocode
  // provider's own models endpoint; the `:free` ids and kilo-auto/free are its free surface.
  { provider: "kilocode", modelId: "kilo-auto/free", displayName: "Kilo Auto Free (auto-router)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "upstage/solar-mini-4-5-free", displayName: "Upstage Solar Mini 4.5 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "meta/muse-ember-1.1:free", displayName: "Meta Muse Ember 1.1 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "recursive/flint-v1.1:free", displayName: "Recursive Flint v1.1 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "scaledown/toolcall:free", displayName: "Scaledown Toolcall (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "nvidia/nemotron-3.5-super-vl:free", displayName: "NVIDIA Nemotron 3.5 Super VL (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "z-ai/glm-5.3:free", displayName: "Z.AI GLM 5.3 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "nvidia/nemotron-3.5-lightning:free", displayName: "NVIDIA Nemotron 3.5 Lightning (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "nvidia/nemotron-3-ultra-550b-a55b:free", displayName: "NVIDIA Nemotron 3 Ultra (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", displayName: "NVIDIA Nemotron 3 Nano Omni (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "openrouter/free", displayName: "OpenRouter Free Models Router", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  { provider: "kilocode", modelId: "stealth/glyph-cluster", displayName: "Stealth Glyph Cluster", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "kilocode-free", tos: "caution", trainsOnPrompts: true },
  // evidence: public-page https://kiro.dev/pricing/ (2026-11-23) — "KIRO FREE $0 per month 50 credits" (credits,
  // not tokens; 25K is the token estimate). tos: avoid, so it never feeds the real figure.
  { provider: "kiro", modelId: "claude-sonnet-4.5", displayName: "Claude Sonnet 4.5", monthlyTokens: 25000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "kiro", tos: "avoid" },
  { provider: "kiro", modelId: "claude-haiku-4.5", displayName: "Claude Haiku 4.5", monthlyTokens: 25000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "kiro", tos: "avoid" },
  { provider: "kiro", modelId: "deepseek-3.2", displayName: "DeepSeek V3.2", monthlyTokens: 25000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "kiro", tos: "avoid" },
  { provider: "kiro", modelId: "minimax-m2.5", displayName: "MiniMax M2.5", monthlyTokens: 25000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "kiro", tos: "avoid" },
  { provider: "kiro", modelId: "minimax-m2.1", displayName: "MiniMax M2.1", monthlyTokens: 25000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "kiro", tos: "avoid" },
  { provider: "kiro", modelId: "glm-5", displayName: "GLM-5", monthlyTokens: 25000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "kiro", tos: "avoid" },
  { provider: "kiro", modelId: "qwen3-coder-next", displayName: "Qwen3 Coder Next", monthlyTokens: 25000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "kiro", tos: "avoid" },
  // evidence: https://docs.llm7.io/limits (2026-11-23) answers 404 to get.mjs and curl, and the "Limits" page left
  // the official index https://docs.llm7.io/llms.txt; no other official page publishes a free quota.
  // api-public https://api.llm7.io/v1/models lists 91 models, every one with a price, and none of the ids below.
  // Retired on 2026-11-23 as unverifiable (owner decision 2026-11-23). The 150M figure of the first row was never
  // the published quota, so it stays out of the retired ledger (owner decision 2026-11-21, PL).
  { provider: "llm7", modelId: "gpt-4o-mini-2024-07-18", displayName: "GPT-4o mini (LLM7)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "llm7-free", tos: "caution" },
  { provider: "llm7", modelId: "gpt-4.1-nano-2025-04-14", displayName: "GPT-4.1 nano (LLM7)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "llm7-free", tos: "caution" },
  { provider: "llm7", modelId: "deepseek-r1-0528", displayName: "DeepSeek R1 (LLM7)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "llm7-free", tos: "caution" },
  { provider: "llm7", modelId: "qwen2.5-coder-32b-instruct", displayName: "Qwen2.5 Coder 32B (LLM7)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "llm7-free", tos: "caution" },
  // evidence: public-page https://longcat.chat/platform/docs/change-log (2026-11-27)
  // “API Pay-As-You-Go : Top up your balance and get charged based on actual Token consumption.”
  { provider: "longcat", modelId: "LongCat-2.0", displayName: "LongCat-2.0", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "longcat-free", tos: "caution" },
  // evidence: public-page https://docs.mistral.ai/admin/billing-usage/usage-limits (2026-11-23) — "Free mode
  // includes a monthly usage budget for trying Vibe and Studio. It doesn't include API access. Creating API keys
  // and using the API require billing activation and pay-as-you-go." Retired on 2026-11-23 (owner decision
  // 2026-11-21: retire now; reopen only if a dated console check shows an API allowance). The 1B/month the
  // console showed on 2026-09-02 lives in freeModelCatalog.retired.data.ts.
  { provider: "mistral", modelId: "mistral-large-latest", displayName: "Mistral Large 3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "mistral", tos: "caution" },
  { provider: "mistral", modelId: "mistral-medium-3-5", displayName: "Mistral Medium 3.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "mistral", tos: "caution" },
  { provider: "mistral", modelId: "mistral-small-latest", displayName: "Mistral Small 4", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "mistral", tos: "caution" },
  { provider: "mistral", modelId: "devstral-latest", displayName: "Devstral 2", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "mistral", tos: "caution" },
  { provider: "mistral", modelId: "codestral-latest", displayName: "Codestral", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "mistral", tos: "caution" },
  // evidence: public-page https://www.modelscope.cn/docs/model-service/API-Inference/limits.md and
  // https://www.modelscope.cn/docs/magicube/intro.md (2026-11-23) — calls are paid with 魔粒: "注册并登录 200 魔粒/日"
  // + "绑定阿里云账号 50 魔粒/日", "主流模型（1 魔粒/次）" ⇒ ~250 calls/day ⇒ 250 × 800 × 30 = 6M/month, one balance
  // per account (single pool; 3M if these models are billed as 旗舰 at 2 魔粒/次 — the docs do not say).
  // eligibilityGate: "要求您的ModelScope账号必须首先绑定阿里云账号 … 对应云账号需已通过实名认证后，才可正常使用
  // API-Inference" (Alibaba Cloud binding + mainland real-name verification). The docs also call the product
  // "非商业化，非盈利" — hence tos: caution.
  { provider: "modelscope", modelId: "Qwen/Qwen3.5-397B-A17B", displayName: "Qwen3.5 397B A17B (ModelScope)", monthlyTokens: 6000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "modelscope-free", tos: "caution", eligibilityGate: "regional-identity" },
  { provider: "modelscope", modelId: "deepseek-ai/DeepSeek-V4-Pro", displayName: "DeepSeek V4 Pro (ModelScope)", monthlyTokens: 6000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "modelscope-free", tos: "caution", eligibilityGate: "regional-identity" },
  { provider: "monsterapi", modelId: "llama-3-8b-fuse", displayName: "Llama 3 8B Fuse", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "monsterapi", tos: "ambiguous" },
  // evidence: public-page https://morphllm.com/pricing (2026-11-23) — "200 req free every month" ⇒ 200 × 800 =
  // 160K, one pool, in requests. The "First top-up +$ 5 free" bonus is a deposit bonus, not a quota.
  { provider: "morph", modelId: "morph-v3-large", displayName: "morph-v3-large", monthlyTokens: 160000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "morph", tos: "ok" },
  { provider: "morph", modelId: "morph-v3-fast", displayName: "morph-v3-fast", monthlyTokens: 160000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "morph", tos: "ok" },
  { provider: "muse-spark-web", modelId: "muse-spark", displayName: "Muse Spark", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "muse-spark-web", tos: "avoid" },
  { provider: "muse-spark-web", modelId: "muse-spark-thinking", displayName: "Muse Spark Thinking", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "muse-spark-web", tos: "avoid" },
  { provider: "muse-spark-web", modelId: "muse-spark-contemplating", displayName: "Muse Spark Contemplating", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "muse-spark-web", tos: "avoid" },
  // evidence: public-page https://docs.tokenfactory.nebius.com/other-capabilities/billing-new.md (2026-11-27)
  // “Setting up a billing account requires a bank card.”
  { provider: "nebius", modelId: "meta-llama/Llama-3.3-70B-Instruct", displayName: "Llama 3.3 70B Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nebius", tos: "caution" },
  // evidence: public-page https://docs.nlpcloud.com/#chatbot (2026-12-04) lists chatdolphin.
  // https://nlpcloud.com/ describes limited throughput on the Free plan; new signups are waitlisted.
  { provider: "nlpcloud", modelId: "chatdolphin", displayName: "ChatDolphin", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nlpcloud", tos: "avoid" },
  // evidence: public-page https://portal.nousresearch.com/compare (2026-12-04).
  // Portal API keys use pay-as-you-go credits separately from the free Hermes plan.
  // evidence: public-page https://novita.ai/referral (2026-11-27)
  // “Give $10, Earn $10 In LLM API credits”
  // The referral credit is in USD; the former Llama model ID is absent from the public model list.
  // evidence: public-page https://docs.nscale.com/docs/manage/credit.md (2026-11-27)
  // “To use the Nscale services, you'll need to purchase credits.”
  { provider: "nscale", modelId: "moonshotai/Kimi-K2.5", displayName: "moonshotai/Kimi-K2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nscale", tos: "caution" },
  { provider: "nscale", modelId: "Qwen/Qwen3-235B-A22B-Instruct-2507", displayName: "Qwen/Qwen3-235B-A22B-Instruct-2507", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nscale", tos: "caution" },
  { provider: "nscale", modelId: "openai/gpt-oss-120b", displayName: "openai/gpt-oss-120b", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nscale", tos: "caution" },
  { provider: "nscale", modelId: "openai/gpt-oss-20b", displayName: "openai/gpt-oss-20b", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nscale", tos: "caution" },
  { provider: "nscale", modelId: "meta-llama/Llama-4-Scout-17B-16E-Instruct", displayName: "meta-llama/Llama-4-Scout-17B-16E-Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nscale", tos: "caution" },
  { provider: "nscale", modelId: "meta-llama/Llama-3.3-70B-Instruct", displayName: "meta-llama/Llama-3.3-70B-Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nscale", tos: "caution" },
  // evidence: api-public https://integrate.api.nvidia.com/v1/models (2026-12-04, refreshed 2026-12-15)
  // lists Nemotron and omits Gemma 4 31B and GPT OSS 20B (both remain discontinued). The six
  // additional live registry ids also carry zero-priced hosted-endpoint rows in
  // src/shared/constants/pricing/inference-hosts.ts (#18464) and share the same Developer
  // Program prototyping access: https://docs.api.nvidia.com/nim/docs/product.
  // https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b/modelcard links the API Trial Terms.
  // The hosted Nemotron offer has no published expiry or token allowance. Section 3.3 permits model improvement.
  { provider: "nvidia", modelId: "google/gemma-4-31b-it", displayName: "Gemma 4 31B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nvidia", tos: "caution" },
  { provider: "nvidia", modelId: "poolside/laguna-xs-2.1", displayName: "Laguna XS 2.1", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  { provider: "nvidia", modelId: "nvidia/nemotron-3-ultra-550b-a55b", displayName: "Nemotron 3 Ultra 550B A55B", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  { provider: "nvidia", modelId: "nvidia/nemotron-3.5-super-vl-120b-a12b", displayName: "Nemotron 3.5 Super VL 120B A12B", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  { provider: "nvidia", modelId: "nvidia/nemotron-3.5-lightning-30b-a3b", displayName: "Nemotron 3.5 Lightning 30B A3B", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  { provider: "nvidia", modelId: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning", displayName: "Nemotron 3 Nano Omni 30B A3B Reasoning", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  { provider: "nvidia", modelId: "openai/gpt-oss-20b", displayName: "GPT OSS 20B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  { provider: "nvidia", modelId: "moonshotai/kimi-k3.1-pro", displayName: "Kimi K3.1 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  { provider: "nvidia", modelId: "stepfun-ai/step-5-preview", displayName: "Step 5 Preview", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "nvidia", tos: "caution", trainsOnPrompts: true },
  // evidence: https://ollama.com/pricing (2026-11-09) ended the free tier; all models moved to pay-as-you-go (#19334).
  // evidence: public-page https://onomeo.com/models (2026-11-27)
  // Q22 uses the per-account ceiling: 30 calls × (24/5) × 800 × 30 = 3,456,000.
  // The site-wide pool also applies. https://onomeo.com/api/info lists these six in freeModels
  // and reports modelTraining="trains" for glm-4.7-flash and glm-5.3.
  { provider: "onomeo", modelId: "auto", displayName: "Auto", monthlyTokens: 3_456_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "gemma-4-31b", displayName: "Gemma 4 31B", monthlyTokens: 3_456_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "llama-4-scout", displayName: "Llama 4 Scout", monthlyTokens: 3_456_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "mistral-small-3.1", displayName: "Mistral Small 3.1", monthlyTokens: 3_456_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "glm-4.7-flash", displayName: "GLM 4.7 Flash", monthlyTokens: 3_456_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  { provider: "onomeo", modelId: "glm-5.3", displayName: "GLM 5.3", monthlyTokens: 3_456_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  { provider: "onomeo", modelId: "deepseek-v4-flash", displayName: "DeepSeek V4 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "glm-5.2", displayName: "GLM 5.2", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "gemini-3.1-flash-lite", displayName: "Gemini 3.1 Flash Lite", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  { provider: "onomeo", modelId: "gpt-oss-20b", displayName: "GPT-OSS 20B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  { provider: "onomeo", modelId: "muse-glimmer-30b", displayName: "Muse Glimmer 30B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  { provider: "onomeo", modelId: "glm-5.3-flash", displayName: "GLM 5.3 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  { provider: "onomeo", modelId: "codestral-latest", displayName: "Codestral Latest", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "ministral-14b-latest", displayName: "Ministral 14B Latest", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "hy4-preview", displayName: "HY4 Preview", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution" },
  { provider: "onomeo", modelId: "glm-4.5-flash", displayName: "GLM 4.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  { provider: "onomeo", modelId: "glm-4.6v-flash", displayName: "GLM 4.6v Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "onomeo", tos: "caution", trainsOnPrompts: true },
  // OpenCode's free-tier chat offers require its own client (checked 2026-10-27):
  // https://opencode.ai/v2/docs/console/models/#endpoints
  // Public zero prices do not grant generic proxy eligibility. Keep the provider
  // available for manual/paid use, but do not count these offers as free access.
  // evidence: public-page https://openrouter.ai/docs/api_reference/limits.md (2026-11-27):
  // "| Less than 10 | 20 | 50 |" ⇒ 50 requests/day × 800 × 30 = 1.2M per account, shared by all :free variants.
  // api-public https://openrouter.ai/api/v1/models lists the :free chat IDs below with "pricing":{"prompt":"0","completion":"0"}.
  // The optional top-up tier is tracked in FREE_TIER_BOOSTS["openrouter-free"].
  { provider: "openrouter", modelId: "google/gemma-4-31b-it:free", displayName: "Gemma 4 31B (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "baidu/ernie-5.5-flash-preview:free", displayName: "Baidu: ERNIE-5.5-Flash-Preview (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "google/gemma-4-26b-a4b-it:free", displayName: "Google: Gemma 4 26B A4B (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "liquid/lfm-3-1.7b:free", displayName: "LiquidAI: LFM3-1.7B (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", displayName: "NVIDIA: Nemotron 3 Nano Omni (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "nvidia/nemotron-3-ultra-550b-a55b:free", displayName: "NVIDIA: Nemotron 3 Ultra (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "nvidia/nemotron-3.5-lightning:free", displayName: "NVIDIA: Nemotron 3.5 Lightning (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "nvidia/nemotron-3.5-super-vl:free", displayName: "NVIDIA: Nemotron 3.5 Super VL (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "particle-ai/particle-1:free", displayName: "Particle AI: Particle-1 (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "recursive/flint-v1.0:free", displayName: "Recursive: Flint (free)", monthlyTokens: 1200000, creditTokens: 0, freeType: "recurring-daily", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "auto", displayName: "Auto (Best Available)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "stealth/ox-alpha", displayName: "Stealth Ox Alpha (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "openrouter-free", tos: "caution" },
  { provider: "openrouter", modelId: "liquid/lfm-2.5-2.6b:free", displayName: "LiquidAI: LFM2.5-2.6B (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "openrouter-free", tos: "caution" },
  // evidence: public-page https://gen.pollinations.ai/docs (2026-12-02)
  // “Use a secret key from enter.pollinations.ai for generation requests.”
  { provider: "pollinations", modelId: "openai", displayName: "OpenAI (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "openai-fast", displayName: "OpenAI Fast (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "openai-large", displayName: "OpenAI Large (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "qwen-coder", displayName: "Qwen Coder (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "mistral", displayName: "Mistral (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "gemini", displayName: "Gemini (Pollinations) — requires API key", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  { provider: "pollinations", modelId: "gemini-flash-lite-3.1", displayName: "Gemini Flash Lite 3.1 (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "gemini-fast", displayName: "Gemini Fast (Pollinations) — requires API key", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  { provider: "pollinations", modelId: "deepseek", displayName: "DeepSeek (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "grok", displayName: "Grok (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "grok-large", displayName: "Grok Large (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "gemini-search", displayName: "Gemini Search (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "midijourney", displayName: "Midijourney (Pollinations) — requires API key", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  { provider: "pollinations", modelId: "midijourney-large", displayName: "Midijourney Large (Pollinations) — requires API key", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  { provider: "pollinations", modelId: "claude-fast", displayName: "Claude Fast (Pollinations) — requires API key", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  { provider: "pollinations", modelId: "claude", displayName: "Claude (Pollinations) — requires API key", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  { provider: "pollinations", modelId: "claude-large", displayName: "Claude Large (Pollinations) — requires API key", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  { provider: "pollinations", modelId: "perplexity-fast", displayName: "Perplexity Fast (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "perplexity-reasoning", displayName: "Perplexity Reasoning (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "kimi", displayName: "Kimi (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "gemini-large", displayName: "Gemini Large (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "nova-fast", displayName: "Nova Fast (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "nova", displayName: "Nova (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "glm", displayName: "GLM (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "minimax", displayName: "MiniMax (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "mistral-large", displayName: "Mistral Large (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "polly", displayName: "Polly (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "qwen-coder-large", displayName: "Qwen Coder Large (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "qwen-large", displayName: "Qwen Large (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "qwen-vision", displayName: "Qwen Vision (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  { provider: "pollinations", modelId: "qwen-safety", displayName: "Qwen Safety (Pollinations)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "pollinations", tos: "caution" },
  // evidence: https://predibase.com/pricing (2026-11-23) redirects to rubrik.com/products/rubrik-agent-cloud — the
  // product is gone. Retired on 2026-11-23 (no recurring quota, so no ledger row).
  { provider: "predibase", modelId: "llama-3.3-70b", displayName: "llama-3.3-70b", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "predibase", tos: "caution" },
  // evidence: public-page https://platform.publicai.co/models (2026-12-04) lists Apertus and
  // Qwen SEA-LION below, with usage prices, and omits Olmo 3 32B Think.
  // https://platform.publicai.co/plans lists $2 in starter credit and a 100 RPM cap per Free key.
  { provider: "publicai", modelId: "swiss-ai/apertus-70b-instruct", displayName: "swiss-ai/apertus-70b-instruct", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "publicai", tos: "caution" },
  { provider: "publicai", modelId: "aisingapore/Qwen-SEA-LION-v4-32B-IT", displayName: "aisingapore/Qwen-SEA-LION-v4-32B-IT", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "publicai", tos: "caution" },
  { provider: "publicai", modelId: "allenai/Olmo-3-32B-Think", displayName: "allenai/Olmo-3-32B-Think", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "publicai", tos: "caution" },
  // evidence: public-page https://docs.qoder.com/account/pricing.md (2026-11-27)
  // “Eligible new users can receive a free 14-day Pro Trial with 300 Credits.”
  // The trial is for the Qoder client. Only the registered ID confirmed by the current model selector is kept.
  // https://docs.qoder.com/qoder/model-selector.md
  { provider: "qoder", modelId: "deepseek-v4-pro", displayName: "DeepSeek-V4-Pro", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "qoder", tos: "caution", gates: ["new-accounts-only"] },
  // evidence: public-page https://docs.reka.ai/resources/faqs (2026-12-02)
  // “Add credits to your account before making requests.”
  { provider: "reka", modelId: "reka-flash-3", displayName: "Reka Flash 3", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "reka", tos: "caution" },
  { provider: "reka", modelId: "reka-edge-2603", displayName: "Reka Edge 2603", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "reka", tos: "caution" },
  // evidence: public-page https://docs.sambanova.ai/docs/en/models/rate-limits (2026-11-23) — "Free Tier : Applied
  // when there is no payment method linked with your account" · "OpenAI gpt-oss-120b 20 20 200000 Google
  // gemma-4-31B-it 20 20 200000" (RPM, RPD, TPD). 20 requests/day × 800 × 30 = 480K per account, one pool, in
  // requests (the TPD column is never reached at 20 RPD). https://docs.sambanova.ai/docs/en/models/deprecations
  // (2026-11-23): DeepSeek-V3.1 and DeepSeek-V3.2 left on 11/3/2026, Meta-Llama-3.3-70B-Instruct on 11/17/2026 ⇒
  // discontinued. Contradictory official pages: https://cloud.sambanova.ai/plans (2026-11-23) says "Add a payment
  // method and purchase credits to run your first requests", so the pool is an upper bound.
  { provider: "sambanova", modelId: "DeepSeek-V3.2", displayName: "DeepSeek-V3.2", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "sambanova", tos: "caution" },
  { provider: "sambanova", modelId: "Meta-Llama-3.3-70B-Instruct", displayName: "Meta-Llama-3.3-70B-Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "sambanova", tos: "caution" },
  { provider: "sambanova", modelId: "gpt-oss-120b", displayName: "gpt-oss-120b", monthlyTokens: 480000, creditTokens: 0, freeType: "recurring-daily", poolKey: "sambanova", tos: "caution" },
  { provider: "sambanova", modelId: "DeepSeek-V3.1", displayName: "DeepSeek-V3.1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "sambanova", tos: "caution" },
  { provider: "sambanova", modelId: "gemma-4-31B-it", displayName: "gemma-4-31B-it", monthlyTokens: 480000, creditTokens: 0, freeType: "recurring-daily", poolKey: "sambanova", tos: "caution" },
  // evidence: public-page https://www.scaleway.com/en/generative-apis-signup/ (2026-11-27)
  // “Every new customer gets 1,000,000 free tokens—start paying only from the 1,000,001st token.”
  // A payment method (card or SEPA) is required; the allowance is shared and usage above it is billed.
  // https://www.scaleway.com/en/docs/billing/how-to/add-payment-method/
  { provider: "scaleway", modelId: "qwen3-235b-a22b-instruct-2507", displayName: "Qwen3 235B A22B", monthlyTokens: 0, creditTokens: 1000000, freeType: "one-time-initial", poolKey: "scaleway", tos: "ok", gates: ["card"] },
  { provider: "scaleway", modelId: "mistral-small-3.2-24b-instruct-2506", displayName: "Mistral Small 3.2", monthlyTokens: 0, creditTokens: 1000000, freeType: "one-time-initial", poolKey: "scaleway", tos: "ok", gates: ["card"] },
  { provider: "scaleway", modelId: "gpt-oss-120b", displayName: "GPT-OSS 120B", monthlyTokens: 0, creditTokens: 1000000, freeType: "one-time-initial", poolKey: "scaleway", tos: "ok", gates: ["card"] },
  { provider: "sensenova", modelId: "sensechat", displayName: "SenseChat", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "sensenova", tos: "caution" },
  // #17028: Do not pre-label SiliconFlow paid flagship models as free. Evaluate only explicit
  // live provider evidence; a one-time signup credit does not mean a model is free.
  // evidence: public-page https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html (2026-12-04).
  // Spark Lite is a free model on the authenticated API. Both Spark integrations use the same endpoint.
  { provider: "sparkdesk", modelId: "lite", displayName: "Spark Lite", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "sparkdesk", tos: "caution" },
  // evidence: public-page https://platform.stepfun.com/docs/zh/guides/pricing/details (2026-11-23) — pay-per-use
  // pricing only; step-1v is not on the price table. Retired on 2026-11-23 (no quota, so no ledger row).
  { provider: "stepfun", modelId: "step-1v", displayName: "Step 1V", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "stepfun", tos: "ok" },
  { provider: "t3-web", modelId: "claude-opus-4", displayName: "Claude Opus 4 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "claude-sonnet-4", displayName: "Claude Sonnet 4 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "claude-haiku-4", displayName: "Claude Haiku 4 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "claude-3.7", displayName: "Claude 3.7 Sonnet (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "gpt-5", displayName: "GPT-5 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "gpt-4o", displayName: "GPT-4o (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "gpt-4.1", displayName: "GPT-4.1 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "o3", displayName: "o3 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "o4-mini", displayName: "o4-mini (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "gemini-2.5-pro", displayName: "Gemini 2.5 Pro (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "gemini-2.5-flash", displayName: "Gemini 2.5 Flash (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "deepseek-r1", displayName: "DeepSeek R1 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "deepseek-v3", displayName: "DeepSeek V3 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "grok-3", displayName: "Grok 3 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "grok-3-mini", displayName: "Grok 3 Mini (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "llama-4-maverick", displayName: "Llama 4 Maverick (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "llama-4-scout", displayName: "Llama 4 Scout (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "llama-3.3-70b", displayName: "Llama 3.3 70B (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "devstral", displayName: "Devstral (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "mistral-large", displayName: "Mistral Large (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "qwen3-235b", displayName: "Qwen3 235B (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "qwen3-32b", displayName: "Qwen3 32B (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  { provider: "t3-web", modelId: "kimi-k2", displayName: "Kimi K2 (via t3.chat)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "t3-web", tos: "avoid" },
  // Tencent hunyuan-pro retired 2026-06-22: cloud.tencent.com/document/product/1729/131925.
  // 2026-11-25 (#19385): uncloseai closed its public beta; upstream HTTP 401 "The public beta is
  // closed for now. This endpoint needs an API key, and key registration is closed".
  { provider: "uncloseai", modelId: "turboderp/Qwen3.8-27B-exl3", displayName: "Qwen3.8 27B exl3 (UncloseAI)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: null, tos: "caution" },
  // evidence: public-page https://cloud.google.com/vertex-ai/generative-ai/docs/start/express-mode/overview (2026-11-27)
  // “You don't need to provide billing information to sign up in the free tier.”
  // The separate Google Cloud $300 trial excludes Vertex for new signups or upgrades since 2026-11-16.
  // https://docs.cloud.google.com/free/docs/free-cloud-features#during
  { provider: "vertex", modelId: "gemini-3.1-pro-preview", displayName: "Gemini 3.1 Pro Preview (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "vertex", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "vertex", modelId: "gemini-3.1-flash-lite", displayName: "Gemini 3.1 Flash Lite (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "gemini-3-flash-preview", displayName: "Gemini 3 Flash Preview (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "vertex", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "vertex", modelId: "gemini-3.7-flash", displayName: "Gemini 3.7 Flash (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "gemini-3.6-flash", displayName: "Gemini 3.6 Flash (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "gemini-3.5-flash", displayName: "Gemini 3.5 Flash (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "gemini-3.5-flash-lite", displayName: "Gemini 3.5 Flash-Lite (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "gemini-2.5-pro", displayName: "Gemini 2.5 Pro (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "vertex", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "vertex", modelId: "gemini-2.5-flash", displayName: "Gemini 2.5 Flash (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "vertex", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "vertex", modelId: "gemini-2.5-flash-lite", displayName: "Gemini 2.5 Flash-Lite (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "vertex", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "vertex", modelId: "deepseek-ai/deepseek-v3.2-maas", displayName: "DeepSeek V3.2 (Vertex MaaS)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "deepseek-ai/deepseek-v3.1-maas", displayName: "DeepSeek V3.1 (Vertex MaaS)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "qwen/qwen3-next-80b-a3b-instruct-maas", displayName: "Qwen3 Next 80B Instruct (Vertex MaaS)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "zai-org/glm-5-maas", displayName: "GLM 5 (Vertex MaaS)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "claude-opus-4-7", displayName: "Claude Opus 4.7 (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  { provider: "vertex", modelId: "claude-sonnet-4-6", displayName: "Claude Sonnet 4.6 (Vertex)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "vertex", tos: "caution" },
  // evidence: public-page https://docs.requesty.ai/features/free-models.md (2026-11-27)
  // New organizations share 200 requests/day across free models; 200 × 800 × 30 = 4,800,000.
  // https://router.requesty.ai/v1/models lists these five at zero price and reports
  // data_used_for_training=true for the four NVIDIA models. Two IDs still in the docs are absent
  // from the listing. They had no numeric quota, so neither adds a retired-ledger entry.
  { provider: "requesty", modelId: "nvidia/nemotron-3.5-lightning-30b-a3b", displayName: "Nemotron 3.5 Lightning 30B", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "requesty-free", tos: "caution", trainsOnPrompts: true },
  { provider: "requesty", modelId: "nvidia/muse-glimmer-30b", displayName: "Muse Glimmer 30B", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "requesty-free", tos: "caution", trainsOnPrompts: true },
  { provider: "requesty", modelId: "nvidia/nemotron-3-ultra-550b-a55b", displayName: "Nemotron 3 Ultra 550B", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "requesty-free", tos: "caution", trainsOnPrompts: true },
  { provider: "requesty", modelId: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning", displayName: "Nemotron 3 Nano Omni 30B Reasoning", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "requesty-free", tos: "caution", trainsOnPrompts: true },
  { provider: "requesty", modelId: "google/gemma-4-31b-it", displayName: "Gemma 4 31B IT", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "requesty-free", tos: "ok" },
  { provider: "requesty", modelId: "openai/gpt-oss-120b", displayName: "GPT-OSS 120B (Requesty free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "requesty-free", tos: "ok" },
  { provider: "requesty", modelId: "mistral/leanstral-1-5", displayName: "Leanstral 1.5 (Requesty free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "requesty-free", tos: "ok" },
  { provider: "requesty", modelId: "nvidia/nemotron-3-nano-30b-a3b", displayName: "Nemotron 3 Nano 30B (Requesty free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "requesty-free", tos: "caution", trainsOnPrompts: true },
  // Exact free routes listed at tokenharbor.ai/models?category=free (2026-10-29).
  // Shared rolling 7-day allowance; no published fixed token count. See the
  // per-model source records and limitations in free-catalog-evidence.json.
  { provider: "tokenharbor", modelId: "deepseek-v4.1-flash:free", displayName: "DeepSeek V4.1 Flash (Token Harbor free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "tokenharbor-free", tos: "caution" },
  { provider: "tokenharbor", modelId: "mimo-v2.6-flash:free", displayName: "MiMo V2.6 Flash (Token Harbor free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "tokenharbor-free", tos: "caution" },
  // evidence: api-public https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions (2026-12-10)
  // An anonymous Qwen3.6-27B request returned 200 with x-ratelimit-limit-year: 1 and
  // x-ratelimit-remaining-year: 0. The exhausted gpt-oss-20b returned 429 with retry-after: 1819893.
  // Anonymous access is limited to one request per model, per IP, per year; keyed usage is billed.
  { provider: "ovhcloud", modelId: "gpt-oss-120b", displayName: "GPT-OSS 120B (OVH anonymous)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ovhcloud-anon", tos: "ok" },
  { provider: "ovhcloud", modelId: "gpt-oss-20b", displayName: "GPT-OSS 20B (OVH anonymous)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ovhcloud-anon", tos: "ok" },
  { provider: "ovhcloud", modelId: "Qwen3.6-27B", displayName: "Qwen3.6 27B (OVH anonymous)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ovhcloud-anon", tos: "ok" },
  { provider: "ovhcloud", modelId: "Mistral-Small-3.2-24B-Instruct-2506", displayName: "Mistral Small 3.2 24B (OVH anonymous)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ovhcloud-anon", tos: "ok" },
  { provider: "ovhcloud", modelId: "Qwen2.5-VL-72B-Instruct", displayName: "Qwen2.5 VL 72B (OVH anonymous)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ovhcloud-anon", tos: "ok" },
  // evidence: public-page https://wiki.agnes-ai.com/en/docs/pricing.md (2026-12-02)
  // Zero price applies to default-user trials. Section 8.2 permits use of client data for training.
  // https://wiki.agnes-ai.com/en/docs/terms-of-service.md (2026-12-02)
  { provider: "agnes", modelId: "agnes-2.0-flash", displayName: "Agnes 2.0 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agnes-free", tos: "caution", trainsOnPrompts: true },
  { provider: "agnes", modelId: "agnes-2.5-flash", displayName: "Agnes 2.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agnes-free", tos: "caution", trainsOnPrompts: true },
  { provider: "agnes", modelId: "agnes-3.0-flash", displayName: "Agnes 3.0 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agnes-free", tos: "caution", trainsOnPrompts: true },
  // evidence: public-page https://wiki.agnes-ai.cn/zh-Hans/docs/pricing.md (2026-12-02)
  // Zero price applies to default-user trials. Section 8.2 permits use of client data for training.
  // https://wiki.agnes-ai.cn/zh-Hans/docs/terms-of-service.md (2026-12-02)
  { provider: "agnes-cn", modelId: "agnes-2.0-flash", displayName: "Agnes 2.0 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agnes-cn-free", tos: "caution", trainsOnPrompts: true },
  { provider: "agnes-cn", modelId: "agnes-2.5-flash", displayName: "Agnes 2.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agnes-cn-free", tos: "caution", trainsOnPrompts: true },
  { provider: "agnes-cn", modelId: "agnes-3.0-flash", displayName: "Agnes 3.0 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "agnes-cn-free", tos: "caution", trainsOnPrompts: true },
  // The standard API prices do not apply to the Coding Plan endpoint used by glm.
  { provider: "glm", modelId: "glm-4.7-flash", displayName: "GLM-4.7-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "zhipu-flash-free", tos: "ok" },
  { provider: "glm", modelId: "glm-4.5-flash", displayName: "GLM-4.5-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "zhipu-flash-free", tos: "ok" },
  // evidence: public-page https://api.navy/#pricing (2026-12-01) — 150,000 tokens/day × 30 = 4.5M, one pool.
  // https://api.navy/docs/authentication requires Discord sign-in. api-public https://api.navy/v1/models
  // lists the four chat IDs below with premium: false and token_multiplier: 1.
  { provider: "navy", modelId: "shared-pool", displayName: "NavyAI free pool (150K tokens/day, shared)", monthlyTokens: 4500000, creditTokens: 0, freeType: "recurring-daily", poolKey: "navy-free", tos: "caution", gates: ["discord"] },
  { provider: "navy", modelId: "gemma-4-31b-it", displayName: "Gemma 4 31B IT", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "navy-free", tos: "caution", gates: ["discord"] },
  { provider: "navy", modelId: "deepseek-v4-flash", displayName: "DeepSeek V4 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "navy-free", tos: "caution", gates: ["discord"] },
  { provider: "navy", modelId: "deepseek-chat", displayName: "DeepSeek Chat", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "navy-free", tos: "caution", gates: ["discord"] },
  { provider: "navy", modelId: "mistral-small-latest", displayName: "Mistral Small", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "navy-free", tos: "caution", gates: ["discord"] },
  // evidence: api-public https://oai.aihorde.net/v1/models (2026-12-02)
  // The current volunteer worker feed replaces the three formerly listed IDs.
  { provider: "aihorde", modelId: "aphrodite/TheDrummer/Cydonia-24B-v4.3", displayName: "Cydonia 24B (AI Horde)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "aihorde-anon", tos: "ok" },
  { provider: "aihorde", modelId: "aphrodite/TheDrummer/Skyfall-31B-v4.2", displayName: "Skyfall 31B (AI Horde)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "aihorde-anon", tos: "ok" },
  { provider: "aihorde", modelId: "google/gemma-4-31b", displayName: "Gemma 4 31B (AI Horde)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "aihorde-anon", tos: "ok" },
  // evidence: api-public https://aihorde.net/api/v2/status/models?type=text (2026-12-10)
  // Qwen Flash Next is absent; Apertus has one worker and Llama Instruct has seven (Q4_K_M has two).
  { provider: "aihorde", modelId: "Qwen/Qwen3.8-Flash-Next", displayName: "Qwen3.8 Flash Next (AI Horde)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "aihorde-anon", tos: "ok" },
  { provider: "aihorde", modelId: "koboldcpp/Apertus-v1.5-8B", displayName: "Apertus v1.5 8B (AI Horde)", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "aihorde-anon", tos: "ok" },
  { provider: "aihorde", modelId: "koboldcpp/Llama-3.2-3B-Instruct", displayName: "Llama 3.2 3B Instruct (AI Horde)", monthlyTokens: 0, creditTokens: 0, freeType: "keyless", poolKey: "aihorde-anon", tos: "ok" },
  // evidence: public-page https://ainative.studio/pricing (2026-11-23) — "Start the Hobbyist plan — 3-day trial,
  // then $5/mo". Retired on 2026-11-23 (uncapped, so no ledger row).
  { provider: "ainative", modelId: "qwen3-235b-cerebras", displayName: "Qwen3 235B (Cerebras)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ainative-free", tos: "caution" },
  { provider: "ainative", modelId: "qwen3-32b", displayName: "Qwen3 32B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ainative-free", tos: "caution" },
  { provider: "ainative", modelId: "qwen3-14b", displayName: "Qwen3 14B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ainative-free", tos: "caution" },
  { provider: "ainative", modelId: "qwen3-8b", displayName: "Qwen3 8B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ainative-free", tos: "caution" },
  { provider: "ainative", modelId: "llama-4-maverick", displayName: "Llama 4 Maverick", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ainative-free", tos: "caution" },
  { provider: "ainative", modelId: "llama3.1-8b-cerebras", displayName: "Llama 3.1 8B (Cerebras)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ainative-free", tos: "caution" },
  // 2026-10-28: docs.ainative.studio/docs/api/models/ retires nous-coder; R1 requires Enterprise.
  { provider: "ainative", modelId: "gemini-flash", displayName: "Gemini Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "ainative-free", tos: "caution" },
  // evidence: public-page https://www.aionlabs.ai/docs/rate-limits/ (2026-11-27)
  // Daily Token Limit, Free tier: "20,000". 20,000 × 30 = 600,000, shared across API models.
  // "Free-tier API keys are activated by verifying a payment card on the Billing page of your dashboard."
  // https://api.aionlabs.ai/terms/ §6: "We do not use your Input or Output to train models and we do not sell them."
  // https://api.aionlabs.ai/v1/models lists the six live IDs. Aion 2.5 remains discontinued.
  { provider: "aion", modelId: "aion-labs/aion-3.0", displayName: "Aion 3.0", monthlyTokens: 600_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "aion-free", tos: "ok", gates: ["card"], trainsOnPrompts: false },
  { provider: "aion", modelId: "aion-labs/aion-3.0-mini", displayName: "Aion 3.0 Mini", monthlyTokens: 600_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "aion-free", tos: "ok", gates: ["card"], trainsOnPrompts: false },
  { provider: "aion", modelId: "aion-labs/aion-2.5", displayName: "Aion 2.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "aion-free", tos: "ok" },
  { provider: "aion", modelId: "aion-labs/aion-2.0", displayName: "Aion 2.0", monthlyTokens: 600_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "aion-free", tos: "ok", gates: ["card"], trainsOnPrompts: false },
  { provider: "aion", modelId: "aion-labs/aion-rp-llama-3.1-8b", displayName: "Aion RP Llama 3.1 8B", monthlyTokens: 600_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "aion-free", tos: "ok", gates: ["card"], trainsOnPrompts: false },
  { provider: "aion", modelId: "aion-labs/aion-3.5", displayName: "Aion 3.5", monthlyTokens: 600_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "aion-free", tos: "ok", gates: ["card"], trainsOnPrompts: false },
  { provider: "aion", modelId: "aion-labs/aion-3.5-mini", displayName: "Aion 3.5 Mini", monthlyTokens: 600_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "aion-free", tos: "ok", gates: ["card"], trainsOnPrompts: false },
  // evidence: public-page https://docs.sea-lion.ai/guides/inferencing/api.md (2026-12-04).
  // "10 requests per minute per user." Current chat examples confirm Llama v3.5 70B R and Qwen v4.5 27B.
  // The full /v1/models feed requires an API key; keep the other three existing rows pending a feed check.
  { provider: "sealion", modelId: "aisingapore/Llama-SEA-LION-v3.5-70B-R", displayName: "Llama SEA-LION v3.5 70B R", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "sealion-free", tos: "ok" },
  { provider: "sealion", modelId: "aisingapore/Llama-SEA-LION-v3-70B-IT", displayName: "Llama SEA-LION v3 70B IT", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "sealion-free", tos: "ok" },
  { provider: "sealion", modelId: "aisingapore/Gemma-SEA-LION-v4-27B-IT", displayName: "Gemma SEA-LION v4 27B IT", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "sealion-free", tos: "ok" },
  { provider: "sealion", modelId: "aisingapore/Qwen-SEA-LION-v4.5-27B-IT", displayName: "Qwen SEA-LION v4.5 27B IT", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "sealion-free", tos: "ok" },
  { provider: "sealion", modelId: "aisingapore/Qwen-SEA-LION-v4-32B-IT", displayName: "Qwen SEA-LION v4 32B IT", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "sealion-free", tos: "ok" },
  // evidence: public-page https://docs.routeway.ai/getting-started/rate-limits.md (2026-11-27)
  // The FAQ and rate-limit docs agree on 200 requests/day; 200 × 800 × 30 = 4,800,000.
  // https://api.routeway.ai/v1/models lists seven current :free IDs. The eight old IDs
  // remain discontinued. The FAQ limits free use to development, testing and experimentation.
  { provider: "routeway", modelId: "gemma-4-26b-a4b-it-chimerax:free", displayName: "Gemma 4 26b A4b It Chimerax (Free)", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "gemma-4-26b-a4b-it-darksoul:free", displayName: "Gemma 4 26b A4b It Darksoul (Free)", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "gemma-4-26b-a4b-it-luminous:free", displayName: "Gemma 4 26b A4b It Luminous (Free)", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "gemma-4-26b-a4b-it-moonlight:free", displayName: "Gemma 4 26b A4b It Moonlight (Free)", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "gemma-4-26b-a4b-it-musica:free", displayName: "Gemma 4 26b A4b It Musica (Free)", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "minimax-m3.1-flash:free", displayName: "MiniMax: MiniMax M3.1 Flash (Free)", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "gemma-4-26b-a4b-it-meromero:free", displayName: "Gemma 4 26B A4B IT MeroMero (Free)", monthlyTokens: 4_800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "llama-3.3-70b-instruct:free", displayName: "Llama 3.3 70B Instruct (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "nemotron-3-nano-30b-a3b:free", displayName: "Nemotron 3 Nano 30B (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "nemotron-nano-9b-v2:free", displayName: "Nemotron Nano 9B v2 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "step-3.7-flash:free", displayName: "Step 3.7 Flash (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "step-3.5-flash:free", displayName: "Step 3.5 Flash (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "laguna-m.1:free", displayName: "Laguna M.1 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "laguna-xs.2:free", displayName: "Laguna XS.2 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  { provider: "routeway", modelId: "llama-3.2-3b-instruct:free", displayName: "Llama 3.2 3B Instruct (free)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "routeway-free", tos: "caution" },
  // evidence: api-public https://router.bynara.id/api/plans (2026-11-27) — active "free" plan:
  // "token_cap_daily":7000000 and "models":["agnes-2.5-flash"] ⇒ 7M × 30 = 210M.
  // https://router.bynara.id/docs — "Free accounts can still create API keys, but requests to /v1/* stay blocked until Telegram is linked."
  { provider: "nara", modelId: "agnes-2.0-flash", displayName: "Agnes 2.0 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nara-free", tos: "caution" },
  { provider: "nara", modelId: "agnes-2.5-flash", displayName: "Agnes 2.5 Flash", monthlyTokens: 210000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "nara-free", tos: "caution", gates: ["telegram"] },
  { provider: "nara", modelId: "laguna-s-2.1", displayName: "Laguna S 2.1", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nara-free", tos: "caution" },
  { provider: "nara", modelId: "minimax-m3-free", displayName: "MiniMax M3 Free", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nara-free", tos: "caution" },
  { provider: "nara", modelId: "mistral-large", displayName: "Mistral Large", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nara-free", tos: "caution" },
  { provider: "nara", modelId: "mistral-medium-3-5", displayName: "Mistral Medium 3.5", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nara-free", tos: "caution" },
  { provider: "nara", modelId: "qwen3.8-27b", displayName: "Qwen3.8 27B", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nara-free", tos: "caution" },
  { provider: "nara", modelId: "stepfun-3.7-flash", displayName: "StepFun 3.7 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "nara-free", tos: "caution" },
  // evidence: public-page https://xkiro.com/ (2026-11-27) — "500K free-model tokens a day (1M after Telegram verification)".
  // The account-wide allowance is 500K × 30 = 15M. Telegram adds another 15M in FREE_TIER_BOOSTS["xkiro-free"].
  // api-public https://api.xkiro.com/v1/models (2026-11-27) lists 38 chat IDs with access_tier "free" and zero input/output prices.
  // https://docs.xkiro.com/api/rate-limits/ — "Past it, free-model requests are blocked with a 429 until the daily reset".
  // https://docs.xkiro.com/api/usage/ — "Exhausting the free-token allowance does not touch your wallet or your plan windows".
  // https://xkiro.com/terms/ restricts reselling and violations of upstream terms.
  { provider: "xkiro", modelId: "qwen/qwen3-vl-plus:free", displayName: "Qwen3 VL Plus (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "sensenova/sensenova-6.8-flash-lite", displayName: "SenseNova 6.8 Flash-Lite (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m2.7:free", displayName: "MiniMax M2.7 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m2.7-highspeed:free", displayName: "MiniMax M2.7 Highspeed (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m2.5:free", displayName: "MiniMax M2.5 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m3:free", displayName: "MiniMax M3 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m2.1-highspeed:free", displayName: "MiniMax M2.1 Highspeed (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m2.5-highspeed:free", displayName: "MiniMax M2.5 Highspeed (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m2.1:free", displayName: "MiniMax M2.1 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "minimax/minimax-m2:free", displayName: "MiniMax M2 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.5-flash:free", displayName: "Qwen3.5 Flash (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.6-plus:free", displayName: "Qwen3.6 Plus (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.5-397b-a17b:free", displayName: "Qwen3.5 397B A17B (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.5-omni-flash:free", displayName: "Qwen3.5 Omni Flash (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/mistral-large-2512", displayName: "Mistral Large 3 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/mistral-medium-3.5", displayName: "Mistral Medium 3.5 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/mistral-small-2603", displayName: "Mistral Small 4 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/codestral-2508", displayName: "Codestral (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/devstral-medium", displayName: "Devstral 2 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/ministral-8b", displayName: "Ministral 3 8B (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/ministral-3b", displayName: "Ministral 3 3B (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "deepseek/deepseek-v4-pro", displayName: "DeepSeek V4 Pro (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "deepseek/deepseek-v3.2", displayName: "DeepSeek V3.2 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "deepseek/deepseek-chat-v3.1", displayName: "DeepSeek V3.1 (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.7-plus:free", displayName: "Qwen3.7 Plus (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "mistralai/ministral-14b", displayName: "Ministral 3 14B (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.6-max-preview:free", displayName: "Qwen3.6 Max Preview (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.5-plus:free", displayName: "Qwen3.5 Plus (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.5-omni-plus:free", displayName: "Qwen3.5 Omni Plus (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "deepseek/deepseek-v4-flash", displayName: "DeepSeek V4 Flash (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "sensenova/sensenova-6.7-flash-lite", displayName: "SenseNova 6.7 Flash-Lite (xKiro)", monthlyTokens: 0, creditTokens: 0, freeType: "discontinued", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.8-max:free", displayName: "Qwen3.8 Max (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.7-max:free", displayName: "Qwen3.7 Max (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.6-27b:free", displayName: "Qwen3.6 27B (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.6-35b-a3b:free", displayName: "Qwen3.6 35B A3B (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3-max:free", displayName: "Qwen3 Max (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3-coder-plus:free", displayName: "Qwen3 Coder Plus (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen-plus-2025-07-28:free", displayName: "Qwen Plus 0728 (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3-omni-flash:free", displayName: "Qwen3 Omni Flash (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/aya-expanse-32b", displayName: "Aya Expanse 32B (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/aya-vision-32b", displayName: "Aya Vision 32B (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-a", displayName: "Command A (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-a-plus", displayName: "Command A+ (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-a-reasoning", displayName: "Command A Reasoning (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-a-translate", displayName: "Command A Translate (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-a-vision", displayName: "Command A Vision (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-r-08-2024", displayName: "Command R (08-2024) (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-r-plus-08-2024", displayName: "Command R+ (08-2024) (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/command-r7b-12-2024", displayName: "Command R7B (12-2024) (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/north-mini-code", displayName: "North Mini Code (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/north-small-translate", displayName: "North Small Translate (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/tiny-aya-earth", displayName: "Tiny Aya Earth (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/tiny-aya-fire", displayName: "Tiny Aya Fire (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/tiny-aya-global", displayName: "Tiny Aya Global (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "cohere/tiny-aya-water", displayName: "Tiny Aya Water (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.7-flash:free", displayName: "Qwen3.7 Flash (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.8-max-preview:free", displayName: "Qwen3.8 Max Preview (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "qwen/qwen3.8-omni-flash:free", displayName: "Qwen3.8 Omni Flash (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "xkiro", modelId: "stealth/big-pickle", displayName: "Big Pickle (xKiro)", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "xkiro-free", tos: "caution", hardStopGuaranteed: true },

  // evidence: public-page https://zyloai.net/pricing (2026-11-27)
  // Basic has 200,000 daily tokens (shared with Mini); 200,000 × 30 = 6,000,000.
  // https://api.zyloai.net/v1/models lists these Basic chat models at zero price.
  // https://zyloai.net/terms restricts abuse through multiple or linked accounts.
  { provider: "zylo-api", modelId: "nemotron-3.5-lightning", displayName: "Nemotron 3.5 Lightning", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "nemotron-3-omni", displayName: "Nemotron 3 Omni", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "laguna-xs-2.1", displayName: "Laguna XS 2.1", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "nemotron-3.5-bolt", displayName: "Nemotron 3.5 Bolt", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "nemotron-3.5-super-vl", displayName: "Nemotron 3.5 Super VL", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "step-5-preview", displayName: "Step 5 Preview", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "nemotron-3-ultra", displayName: "Nemotron 3 Ultra", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "glm-5.3-flash", displayName: "GLM 5.3 Flash", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "minimax-m3.1-flash", displayName: "MiniMax M3.1 Flash", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },
  { provider: "zylo-api", modelId: "kimi-k3.1-pro", displayName: "Kimi K3.1 Pro", monthlyTokens: 6_000_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "zylo-basic", tos: "caution" },

  // evidence: public-page https://twigpine.com/opengateway/docs (2026-11-27)
  // MiMo Pro gets 30 requests in each of five windows per day at zero balance.
  // 5 × 30 × 800 × 30 = 3,600,000, subject to an unpublished shared daily budget.
  { provider: "gitlawb", modelId: "xiaomi/mimo-v2.6-pro", displayName: "MiMo V2.6 Pro", monthlyTokens: 3_600_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "twigpine-mimo-allowance", tos: "ok" },

  // evidence: public-page https://docs.dgrid.ai/ai-gateway/free-models-router.md (2026-11-27)
  // 100 requests/day per account on standard access; 100 × 800 × 30 = 2,400,000.
  // The router can pick a different model per request. Qualifying top-ups unlock a separate boost.
  { provider: "dgrid", modelId: "dgridai/free", displayName: "DGrid Free Models Router", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "dgrid", tos: "caution" },

  // evidence: public-page https://docs.naga.ac/build/rate-limits.md (2026-11-27)
  // 100 requests/day across every free model and API key at any balance; 100 × 800 × 30 = 2,400,000.
  // https://api.naga.ac/v1/models lists these :free IDs as chat.
  // https://naga.ac/security says the serving provider may retain requests or train under its terms.
  { provider: "naga-ac", modelId: "inclusionai/ling-3.2-flash:free", displayName: "Ling 3.2 Flash (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "baidu/ernie-5.5-flash-preview:free", displayName: "ERNIE-5.5-Flash-Preview (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "liquid/lfm-3-1.7b:free", displayName: "LFM3-1.7B (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "particle-ai/particle-1:free", displayName: "Particle-1 (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "recursive/flint-v1.0:free", displayName: "Flint (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "nvidia/nemotron-3.5-super-vl:free", displayName: "Nemotron 3.5 Super VL (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "dots-studio/dots-3-note-preview:free", displayName: "Dots3 Note Preview (free) (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "nvidia/nemotron-3.5-lightning:free", displayName: "Nemotron 3.5 Lightning (free) (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "nvidia/nemotron-3-ultra-550b-a55b:free", displayName: "Nemotron 3 Ultra (free) (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", displayName: "Nemotron 3 Nano Omni (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "google/gemma-4-26b-a4b-it:free", displayName: "Gemma 4 26B A4B  (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "google/gemma-4-31b-it:free", displayName: "Gemma 4 31B (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  { provider: "naga-ac", modelId: "google/gemini-2.5-flash:free", displayName: "Gemini 2.5 Flash (Free) (Free)", monthlyTokens: 2_400_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "naga-free", tos: "caution" },
  // evidence: public-page https://docs.meganova.ai/tiers/tier-1.md (2026-11-27)
  // "50 RPD (Requests Per Day)" for each of the eight Tier 1 chat IDs listed on https://api.meganova.ai/v1/models.
  // https://docs.meganova.ai/free-model-quota: "Free quota is granted per account, not per request".
  // 50 × 800 × 30 = 1,200,000 for the account's single catalog pool. Paid overage can be enabled.
  // https://docs.meganova.ai/legal-docs/terms-of-service.md, Annex A: "High-throughput use of free modules is prohibited and may lead to suspension."
  { provider: "meganova-ai", modelId: "mistralai/Mistral-Small-3.2-24B-Instruct-2506", displayName: "Mistral Small 3.2 24B Instruct", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },
  { provider: "meganova-ai", modelId: "meganova-ai/manta-mini-1.0", displayName: "Manta Mini 1.0", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },
  { provider: "meganova-ai", modelId: "meganova-ai/manta-flash-1.0", displayName: "Manta Flash 1.0", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },
  { provider: "meganova-ai", modelId: "Steelskull/L3.3-MS-Nevoria-70b", displayName: "L3.3 MS Nevoria 70B", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },
  { provider: "meganova-ai", modelId: "Sao10K/L3-70B-Euryale-v2.1", displayName: "L3 70B Euryale v2.1", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },
  { provider: "meganova-ai", modelId: "Sao10K/L3-8B-Stheno-v3.2", displayName: "L3 8B Stheno v3.2", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },
  { provider: "meganova-ai", modelId: "BruhzWater/Sapphira-L3.3-70b-0.1", displayName: "Sapphira L3.3 70B 0.1", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },
  { provider: "meganova-ai", modelId: "FallenMerick/MN-Violet-Lotus-12B", displayName: "MN Violet Lotus 12B", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "meganova-free", tos: "caution" },

  // evidence: public-page https://free.ai/api/ (2026-11-27)
  // "Free 30,000 a day (free pool) 1,000 60 $0" under the API requests/month and requests/minute headings.
  // The 1,000-call monthly ceiling gives 1,000 × 800 = 800,000, below 30,000 × 30. Email confirmation is required.
  // https://api.free.ai/v1/models reports these self-hosted aliases. Display names follow the model served.
  // The /models/qwen-coder/ and /models/qwen3-coder/ pages document both aliases on /v1/chat/.
  // https://free.ai/terms/ §6: "We do not use your Input or Output to train our models without your explicit consent."
  // The API docs describe HTTP 402 when out of tokens. Purchased tokens can be used after the daily allowance.
  { provider: "free-ai", modelId: "qwen7b", displayName: "Qwen 3.6 35B", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "qwen-coder", displayName: "Qwen 3.6 35B", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "qwen3-coder", displayName: "Qwen 3.6 35B", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "deepseek-r1", displayName: "Qwen 3.6 35B Thinking", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "mistral", displayName: "Qwen 3.6 35B", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "qwen3-8b", displayName: "Qwen 3.6 35B", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "deepseek-r1-7b", displayName: "Qwen 3.6 35B Thinking", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "qwen-vl", displayName: "Qwen 3.6 35B", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "qwen25-vl", displayName: "Qwen 3.6 35B", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },
  { provider: "free-ai", modelId: "moondream2", displayName: "Moondream 2", monthlyTokens: 800_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "free-ai", tos: "ok", trainsOnPrompts: false },

  // evidence: api-public https://kenari.id/api/public/pricing (2026-11-27)
  // free_tier has "daily":50 and "rpm":5. 50 × 800 × 30 = 1,200,000 per account with zero balance.
  // https://kenari.id/en/docs/free-models.md: "It is never charged."
  // "A request over a free-model limit returns HTTP 429."
  // https://kenari.id/en/terms §3 requires respecting upstream model policies and restricts resale.
  // Include only chat IDs marked free in both the pricing feed and https://kenari.id/v1/models.
  { provider: "kenari", modelId: "beam-1-0:free", displayName: "Beam 1.0", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "ernie-5-5-flash-preview:free", displayName: "ERNIE 5.5 Flash Preview", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "flint-v1-0:free", displayName: "Flint 1.0", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "glm-4-6v-flash:free", displayName: "GLM-4.6V-Flash", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "glm-4-7-flash:free", displayName: "GLM-4.7-Flash", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "hy4-flash:free", displayName: "Hy4 Flash", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "laguna-xs-2-1:free", displayName: "Laguna XS 2.1", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "lfm-3-1-7b:free", displayName: "LFM3 1.7B", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "longcat-2-5:free", displayName: "LongCat 2.5", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "nemotron-3-5-lightning:free", displayName: "Nemotron 3.5 Lightning", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "nemotron-3-5-super-vl:free", displayName: "Nemotron 3.5 Super VL", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "nemotron-3-nano-omni-30b-a3b-reasoning:free", displayName: "Nemotron 3 Nano Omni 30B A3B Reasoning", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "nemotron-3-ultra-550b-a55b:free", displayName: "Nemotron 3 Ultra 550B A55B", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "particle-1:free", displayName: "Particle-1", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "kenari", modelId: "solar-mini4:free", displayName: "Solar Mini4", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kenari-free", tos: "caution", hardStopGuaranteed: true },

  // evidence: public-page https://gizmoplatforms.com/developers#billing (2026-11-27)
  // Free API: 1,000 requests/calendar month. https://gizmoplatforms.com/models lists six free chat IDs.
  // The same upstream IDs are available through another registered gateway. Count no independent quota.
  // The provider restricts availability by location. The API reference documents HTTP 429 for quota limits.
  { provider: "gizmo", modelId: "baidu/ernie-5.5-flash-preview:free", displayName: "ERNIE-5.5-Flash-Preview (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gizmo-free", tos: "caution", gates: ["region"] },
  { provider: "gizmo", modelId: "liquid/lfm-3-1.7b:free", displayName: "LFM3-1.7B (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gizmo-free", tos: "caution", gates: ["region"] },
  { provider: "gizmo", modelId: "nvidia/nemotron-3-ultra-550b-a55b:free", displayName: "Nemotron 3 Ultra (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gizmo-free", tos: "caution", gates: ["region"] },
  { provider: "gizmo", modelId: "nvidia/nemotron-3.5-lightning:free", displayName: "Nemotron 3.5 Lightning (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gizmo-free", tos: "caution", gates: ["region"] },
  { provider: "gizmo", modelId: "particle-ai/particle-1:free", displayName: "Particle-1 (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gizmo-free", tos: "caution", gates: ["region"] },
  { provider: "gizmo", modelId: "recursive/flint-v1.0:free", displayName: "Flint (free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "gizmo-free", tos: "caution", gates: ["region"] },

  // evidence: public-page https://kiosapi.id/docs (2026-11-27)
  // "50 request/hari per akun (reset 07:00 WIB), wajib email terverifikasi."
  // https://api.kiosapi.id/v1/models marks these three chat IDs free. 50 × 800 × 30 = 1.2M per account.
  // https://kiosapi.id/terms §§4 and 6: fair use and no mass automation to abuse the free quota.
  { provider: "kiosapi", modelId: "aisingapore/sea-lion-27b", displayName: "SEA-LION 27B", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kiosapi-free", tos: "caution" },
  { provider: "kiosapi", modelId: "google/gemma-4-26b", displayName: "Gemma 4 26B", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kiosapi-free", tos: "caution" },
  { provider: "kiosapi", modelId: "zai/glm-4.7-flash", displayName: "GLM 4.7 Flash", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "kiosapi-free", tos: "caution" },

  // evidence: public-page https://plugsky.com/docs (2026-11-27)
  // "older Free accounts get about 105 requests / 52,084 tokens" per rolling five-hour window.
  // Approx. 250K tokens/day × 30 = 7.5M, shared by the two free IDs from https://api.plugsky.com/v1/models.
  // "At the window limit the API returns 429 with Retry-After" and "no overage fees."
  // https://plugsky.com/terms §3.1: evaluation tier with lower limits for the first 24 hours.
  { provider: "plugsky", modelId: "plugsky-lite", displayName: "Plugsky Lite", monthlyTokens: 7_500_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "plugsky-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "plugsky", modelId: "plugsky-micro", displayName: "Plugsky Micro", monthlyTokens: 7_500_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "plugsky-free", tos: "caution", hardStopGuaranteed: true },

  // evidence: public-page https://septorlabs.com/pricing.md (2026-11-27)
  // "50 requests / day" and "250K tokens / day" on the catalog at https://septorlabs.com/models.
  // 50 × 800 × 30 = 1.2M, the smaller monthly estimate. All marked routes share one pool.
  // https://septorlabs.com/terms-of-service §9(b): independent upstreams can retain free-tier prompts.
  { provider: "septor", modelId: "aya-expanse-32b-free", displayName: "Aya Expanse 32B (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "aya-vision-32b-free", displayName: "Aya Vision 32B (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "codestral-2508-free", displayName: "Codestral 25.08 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-a-free", displayName: "Command A (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-a-plus-free", displayName: "Command A+ (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-a-reasoning-free", displayName: "Command A Reasoning (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-a-translate-free", displayName: "Command A Translate (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-a-vision-free", displayName: "Command A Vision (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-r-08-2024-free", displayName: "Command R (08-2024) (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-r-plus-08-2024-free", displayName: "Command R+ (08-2024) (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "command-r7b-12-2024-free", displayName: "Command R7B (12-2024) (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "deepseek-v4-flash-free", displayName: "DeepSeek V4 Flash (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "deepseek-v4.1-flash-free", displayName: "DeepSeek V4.1 Flash (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "dolphin-mistral-24b-venice-edition-free", displayName: "Dolphin Mistral 24B Venice Edition free", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "gemma-4-31b-it-free", displayName: "Gemma 4 31B IT (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "glm-5.3-flash-free", displayName: "GLM 5.3 Flash (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "gpt-oss-120b-free", displayName: "GPT-OSS 120B (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "hermes-3-llama-3.1-405b-free", displayName: "Hermes 3 Llama 3.1 405B free", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "kimi-k2.5-free", displayName: "Kimi K2.5 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "laguna-s-2.1-free", displayName: "Laguna S 2.1 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "llama-3.2-1b-instruct-free", displayName: "Llama 3.2 1B Instruct (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "mimo-v2.6-flash-free", displayName: "MiMo V2.6 Flash (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "minimax-m2-free", displayName: "MiniMax M2 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "minimax-m2.5-free", displayName: "Minimax m2.5 free", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "minimax-m3-free", displayName: "MiniMax M3 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "ministral-14b-2512-free", displayName: "Ministral 3 14B (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "ministral-3b-2512-free", displayName: "Ministral 3 3B (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "ministral-8b-2512-free", displayName: "Ministral 3 8B (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "mistral-large-2512-free", displayName: "Mistral Large 3 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "mistral-medium-3-5-free", displayName: "Mistral Medium 3.5 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "mistral-small-2603-free", displayName: "Mistral Small 4 (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "north-mini-code-free", displayName: "North Mini Code (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "north-small-translate-free", displayName: "North Small Translate (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3-coder-free", displayName: "Qwen3 Coder free", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3-next-80b-a3b-instruct-free", displayName: "Qwen3 next 80B a3b Instruct free", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3.7-max-free", displayName: "Qwen3.7 Max (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3.7-plus-free", displayName: "Qwen3.7 Plus (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3.8-27b-free", displayName: "Qwen3.8 27B (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3.8-flash-free", displayName: "Qwen3.8 Flash (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3.8-max-free", displayName: "Qwen3.8 Max (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "qwen3.8-omni-flash-free", displayName: "Qwen3.8 Omni Flash (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "sensenova-6.8-flash-lite-free", displayName: "SenseNova 6.8 Flash-Lite (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "step-3.5-flash-free", displayName: "Step 3.5 Flash (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "tiny-aya-earth-free", displayName: "Tiny Aya Earth (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "tiny-aya-fire-free", displayName: "Tiny Aya Fire (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "tiny-aya-global-free", displayName: "Tiny Aya Global (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },
  { provider: "septor", modelId: "tiny-aya-water-free", displayName: "Tiny Aya Water (Free)", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "septor-free", tos: "caution" },

  // evidence: public-page https://meldport.com/free-models (2026-12-04)
  // All six published :free aliases share 3M tokens per verified account per calendar month.
  // "Fallback disabled on either" account or key setting, any wallet balance: "The free request stops."
  { provider: "meldport", modelId: "deepseek-v4.1-flash-1017:free", displayName: "DeepSeek V4.1 Flash 1017 (Free)", monthlyTokens: 3_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "meldport-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "meldport", modelId: "deepseek-v4.1-flash:free", displayName: "DeepSeek V4.1 Flash (Free)", monthlyTokens: 3_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "meldport-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "meldport", modelId: "glm-5.3-flash:free", displayName: "GLM 5.3 Flash (Free)", monthlyTokens: 3_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "meldport-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "meldport", modelId: "gpt-5.6-luna:free", displayName: "GPT 5.6 Luna (Free)", monthlyTokens: 3_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "meldport-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "meldport", modelId: "gpt-6-luna:free", displayName: "GPT 6 Luna (Free)", monthlyTokens: 3_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "meldport-free", tos: "caution", hardStopGuaranteed: true },
  { provider: "meldport", modelId: "mistral-medium-3.5:free", displayName: "Mistral Medium 3.5 (Free)", monthlyTokens: 3_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "meldport-free", tos: "caution", hardStopGuaranteed: true },

  // evidence: public-page https://composite.lucidity.sh/docs/features.html (2026-12-04)
  // The public listing https://composite.lucidity.sh/v1/models marks these aliases with multiplier 1.
  // 80 shared requests/day × 800 tokens × 30 = 1.92M estimated monthly tokens per account.
  // https://lucidity.sh/privacy.html §6: "Composite collects request messages and generated responses by default to improve and train models."
  { provider: "lucidity", modelId: "baidu/ernie-5.5-flash-preview:free", displayName: "ERNIE 5.5 Flash Preview (Free)", monthlyTokens: 1_920_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "lucidity-daily-free", tos: "caution", trainsOnPrompts: true },
  { provider: "lucidity", modelId: "google/gemma-4-26b-a4b-it:free", displayName: "Gemma 4 26B A4B IT (Free)", monthlyTokens: 1_920_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "lucidity-daily-free", tos: "caution", trainsOnPrompts: true },
  { provider: "lucidity", modelId: "liquid/lfm-3-1.7b:free", displayName: "LFM 3 1.7B (Free)", monthlyTokens: 1_920_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "lucidity-daily-free", tos: "caution", trainsOnPrompts: true },
  { provider: "lucidity", modelId: "nvidia/nemotron-3-ultra-550b-a55b:free", displayName: "Nemotron 3 Ultra 550B A55B (Free)", monthlyTokens: 1_920_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "lucidity-daily-free", tos: "caution", trainsOnPrompts: true },
  { provider: "lucidity", modelId: "nvidia/nemotron-3.5-lightning:free", displayName: "Nemotron 3.5 Lightning (Free)", monthlyTokens: 1_920_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "lucidity-daily-free", tos: "caution", trainsOnPrompts: true },
  { provider: "lucidity", modelId: "nvidia/nemotron-3.5-super-vl:free", displayName: "Nemotron 3.5 Super VL (Free)", monthlyTokens: 1_920_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "lucidity-daily-free", tos: "caution", trainsOnPrompts: true },
  { provider: "lucidity", modelId: "particle-ai/particle-1:free", displayName: "Particle 1 (Free)", monthlyTokens: 1_920_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "lucidity-daily-free", tos: "caution", trainsOnPrompts: true },
  // The Synth route has no daily cap and is limited to five free/BYOK requests a minute per account.
  { provider: "lucidity", modelId: "lucidityai/synth-2.5-flash", displayName: "Synth 2.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "lucidity-synth", tos: "caution", trainsOnPrompts: true },

  // evidence: public-page https://anyapi.ai/pricing (2026-12-04)
  // Free accounts get these zero-price models without a card. API calls are limited.
  // The daily allowance is in proprietary anyTokens, so it adds no model-token quota.
  { provider: "anyapi", modelId: "qwen/qwen3.8-27b:free", displayName: "Qwen3.8 27B (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "anyapi-free", tos: "caution" },
  { provider: "anyapi", modelId: "inclusionai/ling-3.0-flash-fin:free", displayName: "Ling 3.0 Flash Fin (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "anyapi-free", tos: "caution" },
  { provider: "anyapi", modelId: "inclusionai/ling-3.0-flash-sante:free", displayName: "Ling 3.0 Flash Sante (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "anyapi-free", tos: "caution" },

  // evidence: api-public https://api.empiriolabs.ai/v1/models and public-page https://empiriolabs.ai/pricing (2026-12-04)
  // Pay-as-you-go accounts start at $0. Base inference is free on these three models.
  // The proxy restriction in section 21 of the terms applies to paid subscription allowances.
  { provider: "empiriolabs", modelId: "glm-4-7-flash", displayName: "GLM-4.7 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "empiriolabs-free", tos: "caution" },
  { provider: "empiriolabs", modelId: "glm-4-5-flash", displayName: "GLM-4.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "empiriolabs-free", tos: "caution" },
  { provider: "empiriolabs", modelId: "glm-4-6v-flash", displayName: "GLM-4.6V Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "empiriolabs-free", tos: "caution" },

  // evidence: public-page https://docs.llm.kiwi/limits and api-public https://api.llm.kiwi/v1/models (2026-12-04)
  // The limits guide documents card-free API access. The live model list confirms auto.
  { provider: "llm-kiwi", modelId: "auto", displayName: "LLM.Kiwi Auto", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "llmkiwi-free", tos: "caution" },

  // evidence: public-page https://www.mixlayer.com/pricing and https://docs.mixlayer.com/credits-and-limits (2026-12-04)
  // Mixlayer prices this model at $0 in both directions and requires no prepaid credit.
  { provider: "mixlayer", modelId: "qwen/qwen3.5-4b-free", displayName: "Qwen 3.5 4B (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "mixlayer-free", tos: "ok" },

  // evidence: api-public https://api.opper.ai/v3/models and public-page https://opper.ai/pricing (2026-12-04).
  // The public directory lists zero input and output prices on these routes. Free API keys require no card.
  { provider: "opper", modelId: "gemini/gemma-4-26b-moe", displayName: "Gemma 4 26B A4B IT", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "opper-free", tos: "ok" },
  { provider: "opper", modelId: "gemini/gemma-4-31b", displayName: "Gemma 4 31B IT", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "opper-free", tos: "ok" },
  { provider: "opper", modelId: "poolside/laguna-s-2.1", displayName: "Laguna S 2.1", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "opper-free", tos: "ok" },
  { provider: "opper", modelId: "poolside/laguna-xs-2.1", displayName: "Laguna XS 2.1", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "opper-free", tos: "ok" },

  // evidence: public-page https://docs.opentyphoon.ai/en/faq/ and api-public https://api.opentyphoon.ai/v1/models (2026-12-04).
  // The research API is free. https://opentyphoon.ai/tac grants rights to use inputs for "developing and training the Company's Artificial Intelligence models".
  { provider: "typhoon", modelId: "typhoon-v2.5-30b-a3b-instruct", displayName: "Typhoon v2.5 30B A3B Instruct", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "typhoon", tos: "caution", trainsOnPrompts: true },

  // evidence: public-page https://docs.z.ai/guides/overview/pricing.md (2026-12-05).
  // Free input and output on the standard API, with no published monthly token allowance.
  // https://docs.z.ai/legal-agreement/terms-of-use.md permits ML improvement using individual users'
  // non-personal content and requires explicit consent to use API customers' content for improvement.
  { provider: "zai", modelId: "glm-4.7-flash", displayName: "GLM 4.7 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "zai-flash-free", tos: "caution", trainsOnPrompts: true },
  { provider: "zai", modelId: "glm-4.5-flash", displayName: "GLM 4.5 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "zai-flash-free", tos: "caution", trainsOnPrompts: true },
  { provider: "zai", modelId: "glm-4.6v-flash", displayName: "GLM 4.6V Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "zai-flash-free", tos: "caution", trainsOnPrompts: true },

  // evidence: public-page https://inference.dahl.global/docs/tokens (2026-12-04).
  // A new account gets one 100M-token pool. Allocate tokens to a key before use.
  // Unfunded accounts lose unused free tokens after seven days without a request.
  { provider: "dahl", modelId: "MiniMaxAI/MiniMax-M2.7", displayName: "MiniMax M2.7", monthlyTokens: 0, creditTokens: 100_000_000, freeType: "one-time-initial", poolKey: "dahl", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "dahl", modelId: "deepseek-ai/DeepSeek-V4-Flash-0731", displayName: "DeepSeek V4 Flash", monthlyTokens: 0, creditTokens: 100_000_000, freeType: "one-time-initial", poolKey: "dahl", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "dahl", modelId: "zai-org/GLM-5.3-Flash", displayName: "GLM 5.3 Flash", monthlyTokens: 0, creditTokens: 100_000_000, freeType: "one-time-initial", poolKey: "dahl", tos: "caution", gates: ["new-accounts-only"] },

  // evidence: public-page https://gonkarouter.io/pricing (2026-12-07).
  // New accounts share one 1M-token signup balance across the models listed at https://gonkarouter.io/models.
  { provider: "gonkarouter", modelId: "zai-org/GLM-5.3-Flash", displayName: "GLM 5.3 Flash", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: "gonkarouter-signup", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "gonkarouter", modelId: "deepseek-ai/DeepSeek-V4-Flash-0731", displayName: "DeepSeek V4 Flash", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: "gonkarouter-signup", tos: "caution", gates: ["new-accounts-only"] },
  { provider: "gonkarouter", modelId: "MiniMaxAI/MiniMax-M2.7", displayName: "MiniMax M2.7", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: "gonkarouter-signup", tos: "caution", gates: ["new-accounts-only"] },

  // evidence: public-page https://regolo.ai/pricing/ (2026-12-04).
  // The card-free trial lasts 30 days at 1M weighted tokens a day. GPT OSS 120B uses a 1× multiplier.
  { provider: "regolo", modelId: "gpt-oss-120b", displayName: "GPT OSS 120B", monthlyTokens: 0, creditTokens: 30_000_000, freeType: "one-time-initial", poolKey: "regolo-trial", tos: "ok", gates: ["new-accounts-only"] },

  // evidence: api-public https://synap402.com/api/account/free-tier (2026-12-31)
  // The recurring allowance starts on day 2: 30,000 tokens per day × 30 days.
  { provider: "synap", modelId: "qwen3-coder-30b", displayName: "Qwen3 Coder 30B", monthlyTokens: 900_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "synap-free", tos: "caution" },

  // evidence: public-page https://bee.heossi.com/pricing and api-public https://api.bee.heossi.com/bee/v1/models (2026-12-06)
  // The API Free plan refills every five hours and is capped at 2M tokens per month.
  { provider: "bee-heossi", modelId: "bee-cell", displayName: "Bee Cell", monthlyTokens: 2_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "bee-free", tos: "caution", trainsOnPrompts: true },

  // evidence: public-page https://miapi.uk/#pricing (2026-12-06)
  // Estimate 80,000 tokens per month from 100 queries × the catalog's 800 tokens per request.
  { provider: "miapi", modelId: "miapi-grounded", displayName: "MIAPI Grounded", monthlyTokens: 80_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "miapi-free", tos: "caution" },

  // evidence: public-page https://aihubmix.com/models and https://aihubmix.com/models/free (2026-12-06)
  // The documented trial and top-up conditions are described in the provider note.
  { provider: "aihubmix", modelId: "coding-kimi-k3-free", displayName: "Coding Kimi K3 (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "aihubmix-free", tos: "caution" },

  // evidence: public-page https://infron.ai/docs/overview/free-models and api-public https://llm.onerouter.pro/v1/models (2026-12-06)
  // Standard zero-priced access is subject to the balance requirement in the provider note.
  { provider: "infron", modelId: "z-ai/glm-5.3:free", displayName: "GLM 5.3 (Free)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "infron-free", tos: "caution" },

  // evidence: public-page https://zro.moonmath.ai/pricing and https://zro.moonmath.ai/docs/api (2026-12-06)
  // Free daily usage is documented without a numeric allowance.
  { provider: "zro", modelId: "deepseek-v4.1-flash", displayName: "DeepSeek V4.1 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "zro-free", tos: "ok" },

  // evidence: public-page https://inferbase.ai/pricing and https://inferbase.ai/docs/organization-and-account/billing#the-free-plan (2026-12-06)
  // 50 managed requests/day × 800 tokens/request × 30 days = 1.2M estimated monthly tokens per organization.
  { provider: "inferbase", modelId: "auto", displayName: "Inferbase Auto", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "inferbase", tos: "caution" },

  // evidence: public-page https://www.jamaibase.com/pricing (2026-12-06)
  // Shared monthly chat allowance across ELLM-hosted models, counting input and output together.
  { provider: "jamaibase", modelId: "ellm/meta-llama/Llama-3.1-8B-Instruct", displayName: "ELLM Meta Llama 3.1 8B", monthlyTokens: 3_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "jamai-ellm", tos: "ambiguous" },

  // evidence: public-page https://www.alibabacloud.com/help/en/model-studio/model-pricing and
  // https://www.alibabacloud.com/help/en/model-studio/new-free-quota (2026-12-07).
  // Singapore first activation, 90 days, separate grant for each listed model. Complete signup
  // requires a phone and payment method. PayPal may be available alongside cards.
  { provider: "alibaba", modelId: "qwen3.8-max", displayName: "Qwen 3.8 Max", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["card", "region", "new-accounts-only", "phone"] },
  { provider: "alibaba", modelId: "qwen3.7-plus", displayName: "Qwen 3.7 Plus", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["card", "region", "new-accounts-only", "phone"] },

  // evidence: public-page https://help.aliyun.com/zh/model-studio/model-pricing and
  // https://help.aliyun.com/zh/model-studio/new-free-quota (2026-12-07).
  // Beijing's real-name-verified first activation grants each listed allowance separately for 90 days.
  { provider: "alibaba-cn", modelId: "qwen3.8-max", displayName: "Qwen 3.8 Max", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "region", "new-accounts-only"] },
  { provider: "alibaba-cn", modelId: "qwen3.7-plus", displayName: "Qwen 3.7 Plus", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "region", "new-accounts-only"] },
  { provider: "alibaba-cn", modelId: "kimi-k2.7-code", displayName: "Kimi K2.7 Code", monthlyTokens: 0, creditTokens: 1_000_000, freeType: "one-time-initial", poolKey: null, tos: "caution", gates: ["kyc", "region", "new-accounts-only"] },

  // evidence: public-page https://developers.sber.ru/docs/ru/gigachat/tariffs/individual-tariffs (2026-12-07).
  // Divide each 12-month allowance by 12, rounding down. One pool per tier, no alias duplicates.
  // Lite's documented request IDs differ from the registry. Ultra requires the new API host.
  { provider: "gigachat", modelId: "GigaChat-2-Pro", displayName: "GigaChat 2 Pro", monthlyTokens: 3_333_333, creditTokens: 0, freeType: "recurring-monthly", poolKey: "gigachat-pro", tos: "caution", gates: ["phone", "region"] },
  { provider: "gigachat", modelId: "GigaChat-2-Max", displayName: "GigaChat 2 Max", monthlyTokens: 2_083_333, creditTokens: 0, freeType: "recurring-monthly", poolKey: "gigachat-max", tos: "caution", gates: ["phone", "region"] },

  // evidence: public-page https://docs.bigmodel.cn/cn/guide/start/pricing.md (2026-12-07).
  // Input and output are zero-priced for these exact IDs on the standard API. The limited-time
  // label is for cache storage. https://docs.bigmodel.cn/cn/terms/privacy-policy.md requires
  // a phone number and SMS verification for platform account registration.
  { provider: "bigmodel", modelId: "glm-4.7-flash", displayName: "GLM-4.7-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "bigmodel-flash-free", tos: "caution", gates: ["phone"] },
  { provider: "bigmodel", modelId: "glm-4-flash-250414", displayName: "GLM-4-Flash-250414", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "bigmodel-flash-free", tos: "caution", gates: ["phone"] },
  { provider: "bigmodel", modelId: "glm-z1-flash", displayName: "GLM-Z1-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "bigmodel-flash-free", tos: "caution", gates: ["phone"] },
  { provider: "bigmodel", modelId: "glm-4.6v-flash", displayName: "GLM-4.6V-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "bigmodel-flash-free", tos: "caution", gates: ["phone"] },
  { provider: "bigmodel", modelId: "glm-4v-flash", displayName: "GLM-4V-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "bigmodel-flash-free", tos: "caution", gates: ["phone"] },
  { provider: "bigmodel", modelId: "glm-4.1v-thinking-flash", displayName: "GLM-4.1V-Thinking-Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "bigmodel-flash-free", tos: "caution", gates: ["phone"] },
  // Radar v2 plan 09 W01 (2026-12-04). Monthly daily quotas use a 30-day window.
  // Signup credits denominated in currency carry no token balance in this catalog.
  // evidence: public-page https://apidocs.crazyrouter.com/en/api-quick-start-guide-7892814m0 (2026-12-04)
  { provider: "crazyrouter", modelId: "gpt-4o-mini", displayName: "GPT-4o Mini (signup credit)", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "crazyrouter-signup", tos: "caution", gates: ["new-accounts-only"] },
  // evidence: public-page https://dreamprompting.com/pricing (2026-12-04)
  { provider: "dreamprompting", modelId: "auto", displayName: "DreamPrompting Auto", monthlyTokens: 15000000, creditTokens: 0, freeType: "recurring-daily", poolKey: "dreamprompting-free", tos: "caution" },
  // evidence: public-page https://rewind.ai/pricing/ (2026-12-04)
  { provider: "rewind", modelId: "qwen/qwen3.5-9b", displayName: "Qwen3.5-9B", monthlyTokens: 150000, creditTokens: 0, freeType: "recurring-daily", poolKey: "rewind-free", tos: "caution" },
  // evidence: public-page https://www.siliconflow.cn/models/Qwen%2FQwen3.5-4B (2026-12-04)
  // Identity gate: https://api-docs.siliconflow.cn/docs/userguide/faqs/rate-limit-and-upgradation
  { provider: "siliconflow-cn", modelId: "Qwen/Qwen3.5-4B", displayName: "Qwen3.5-4B (identity verified)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "siliconflow-cn-free", tos: "caution", gates: ["kyc"] },
  // evidence: public-page https://www.siliconflow.cn/news/aa52fbe4-3577-4929-8934-b4f3d4981e91 (2026-12-04)
  // Identity gate: https://api-docs.siliconflow.cn/docs/userguide/faqs/rate-limit-and-upgradation
  { provider: "siliconflow-cn", modelId: "Qwen/Qwen3.5-9B", displayName: "Qwen3.5-9B (signup credit)", monthlyTokens: 0, creditTokens: 0, freeType: "one-time-initial", poolKey: "siliconflow-cn-signup", tos: "caution", gates: ["kyc", "new-accounts-only"] },
  // evidence: public-page https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  // Personal Free account, no card. 50 requests/day × 800 estimated tokens/request × 30 days.
  { provider: "hanzo", modelId: "enso-auto", displayName: "Enso Auto", monthlyTokens: 1_200_000, creditTokens: 0, freeType: "recurring-daily", poolKey: "hanzo-free", tos: "caution" },

  // evidence: public-page https://nabh.cloud/pricing/ and https://nabh.cloud/docs/quickstart/ (2026-12-07).
  // The Free plan for gpt-oss-20b has account-wide limits of 500 requests/day and 5 requests/min.
  // Requests spend prepaid credits, so the rate limits do not grant a monthly token allowance.
  { provider: "nabh-cloud", modelId: "gpt-oss-20b", displayName: "GPT OSS 20B (Free Tier)", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-daily", poolKey: "nabh-cloud-free", tos: "caution" },

  // evidence: public-page https://www.merkium.nl/docs/pricing and https://www.merkium.nl/docs/rate-limits (2026-12-13)
  // "The current models are free permanently, with no credit card and no billing step."
  // Daily limit | None published
  { provider: "merkium", modelId: "ganymede-1.1", displayName: "Ganymede 1.1", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "merkium", tos: "ok" },
  { provider: "merkium", modelId: "pluto-1.2-flash", displayName: "Pluto 1.2 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "merkium", tos: "ok" },
  { provider: "merkium", modelId: "pluto-1.2-pro", displayName: "Pluto 1.2 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "merkium", tos: "ok" },
  { provider: "merkium", modelId: "ceres-1.0", displayName: "Ceres 1.0", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "merkium", tos: "ok" },
  { provider: "merkium", modelId: "ceres-1.0-pro", displayName: "Ceres 1.0 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "merkium", tos: "ok" },
  { provider: "merkium", modelId: "pluto-1.1-flash", displayName: "Pluto 1.1 Flash", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "merkium", tos: "ok" },
  { provider: "merkium", modelId: "pluto-1.1-pro", displayName: "Pluto 1.1 Pro", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-uncapped", poolKey: "merkium", tos: "ok" },

  // evidence: public-page https://gonkabroker.com/free-llm-api/ and https://docs.gonkabroker.com/guides/billing-and-deposits/#free-tier (2026-12-13)
  // "Every Gonka Broker account includes a monthly free tier: at least 1M tokens of any model in the catalog."
  // Verify a mobile number by SMS. VoIP and landline numbers are ineligible. All three chat models draw from one grant.
  { provider: "gonka-broker", modelId: "MiniMaxAI/MiniMax-M2.7", displayName: "MiniMax-M2.7", monthlyTokens: 1_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "gonka-broker-free", tos: "ok", gates: ["phone"] },
  { provider: "gonka-broker", modelId: "deepseek-ai/DeepSeek-V4-Flash-0731", displayName: "DeepSeek-V4-Flash-0731", monthlyTokens: 1_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "gonka-broker-free", tos: "ok", gates: ["phone"] },
  { provider: "gonka-broker", modelId: "zai-org/GLM-5.3-Flash", displayName: "GLM-5.3-Flash", monthlyTokens: 1_000_000, creditTokens: 0, freeType: "recurring-monthly", poolKey: "gonka-broker-free", tos: "ok", gates: ["phone"] },

  // evidence: public-page https://moondream.ai/pricing (2026-12-25)
  // Each workspace gets $5 of credit every month. It is a dollar balance, so it counts no tokens here.
  { provider: "moondream", modelId: "moondream3.1-9B-A2B", displayName: "Moondream 3.1 9B A2B", monthlyTokens: 0, creditTokens: 0, freeType: "recurring-credit", poolKey: "moondream", tos: "caution" },
];
