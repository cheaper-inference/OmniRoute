import type { ByteplusEndpointMode } from "@omniroute/open-sse/config/byteplus.ts";
import { isAzureOpenAIProvider, normalizeAzureDeployments } from "@/domain/azureDeployments";
import {
  parseExcludedModelsForEdit,
  parseExcludedModelsInput,
  parseRoutingTagsInput,
} from "../../providerInputParsers";
import {
  assignCcCompatibleRequestDefaults,
  mergeCcCompatibleRequestDefaults,
} from "./ccCompatibleRequestDefaults";
import { applyM365Tier, isM365TierCapableProvider, type M365TierValue } from "./m365Tier";
import {
  assignQuotaScrapingProviderData,
  type QuotaScrapingFieldValues,
} from "./QuotaScrapingFields";
import {
  assignGlmTeamQuotaProviderData,
  type GlmTeamQuotaFieldValues,
} from "./glmTeamQuotaProviderData";

import {
  isMistralVibeTransportMode,
  type MistralVibeTransportMode,
} from "@omniroute/open-sse/config/mistralVibe.ts";

type FormData = QuotaScrapingFieldValues &
  GlmTeamQuotaFieldValues & {
    accountId: string;
    apiRegion: string;
    awsAccessKeyId: string;
    awsSessionToken: string;
    ccCompatibleContext1m: boolean;
    ccCompatibleRedactThinking: boolean;
    ccCompatibleSummarizeThinking: boolean;
    commandCodeZdrEnabled?: boolean;
    loggingEnabled?: boolean;
    endpointMode?: ByteplusEndpointMode;
    consoleApiKey: string;
    customUserAgent: string;
    huggingfaceBillTo: string;
    cx: string;
    excludedModels: string;
    azureDeploymentNames?: string;
    importFreeModelsOnly: boolean;
    m365Tier?: M365TierValue;
    m365RefreshToken?: string;
    newApiAggregatorBalance: boolean;
    newApiUserId: string;
    passthroughModels: boolean;
    quotaPerUnit: string;
    region: string;
    routingTags: string;
    tag?: string;
    targetFormat?: string;
    validationModelId?: string;
    tunnelId: string;
    connectorName: string;
    runtimeKey?: string;
    vibeTransportMode?: MistralVibeTransportMode;
    vibeHttpCallSourceAttribution?: boolean;
    vibeAcpBinary?: string;
    vibeHome?: string;
  };
type ProviderSpecificData = Record<string, unknown>;

// qwen-cloud-token-plan reuses consoleApiKey as its console token; agentrouter (#6850)
// reuses the same generic field for its New-API System Access Token, paired with
// newApiUserId (the New-Api-User header value). See agentrouterQuotaFetcher.ts.
// tokenrouter stores its optional Management Key here (open-sse/services/usage/tokenrouter.ts).
const CONSOLE_API_KEY_PROVIDERS = new Set(["qwen-cloud-token-plan", "agentrouter", "tokenrouter"]);

export function getByteplusConnectionSettings(
  provider: string | undefined,
  formData: Pick<FormData, "endpointMode" | "validationModelId">
): ProviderSpecificData {
  if (provider !== "byteplus") return {};
  return {
    endpointMode: formData.endpointMode,
    validationModelId: formData.validationModelId?.trim() || null,
  };
}

function assignValidationSettingsOnEdit(o: {
  provider: string | undefined;
  formData: Pick<FormData, "endpointMode" | "validationModelId">;
  target: ProviderSpecificData;
}) {
  if (o.formData.validationModelId) o.target.validationModelId = o.formData.validationModelId;
  Object.assign(o.target, getByteplusConnectionSettings(o.provider, o.formData));
}

function azureDeploymentPoolPatch(provider: string | undefined, formData: FormData) {
  if (!isAzureOpenAIProvider(provider) || formData.azureDeploymentNames === undefined) return {};
  return { azureDeployments: normalizeAzureDeployments(formData.azureDeploymentNames.split(",")) };
}

