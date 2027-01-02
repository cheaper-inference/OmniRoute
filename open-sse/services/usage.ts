import { getRosebudUsage } from "./usage/rosebud.ts";
/**
 * Usage Fetcher - Get usage data from provider APIs
 *
 * This module is the dispatcher (orchestration) layer: it maps a provider name
 * to the per-provider usage fetcher leaf under `./usage/<provider>.ts` and
 * shapes the connection into the args each leaf expects. The provider-specific
 * fetcher/parser logic itself lives in those leaves so this file stays flat.
 * External consumers import `getUsageForProvider` / `USAGE_FETCHER_PROVIDERS`
 * (and the re-exported helpers) from here — the leaf split is an internal
 * implementation detail.
 */

import {
  extractCodeAssistOnboardTierId,
  extractCodeAssistSubscriptionTier,
} from "./codeAssistSubscription.ts";
import { toDisplayLabel } from "./usage/scalars.ts";
import { parseResetTime, createQuotaFromUsage } from "./usage/quota.ts";
import {
  getMiniMaxUsage,
  getMiniMaxPlanLabel,
  getMiniMaxSessionTotal,
  inferMiniMaxPlanLabelFromTotals,
  getMiniMaxQuotaResetAt,
  isMiniMaxTextQuotaModel,
  getMiniMaxWeeklyTotal,
  createMiniMaxQuotaFromCount,
  createMiniMaxQuotaFromPercent,
  getMiniMaxRemainingPercent,
  getMiniMaxAuthErrorMessage,
  getMiniMaxErrorSummary,
} from "./usage/minimax.ts";
import { getGlmUsage } from "./usage/glm.ts";
// Re-exported para o teste glm-coding-plan-monthly (importa de services/usage).
export { glmMonthlyRemainingPercentage } from "./usage/glm.ts";
import {
  getAntigravityUsage,
  getAntigravityPlanLabel,
  mapCodeAssistSubscriptionToPlanLabel,
  mapCodeAssistTierIdToLabel,
  mapSubscriptionTierStringToPlanLabel,
} from "./usage/antigravity.ts";
import { getCursorUsage } from "./usage/cursor.ts";
import { getKimiUsage } from "./usage/kimi.ts";
import { getCodexUsage } from "./usage/codex.ts";
import { getCodexAppServerUsage, isCodexAppServerQuotaConnection } from "./usage/codexAppServer.ts";
import { getClaudeUsage, getClaudePlanLabel } from "./usage/claude.ts";
// Re-exported for the quota saturation cache, which dates Claude plan-window readings.
export { getClaudeUsageEndpointReadAt } from "./usage/claude.ts";
import { getKiroUsage, buildKiroUsageResult, discoverKiroProfileArn } from "./usage/kiro.ts";
// Re-exported para os testes kiro-* (importam de services/usage).
export { buildKiroUsageResult, discoverKiroProfileArn } from "./usage/kiro.ts";
import { getAdobeFireflyUsage } from "./usage/adobeFirefly.ts";
import { getOpenrouterUsage } from "./usage/openrouter.ts";
import { getOpenAiCompatibleUsage } from "./usage/openaiCompatible.ts";
import { getSensenovaUsage } from "./sensenovaQuotaFetcher.ts";
import { isSensenovaQuotaConnection } from "./usage/sensenovaTokenPlan.ts";
import { getUmansUsage, isUmansQuotaConnection } from "./usage/umans.ts";
import { getLlmgatewayUsage } from "./usage/llmgateway.ts";
import { getLyceumUsage } from "./usage/lyceum.ts";
import { getOllamaCloudUsage } from "./opencodeOllamaUsage.ts";
import { getCodeBuddyCnUsage } from "./usage/codebuddy-cn.ts";
import { getCodeBuddyIntlUsage } from "./usage/codebuddy-intl.ts";
import { getWorkbuddyUsage } from "./usage/workbuddy.ts";
import { getPromptQlUsage } from "./usage/promptql.ts";
import { getHyperAgentUsage } from "./usage/hyperagent.ts";
import { getGitHubUsage, formatGitHubQuotaSnapshot, inferGitHubPlanName } from "./usage/github.ts";
import { getMistralUsage, readMistralVibeBilling } from "./usage/mistral.ts";
import { getClinepassUsage } from "./usage/clinepass.ts";
import { getNanoGptUsage } from "./usage/nanogpt.ts";
import { getNanUsage } from "./usage/nan.ts";
import { getEvrenUsage } from "./usage/evren.ts";
import { getApmixUsage } from "./usage/apmix.ts";
import { getQwenworkUsage } from "./usage/qwenwork.ts";
import { getQoderUsage, parseQoderUserStatusUsage } from "./usage/qoder.ts";
// Re-exported para o teste qoder-usage-quota (importa parseQoderUserStatusUsage de services/usage).
export { parseQoderUserStatusUsage } from "./usage/qoder.ts";
import { getOpencodeUsage } from "./usage/opencode.ts";
import { getCheaperInferenceUsage } from "./usage/cheaperInference.ts";
import { getDeepseekUsage } from "./usage/deepseek.ts";
import { getStepfunUsage } from "./usage/stepfun.ts";
import { getInfCodeUsage } from "./usage/infcode.ts";
import { getMoonshotOpenPlatformUsage } from "./moonshotQuotaFetcher.ts";
import {
  isKimiCodingConnection,
  isMoonshotOpenPlatformConnection,
} from "./usage/moonshotOpenPlatform.ts";
import { getDevinCliUsage } from "./usage/devinCli.ts";
import { getAnthropicApiKeyUsage } from "./usage/anthropicApiKey.ts";
import { getBailianCodingPlanUsage } from "./usage/bailian.ts";
import { getVertexUsage } from "./usage/vertex.ts";
import { getXiaomiMimoUsage } from "./usage/xiaomi-mimo.ts";
import { getXaiUsage } from "./usage/xai.ts";
import { getXaiOauthUsage } from "./usage/xaiOauth.ts";
import { getGrokCliUsage } from "./usage/grokCli.ts";
import { getFirecrawlUsage } from "./usage/firecrawl.ts";
import { getContext7Usage } from "./usage/context7.ts";
import { getTavilyUsage } from "./usage/tavily.ts";
import { getJinaUsage } from "./usage/jina.ts";
import { getVolcenginePlanUsage } from "./usage/volcenginePlan.ts";
import { getCommandCodeUsage } from "./usage/command-code.ts";
import { getOpenkodoUsage } from "./usage/openkodo.ts";
import { getQwenTokenPlanUsage } from "./usage/qwen-token-plan.ts";
import { getConolUsage } from "./conolUsage.ts";
import { getSyntheticUsage } from "./usage/synthetic.ts";
import { getSyntxUsage } from "./usage/syntx.ts";
import { getAgentrouterUsage } from "./usage/agentrouter.ts";
import { getKilocodeUsage } from "./usage/kilocode.ts";
import { getChatPlaygroundUsage } from "./usage/chatplayground.ts";
import { getTokenRouterUsage } from "./usage/tokenrouter.ts";
import { getCloudflareAiUsage } from "./usage/cloudflareAi.ts";
import { getGroqUsage } from "./usage/groq.ts";
import { getVercelAiGatewayUsage } from "./usage/vercelAiGateway.ts";
import { getXkiroUsage } from "./usage/xkiro.ts";
import { getZedHostedUsage } from "./usage/zedHosted.ts";
import { getMuseUsage } from "./usage/museCode.ts";
import { getOpenadapterUsage } from "./usage/openadapter.ts";
import { CUSTOM_ADDRESS_USAGE_MESSAGE, hidesUsage, providerKeyOf } from "./usage/customAddress.ts";

