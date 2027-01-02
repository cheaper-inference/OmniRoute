/**
 * usage/fetcherProviders.ts — the registration list of providers that have a
 * `getUsageForProvider` implementation.
 *
 * Extracted from services/usage.ts (god-file decomposition) so that consumers which only
 * need to know *whether* a provider has a wired fetcher can read the list without pulling
 * in the dispatcher and its ~490-module fetcher graph (DB, sockets, child_process). The
 * provider-plugin manifest (`config/providerPluginManifest.ts`) is one such consumer: it
 * is a JSON-safe config module served over HTTP and must stay a light leaf. Pure data —
 * no imports, no module state — so it cannot introduce a cycle. Behavior-preserving move;
 * `services/usage.ts` re-exports both the value and the derived type, so every existing
 * import path (`services/usage.ts`) keeps working unchanged.
 */

/**
 * Single source of truth for which providers have a `getUsageForProvider`
 * implementation. Consumers like `genericQuotaFetcher.ts` and the provider-plugin
 * manifest reference this so the registration list can't drift from the dispatcher's
 * switch statement.
 *
 * If you add a new provider to the switch in `services/usage.ts`, add it here too.
 */
export const USAGE_FETCHER_PROVIDERS = [
  "rosebud",
  "github",
  "antigravity",
  "agy",
  "claude",
  "anthropic",
  "codex",
  "codex-app-server",
  "cursor",
  "kiro",
  "amazon-q",
  "kimi-coding",
  "kimi-coding-apikey",
  "qoder",
  "qwenwork",
  "qwenwork-enterprise",
  "glm",
  "glm-cn",
  "zai",
  "glmt",
  "opencode-go",
  "ollama-cloud",
  "minimax",
  "minimax-cn",
  // Mistral vibe/API budgets (GET api.mistral.ai/v1/billing/budget) + plan (console whoami)
  "mistral",
  // Mistral Vibe CLI plan keys read the same two endpoints (vibe_budget/api_budget).
  "mistral-vibe",
  // ClinePass 5-hour / weekly / monthly limits (GET /api/v1/users/me/plan/usage-limits)
  "clinepass",
  "bailian-coding-plan",
  "qwen-cloud-token-plan",
  "nanogpt",
  // NaN.Builders per-model token counters (GET cloud-api.nan.builders/api/usage/quota)
  "nan",
  // EVREN account-wide token windows (GET /v1/quota).
  "evren",
  "apmix",
  "deepseek",
  "cheaperinference",
  "moonshot",
  "kimi",
  "opencode-zen",
  "xiaomi-mimo",
  "xiaomi-mimo-token-plan",
  "xai",
  "xai-oauth",
  "xao",
  "grok-cli",
  "vertex",
  "vertex-partner",
  "codebuddy-cn",
  "codebuddy-intl",
  "cbai",
  // WorkBuddy (www.workbuddy.ai) credit balance (POST /v2/billing/meter/get-user-resource)
  "workbuddy",
  "wb",
  "openrouter",
  // Muse Code reads live quota from the dev.meta.ai console when a cookie is
  // configured; falls back to persisted subscription metadata otherwise.
  "muse-code",
  // LLM Gateway DevPass allowance (GET /v1/key → monthly + weekly premium)
  "llmgateway",
  // Lyceum credit balance (GET /api/v2/external/billing/credits)
  "lyceum",
  // PromptQL playground credits (data.pro.ql.app getCreditSummary)
  "promptql",
  "pql",
  // Adobe Firefly credit balance (GET firefly.adobe.io/v1/credits/balance).
  // Dispatched since #8006; the registration list was missed at the time, so the
  // manifest and the quota fetchers reported no usage support for either id.
  // Declaring them here is what makes `registerGenericQuotaFetchers` wire a
  // generic fetcher for them and `resolveFreeAccessState` stop returning early —
  // i.e. the balance is now actually fetched, which is the point.
  "adobe-firefly",
  "firefly",
  // HyperAgent billing usage (creditBlocks USD)
  "hyperagent",
  "ha",
  // Firecrawl team credits (GET /v2/team/credit-usage)
  "firecrawl",
  "context7",
  // Tavily monthly credits & quota (GET /usage)
  "tavily-search",
  "tavily",
  "jina-search",
  "jina",
  "jina-ai",
  "jina-reader",
  // Volcano Ark Plan subscriptions (agent-plan / coding-plan)
  "volcengine-agent-plan",
  "volcengine-coding-plan",
  // Command Code credits + 5h/weekly windows (GET /alpha/billing/credits)
  "command-code",
  // OpenKodo plan allowance + 5h/7d windows (GET /api/plugin/usage)
  "openkodo",
  "conol-web",
  "cnl",
  "synthetic",
  // OpenAdapter 5h/7d/30d plan windows (GET /v1/usage)
  "openadapter",
  "syntx",
  "stx",
  // AgentRouter (New-API) console balance (GET /api/user/self)
  "agentrouter",
  // TokenRouter Management API (optional Management Key in consoleApiKey)
  "tokenrouter",
  "kilocode",
  // StepFun account balance (GET /v1/accounts; base URL override selects
  // China vs international platform, mirroring the chat path)
  "stepfun",
  // InfCode (Token Infinity) seat credit balance
  // (GET {userCenter}/api/user_center/v1/dashboard/personal/quotas, bearer OAuth token)
  "inf-code",
  // Devin CLI agentic quota (Codeium seat-management GetUserStatus, protobuf)
  "devin-cli",
  // ChatPlayground subscription and daily credits (GET /api/user)
  "chatplayground",
  "cpl",
  // Cloudflare Workers AI daily neurons (GraphQL Analytics aiInferenceAdaptiveGroups)
  "cloudflare-ai",
  // xKiro daily free-token quota only, never the paid wallet (GET /v1/usage)
  "xkiro",
  // Zed Hosted Models USD credit from an optional Orb billing portal link
  "zed-hosted",
  // Groq rate-limit headers on GET /openai/v1/models (requests per day, tokens per minute)
  "groq",
  // Vercel AI Gateway credit balance (GET /v1/credits)
  "vercel-ai-gateway",
] as const;

export type UsageFetcherProvider = (typeof USAGE_FETCHER_PROVIDERS)[number];
