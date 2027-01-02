import { CHATGPT_WEB_CODEX_CONNECTOR_NAME } from "@/shared/constants/chatgptWebCodex";
import { resolveByteplusEndpointMode } from "@omniroute/open-sse/config/byteplus.ts";
import { defaultValidationModelIdForProvider } from "../../providerPageHelpers";
import { EMPTY_QUOTA_SCRAPING_FIELDS } from "./QuotaScrapingFields";
import { EMPTY_GLM_TEAM_QUOTA_FIELDS } from "./GlmTeamQuotaFields";

export interface AddApiKeyInitialFormContext {
  provider?: string;
  initialBaseUrl?: string;
  defaultBaseUrl: string;
  showsRegion: boolean;
  defaultRegion: string;
}

/**
 * Fresh form state for the Add API key modal. Used both as the initial state and
 * on every open, so a reopened modal never shows the previous credentials.
 */
export function createInitialAddApiKeyFormData({
  provider,
  initialBaseUrl,
  defaultBaseUrl,
  showsRegion,
  defaultRegion,
}: AddApiKeyInitialFormContext) {
  return {
    apiKey: "",
    tokenSecret: "", // #5446 — Modal Token Secret (joined with apiKey as id:secret)
    m365RefreshToken: "",
    defaultModel: "",
    priority: 1,
    baseUrl: initialBaseUrl || defaultBaseUrl,
    targetFormat: "",
    cx: "",
    region: showsRegion ? defaultRegion : "",
    vertexProjectId: "",
    jamaibaseProjectId: "",
    awsAccessKeyId: "",
    awsSessionToken: "",
    apiRegion: "international",
    endpointMode: resolveByteplusEndpointMode(undefined),
    validationModelId: defaultValidationModelIdForProvider(provider), // #5446 item 4 — Modal probe model pre-fill
    routingTags: "",
    excludedModels: "",
    azureDeploymentNames: "",
    customUserAgent: "",
    huggingfaceBillTo: "",
    accountId: "",
    consoleApiKey: "",
    newApiUserId: "",
    newApiAggregatorBalance: false,
    quotaPerUnit: "",
    ...EMPTY_GLM_TEAM_QUOTA_FIELDS,
    ...EMPTY_QUOTA_SCRAPING_FIELDS,
    ccCompatibleContext1m: false,
    ccCompatibleRedactThinking: false,
    ccCompatibleSummarizeThinking: false,
    passthroughModels: false,
    importFreeModelsOnly: false,
    cacheControlPassthroughEnabled: false,
    commandCodeZdrEnabled: false,
    loggingEnabled: true,
    tunnelId: "",
    runtimeKey: "",
    connectorName: CHATGPT_WEB_CODEX_CONNECTOR_NAME,
  };
}