type JsonRecord = Record<string, unknown>;
type UsageProviderConnection = JsonRecord & {
  id?: string;
  provider?: string;
  accessToken?: string;
  apiKey?: string;
  providerSpecificData?: JsonRecord;
  projectId?: string;
  email?: string;
};

/**
 * Single source of truth for which providers have a `getUsageForProvider`
 * implementation — consumers like `genericQuotaFetcher.ts` reference it so the
 * registration list can't drift from the switch statement below.
 *
 * If you add a new provider to the switch, add it to the list too. The list now lives in
 * `./usage/fetcherProviders.ts` (a zero-dependency leaf) so that consumers which only need
 * to know *whether* a fetcher exists — the provider-plugin manifest — can read it without
 * importing this dispatcher. Re-exported here so this stays the public import path.
 */
export { USAGE_FETCHER_PROVIDERS } from "./usage/fetcherProviders.ts";
export type { UsageFetcherProvider } from "./usage/fetcherProviders.ts";

/** A provider somebody added by its address; the id is generated per connection. */
function isCompatibleProvider(provider: string | undefined): boolean {
  return (
    typeof provider === "string" &&
    (provider.startsWith("openai-compatible-") || provider.startsWith("anthropic-compatible-"))
  );
}

/**
 * Get usage data for a provider connection
 * @param {Object} connection - Provider connection with accessToken
 * @returns {Promise<unknown>} Usage data with quotas
 */