export function assignM365RefreshToken(
  provider: string | undefined,
  formData: Pick<FormData, "m365RefreshToken">,
  target: ProviderSpecificData
) {
  if (provider !== "copilot-m365-web") return;
  // Only explicit input may replace a credential, never copied/validation metadata.
  delete target.refreshToken;
  const token = formData.m365RefreshToken?.trim();
  if (token) target.refreshToken = token;
}

/** The provider-specific settings a new connection starts from (BytePlus surface, Azure pool, protocol). */
function initialAddProviderSpecificData(
  provider: string | undefined,
  formData: FormData
): ProviderSpecificData {
  return {
    ...getByteplusConnectionSettings(provider, formData),
    ...azureDeploymentPoolPatch(provider, formData),
    ...(formData.targetFormat ? { targetFormat: formData.targetFormat } : {}),
  };
}

export function buildAddProviderSpecificData(options: {
  provider?: string;
  formData: FormData;
  openRouterPreset: { applyTo: (target: ProviderSpecificData) => void };
  showFreeModelsToggle: boolean;
  isGooglePse: boolean;
  usesBaseUrl: boolean;
  validatedBaseUrl: string | null;
  showsRegion: boolean;
  defaultRegion: string;
  isGlm: boolean;
  isCloudflare: boolean;
  isCcCompatible?: boolean;
}) {
  const {
    provider,
    formData,
    openRouterPreset,
    showFreeModelsToggle,
    isGooglePse,
    usesBaseUrl,
    validatedBaseUrl,
    showsRegion,
    defaultRegion,
    isGlm,
    isCloudflare,
    isCcCompatible,
  } = options;
  const data = initialAddProviderSpecificData(provider, formData);
  if (formData.customUserAgent.trim()) data.customUserAgent = formData.customUserAgent.trim();
  openRouterPreset.applyTo(data);
  if (formData.routingTags.trim()) data.tags = parseRoutingTagsInput(formData.routingTags);
  if (formData.excludedModels.trim()) {
    data.excludedModels = parseExcludedModelsInput(formData.excludedModels);
  }
  if (formData.passthroughModels) data.passthroughModels = true;
  if (showFreeModelsToggle && formData.importFreeModelsOnly) data.importFreeModelsOnly = true;
  if (CONSOLE_API_KEY_PROVIDERS.has(provider ?? "") && formData.consoleApiKey.trim()) {
    data.consoleApiKey = formData.consoleApiKey.trim();
  }
  if (provider === "huggingface" && formData.huggingfaceBillTo.trim()) {
    data.billTo = formData.huggingfaceBillTo.trim();
  }
  if (provider === "agentrouter" && formData.newApiUserId.trim()) {
    data.newApiUserId = formData.newApiUserId.trim();
  }
  if (provider === "command-code" && formData.commandCodeZdrEnabled === true) {
    data.zdrEnabled = true;
  }
  // Per-connection Logging toggle: only persist noLog when explicitly off.
  assignConnectionLogging(formData, data, false);
  assignQuotaScrapingProviderData(provider, formData, data);
  if (isGooglePse && formData.cx.trim()) data.cx = formData.cx.trim();
  if (provider === "aws-polly") {
    data.accessKeyId = formData.awsAccessKeyId.trim() || undefined;
    data.region = formData.region.trim() || "us-east-1";
    data.sessionToken = formData.awsSessionToken.trim() || undefined;
  } else if (usesBaseUrl) data.baseUrl = validatedBaseUrl;
  if (showsRegion) data.region = formData.region?.trim() || defaultRegion;
  else if (isGlm) {
    data.apiRegion = formData.apiRegion;
    assignGlmTeamQuotaProviderData(isGlm, formData, data);
  } else if (isCloudflare && formData.accountId.trim()) data.accountId = formData.accountId.trim();
  if (isCcCompatible) assignCcCompatibleRequestDefaults(data, formData);
  // #9415 — New-API / One-API / Sub2API aggregator balance detection
  if (formData.newApiAggregatorBalance) {
    data.newApiAggregatorBalance = true;
    if (formData.consoleApiKey.trim()) data.consoleApiKey = formData.consoleApiKey.trim();
    if (formData.newApiUserId.trim()) data.newApiUserId = formData.newApiUserId.trim();
    const parsedQuotaPerUnit = parseInt(formData.quotaPerUnit, 10);
    if (Number.isFinite(parsedQuotaPerUnit) && parsedQuotaPerUnit > 0) {
      data.quotaPerUnit = parsedQuotaPerUnit;
    }
  }
  if (provider === "chatgpt-web-codex") {
    if (formData.tunnelId.trim()) data.tunnelId = formData.tunnelId.trim();
    if (formData.connectorName.trim()) data.connectorName = formData.connectorName.trim();
  }
  assignM365RefreshToken(provider, formData, data);
  return Object.keys(data).length > 0 ? data : undefined;
}