export async function getUsageForProvider(
  connection: UsageProviderConnection,
  options: {
    forceRefresh?: boolean;
    bypassQuotaCache?: boolean;
    includePlan?: boolean;
    includeWeeklySummary?: boolean;
  } = {}
) {
  const { id, provider, accessToken, apiKey, providerSpecificData, projectId, email } = connection;

  if (isKimiCodingConnection(connection)) {
    return await getKimiUsage(accessToken, apiKey, providerSpecificData, options);
  }

  if (isMoonshotOpenPlatformConnection(connection)) {
    return await getMoonshotOpenPlatformUsage(connection);
  }

  // A SenseNova custom node keeps a console session instead of a declared
  // endpoint, so it is read by its own fetcher before the generic path below.
  if (
    (provider === "sensenova" || isCompatibleProvider(provider)) &&
    isSensenovaQuotaConnection({ provider, providerSpecificData })
  ) {
    return await getSensenovaUsage({
      id,
      provider,
      providerSpecificData,
    });
  }

  // openai-/anthropic-compatible-* ids are generated per connection, so they can never
  // appear in the switch below or in USAGE_FETCHER_PROVIDERS. The connection
  // itself declares where its quota lives (#13616); without that declaration
  // this returns a message and the sync treats it as "nothing to show", exactly
  // as it did before.
  if (isCompatibleProvider(provider)) {
    if (
      !providerSpecificData?.quotaEndpoint &&
      isUmansQuotaConnection({ provider, providerSpecificData })
    ) {
      return await getUmansUsage(apiKey);
    }
    return await getOpenAiCompatibleUsage(apiKey, providerSpecificData);
  }

  if (hidesUsage(provider, connection)) return { message: CUSTOM_ADDRESS_USAGE_MESSAGE };

  switch (provider) {
    case "rosebud":
      return getRosebudUsage(connection.providerSpecificData);
    case "github":
      return await getGitHubUsage(accessToken, providerSpecificData, id || "");
    case "antigravity":
    case "agy":
      return await getAntigravityUsage(provider, accessToken, providerSpecificData, projectId, id, {
        ...options,
        accountEmail: email,
      });
    case "claude":
      return await getClaudeUsage(accessToken, id || "", {
        forceRefresh: options.forceRefresh === true,
      });
    case "codex-app-server":
      return await getCodexAppServerUsage(providerSpecificData);
    case "codex":
      if (isCodexAppServerQuotaConnection(connection)) {
        return await getCodexAppServerUsage(providerSpecificData);
      }
      // The Codex leaf gates at the actual fetch boundary, after proxy
      // resolution, so lazy setup cannot consume part of the spacing interval.
      return await getCodexUsage(accessToken, providerSpecificData, id || "");
    case "cursor":
      return await getCursorUsage(accessToken || "", providerSpecificData, id || "");
    case "kiro":
    case "amazon-q":
      return await getKiroUsage(accessToken, providerSpecificData);
    case "vertex":
    case "vertex-partner":
      return await getVertexUsage(id || "", provider);
    case "kimi-coding":
    case "kimi-coding-apikey":
      return await getKimiUsage(accessToken, apiKey, providerSpecificData, options);
    case "qwenwork":
    case "qwenwork-enterprise":
      return await getQwenworkUsage(provider, accessToken, providerSpecificData?.enterpriseHost);
    case "qoder":
      // Qoder PATs live in `apiKey` (decrypted) or `providerSpecificData.qoderPat`,
      // never in `accessToken`.
      return await getQoderUsage(apiKey, providerSpecificData);
    case "glm":
    case "glm-cn":
    case "zai":
    case "glmt":
      return await getGlmUsage(apiKey || "", {
        ...(providerSpecificData || {}),
        ...(provider === "glm-cn" ? { apiRegion: "china" } : {}),
      });
    case "opencode-go":
      return await getOpencodeUsage(id || "", apiKey || "");
    case "ollama-cloud":
      return await getOllamaCloudUsage(providerSpecificData, providerKeyOf(provider, connection));
    case "minimax":
    case "minimax-cn":
      return await getMiniMaxUsage(apiKey || "", provider);
    case "mistral":
      return await getMistralUsage(apiKey || accessToken || "");
    // A Vibe plan key reads the same two endpoints. `mistral-vibe` connections
    // store their Vibe API key in `accessToken` (authType "oauth"), whereas
    // `mistral` stores it in `apiKey`. Which budget they spend also depends on
    // the transport, so the fetcher is told how the connection reaches Mistral.
    case "mistral-vibe":
      return await getMistralUsage(
        apiKey || accessToken || "",
        readMistralVibeBilling(providerSpecificData)
      );
    case "clinepass":
      // Dual-auth: OAuth WorkOS token in `accessToken`, or a BYOK key in `apiKey`.
      return await getClinepassUsage(accessToken, apiKey);
    case "bailian-coding-plan":
      return await getBailianCodingPlanUsage(id || "", apiKey || "", providerSpecificData);
    case "qwen-cloud-token-plan":
      return await getQwenTokenPlanUsage(id || "", apiKey || "", providerSpecificData);
    case "nanogpt":
      return await getNanoGptUsage(apiKey || "");
    case "evren":
      return await getEvrenUsage(apiKey || "");
    case "nan":
      return await getNanUsage(apiKey || "");
    case "apmix":
      return await getApmixUsage(apiKey || "");
    case "cheaperinference":
      return await getCheaperInferenceUsage(apiKey || "");
    case "deepseek":
      return await getDeepseekUsage(id || "", apiKey || "");
    case "stepfun":
      // Account balance (GET /v1/accounts). The base-URL override in
      // providerSpecificData selects the platform (api.stepfun.com China vs
      // api.stepfun.ai international) — the same override the chat path uses.
      return await getStepfunUsage(apiKey || "", providerSpecificData);
    case "inf-code":
      // Seat credit balance from the Token Infinity user center
      // (GET /api/user_center/v1/dashboard/personal/quotas, bearer OAuth token).
      return await getInfCodeUsage(accessToken, providerSpecificData);
    case "moonshot":
    case "kimi":
      return await getMoonshotOpenPlatformUsage(connection);
    case "openrouter":
      return await getOpenrouterUsage(id || "", apiKey || "", providerSpecificData);
    case "llmgateway":
      return await getLlmgatewayUsage(id || "", apiKey || "");
    case "lyceum":
      return await getLyceumUsage(id || "", apiKey || "");
    case "opencode-zen":
      return await getOpencodeUsage(id || "", apiKey || "");
    case "xiaomi-mimo":
      return await getXiaomiMimoUsage(id || "", "xiaomi-mimo", providerSpecificData);
    case "xiaomi-mimo-token-plan":
      return await getXiaomiMimoUsage(id || "", "xiaomi-mimo-token-plan", providerSpecificData);
    case "xai":
      return await getXaiUsage(id || "");
    case "xai-oauth":
    case "xao":
      return await getXaiOauthUsage(id || "", accessToken, connection);
    case "grok-cli":
      return await getGrokCliUsage(accessToken);
    case "codebuddy-cn":
      return await getCodeBuddyCnUsage(accessToken, apiKey, providerSpecificData);
    case "codebuddy-intl":
    case "cbai":
      return await getCodeBuddyIntlUsage(accessToken, apiKey, providerSpecificData);
    case "workbuddy":
    case "wb":
      return await getWorkbuddyUsage(accessToken, apiKey, providerSpecificData);
    case "promptql":
    case "pql":
      // DDN lux JWTs carry projectId only in JWT aud; connection.projectId may be set by sync.
      return await getPromptQlUsage(apiKey || accessToken, providerSpecificData, projectId);
    case "adobe-firefly":
    case "firefly":
      // Cookie or IMS JWT in apiKey/accessToken → GET firefly.adobe.io/v1/credits/balance
      return await getAdobeFireflyUsage(apiKey, accessToken, providerSpecificData);
    case "hyperagent":
    case "ha":
      return await getHyperAgentUsage(apiKey || accessToken, providerSpecificData);
    case "firecrawl":
      return await getFirecrawlUsage(id || "", apiKey, connection);
    case "context7":
      return await getContext7Usage(id || "", apiKey, connection);
    case "tavily-search":
    case "tavily":
      return await getTavilyUsage(id || "", apiKey, connection);
    case "jina-search":
    case "jina":
    case "jina-ai":
    case "jina-reader":
      return await getJinaUsage(id || "", apiKey, connection);
    case "volcengine-agent-plan":
    case "volcengine-coding-plan":
      return await getVolcenginePlanUsage(apiKey || "", provider, providerSpecificData);
    case "command-code":
      return await getCommandCodeUsage(apiKey || accessToken || "", id || "");
    case "openkodo":
      return await getOpenkodoUsage(apiKey || "");
    case "conol-web":
    case "cnl":
      return await getConolUsage(apiKey || accessToken, providerSpecificData, id || "");
    case "synthetic":
      return await getSyntheticUsage(apiKey, id);
    case "openadapter":
      return await getOpenadapterUsage(apiKey, id, providerSpecificData);
    case "syntx":
    case "stx":
      return await getSyntxUsage(apiKey, accessToken, providerSpecificData, id || "");
    case "agentrouter":
      return await getAgentrouterUsage(id, connection);
    case "tokenrouter":
      return await getTokenRouterUsage(apiKey || "", providerSpecificData);
    case "kilocode":
      return await getKilocodeUsage(id, connection);
    case "devin-cli":
      // Devin CLI tokens live in `accessToken` (oauth import) or `apiKey`.
      return await getDevinCliUsage(apiKey || accessToken, id || "");
    case "anthropic":
      return await getAnthropicApiKeyUsage(apiKey);
    case "chatplayground":
    case "cpl":
      return await getChatPlaygroundUsage(apiKey || accessToken, providerSpecificData, id || "");
    case "cloudflare-ai":
      // Daily neurons from GraphQL Analytics (needs Account Analytics: Read on the token).
      return await getCloudflareAiUsage(apiKey || "", providerSpecificData);
    case "groq":
      // Rate-limit headers on the models list. A missing header is not remaining 0.
      return await getGroqUsage(apiKey || "");
    case "vercel-ai-gateway":
      // Credit balance. 401 is an auth failure; a zero balance is unfunded.
      return await getVercelAiGatewayUsage(apiKey || "");
    case "xkiro":
      // Daily free tokens only; the paid wallet never counts as free allowance.
      return await getXkiroUsage(id || "", apiKey || "");
    case "zed-hosted":
      // USD credit from the operator-pasted Orb billing portal link; display-only.
      return await getZedHostedUsage(id || "", providerSpecificData);
    case "muse-code":
      // Live dev.meta.ai console quota when configured; persisted subscription metadata otherwise.
      return await getMuseUsage(accessToken, providerSpecificData, id || "");
    default:
      return { message: `Usage API not implemented for ${provider}` };
  }
}

export const __testing = {
  parseResetTime,
  parseQoderUserStatusUsage,
  formatGitHubQuotaSnapshot,
  inferGitHubPlanName,
  getAntigravityPlanLabel,
  extractCodeAssistSubscriptionTier,
  extractCodeAssistOnboardTierId,
  getMiniMaxPlanLabel,
  inferMiniMaxPlanLabelFromTotals,
  getOpencodeUsage,
  getClaudePlanLabel,
  createQuotaFromUsage,
  getMiniMaxQuotaResetAt,
  isMiniMaxTextQuotaModel,
  getMiniMaxSessionTotal,
  getMiniMaxWeeklyTotal,
  createMiniMaxQuotaFromCount,
  createMiniMaxQuotaFromPercent,
  getMiniMaxRemainingPercent,
  getMiniMaxUsage,
  getXiaomiMimoUsage,
  getXaiUsage,
  getXaiOauthUsage,
  getFirecrawlUsage,
  getContext7Usage,
  getTavilyUsage,
  getJinaUsage,
  getCommandCodeUsage,
  getOpenkodoUsage,
  getVertexUsage,
  getMiniMaxAuthErrorMessage,
  getMiniMaxErrorSummary,
  mapCodeAssistSubscriptionToPlanLabel,
  mapCodeAssistTierIdToLabel,
  mapSubscriptionTierStringToPlanLabel,
  toDisplayLabel,
  getKiroUsage,
  getKilocodeUsage,
};