/** Edit: an explicit boolean (never undefined) so the PUT merge can turn ZDR back off. */
function assignCommandCodeZdrOnEdit(
  provider: string,
  formData: FormData,
  target: ProviderSpecificData
): void {
  if (provider === "command-code") target.zdrEnabled = formData.commandCodeZdrEnabled === true;
}

/** Shared by the add and edit paths. `edit` writes an explicit boolean so the PUT merge can turn Logging back on. */
function assignConnectionLogging(
  formData: FormData,
  target: ProviderSpecificData,
  edit: boolean
): void {
  const off = formData.loggingEnabled === false;
  if (edit || off) target.noLog = off;
}

export function assignMistralVibeConnectionData(
  provider: string | undefined,
  formData: Pick<
    FormData,
    "vibeTransportMode" | "vibeHttpCallSourceAttribution" | "vibeAcpBinary" | "vibeHome"
  >,
  target: ProviderSpecificData
): void {
  if (provider !== "mistral-vibe" && provider !== "mvibe") return;
  target.transportMode = isMistralVibeTransportMode(formData.vibeTransportMode)
    ? formData.vibeTransportMode
    : "acp";
  target.httpCallSourceAttribution = formData.vibeHttpCallSourceAttribution === true;
  const acpBinary = formData.vibeAcpBinary?.trim();
  target.acpBinary = acpBinary || null;
  const vibeHome = formData.vibeHome?.trim();
  target.vibeHome = vibeHome || null;
}

function assignNewApiAggregatorBalance(formData: FormData, target: ProviderSpecificData) {
  if (!formData.newApiAggregatorBalance) {
    target.newApiAggregatorBalance = undefined;
    target.quotaPerUnit = undefined;
    return;
  }
  target.newApiAggregatorBalance = true;
  target.consoleApiKey = formData.consoleApiKey.trim() || undefined;
  target.newApiUserId = formData.newApiUserId.trim() || undefined;
  const parsedQuotaPerUnit = parseInt(formData.quotaPerUnit, 10);
  target.quotaPerUnit =
    Number.isFinite(parsedQuotaPerUnit) && parsedQuotaPerUnit > 0 ? parsedQuotaPerUnit : undefined;
}

function assignProviderAuthEditFields(
  provider: string,
  formData: FormData,
  target: ProviderSpecificData,
  isGooglePse: boolean
) {
  if (CONSOLE_API_KEY_PROVIDERS.has(provider)) {
    target.consoleApiKey = formData.consoleApiKey.trim() || undefined;
  }
  if (provider === "huggingface") {
    // Explicit `null`, not `undefined`: the PUT route merges
    // { ...existing, ...incoming } and JSON.stringify drops `undefined`, so
    // an omitted key would keep the previously-saved value and clearing the
    // field would never take effect. `null` survives the wire and the
    // normalizer deletes it, removing the stored value.
    target.billTo = formData.huggingfaceBillTo.trim() || null;
  }
  if (provider === "agentrouter") {
    target.newApiUserId = formData.newApiUserId.trim() || undefined;
  }
  if (isGooglePse) target.cx = formData.cx.trim() || undefined;
  if (provider === "chatgpt-web-codex") {
    target.tunnelId = formData.tunnelId.trim() || undefined;
    target.connectorName = formData.connectorName.trim() || undefined;
  }
}

function assignProviderEndpointEditFields(options: {
  provider: string;
  formData: FormData;
  target: ProviderSpecificData;
  usesBaseUrl: boolean;
  validatedBaseUrl: string | null;
  showsRegion: boolean;
  defaultRegion: string;
  isGlm: boolean;
  isCloudflare: boolean;
}) {
  const o = options;
  if (o.provider === "aws-polly") {
    o.target.accessKeyId = o.formData.awsAccessKeyId.trim() || undefined;
    o.target.region = o.formData.region.trim() || "us-east-1";
    o.target.sessionToken = o.formData.awsSessionToken.trim() || undefined;
  } else if (o.usesBaseUrl) {
    o.target.baseUrl = o.validatedBaseUrl;
  }
  if (o.showsRegion) o.target.region = o.formData.region?.trim() || o.defaultRegion;
  else if (o.isGlm) {
    o.target.apiRegion = o.formData.apiRegion;
    assignGlmTeamQuotaProviderData(o.isGlm, o.formData, o.target);
  } else if (o.isCloudflare && o.formData.accountId.trim()) {
    o.target.accountId = o.formData.accountId.trim();
  }
}

export function assignEditApiKeyProviderSpecificData(options: {
  provider: string;
  formData: FormData;
  target: ProviderSpecificData;
  extraApiKeys: string[];
  openRouterPreset: { getPatch: () => ProviderSpecificData };
  usesBaseUrl: boolean;
  validatedBaseUrl: string | null;
  showsRegion: boolean;
  defaultRegion: string;
  isGlm: boolean;
  isCloudflare: boolean;
  isAntigravityFamily: boolean;
  trimmedCloudCodeProjectId: string;
  isGooglePse: boolean;
  isCcCompatible: boolean;
}) {
  const o = options;
  Object.assign(o.target, azureDeploymentPoolPatch(o.provider, o.formData), {
    extraApiKeys: o.extraApiKeys.filter((key) => key.trim().length > 0),
    tag: o.formData.tag.trim() || undefined,
    tags: parseRoutingTagsInput(o.formData.routingTags),
    excludedModels: parseExcludedModelsForEdit(o.formData.excludedModels),
    customUserAgent: o.formData.customUserAgent.trim(),
    ...o.openRouterPreset.getPatch(),
    // An explicit `false` overrides the provider's own per-model default, so it is written only
    // to switch off a stored `true` (an omitted key would keep it).
    ...(o.formData.passthroughModels || o.target.passthroughModels === true
      ? { passthroughModels: o.formData.passthroughModels === true }
      : {}),
  });
  assignProviderAuthEditFields(o.provider, o.formData, o.target, o.isGooglePse);
  assignProviderEndpointEditFields(o);
  assignCommandCodeZdrOnEdit(o.provider, o.formData, o.target);
  assignConnectionLogging(o.formData, o.target, true);
  assignQuotaScrapingProviderData(o.provider, o.formData, o.target);
  assignValidationSettingsOnEdit(o);
  if (o.isAntigravityFamily) o.target.projectId = o.trimmedCloudCodeProjectId || null;
  if (isM365TierCapableProvider(o.provider)) applyM365Tier(o.target, o.formData.m365Tier ?? "");
  if (o.isCcCompatible) {
    o.target.requestDefaults = mergeCcCompatibleRequestDefaults(
      o.target.requestDefaults,
      o.formData
    );
  }
  // #9415 — New-API / One-API / Sub2API aggregator balance detection
  assignNewApiAggregatorBalance(o.formData, o.target);
  assignM365RefreshToken(o.provider, o.formData, o.target);
  assignMistralVibeConnectionData(o.provider, o.formData, o.target);
}
