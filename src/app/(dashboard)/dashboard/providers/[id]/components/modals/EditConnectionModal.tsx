"use client";

import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";

import { useState } from "react";
import { useTranslations } from "next-intl";
import ConnectionTestModelField from "@/shared/components/ConnectionTestModelField";
import { useConnectionTestModelDraft } from "@/shared/components/useConnectionTestModelDraft";
import {
  Button,
  Badge,
  Input,
  Modal,
  NumberInput,
  Toggle,
  Select,
  Notice,
} from "@/shared/components";
import { CHATGPT_WEB_CODEX_CONNECTOR_NAME } from "@/shared/constants/chatgptWebCodex";
import { surfacesValidationWarning } from "@/shared/providers/validationWarnings";
import {
  isOpenAICompatibleProvider,
  isAnthropicCompatibleProvider,
  isClaudeCodeCompatibleProvider,
  providerAllowsOptionalApiKey,
} from "@/shared/constants/providers";
import {
  ANTIGRAVITY_CLIENT_PROFILE_OPTIONS,
  normalizeAntigravityClientProfileSetting,
} from "@/shared/constants/antigravityClientProfile";
import { parseExtraApiKeys } from "@/shared/utils/parseApiKeys";
import {
  normalizeCodexTransport,
  normalizeQoderCliTransport,
  TRANSPORT_DEFAULT_VALUE,
  transportPatchValue,
  type CodexTransportValue,
  type QoderCliTransportValue,
} from "@/shared/constants/connectionTransport";
import { getAzureDeployments, isAzureOpenAIProvider } from "@/domain/azureDeployments";
import { formatApiKeyLast4, looksLikeMaskedApiKey } from "@/shared/utils/apiKeyMask";
import { freeOnlyImportHintKey, providerSupportsFreeOnlyImport } from "@/shared/utils/freeModels";
import { useNotificationStore } from "@/store/notificationStore";
import { resolveByteplusEndpointMode } from "@omniroute/open-sse/config/byteplus.ts";
import { ByteplusEndpointModeField } from "./ByteplusEndpointModeField";
import { type CodexServiceTier } from "@/lib/providers/requestDefaults";
import type { ConnectionRateLimitOverrides } from "@/lib/db/providers/columns";
import ModelConcurrencyField from "./ModelConcurrencyField";
import {
  buildRateLimitOverridesFromForm,
  modelConcurrencyFormValue,
} from "./rateLimitOverridesFromForm";
import { resolveDashboardProviderInfo } from "../../../providerPageUtils";
import { numberToText, textToNumber } from "../../../numberFieldText";
import {
  isBaseUrlConfigurableProvider,
  isBaseUrlOverrideEligibleProvider,
  getAlternateFormats,
  getProviderBaseUrlDefault,
  getProviderBaseUrlHint,
  getProviderBaseUrlPlaceholder,
  isGlmProvider,
  parseRoutingTagsInput,
  parseExcludedModelsForEdit,
  formatRoutingTagsInput,
  formatExcludedModelsInput,
  getWebSessionCredentialLabel,
  getWebSessionCredentialHint,
  getWebSessionCredentialCheckLabel,
  getLocalProviderMetadata,
  normalizeAndValidateHttpBaseUrl,
  getCodexFingerprintMode,
  getCodexPromptCacheKeyScope,
  getCodexRequestDefaults,
  type CodexFingerprintModeValue,
  type CodexPromptCacheKeyScopeValue,
  getClaudeCodeCompatibleRequestDefaults,
  providerText,
  validationBadgeProps,
  validationErrorMessage,
  validationResultState,
  ERROR_TYPE_LABELS,
  formatTimeAgo,
} from "../../providerPageHelpers";
import { getWebSessionCredentialRequirement } from "../../webSessionCredentials";
import { useOpenRouterPresetControl } from "../OpenRouterPresetInput";
import WebSessionCredentialGuide from "../WebSessionCredentialGuide";
import HarImportButton from "../HarImportButton";
import CcCompatibleRequestDefaultsFields from "./CcCompatibleRequestDefaultsFields";
import type { ApiKeyHealthMap } from "./connectionApiKeyHealth";
import ClaudeConnectionFields from "./ClaudeConnectionFields";
import {
  claudeConnectionFieldPatch,
  claudeConnectionFieldValues,
} from "./claudeConnectionFieldValues";
import { CodexConnectionFields } from "./CodexFingerprintFields";
import {
  assignEditApiKeyProviderSpecificData,
  assignMistralVibeConnectionData,
} from "./connectionProviderSpecificData";
import MistralVibeConnectionSection from "./MistralVibeConnectionSection";
import { isMistralVibeTransportMode } from "@omniroute/open-sse/config/mistralVibe.ts";
import { isM365TierCapableProvider, normalizeM365TierValue, type M365TierValue } from "./m365Tier";
import ProviderTierField from "./ProviderTierField";
import AgentrouterConsoleFields from "./AgentrouterConsoleFields";
import CommandCodeZdrToggle from "./CommandCodeZdrToggle";
import ConnectionLoggingToggle from "./ConnectionLoggingToggle";
import CacheControlPassthroughField from "./CacheControlPassthroughField";
import {
  hasOpenAIFormatCacheControl,
  withConnectionCacheControlPassthrough,
} from "./connectionCacheControlPassthrough";
import { buildProviderValidateRequestBody } from "./providerValidateRequestBody";
import { getVertexCredentialCopy } from "./vertexCredentialCopy";
import QuotaScrapingFields, {
  assignQuotaScrapingProviderData,
  storedQuotaScrapingFields,
} from "./QuotaScrapingFields";
import { useGitHubCreditLimitDraft } from "./GitHubCreditLimitField";
import ConnectionEmailCard from "./ConnectionEmailCard";
import GlmTeamQuotaFields, { EMPTY_GLM_TEAM_QUOTA_FIELDS } from "./GlmTeamQuotaFields";
import ProviderRegionField, { getProviderRegionConfig } from "./AlibabaProviderRegionField";
import PeakHourProtectionEditor, {
  EMPTY_PEAK_HOUR_PROTECTION,
  formatPeakHourSummary,
  normalizePeakHourProtectionForSave,
} from "../PeakHourProtectionEditor";
import type { PeakHourProtectionConfig } from "@/lib/providers/peakHourProtection";
export interface EditConnectionModalConnection {
  id?: string;
  name?: string;
  email?: string;
  priority?: number;
  maxConcurrent?: number | null;
  rateLimitOverrides?: ConnectionRateLimitOverrides | null;
  authType?: string;
  provider?: string;
  apiKey?: string;
  providerSpecificData?: Record<string, unknown>;
  defaultModel?: string | null;
  healthCheckInterval?: number;
  projectId?: string | null;
}
export interface EditConnectionModalProps {
  isOpen: boolean;
  connection: EditConnectionModalConnection | null;
  providerId: string;
  providerWebsite?: string;
  onSave: (data: unknown) => Promise<void | unknown>;
  /** Triggered after a successful save when the "import only free models" flag changed. */
  onResyncModels?: (connectionId: string) => void | Promise<void>;
  onClose: () => void;
}
const stringField = (value: unknown) => (typeof value === "string" ? value : "");
/**
 * Modal for editing an existing provider connection (credentials, base URL, request defaults
 * and, for OpenAI-compatible chat connections, the native JSON schema toggle).
 */
export default function EditConnectionModal({
  isOpen,
  connection,
  providerId,
  providerWebsite,
  onSave,
  onResyncModels,
  onClose,
}: EditConnectionModalProps) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const provider = connection?.provider || providerId;
  const connectionAuthType = connection?.authType;
  const connectionProviderSpecificData = connection?.providerSpecificData;
  // A retired offer must not trap an existing free-only preference or clear it silently.
  const showFreeModelsToggle =
    providerSupportsFreeOnlyImport(provider) ||
    connectionProviderSpecificData?.importFreeModelsOnly === true;
  const [formData, setFormData] = useState({
    name: "",
    priority: 1,
    maxConcurrent: "",
    newSessionMaxConcurrent: "",
    rpm: "",
    rpd: "",
    rpdResetMode: "rolling" as "rolling" | "fixed",
    rpdResetTime: "00:00",
    rpdWindowHours: "",
    tpm: "",
    tpd: "",
    minTime: "",
    maxWaitMs: "",
    rateLimitMaxConcurrent: "",
    modelConcurrency: "",
    apiKey: "",
    m365RefreshToken: "",
    healthCheckInterval: "" as number | "",
    baseUrl: "",
    targetFormat: "",
    cx: "",
    region: "",
    vertexProjectId: "",
    jamaibaseProjectId: "",
    awsAccessKeyId: "",
    awsSessionToken: "",
    apiRegion: "international",
    endpointMode: resolveByteplusEndpointMode(undefined),
    validationModelId: "",
    defaultModel: "",
    tag: "",
    routingTags: "",
    excludedModels: "",
    azureDeploymentNames: "",
    customUserAgent: "",
    huggingfaceBillTo: "",
    accountId: "",
    codexReasoningEffort: "medium",
    codexServiceTier: "default" as CodexServiceTier,
    codexFingerprintMode: "session" as CodexFingerprintModeValue,
    codexPromptCacheKeyScope: "client" as CodexPromptCacheKeyScopeValue,
    codexOpenaiStoreEnabled: false,
    codexTransport: TRANSPORT_DEFAULT_VALUE as CodexTransportValue | typeof TRANSPORT_DEFAULT_VALUE,
    qoderCliTransport: TRANSPORT_DEFAULT_VALUE as
      QoderCliTransportValue | typeof TRANSPORT_DEFAULT_VALUE,
    openaiResponsesStoreEnabled: false,
    preserveEncryptedReasoning: false,
    nativeJsonSchema: false,
    consoleApiKey: "",
    newApiUserId: "",
    newApiAggregatorBalance: false,
    quotaPerUnit: "",
    ...EMPTY_GLM_TEAM_QUOTA_FIELDS,
    ...storedQuotaScrapingFields(connectionProviderSpecificData),
    ccCompatibleContext1m: false,
    ccCompatibleRedactThinking: false,
    ccCompatibleSummarizeThinking: false,
    cloudCodeProjectId: "",
    antigravityClientProfile: "ide",
    ...claudeConnectionFieldValues(provider, connectionProviderSpecificData),
    allowPaidCredits: connectionProviderSpecificData?.allowPaidCredits === true,
    passthroughModels: connectionProviderSpecificData?.passthroughModels === true,
    disableCooling: connectionProviderSpecificData?.disableCooling === true,
    requireUserLastMessage: connectionProviderSpecificData?.requireUserLastMessage === true,
    keepMidConversationSystem: connectionProviderSpecificData?.keepMidConversationSystem === true,
    strictChatHistory: connectionProviderSpecificData?.strictChatHistory === true,
    importFreeModelsOnly: connectionProviderSpecificData?.importFreeModelsOnly === true,
    cacheControlPassthroughEnabled: hasOpenAIFormatCacheControl(connectionProviderSpecificData),
    commandCodeZdrEnabled: connectionProviderSpecificData?.zdrEnabled === true,
    loggingEnabled: connectionProviderSpecificData?.noLog !== true,
    tunnelId: stringField(connectionProviderSpecificData?.tunnelId),
    runtimeKey: "",
    connectorName:
      stringField(connectionProviderSpecificData?.connectorName) ||
      CHATGPT_WEB_CODEX_CONNECTOR_NAME,
    m365Tier: normalizeM365TierValue(connectionProviderSpecificData?.tier) as M365TierValue,
    vibeTransportMode: isMistralVibeTransportMode(connectionProviderSpecificData?.transportMode)
      ? connectionProviderSpecificData.transportMode
      : ("acp" as const),
    vibeHttpCallSourceAttribution:
      connectionProviderSpecificData?.httpCallSourceAttribution === true,
    vibeAcpBinary: stringField(connectionProviderSpecificData?.acpBinary),
    vibeHome: stringField(connectionProviderSpecificData?.vibeHome),
    peakHourProtection: { ...EMPTY_PEAK_HOUR_PROTECTION, windows: [] } as PeakHourProtectionConfig,
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [validating, setValidating] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const validationBadge = validationResult ? validationBadgeProps(validationResult) : null;
  const [validationWarning, setValidationWarning] = useState<string | null>(null);
  const [validatedProviderSpecificData, setValidatedProviderSpecificData] = useState<
    Record<string, unknown> | undefined
  >();
  const [doctorStatus, setDoctorStatus] = useState<Record<string, any> | null>(null);
  const [doctorLoading, setDoctorLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const testModel = useConnectionTestModelDraft(isOpen ? connection : null, saving);
  const credits = useGitHubCreditLimitDraft(isOpen ? connection : null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [extraApiKeys, setExtraApiKeys] = useState<string[]>([]);
  const [newExtraKey, setNewExtraKey] = useState("");
  const [apiKeyHealth, setApiKeyHealth] = useState<ApiKeyHealthMap>({});
  const [showAdvanced, setShowAdvanced] = useState(false);
  // #6147 — built-in providers can opt in to an advanced base-URL override.
  // OAuth connections are excluded: their save path does not persist
  // providerSpecificData.baseUrl.
  const isConfigurableBaseUrl = isBaseUrlConfigurableProvider(provider);
  const isBaseUrlOverrideEligible =
    !!connection && connectionAuthType !== "oauth" && isBaseUrlOverrideEligibleProvider(provider);
  const [showBaseUrlOverride, setShowBaseUrlOverride] = useState(
    () =>
      typeof connectionProviderSpecificData?.baseUrl === "string" &&
      connectionProviderSpecificData.baseUrl.trim().length > 0
  );
  const usesBaseUrl = isConfigurableBaseUrl || (isBaseUrlOverrideEligible && showBaseUrlOverride);
  // Protocol selector: only for providers that declare alternatives.
  const alternateFormats = getAlternateFormats(provider);
  const showProtocolSelector = alternateFormats.length > 0;
  const defaultBaseUrl = getProviderBaseUrlDefault(provider);
  const isVertex = provider === "vertex" || provider === "vertex-partner";
  const isJamaiBase = provider === "jamaibase";
  const { defaultRegion, showsRegion } = getProviderRegionConfig(provider);
  const isGlm = isGlmProvider(provider);
  const isCloudflare = provider === "cloudflare-ai";
  const openRouterPreset = useOpenRouterPresetControl(provider, t);
  const setOpenRouterPreset = openRouterPreset.setValue;
  const isCodex = provider === "codex";
  const isResponsesConnection =
    isCodex ||
    provider === "openai" ||
    (isOpenAICompatibleProvider(provider) &&
      (provider.startsWith("openai-compatible-responses-") ||
        connectionProviderSpecificData?.apiType === "responses" ||
        formData.targetFormat === "openai-responses"));
  const isCustomResponsesConnection = isResponsesConnection && !isCodex && provider !== "openai";
  const isOpenAICompatibleChatConnection =
    isOpenAICompatibleProvider(provider) && !isResponsesConnection;
  const isClaude = provider === "claude";
  const isAntigravityFamily = provider === "antigravity" || provider === "agy";
  const localProviderMetadata = getLocalProviderMetadata(provider);
  const isLocalSelfHostedProvider = !!localProviderMetadata;
  const isGooglePse = provider === "google-pse-search";
  const isChatGptWebCodex = provider === "chatgpt-web-codex";
  const isAwsPolly = provider === "aws-polly";
  const isM365TierCapable = isM365TierCapableProvider(provider);
  const webSessionCredential = getWebSessionCredentialRequirement(provider);
  const isNoAuthWebSessionCredential = webSessionCredential?.kind === "none";
  const isWebSessionCredential = !!webSessionCredential && webSessionCredential.kind !== "none";
  const providerDisplayName =
    (provider ? resolveDashboardProviderInfo(provider)?.name : null) ||
    localProviderMetadata?.name ||
    provider ||
    "";
  const apiKeyOptional =
    providerAllowsOptionalApiKey(provider) || Boolean(isNoAuthWebSessionCredential);
  const isCcCompatible = isClaudeCodeCompatibleProvider(provider);
  const isPlainAnthropicCompatible = isAnthropicCompatibleProvider(provider) && !isCcCompatible;
  const isOpenAICompatible = isOpenAICompatibleProvider(provider);
  const isCompatible = isOpenAICompatible || isAnthropicCompatibleProvider(provider);
  // Sequence repair only rewrites a Chat Completions `messages` array, so the
  // option is inert (and hidden) on Responses-API connections, which send `input`.
  const supportsStrictChatHistory = isOpenAICompatible && !isResponsesConnection;
  const vertexCopy = isVertex ? getVertexCredentialCopy(t) : null;
  const apiCredentialLabel = webSessionCredential
    ? getWebSessionCredentialLabel(t, webSessionCredential, apiKeyOptional)
    : isAwsPolly
      ? providerText(t, "awsPollySecretAccessKeyLabel", "AWS Secret Access Key")
      : (vertexCopy?.label ?? (apiKeyOptional ? t("apiKeyOptionalLabel") : t("apiKeyLabel")));
  const maskedSavedKey = connection?.apiKey ? formatApiKeyLast4(connection.apiKey) : null;
  // A key revealed by the API (ALLOW_API_KEY_REVEAL) is shown as returned; only the
  // default stored mask is reformatted to its last 4 characters.
  const primaryKeyDisplay = looksLikeMaskedApiKey(connection?.apiKey)
    ? maskedSavedKey
    : connection?.apiKey;
  const apiCredentialPlaceholder = isWebSessionCredential
    ? webSessionCredential.placeholder
    : (vertexCopy?.placeholder ?? (maskedSavedKey || t("enterNewApiKey")));
  const vertexCredentialHint =
    vertexCopy && (maskedSavedKey ? t("leaveBlankKeepCurrentApiKey") : vertexCopy.hint);
  const apiCredentialHint = isWebSessionCredential
    ? getWebSessionCredentialHint(t, webSessionCredential, providerDisplayName, true)
    : (vertexCredentialHint ??
      (isLocalSelfHostedProvider
        ? t("localServerApiKeyOptionalHint", {
            provider: localProviderMetadata?.name || provider || "",
          })
        : apiKeyOptional
          ? t("apiKeyOptionalHint")
          : t("leaveBlankKeepCurrentApiKey")));
  const initialPriority = connection?.priority || 1;
  // Reset the draft during render when the connection or provider changes. Closing
  // clears the marker so reopening resets the form without remounting (#11251, #9985).
  const [initializedFor, setInitializedFor] = useState<{
    connection: EditConnectionModalConnection;
    providerId: string;
  } | null>(null);
  if (isOpen && connection) {
    if (initializedFor?.connection !== connection || initializedFor.providerId !== providerId) {
      setInitializedFor({ connection, providerId });
      const effectiveProvider = connection.provider || providerId;
      const existingBaseUrl = stringField(connection.providerSpecificData?.baseUrl);
      const existingTargetFormat = stringField(connection.providerSpecificData?.targetFormat);
      const existingRegion = stringField(connection.providerSpecificData?.region);
      const existingAwsAccessKeyId =
        stringField(connection.providerSpecificData?.accessKeyId) ||
        stringField(connection.providerSpecificData?.awsAccessKeyId);
      const existingCustomUserAgent = stringField(connection.providerSpecificData?.customUserAgent);
      const existingHuggingfaceBillTo = stringField(connection.providerSpecificData?.billTo);
      const existingOpenRouterPreset = stringField(connection.providerSpecificData?.preset);
      const existingCx = stringField(connection.providerSpecificData?.cx);
      const existingAccountId = stringField(connection.providerSpecificData?.accountId);
      const existingGlmOrganizationId =
        stringField(connection.providerSpecificData?.glmOrganizationId) ||
        stringField(connection.providerSpecificData?.bigmodelOrganization) ||
        stringField(connection.providerSpecificData?.glmOrganization);
      const existingGlmProjectId =
        stringField(connection.providerSpecificData?.glmProjectId) ||
        stringField(connection.providerSpecificData?.bigmodelProject) ||
        stringField(connection.providerSpecificData?.glmProject);
      const codexRequestDefaults = getCodexRequestDefaults(connection.providerSpecificData);
      const ccRequestDefaults = getClaudeCodeCompatibleRequestDefaults(
        connection.providerSpecificData
      );
      const existingConsoleApiKey = stringField(connection.providerSpecificData?.consoleApiKey);
      const existingNewApiUserId = stringField(connection.providerSpecificData?.newApiUserId);
      const existingQuotaPerUnit =
        connection.providerSpecificData?.quotaPerUnit != null
          ? String(connection.providerSpecificData.quotaPerUnit)
          : "";
      setFormData({
        name: connection.name || "",
        priority: initialPriority,
        maxConcurrent:
          connection.maxConcurrent !== null && connection.maxConcurrent !== undefined
            ? String(connection.maxConcurrent)
            : "",
        rpm:
          connection.rateLimitOverrides?.rpm != null
            ? String(connection.rateLimitOverrides.rpm)
            : "",
        rpd:
          connection.rateLimitOverrides?.rpd != null
            ? String(connection.rateLimitOverrides.rpd)
            : "",
        rpdResetMode: connection.rateLimitOverrides?.rpdResetMode === "fixed" ? "fixed" : "rolling",
        rpdResetTime: connection.rateLimitOverrides?.rpdResetTime || "00:00",
        rpdWindowHours:
          connection.rateLimitOverrides?.rpdWindowHours != null
            ? String(connection.rateLimitOverrides.rpdWindowHours)
            : "",
        tpm:
          connection.rateLimitOverrides?.tpm != null
            ? String(connection.rateLimitOverrides.tpm)
            : "",
        tpd:
          connection.rateLimitOverrides?.tpd != null
            ? String(connection.rateLimitOverrides.tpd)
            : "",
        minTime:
          connection.rateLimitOverrides?.minTime != null
            ? String(connection.rateLimitOverrides.minTime)
            : "",
        maxWaitMs:
          connection.rateLimitOverrides?.maxWaitMs != null
            ? String(connection.rateLimitOverrides.maxWaitMs)
            : "",
        rateLimitMaxConcurrent:
          connection.rateLimitOverrides?.maxConcurrent != null
            ? String(connection.rateLimitOverrides.maxConcurrent)
            : "",
        modelConcurrency: modelConcurrencyFormValue(connection.rateLimitOverrides),
        newSessionMaxConcurrent:
          connection.rateLimitOverrides?.newSessionMaxConcurrent != null
            ? String(connection.rateLimitOverrides.newSessionMaxConcurrent)
            : "",
        apiKey: "",
        // Unset per-connection override means "follow the global default" —
        // surface that as an empty field (0 renders as an explicit opt-out).
        healthCheckInterval: connection.healthCheckInterval ?? "",
        baseUrl: existingBaseUrl || defaultBaseUrl,
        targetFormat: existingTargetFormat || "",
        cx: existingCx,
        region:
          existingRegion ||
          (effectiveProvider === "aws-polly" ? "us-east-1" : showsRegion ? defaultRegion : ""),
        vertexProjectId:
          stringField(connection.projectId) ||
          stringField(connection.providerSpecificData?.projectId) ||
          stringField(connection.providerSpecificData?.project),
        jamaibaseProjectId: stringField(connection.providerSpecificData?.projectId),
        awsAccessKeyId: existingAwsAccessKeyId,
        awsSessionToken: "",
        apiRegion: (connection.providerSpecificData?.apiRegion as string) || "international",
        endpointMode: resolveByteplusEndpointMode(connection.providerSpecificData?.endpointMode),
        validationModelId: (connection.providerSpecificData?.validationModelId as string) || "",
        defaultModel: (connection.defaultModel as string) || "",
        tag: (connection.providerSpecificData?.tag as string) || "",
        routingTags: formatRoutingTagsInput(connection.providerSpecificData?.tags),
        azureDeploymentNames: getAzureDeployments(connection.providerSpecificData).join(", "),
        excludedModels: formatExcludedModelsInput(
          connection.providerSpecificData?.excludedModels ??
            connection.providerSpecificData?.excluded_models
        ),
        customUserAgent: existingCustomUserAgent,
        huggingfaceBillTo: existingHuggingfaceBillTo,
        accountId: existingAccountId,
        codexReasoningEffort: codexRequestDefaults.reasoningEffort,
        codexServiceTier: codexRequestDefaults.serviceTier ?? "default",
        codexFingerprintMode: getCodexFingerprintMode(connection.providerSpecificData),
        codexPromptCacheKeyScope: getCodexPromptCacheKeyScope(connection.providerSpecificData),
        codexOpenaiStoreEnabled: connection.providerSpecificData?.openaiStoreEnabled === true,
        codexTransport: normalizeCodexTransport(connection.providerSpecificData?.codexTransport),
        qoderCliTransport: normalizeQoderCliTransport(
          connection.providerSpecificData?.qoderCliTransport
        ),
        openaiResponsesStoreEnabled: connection.providerSpecificData?.openaiStoreEnabled === true,
        preserveEncryptedReasoning:
          connection.providerSpecificData?.preserveEncryptedReasoning === true,
        nativeJsonSchema: connection.providerSpecificData?.nativeJsonSchema === true,
        consoleApiKey: existingConsoleApiKey,
        newApiUserId: existingNewApiUserId,
        newApiAggregatorBalance: connection.providerSpecificData?.newApiAggregatorBalance === true,
        quotaPerUnit: existingQuotaPerUnit,
        glmOrganizationId: existingGlmOrganizationId,
        glmProjectId: existingGlmProjectId,
        // Console-session credentials stripped in responses; blank preserves stored values.
        ...storedQuotaScrapingFields(connection.providerSpecificData),
        ccCompatibleContext1m: ccRequestDefaults.context1m,
        ccCompatibleRedactThinking: ccRequestDefaults.redactThinking,
        ccCompatibleSummarizeThinking: ccRequestDefaults.summarizeThinking,
        cloudCodeProjectId:
          (connection.providerSpecificData?.projectId as string) || connection.projectId || "",
        antigravityClientProfile: normalizeAntigravityClientProfileSetting(
          connection.providerSpecificData?.clientProfile
        ),
        ...claudeConnectionFieldValues(effectiveProvider, connection.providerSpecificData),
        allowPaidCredits: connection.providerSpecificData?.allowPaidCredits === true,
        passthroughModels: connection?.providerSpecificData?.passthroughModels === true,
        disableCooling: connection?.providerSpecificData?.disableCooling === true,
        requireUserLastMessage: connection?.providerSpecificData?.requireUserLastMessage === true,
        keepMidConversationSystem:
          connection?.providerSpecificData?.keepMidConversationSystem === true,
        strictChatHistory: connection?.providerSpecificData?.strictChatHistory === true,
        importFreeModelsOnly: connection?.providerSpecificData?.importFreeModelsOnly === true,
        cacheControlPassthroughEnabled: hasOpenAIFormatCacheControl(
          connection.providerSpecificData
        ),
        commandCodeZdrEnabled: connection.providerSpecificData?.zdrEnabled === true,
        loggingEnabled: connection.providerSpecificData?.noLog !== true,
        tunnelId: stringField(connection.providerSpecificData?.tunnelId),
        runtimeKey: "",
        connectorName:
          stringField(connection.providerSpecificData?.connectorName) ||
          CHATGPT_WEB_CODEX_CONNECTOR_NAME,
        m365Tier: normalizeM365TierValue(connection.providerSpecificData?.tier) as M365TierValue,
        m365RefreshToken: "",
        vibeTransportMode: isMistralVibeTransportMode(
          connection.providerSpecificData?.transportMode
        )
          ? connection.providerSpecificData.transportMode
          : ("acp" as const),
        vibeHttpCallSourceAttribution:
          connection.providerSpecificData?.httpCallSourceAttribution === true,
        vibeAcpBinary: stringField(connection.providerSpecificData?.acpBinary),
        vibeHome: stringField(connection.providerSpecificData?.vibeHome),
        peakHourProtection: {
          ...EMPTY_PEAK_HOUR_PROTECTION,
          ...((connection.providerSpecificData?.peakHourProtection as PeakHourProtectionConfig) ||
            {}),
          windows: Array.isArray(
            (
              connection.providerSpecificData?.peakHourProtection as
                PeakHourProtectionConfig | undefined
            )?.windows
          )
            ? [
                ...(connection.providerSpecificData?.peakHourProtection as PeakHourProtectionConfig)
                  .windows,
              ]
            : [],
        },
      });
      const existing = connection.providerSpecificData?.extraApiKeys;
      setExtraApiKeys(Array.isArray(existing) ? existing : []);
      const health = connection.providerSpecificData?.apiKeyHealth as ApiKeyHealthMap | undefined;
      setApiKeyHealth(health || {});
      setNewExtraKey("");
      setOpenRouterPreset(existingOpenRouterPreset);
      setShowAdvanced(
        !!existingCustomUserAgent ||
          !!existingHuggingfaceBillTo ||
          normalizeM365TierValue(connection.providerSpecificData?.tier) !== ""
      );
      setTestResult(null);
      setValidationResult(null);
      setValidationWarning(null);
      setValidatedProviderSpecificData(undefined);
      setSaveError(null);
    }
  } else if (initializedFor !== null) {
    setInitializedFor(null);
  }
  const handleTest = async () => {
    if (!provider) return;
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch(`/api/providers/${connection.id}/test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          validationModelId: formData.validationModelId || undefined,
        }),
      });
      const data = await res.json();
      setTestResult({
        valid: !!data.valid,
        diagnosis: data.diagnosis || null,
        message: validationErrorMessage(data.error),
        warning: surfacesValidationWarning(provider) ? validationErrorMessage(data.warning) : null,
      });
    } catch {
      setTestResult({
        valid: false,
        diagnosis: { type: "network_error" },
        message: t("failedTestConnection"),
      });
    } finally {
      setTesting(false);
    }
  };
  const validateRequestBody = (apiKey: string) =>
    JSON.stringify(
      buildProviderValidateRequestBody({
        provider,
        apiKey,
        formData,
        isAwsPolly,
        showsRegion,
        defaultRegion,
        isChatGptWebCodex,
      })
    );
  const needsNewCredentialForCheck =
    (!isCompatible && !apiKeyOptional) || (isVertex && Boolean(connection?.apiKey));
  // Provider-specific feedback from /api/providers/validate: the providers in
  // `surfacesValidationWarning` report a plan warning even on success, and
  // Vertex surfaces the failure reason next to the Save button.
  const applyValidationFeedback = (data: {
    valid?: boolean;
    warning?: unknown;
    error?: unknown;
  }) => {
    if (surfacesValidationWarning(provider))
      setValidationWarning(validationErrorMessage(data.warning));
    if (isVertex && !data.valid) setSaveError(validationErrorMessage(data.error));
  };
  const handleValidate = async () => {
    if (
      !provider ||
      isNoAuthWebSessionCredential ||
      (needsNewCredentialForCheck && !formData.apiKey) ||
      (isAwsPolly && !formData.awsAccessKeyId.trim())
    ) {
      return;
    }
    if (isVertex) setSaveError(null);
    setValidating(true);
    setValidationResult(null);
    setValidationWarning(null);
    try {
      const res = await fetch("/api/providers/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: validateRequestBody(formData.apiKey),
      });
      const data = await res.json();
      setValidationResult(validationResultState(data));
      applyValidationFeedback(data);
      if (
        data.valid &&
        data.providerSpecificData &&
        typeof data.providerSpecificData === "object"
      ) {
        setValidatedProviderSpecificData(data.providerSpecificData);
      }
    } catch {
      setValidationResult("failed");
    } finally {
      setValidating(false);
    }
  };
  const handleAddParsedExtraKeys = (raw: string) => {
    const { added, duplicates } = parseExtraApiKeys(raw, extraApiKeys);
    if (added.length > 0) {
      setExtraApiKeys((prev) => [...prev, ...added]);
      notify.success(t("bulkPasteAdded", { count: added.length }));
    }
    if (duplicates > 0) {
      notify.warning(t("bulkPasteDuplicatesIgnored", { count: duplicates }));
    }
  };
  const handleSubmit = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      const savedTunnelId = stringField(connection?.providerSpecificData?.tunnelId).trim();
      if (
        isChatGptWebCodex &&
        formData.tunnelId.trim() !== savedTunnelId &&
        !formData.runtimeKey.trim()
      ) {
        setSaveError("Changing the Tunnel ID requires its matching new runtime key.");
        return;
      }
      const trimmedMaxConcurrent = formData.maxConcurrent.trim();
      const trimmedCloudCodeProjectId = formData.cloudCodeProjectId.trim();
      let parsedMaxConcurrent: number | null = null;
      if (trimmedMaxConcurrent) {
        const numericMaxConcurrent = Number(trimmedMaxConcurrent);
        if (!Number.isInteger(numericMaxConcurrent) || numericMaxConcurrent < -1) {
          setSaveError(t("maxConcurrentWholeNumberError"));
          return;
        }
        parsedMaxConcurrent = numericMaxConcurrent;
      }
      const updates: any = {
        name: formData.name,
        // A new API key can still show its insertion priority after the server renumbered it.
        ...(connectionAuthType !== "apikey" || formData.priority !== initialPriority
          ? { priority: formData.priority }
          : {}),
        maxConcurrent: parsedMaxConcurrent,
        // Empty field = "follow the global default" → send undefined so the
        // stored per-connection override is cleared; 0 = explicit opt-out.
        healthCheckInterval:
          formData.healthCheckInterval === "" ? undefined : formData.healthCheckInterval,
      };
      const rateLimit = buildRateLimitOverridesFromForm(formData, connection?.rateLimitOverrides);
      const invalid = rateLimit.invalidModelConcurrency;
      if (invalid) return setSaveError(t("rateLimitOverridesModelConcurrencyInvalid", invalid));
      const invalidFresh = rateLimit.invalidNewSessionMaxConcurrent;
      if (invalidFresh) return setSaveError(t("newSessionMaxConcurrentInvalid", invalidFresh));
      updates.rateLimitOverrides = rateLimit.overrides;
      if (isAntigravityFamily) {
        updates.projectId = trimmedCloudCodeProjectId || null;
      }
      if (isGooglePse && !formData.cx.trim()) {
        setSaveError(t("searchEngineIdRequired"));
        return;
      }
      let validatedBaseUrl = null;
      let validationPsd = validatedProviderSpecificData;
      let warning = validationWarning;
      if (usesBaseUrl) {
        // #6147 — an opt-in override left blank clears it (no default to fall
        // back to). Configurable providers keep their existing default-fallback.
        if (!isConfigurableBaseUrl && !formData.baseUrl.trim()) {
          validatedBaseUrl = null;
        } else {
          const checked = normalizeAndValidateHttpBaseUrl(formData.baseUrl, defaultBaseUrl);
          if (checked.error) {
            setSaveError(checked.error);
            return;
          }
          validatedBaseUrl = checked.value;
        }
      }
      if (!isOAuth && formData.apiKey) {
        let isValid = validationResult === "success";
        // #23002: an unsupported check (no validator, or an inconclusive probe) saves the credential as-is, as the add dialog does.
        let isUnsupported = false;
        if (!isValid) {
          try {
            setValidating(true);
            setValidationResult(null);
            const res = await fetch("/api/providers/validate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: validateRequestBody(formData.apiKey),
            });
            const data = await res.json();
            isValid = !!data.valid;
            isUnsupported = !!data.unsupported;
            warning = surfacesValidationWarning(provider)
              ? validationErrorMessage(data.warning)
              : null;
            setValidationResult(validationResultState(data));
            if (
              isValid &&
              data.providerSpecificData &&
              typeof data.providerSpecificData === "object"
            ) {
              setValidatedProviderSpecificData(data.providerSpecificData);
              validationPsd = data.providerSpecificData;
            }
          } catch {
            setValidationResult("failed");
          } finally {
            setValidating(false);
          }
        }
        if (isValid || isUnsupported) {
          updates.apiKey = isChatGptWebCodex
            ? JSON.stringify({
                version: 1,
                cookie: formData.apiKey.trim().replace(/^cookie\s*:\s*/i, ""),
                ...(formData.runtimeKey.trim() ? { runtimeKey: formData.runtimeKey.trim() } : {}),
              })
            : formData.apiKey;
          updates.testStatus = "active";
          updates.lastError = null;
          updates.lastErrorAt = null;
          updates.lastErrorType = null;
          updates.lastErrorSource = null;
          updates.errorCode = null;
          updates.rateLimitedUntil = null;
        }
      }
      if (!isOAuth) {
        if (isCompatible) {
          updates.defaultModel = formData.defaultModel.trim() || null;
        }
        updates.providerSpecificData = {
          ...(connection.providerSpecificData || {}),
          ...(validationPsd || {}),
          ...(isChatGptWebCodex
            ? {
                tunnelId: formData.tunnelId.trim(),
                ...(formData.runtimeKey.trim() ? { runtimeKey: formData.runtimeKey.trim() } : {}),
              }
            : {}),
          ...(isCodex
            ? {
                codexFingerprintMode: null,
                codex_fingerprint_mode: null,
                codexPromptCacheKeyScope: null,
                openaiStoreEnabled:
                  canStoreCodexResponses && formData.codexOpenaiStoreEnabled === true,
              }
            : {}),
        };
        if (isVertex) {
          const projectId = formData.vertexProjectId.trim() || null;
          updates.projectId = projectId;
          updates.providerSpecificData.projectId = projectId;
          updates.providerSpecificData.project = null;
        }
        if (isJamaiBase) {
          updates.providerSpecificData.projectId = formData.jamaibaseProjectId.trim() || null;
        }
        assignEditApiKeyProviderSpecificData({
          provider,
          formData,
          target: updates.providerSpecificData,
          extraApiKeys,
          openRouterPreset,
          usesBaseUrl,
          validatedBaseUrl,
          showsRegion,
          defaultRegion,
          isGlm,
          isCloudflare,
          isAntigravityFamily,
          trimmedCloudCodeProjectId,
          isGooglePse,
          isCcCompatible,
        });
      } else {
        updates.providerSpecificData = {
          ...(connection.providerSpecificData || {}),
          tag: formData.tag.trim() || undefined,
          tags: parseRoutingTagsInput(formData.routingTags),
          excludedModels: parseExcludedModelsForEdit(formData.excludedModels),
        };
        // zed-hosted is OAuth-only, so its optional billing portal link would
        // otherwise never reach the API-key branch above. The helper guards per
        // provider, so other OAuth providers are unaffected.
        assignQuotaScrapingProviderData(provider, formData, updates.providerSpecificData);
        if (isClaude) {
          Object.assign(updates.providerSpecificData, claudeConnectionFieldPatch(formData));
        }
        if (isCodex) {
          updates.providerSpecificData.allowPaidCredits = formData.allowPaidCredits;
          updates.providerSpecificData.requestDefaults = {
            reasoningEffort: formData.codexReasoningEffort,
            ...(formData.codexServiceTier !== "default"
              ? { serviceTier: formData.codexServiceTier }
              : {}),
          };
          // Native Codex OAuth always sends store=false at request time; clear a
          // stale opt-in so the connection does not keep advertising it.
          updates.providerSpecificData.openaiStoreEnabled = false;
          updates.providerSpecificData.codexFingerprintMode = formData.codexFingerprintMode;
          updates.providerSpecificData.codexPromptCacheKeyScope = formData.codexPromptCacheKeyScope;
        }
        if (isAntigravityFamily) {
          updates.providerSpecificData.projectId = trimmedCloudCodeProjectId || null;
        }
        assignMistralVibeConnectionData(provider, formData, updates.providerSpecificData);
      }
      if (isAntigravityFamily) {
        updates.providerSpecificData = {
          ...(connection.providerSpecificData || {}),
          ...(updates.providerSpecificData || {}),
          clientProfile: normalizeAntigravityClientProfileSetting(
            formData.antigravityClientProfile
          ),
          // A manually-entered project id must not be overwritten by
          // auto-discovery (loadCodeAssist) on later token refreshes. This
          // merge is the single surviving write of providerSpecificData for
          // antigravity (both OAuth and API-key branches rebuild the object
          // above), so the flag has to land here to actually persist.
          isProjectIdManual: !!trimmedCloudCodeProjectId,
        };
      }
      if (updates.providerSpecificData) {
        delete updates.providerSpecificData.disabledKinds;
        // Explicit booleans, not `undefined`: the PUT route merges { ...existing, ...incoming }
        // and JSON drops `undefined`, so a stored `true` could never be switched off.
        updates.providerSpecificData.disableCooling = formData.disableCooling === true;
        updates.providerSpecificData.noLog = formData.loggingEnabled === false;
        // Per-connection transport: `null` clears the override so the request
        // falls back to the process default (feature flag / env).
        if (isCodex) {
          updates.providerSpecificData.codexTransport = transportPatchValue(
            formData.codexTransport
          );
        }
        // Only touched when the selector is rendered — an OAuth qoder
        // connection never shows it, so it must not clear a stored value.
        if (provider === "qoder" && !isOAuth) {
          updates.providerSpecificData.qoderCliTransport = transportPatchValue(
            formData.qoderCliTransport
          );
        }
        if (isPlainAnthropicCompatible) {
          updates.providerSpecificData.requireUserLastMessage =
            formData.requireUserLastMessage === true;
        }
        if (isPlainAnthropicCompatible) {
          updates.providerSpecificData.keepMidConversationSystem =
            formData.keepMidConversationSystem ? true : undefined;
        }
        if (supportsStrictChatHistory) {
          // Explicit boolean, not `undefined`: the PUT route merges
          // { ...existing, ...incoming }, so dropping the key would keep a stored `true`.
          updates.providerSpecificData.strictChatHistory = formData.strictChatHistory === true;
        }
        updates.providerSpecificData.peakHourProtection = normalizePeakHourProtectionForSave(
          formData.peakHourProtection
        );
        // Explicit `null`, not `undefined`: the PUT route merges
        // { ...existing, ...incoming }, so omitting the key would keep the previous
        // choice and switching back to the default would never take effect.
        if (showProtocolSelector) {
          updates.providerSpecificData.targetFormat = formData.targetFormat || null;
        }
      }
      if (isResponsesConnection && updates.providerSpecificData) {
        if (isCustomResponsesConnection) {
          updates.providerSpecificData.preserveEncryptedReasoning =
            formData.preserveEncryptedReasoning === true;
        } else {
          delete updates.providerSpecificData.preserveEncryptedReasoning;
        }
        // Codex has a single credential-kind-specific writer in the branches
        // above; do not let the generic responses field overwrite it.
        if (!isCodex) {
          updates.providerSpecificData.openaiStoreEnabled =
            formData.openaiResponsesStoreEnabled === true;
        }
      }
      if (isOpenAICompatibleChatConnection && updates.providerSpecificData) {
        // Explicit boolean: the PUT route merges { ...existing, ...incoming }.
        updates.providerSpecificData.nativeJsonSchema = formData.nativeJsonSchema === true;
      }
      const freeOnlyChanged =
        showFreeModelsToggle &&
        formData.importFreeModelsOnly !==
          (connection.providerSpecificData?.importFreeModelsOnly === true);
      if (showFreeModelsToggle && updates.providerSpecificData) {
        // Store an explicit boolean (not undefined): the PUT route merges
        // { ...existing, ...incoming }, so an undefined/omitted key would keep the
        // previously-saved `true` and unchecking would never take effect.
        updates.providerSpecificData.importFreeModelsOnly = formData.importFreeModelsOnly === true;
      }
      testModel.applyTo(updates.providerSpecificData);
      if (!credits.applyTo(updates.providerSpecificData)) return setSaveError(credits.error);
      updates.providerSpecificData = withConnectionCacheControlPassthrough(
        provider,
        updates.providerSpecificData,
        formData.cacheControlPassthroughEnabled,
        connectionProviderSpecificData?.cache
      );
      const error = (await onSave(updates)) as void | unknown;
      if (error) {
        setSaveError(typeof error === "string" ? error : t("failedSaveConnection"));
        return;
      }
      if (warning) notify.warning(warning);
      // Re-sync so the available model list reflects the new free-only choice.
      if (freeOnlyChanged && onResyncModels && connection.id) {
        await onResyncModels(connection.id);
      }
    } finally {
      setSaving(false);
    }
  };
  if (!connection) return null;
  const isOAuth = connection.authType === "oauth";
  const canStoreCodexResponses = connection.authType === "apikey";
  const testErrorMeta =
    !testResult?.valid && testResult?.diagnosis?.type
      ? ERROR_TYPE_LABELS[testResult.diagnosis.type] || null
      : null;
  const preserveEncryptedReasoningToggle = isCustomResponsesConnection ? (
    <Toggle
      checked={formData.preserveEncryptedReasoning}
      onChange={(checked) => setFormData({ ...formData, preserveEncryptedReasoning: checked })}
      label={providerText(t, "preserveEncryptedReasoningLabel", "Preserve encrypted reasoning")}
      description={providerText(
        t,
        "preserveEncryptedReasoningDescription",
        "Forward encrypted Responses reasoning items supplied by the client."
      )}
    />
  ) : null;
  const nativeJsonSchemaToggle = isOpenAICompatibleChatConnection ? (
    <Toggle
      checked={formData.nativeJsonSchema}
      onChange={(checked) => setFormData({ ...formData, nativeJsonSchema: checked })}
      label={providerText(t, "nativeJsonSchemaLabel", "Native JSON schema support")}
      description={providerText(
        t,
        "nativeJsonSchemaDescription",
        "Forward response_format json_schema unchanged instead of downgrading it to json_object."
      )}
    />
  ) : null;
  const requireUserLastMessageToggle = isPlainAnthropicCompatible ? (
    <Toggle
      checked={formData.requireUserLastMessage}
      onChange={(checked) => setFormData({ ...formData, requireUserLastMessage: checked })}
      label={providerText(
        t,
        "requireUserLastMessageLabel",
        "Require conversation to end with a user message"
      )}
      description={providerText(
        t,
        "requireUserLastMessageDescription",
        "For upstreams that reject assistant prefill: drop trailing assistant turns (no tool_use) before sending. The model may regenerate its previous answer."
      )}
    />
  ) : null;
  const keepMidConversationSystemToggle = isPlainAnthropicCompatible ? (
    <Toggle
      checked={formData.keepMidConversationSystem}
      onChange={(checked) => setFormData({ ...formData, keepMidConversationSystem: checked })}
      label={providerText(
        t,
        "keepMidConversationSystemLabel",
        "Keep mid-conversation system messages in place"
      )}
      description={providerText(
        t,
        "keepMidConversationSystemDescription",
        'Leave system messages sent mid-conversation inside the message list instead of moving them into the top-level system prompt, so the prompt cache keeps hitting across turns. Enable only if this upstream accepts role "system" inside messages (otherwise it answers 400).'
      )}
    />
  ) : null;
  const strictChatHistoryToggle = supportsStrictChatHistory ? (
    <Toggle
      checked={formData.strictChatHistory}
      onChange={(checked) => setFormData({ ...formData, strictChatHistory: checked })}
      label={providerText(t, "strictChatHistoryLabel", "Strict chat history repair")}
      description={providerText(
        t,
        "strictChatHistoryDescription",
        "Repair interrupted tool-call sequences and coalesce adjacent assistant turns before sending to strict OpenAI-compatible upstreams."
      )}
    />
  ) : null;
  const openaiResponsesStoreToggle =
    isResponsesConnection && !isCodex ? (
      <Toggle
        checked={formData.openaiResponsesStoreEnabled}
        onChange={(checked) => setFormData({ ...formData, openaiResponsesStoreEnabled: checked })}
        label={t("openaiResponsesStoreLabel")}
        description={t("openaiResponsesStoreDescription")}
      />
    ) : null;
  return (
    <Modal isOpen={isOpen} title={t("editConnection")} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <Input
          label={t("nameLabel")}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder={isOAuth ? t("accountName") : t("productionKey")}
        />
        {isOpen && connection.id && (
          <ConnectionTestModelField key={connection.id} {...testModel.fieldProps} />
        )}
        <Input
          label={t("tagGroupLabel")}
          value={formData.tag}
          onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
          placeholder={t("tagGroupPlaceholder")}
          hint={t("tagGroupHint")}
        />
        <Input
          label={t("routingTagsLabel")}
          value={formData.routingTags}
          onChange={(e) => setFormData({ ...formData, routingTags: e.target.value })}
          placeholder={t("routingTagsPlaceholder")}
          hint={t("routingTagsHint")}
        />
        <Input
          label={t("excludedModelsLabel")}
          value={formData.excludedModels}
          onChange={(e) => setFormData({ ...formData, excludedModels: e.target.value })}
          placeholder={t("excludedModelsPlaceholder")}
          hint={t("excludedModelsHint")}
        />
        {isCodex && (
          <CodexConnectionFields
            t={t}
            reasoningEffort={formData.codexReasoningEffort}
            serviceTier={formData.codexServiceTier}
            fingerprintMode={formData.codexFingerprintMode}
            promptCacheKeyScope={formData.codexPromptCacheKeyScope}
            openaiStoreEnabled={formData.codexOpenaiStoreEnabled}
            showOpenaiStore={canStoreCodexResponses}
            allowPaidCredits={formData.allowPaidCredits}
            showFingerprintMode={isOAuth}
            transport={formData.codexTransport}
            onChange={(patch) => setFormData({ ...formData, ...patch })}
          />
        )}
        {credits.field}
        {isClaude && (
          <ClaudeConnectionFields
            values={formData}
            showUsageWallOptions={isOAuth}
            onChange={(patch) => setFormData({ ...formData, ...patch })}
          />
        )}
        <MistralVibeConnectionSection
          provider={provider}
          providerSpecificData={connection?.providerSpecificData}
          transportMode={formData.vibeTransportMode}
          httpCallSourceAttribution={formData.vibeHttpCallSourceAttribution}
          acpBinary={formData.vibeAcpBinary}
          vibeHome={formData.vibeHome}
          onChange={(patch) => setFormData({ ...formData, ...patch })}
        />
        {(isCcCompatible || openRouterPreset.input) && (
          <Card.Section className="flex flex-col gap-4">
            {isCcCompatible && (
              <CcCompatibleRequestDefaultsFields
                values={formData}
                onChange={(patch) => setFormData({ ...formData, ...patch })}
              />
            )}
            {openRouterPreset.input}
          </Card.Section>
        )}
        <Card.Section className="flex flex-col gap-4">
          {showFreeModelsToggle && (
            <Toggle
              checked={formData.importFreeModelsOnly}
              onChange={(checked) => setFormData({ ...formData, importFreeModelsOnly: checked })}
              label={t("importFreeModelsOnlyLabel")}
              description={t(freeOnlyImportHintKey(provider))}
            />
          )}
          {preserveEncryptedReasoningToggle}
          {nativeJsonSchemaToggle}
          {openaiResponsesStoreToggle}
          {requireUserLastMessageToggle}
          {keepMidConversationSystemToggle}
          {strictChatHistoryToggle}
          <CacheControlPassthroughField
            provider={provider}
            enabled={formData.cacheControlPassthroughEnabled}
            onChange={(enabled) =>
              setFormData({ ...formData, cacheControlPassthroughEnabled: enabled })
            }
          />
          <CommandCodeZdrToggle
            provider={provider}
            checked={formData.commandCodeZdrEnabled}
            onChange={(checked) => setFormData({ ...formData, commandCodeZdrEnabled: checked })}
          />
          <ConnectionLoggingToggle
            checked={formData.loggingEnabled}
            onChange={(checked) => setFormData({ ...formData, loggingEnabled: checked })}
          />
          <Toggle
            checked={formData.disableCooling}
            onChange={(checked) => setFormData({ ...formData, disableCooling: checked })}
            label={t("disableCoolingLabel")}
            description={t("disableCoolingDescription")}
          />
          <PeakHourProtectionEditor
            value={formData.peakHourProtection}
            onChange={(peakHourProtection) => setFormData({ ...formData, peakHourProtection })}
            t={t}
          />
          {formatPeakHourSummary(formData.peakHourProtection) && (
            <p className="text-xs text-text-muted">
              {formatPeakHourSummary(formData.peakHourProtection)}
            </p>
          )}
        </Card.Section>
        <QuotaScrapingFields
          provider={provider}
          values={formData}
          onChange={(patch) => setFormData({ ...formData, ...patch })}
          t={t}
          editMode
        />
        {isAntigravityFamily && (
          <Card.Section className="flex flex-col gap-4">
            <Select
              label={t("antigravityClientProfileLabel")}
              value={formData.antigravityClientProfile}
              options={ANTIGRAVITY_CLIENT_PROFILE_OPTIONS.map((option) => ({
                value: option.value,
                label: t(option.labelKey),
              }))}
              onChange={(e) =>
                setFormData({ ...formData, antigravityClientProfile: e.target.value })
              }
              hint={t(
                formData.antigravityClientProfile === "ide"
                  ? "antigravityIdeModelAvailabilityHint"
                  : "antigravityClientProfileHint"
              )}
            />
            <Input
              label={t("antigravityProjectIdLabel")}
              value={formData.cloudCodeProjectId}
              onChange={(e) => setFormData({ ...formData, cloudCodeProjectId: e.target.value })}
              placeholder={t("antigravityProjectIdPlaceholder")}
              hint={t("antigravityProjectIdHint")}
              inputClassName="text-xs"
            />
          </Card.Section>
        )}
        {provider === "qoder" && !isOAuth && (
          <Card.Section className="flex flex-col gap-4">
            <Select
              label={providerText(t, "qoderCliTransportLabel", "qodercli transport")}
              value={formData.qoderCliTransport}
              options={[
                {
                  value: TRANSPORT_DEFAULT_VALUE,
                  label: providerText(
                    t,
                    "qoderCliTransportDefault",
                    "Default (inherit process setting)"
                  ),
                },
                {
                  value: "print",
                  label: providerText(
                    t,
                    "qoderCliTransportPrint",
                    "Print (one process per request)"
                  ),
                },
                {
                  value: "acp",
                  label: providerText(t, "qoderCliTransportAcp", "ACP (persistent process)"),
                },
              ]}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  qoderCliTransport: e.target.value as
                    QoderCliTransportValue | typeof TRANSPORT_DEFAULT_VALUE,
                })
              }
              hint={providerText(
                t,
                "qoderCliTransportDescription",
                "ACP reuses one qodercli process across requests and avoids the per-request CLI start-up cost. It needs qodercli on the OmniRoute host."
              )}
            />
          </Card.Section>
        )}
        {isOAuth && <ConnectionEmailCard email={connection.email} label={t("email")} />}
        <NumberInput
          label={t("healthCheckMinutes")}
          min={0}
          max={1440}
          value={textToNumber(formData.healthCheckInterval)}
          onValueChange={(value) =>
            setFormData({
              ...formData,
              healthCheckInterval: Math.min(1440, Math.max(0, value ?? 0)),
            })
          }
          hint={t("healthCheckHint")}
        />
        <NumberInput
          label={t("priorityLabel")}
          min={1}
          value={formData.priority}
          onValueChange={(value) => setFormData({ ...formData, priority: value || 1 })}
        />
        <div className="flex flex-col gap-2 rounded-lg border border-primary/30 bg-primary/5 p-4">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-primary">
            <Icon name="dynamic_feed" size={18} />
            {t("accountConcurrencyCapLabel")}
          </div>
          <NumberInput
            min={-1}
            step={1}
            aria-label={t("accountConcurrencyCapLabel")}
            value={textToNumber(formData.maxConcurrent)}
            onValueChange={(value) => {
              setFormData({ ...formData, maxConcurrent: numberToText(value) });
              // The field only lets a whole number of -1 or more through.
              if (saveError && value !== null) setSaveError(null);
            }}
            placeholder="0"
            hint={t("adaptiveConnectionConcurrencyHint")}
          />
          <NumberInput
            label={t("newSessionMaxConcurrentLabel")}
            aria-label={t("newSessionMaxConcurrentLabel")}
            min={0}
            max={10000}
            step={1}
            value={textToNumber(formData.newSessionMaxConcurrent)}
            onValueChange={(value) =>
              setFormData({ ...formData, newSessionMaxConcurrent: numberToText(value) })
            }
            placeholder="0"
          />
        </div>
        {saveError && <Notice variant="critical">{saveError}</Notice>}
        {validationWarning && <Notice variant="warning">{validationWarning}</Notice>}
        {!isOAuth && (
          <>
            {webSessionCredential && (
              <WebSessionCredentialGuide
                requirement={webSessionCredential}
                providerName={providerDisplayName}
                providerWebsite={providerWebsite}
                t={t}
              />
            )}
            {provider && (
              <HarImportButton
                provider={provider}
                onImport={(apiKey) => setFormData({ ...formData, apiKey })}
              />
            )}
            {!isNoAuthWebSessionCredential && (
              <div className="flex gap-2">
                <Input
                  label={apiCredentialLabel}
                  type="password"
                  value={formData.apiKey}
                  onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                  placeholder={apiCredentialPlaceholder}
                  hint={apiCredentialHint}
                  className="flex-1"
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="off"
                />
                <div className="pt-6">
                  <Button
                    onClick={handleValidate}
                    disabled={
                      (needsNewCredentialForCheck && !formData.apiKey) ||
                      (isAwsPolly && !formData.awsAccessKeyId.trim()) ||
                      (isGooglePse && !formData.cx.trim()) ||
                      validating ||
                      saving
                    }
                    variant="secondary"
                  >
                    {validating
                      ? t("checking")
                      : webSessionCredential
                        ? getWebSessionCredentialCheckLabel(t, webSessionCredential)
                        : t("check")}
                  </Button>
                </div>
              </div>
            )}
            {isChatGptWebCodex && (
              <Card.Section className="space-y-3">
                <p className="text-sm font-medium text-text-main">{t("codexTunnelTitle")}</p>
                <Input
                  label={t("tunnelIdLabel")}
                  value={formData.tunnelId}
                  onChange={(event) => setFormData({ ...formData, tunnelId: event.target.value })}
                  placeholder="tunnel_0123456789abcdef0123456789abcdef"
                />
                <Input
                  label={t("tunnelRuntimeKeyNewLabel")}
                  type="password"
                  value={formData.runtimeKey}
                  onChange={(event) => setFormData({ ...formData, runtimeKey: event.target.value })}
                  hint={t("tunnelRuntimeKeyNewHint")}
                  autoComplete="off"
                />
                <Input
                  label={t("chatgptConnectorLabel")}
                  value={formData.connectorName}
                  onChange={(event) =>
                    setFormData({ ...formData, connectorName: event.target.value })
                  }
                  placeholder={CHATGPT_WEB_CODEX_CONNECTOR_NAME}
                />
                <Button
                  variant="secondary"
                  disabled={doctorLoading || !connection.id}
                  onClick={async () => {
                    if (!connection.id) return;
                    setDoctorLoading(true);
                    try {
                      const response = await fetch(
                        `/api/providers/${connection.id}/chatgpt-web-codex-doctor`
                      );
                      const payload = await response.json();
                      setDoctorStatus(response.ok ? payload.status : { error: payload.error });
                    } finally {
                      setDoctorLoading(false);
                    }
                  }}
                >
                  {doctorLoading ? t("doctorChecking") : t("doctorCheck")}
                </Button>
                {doctorStatus && (
                  <div className="grid grid-cols-2 gap-2 text-xs text-text-muted">
                    {[
                      ["Browser", doctorStatus.browser?.ready],
                      [t("doctorStorageStateLabel"), doctorStatus.storageState?.ready],
                      [t("doctorLoginLabel"), doctorStatus.login?.ready],
                      ["Temporary Chat", doctorStatus.temporaryChats?.ready],
                      [t("doctorTunnelBinaryLabel"), doctorStatus.tunnelBinary?.ready],
                      ["Tunnel", doctorStatus.tunnel?.ready],
                      ["Connector", doctorStatus.connector?.ready],
                      [t("doctorToolRoundtripLabel"), doctorStatus.toolRoundtrip?.ready],
                      [t("doctorActiveTurnsLabel"), doctorStatus.runtime?.activeTurns],
                      [t("doctorWaitingTurnsLabel"), doctorStatus.runtime?.waitingTurns],
                    ].map(([label, ready]) => (
                      <div key={String(label)}>
                        {label}:{" "}
                        {typeof ready === "number"
                          ? ready
                          : ready
                            ? t("doctorReady")
                            : t("doctorNotReady")}
                      </div>
                    ))}
                    {doctorStatus.recovery?.interactiveLoginRequired && (
                      <div className="col-span-2 text-warning">
                        {t("doctorInteractiveLoginRequired")}
                      </div>
                    )}
                    {doctorStatus.lastError && (
                      <div className="col-span-2 break-words text-error">
                        {t("doctorLastError")} {String(doctorStatus.lastError)}
                      </div>
                    )}
                  </div>
                )}
              </Card.Section>
            )}
            {isGooglePse && (
              <Input
                label={t("searchEngineIdLabel")}
                value={formData.cx}
                onChange={(e) => setFormData({ ...formData, cx: e.target.value })}
                placeholder="012345678901234567890:abc123xyz"
                hint={t("searchEngineIdHint")}
              />
            )}
            {isAwsPolly && (
              <>
                <Input
                  label={providerText(t, "awsPollyAccessKeyIdLabel", "AWS Access Key ID")}
                  value={formData.awsAccessKeyId}
                  onChange={(e) => setFormData({ ...formData, awsAccessKeyId: e.target.value })}
                  placeholder="AKIA..."
                  hint={providerText(
                    t,
                    "awsPollyAccessKeyIdHint",
                    "Used with the secret access key to sign Amazon Polly requests."
                  )}
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="off"
                />
                <Input
                  label={providerText(t, "awsPollyRegionLabel", "AWS Region")}
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  placeholder="us-east-1"
                  hint={providerText(
                    t,
                    "awsPollyRegionHint",
                    "Defaults to us-east-1 when left blank."
                  )}
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="off"
                />
                <Input
                  label={providerText(
                    t,
                    "awsPollySessionTokenLabel",
                    "AWS Session Token (optional)"
                  )}
                  type="password"
                  value={formData.awsSessionToken}
                  onChange={(e) => setFormData({ ...formData, awsSessionToken: e.target.value })}
                  hint={providerText(
                    t,
                    "awsPollySessionTokenHint",
                    "Required only for temporary AWS credentials."
                  )}
                  autoComplete="off"
                  spellCheck={false}
                  autoCapitalize="off"
                />
              </>
            )}
            {validationBadge && (
              <Badge variant={validationBadge.variant}>
                {providerText(t, validationBadge.labelKey, validationBadge.fallback)}
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="self-start"
              onClick={() => setShowAdvanced(!showAdvanced)}
              aria-expanded={showAdvanced}
              aria-controls="edit-connection-advanced-settings"
            >
              <Icon
                name="chevron_right"
                size={14}
                className={`transition-transform ${showAdvanced ? "rotate-90" : ""}`}
              />
              {t("advancedSettings")}
            </Button>
            {showAdvanced && (
              <div
                id="edit-connection-advanced-settings"
                className="flex flex-col gap-3 pl-2 border-l-2 border-border"
              >
                <Input
                  label={t("customUserAgentLabel")}
                  value={formData.customUserAgent}
                  onChange={(e) => setFormData({ ...formData, customUserAgent: e.target.value })}
                  placeholder="my-app/1.0"
                  hint={t("customUserAgentHint")}
                />
                {provider === "huggingface" && (
                  <Input
                    label={t("huggingfaceBillToLabel")}
                    value={formData.huggingfaceBillTo}
                    onChange={(e) =>
                      setFormData({ ...formData, huggingfaceBillTo: e.target.value })
                    }
                    placeholder="account-123"
                    hint={t("huggingfaceBillToHint")}
                  />
                )}
                <ProviderTierField provider={provider} />
                {provider === "copilot-m365-web" && (
                  <Input
                    type="password"
                    autoComplete="new-password"
                    label={t("m365RefreshTokenLabel")}
                    value={formData.m365RefreshToken}
                    onChange={(e) => setFormData({ ...formData, m365RefreshToken: e.target.value })}
                    hint={t("m365RefreshTokenEditHint")}
                  />
                )}
                {isM365TierCapable && (
                  <Select
                    label={t("m365TierLabel")}
                    value={formData.m365Tier ?? ""}
                    options={[
                      { value: "", label: t("m365TierIndividualOption") },
                      { value: "edu", label: t("m365TierEduOption") },
                      { value: "enterprise", label: t("m365TierEnterpriseOption") },
                    ]}
                    onChange={(e) =>
                      setFormData({ ...formData, m365Tier: e.target.value as M365TierValue })
                    }
                    hint={t("m365TierHint")}
                  />
                )}
                <Toggle
                  size="sm"
                  checked={formData.passthroughModels}
                  onChange={(checked) => setFormData({ ...formData, passthroughModels: checked })}
                  label={t("perModelQuotaLabel")}
                  description={t("perModelQuotaDescription")}
                />
                {provider === "bailian-coding-plan" && (
                  <Input
                    label={t("consoleApiKeyOracleLabel")}
                    value={formData.consoleApiKey}
                    onChange={(e) => setFormData({ ...formData, consoleApiKey: e.target.value })}
                    placeholder={t("consoleApiKeyOraclePlaceholder")}
                    hint={t("consoleApiKeyOracleHint")}
                    type="password"
                  />
                )}
                <AgentrouterConsoleFields
                  provider={provider}
                  values={formData}
                  onChange={(patch) => setFormData({ ...formData, ...patch })}
                  t={t}
                />
                <div className="border-t border-border/30 pt-3 mt-1">
                  <p className="text-xs font-medium text-text-muted mb-2">
                    {t("rateLimitOverridesSection")}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <NumberInput
                      label={t("rateLimitOverridesRpmLabel")}
                      min={0}
                      value={textToNumber(formData.rpm)}
                      onValueChange={(value) =>
                        setFormData({ ...formData, rpm: numberToText(value) })
                      }
                      placeholder={t("inherit")}
                      hint={t("rateLimitOverridesRpmHint")}
                    />
                    <NumberInput
                      label={t("rateLimitOverridesRpdLabel")}
                      min={0}
                      value={textToNumber(formData.rpd)}
                      onValueChange={(value) =>
                        setFormData({ ...formData, rpd: numberToText(value) })
                      }
                      placeholder={t("inherit")}
                      hint={t("rateLimitOverridesRpdHint")}
                    />
                    {Number(formData.rpd) > 0 && (
                      <>
                        <Select
                          label={t("rateLimitOverridesRpdResetModeLabel")}
                          value={formData.rpdResetMode}
                          options={[
                            { value: "rolling", label: t("rateLimitOverridesRpdResetModeRolling") },
                            { value: "fixed", label: t("rateLimitOverridesRpdResetModeFixed") },
                          ]}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              rpdResetMode: e.target.value as "rolling" | "fixed",
                            })
                          }
                          hint={t("rateLimitOverridesRpdResetModeHint")}
                        />
                        {formData.rpdResetMode === "fixed" && (
                          <Input
                            label={t("rateLimitOverridesRpdResetTimeLabel")}
                            type="time"
                            value={formData.rpdResetTime}
                            onChange={(e) =>
                              setFormData({ ...formData, rpdResetTime: e.target.value })
                            }
                            hint={t("rateLimitOverridesRpdResetTimeHint")}
                          />
                        )}
                        <NumberInput
                          label={t("rateLimitOverridesRpdWindowHoursLabel")}
                          min={1}
                          max={24}
                          value={textToNumber(formData.rpdWindowHours)}
                          onValueChange={(value) =>
                            setFormData({ ...formData, rpdWindowHours: numberToText(value) })
                          }
                          placeholder="24"
                          hint={t("rateLimitOverridesRpdWindowHoursHint")}
                        />
                      </>
                    )}
                    <NumberInput
                      label={t("rateLimitOverridesTpmLabel")}
                      min={0}
                      value={textToNumber(formData.tpm)}
                      onValueChange={(value) =>
                        setFormData({ ...formData, tpm: numberToText(value) })
                      }
                      placeholder={t("inherit")}
                      hint={t("rateLimitOverridesTpmHint")}
                    />
                    <NumberInput
                      label={t("rateLimitOverridesTpdLabel")}
                      min={0}
                      value={textToNumber(formData.tpd)}
                      onValueChange={(value) =>
                        setFormData({ ...formData, tpd: numberToText(value) })
                      }
                      placeholder={t("inherit")}
                      hint={t("rateLimitOverridesTpdHint")}
                    />
                    <NumberInput
                      label={t("rateLimitOverridesMinTimeLabel")}
                      min={0}
                      value={textToNumber(formData.minTime)}
                      onValueChange={(value) =>
                        setFormData({ ...formData, minTime: numberToText(value) })
                      }
                      placeholder={t("inherit")}
                      hint={t("rateLimitOverridesMinTimeHint")}
                    />
                    <NumberInput
                      label={t("rateLimitOverridesMaxWaitMsLabel")}
                      min={0}
                      value={textToNumber(formData.maxWaitMs)}
                      onValueChange={(value) =>
                        setFormData({ ...formData, maxWaitMs: numberToText(value) })
                      }
                      placeholder={t("inherit")}
                      hint={t("rateLimitOverridesMaxWaitMsHint")}
                    />
                    <NumberInput
                      label={t("rateLimitOverridesMaxConcurrentLabel")}
                      min={0}
                      value={textToNumber(formData.rateLimitMaxConcurrent)}
                      onValueChange={(value) =>
                        setFormData({ ...formData, rateLimitMaxConcurrent: numberToText(value) })
                      }
                      placeholder={t("inherit")}
                      hint={t("rateLimitOverridesMaxConcurrentHint")}
                    />
                    <ModelConcurrencyField
                      value={formData.modelConcurrency}
                      onChange={(modelConcurrency) =>
                        setFormData({ ...formData, modelConcurrency })
                      }
                    />
                  </div>
                </div>
              </div>
            )}
            {isCompatible && (
              <Input
                label={t("compatibleDefaultModelLabel")}
                value={formData.defaultModel}
                onChange={(e) => setFormData({ ...formData, defaultModel: e.target.value })}
                placeholder={
                  isAnthropicCompatibleProvider(provider)
                    ? "claude-3-5-sonnet-latest"
                    : "gpt-6-luna"
                }
                hint={t("compatibleDefaultModelHint")}
                data-testid="compat-default-model-input"
              />
            )}
            {provider === "byteplus" && (
              <ByteplusEndpointModeField
                value={formData.endpointMode}
                onChange={(endpointMode) => {
                  setFormData({ ...formData, endpointMode });
                  setTestResult(null);
                  setValidationResult(null);
                  setValidationWarning(null);
                }}
              />
            )}
            <Input
              label={t("validationModelIdLabel")}
              placeholder={t("validationModelIdPlaceholder")}
              value={formData.validationModelId}
              onChange={(e) => setFormData({ ...formData, validationModelId: e.target.value })}
              hint={t("validationModelIdHint")}
            />
          </>
        )}
        {/* #6147 — opt-in "Advanced → override base URL" for eligible built-ins */}
        {!usesBaseUrl && isBaseUrlOverrideEligible && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowBaseUrlOverride(true)}
            className="self-start"
          >
            {providerText(t, "overrideBaseUrlAdvanced", "Advanced: override base URL")}
          </Button>
        )}
        {usesBaseUrl && (
          <Input
            label={t("baseUrlLabel")}
            value={formData.baseUrl}
            onChange={(e) => setFormData({ ...formData, baseUrl: e.target.value })}
            placeholder={getProviderBaseUrlPlaceholder(provider)}
            hint={
              getProviderBaseUrlHint(provider, t) ||
              (isBaseUrlOverrideEligible
                ? providerText(
                    t,
                    "overrideBaseUrlHint",
                    "Advanced: point this built-in provider at a custom endpoint. Leave blank to use the default."
                  )
                : undefined)
            }
          />
        )}
        {isAzureOpenAIProvider(provider) && (
          <Input
            label={t("azureDeploymentPoolLabel")}
            hint={t("azureDeploymentPoolHint")}
            value={formData.azureDeploymentNames}
            onChange={(e) => setFormData({ ...formData, azureDeploymentNames: e.target.value })}
          />
        )}
        {showProtocolSelector && (
          <Select
            label={providerText(t, "apiProtocolLabel", "API protocol")}
            value={formData.targetFormat}
            options={[
              {
                value: "",
                label: providerText(t, "apiProtocolDefault", "OpenAI-compatible (default)"),
              },
              ...alternateFormats.map((alt) => ({ value: alt.format, label: alt.label })),
            ]}
            onChange={(e) => setFormData({ ...formData, targetFormat: e.target.value })}
            hint={providerText(
              t,
              "apiProtocolHint",
              "Some providers publish the same models over more than one protocol. Leave the default unless you need the alternative."
            )}
          />
        )}
        {isJamaiBase && (
          <Input
            label={providerText(t, "jamaibaseProjectIdLabel", "JamAI Base project ID")}
            value={formData.jamaibaseProjectId}
            onChange={(e) => {
              setFormData({ ...formData, jamaibaseProjectId: e.target.value });
              setValidationResult(null);
            }}
            hint={providerText(
              t,
              "jamaibaseProjectIdHint",
              "Leave blank if the PAT is linked to the project."
            )}
          />
        )}
        {isVertex && (
          <Input
            label={providerText(t, "vertexProjectIdLabel", "Google Cloud project ID")}
            value={formData.vertexProjectId}
            onChange={(e) => setFormData({ ...formData, vertexProjectId: e.target.value })}
            hint={providerText(
              t,
              "vertexProjectIdHint",
              "For ADC, leave blank to use the server's configured project or the project provided by Google Cloud."
            )}
          />
        )}
        <ProviderRegionField
          provider={provider}
          value={formData.region}
          onChange={(region) => setFormData({ ...formData, region })}
        />
        {isCloudflare && (
          <Input
            label={t("accountIdLabel")}
            value={formData.accountId}
            onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
            placeholder={t("accountIdPlaceholder")}
            hint={t("accountIdHint")}
          />
        )}
        {isGlm && (
          <div className="flex flex-col gap-3">
            <Select
              native
              label={t("apiRegionLabel")}
              hint={t("apiRegionHint")}
              value={formData.apiRegion}
              onChange={(e) => setFormData({ ...formData, apiRegion: e.target.value })}
              options={[
                { value: "international", label: t("apiRegionInternational") },
                { value: "china", label: t("apiRegionChina") },
              ]}
            />
            <GlmTeamQuotaFields
              values={formData}
              onChange={(patch) => setFormData({ ...formData, ...patch })}
              t={t}
            />
          </div>
        )}
        {!isOAuth && connection?.apiKey && (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-text-main">{t("apiKeyHealthLabel")}</p>
            <div className="flex flex-col gap-1.5">
              {(() => {
                const keyId = "primary";
                const health = apiKeyHealth[keyId];
                const statusColor =
                  health?.status === "invalid"
                    ? "text-error"
                    : health?.status === "warning"
                      ? "text-warning"
                      : "text-text-muted";
                const statusIcon =
                  health?.status === "invalid" ? "🔴" : health?.status === "warning" ? "🟡" : "🟢";
                const statusLabel =
                  health?.status === "invalid"
                    ? t("apiKeyStatusInvalid")
                    : health?.status === "warning"
                      ? t("apiKeyStatusWarning", { count: health.failures })
                      : t("apiKeyStatusActive");

                return (
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex-1 min-w-0 break-all font-mono text-xs bg-bg-subtle px-3 py-2 rounded border border-border ${statusColor}`}
                    >
                      {statusIcon} {t("primaryKey")}: {primaryKeyDisplay}
                    </span>
                    {health && (
                      <span
                        className="text-3xs text-text-muted whitespace-nowrap"
                        title={statusLabel}
                      >
                        {health.failures}x
                        {health.lastFailure ? ` · ${formatTimeAgo(health.lastFailure)}` : ""}
                        {health.totalRequests != null
                          ? ` · (${health.totalRequests} req${health.totalFailures != null ? `, ${health.totalFailures} fail` : ""})`
                          : ""}
                      </span>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {!isOAuth && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-text-main">
                {t("extraApiKeysLabel")}
                <span className="ml-2 text-xs font-normal text-text-muted">
                  ({t("extraApiKeysHint")})
                </span>
              </p>
              {extraApiKeys.length > 0 && (
                <Button variant="destructive-ghost" size="sm" onClick={() => setExtraApiKeys([])}>
                  {t("deleteAllExtraApiKeys")}
                </Button>
              )}
            </div>
            {extraApiKeys.length > 0 && (
              <div className="flex flex-col gap-1.5">
                {extraApiKeys.map((key, idx) => {
                  const keyId = `extra_${idx}`;
                  const health = apiKeyHealth[keyId];
                  const statusColor =
                    health?.status === "invalid"
                      ? "text-error"
                      : health?.status === "warning"
                        ? "text-warning"
                        : "text-text-muted";
                  const statusIcon =
                    health?.status === "invalid"
                      ? "🔴"
                      : health?.status === "warning"
                        ? "🟡"
                        : "🟢";
                  const statusLabel =
                    health?.status === "invalid"
                      ? t("apiKeyStatusInvalid")
                      : health?.status === "warning"
                        ? t("apiKeyStatusWarning", { count: health.failures })
                        : t("apiKeyStatusActive");

                  return (
                    <div key={idx} className="flex items-center gap-2">
                      <span
                        className={`flex-1 font-mono text-xs bg-bg-subtle px-3 py-2 rounded border border-border truncate ${statusColor}`}
                      >
                        {statusIcon}{" "}
                        {t("extraApiKeyMasked", {
                          index: idx + 2,
                          prefix: key.slice(0, 6),
                          suffix: key.slice(-4),
                        })}
                      </span>
                      <div className="flex items-center gap-1">
                        {health && (
                          <span
                            className="text-3xs text-text-muted whitespace-nowrap"
                            title={statusLabel}
                          >
                            {health.failures}x
                            {health.lastFailure ? ` · ${formatTimeAgo(health.lastFailure)}` : ""}
                            {health.totalRequests != null
                              ? ` · (${health.totalRequests} req${health.totalFailures != null ? `, ${health.totalFailures} fail` : ""})`
                              : ""}
                          </span>
                        )}
                        <Button
                          variant="destructive-ghost"
                          size="icon-sm"
                          icon="close"
                          onClick={() => setExtraApiKeys(extraApiKeys.filter((_, i) => i !== idx))}
                          title={t("removeThisKey")}
                          aria-label={t("removeThisKey")}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="flex gap-2">
              <Input
                type="password"
                value={newExtraKey}
                onChange={(e) => setNewExtraKey(e.target.value)}
                placeholder={t("addAnotherApiKey")}
                aria-label={t("addAnotherApiKey")}
                className="min-w-0 flex-1"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newExtraKey.trim()) {
                    setExtraApiKeys([...extraApiKeys, newExtraKey.trim()]);
                    setNewExtraKey("");
                  }
                }}
                onPaste={(e) => {
                  const text = e.clipboardData.getData("text");
                  if (!/\r?\n/.test(text)) return;
                  e.preventDefault();
                  handleAddParsedExtraKeys(text);
                }}
              />
              <Button
                variant="secondary"
                onClick={() => {
                  if (newExtraKey.trim()) {
                    setExtraApiKeys([...extraApiKeys, newExtraKey.trim()]);
                    setNewExtraKey("");
                  }
                }}
                disabled={!newExtraKey.trim()}
              >
                {t("add")}
              </Button>
            </div>
            <p className="text-xs text-text-muted">{t("bulkPasteHint")}</p>
            {extraApiKeys.length > 0 && (
              <p className="text-xs text-text-muted">
                {t("totalKeysRotating", { count: extraApiKeys.length + 1 })}
              </p>
            )}
          </div>
        )}

        {!isCompatible && (
          <div className="flex items-center gap-3">
            <Button onClick={handleTest} variant="secondary" disabled={testing}>
              {testing ? t("testing") : t("testConnection")}
            </Button>
            {testResult && (
              <>
                <Badge variant={testResult.valid ? "success" : "error"}>
                  {testResult.valid ? t("valid") : t("failed")}
                </Badge>
                {testErrorMeta && (
                  <Badge variant={testErrorMeta.variant}>{t(testErrorMeta.labelKey)}</Badge>
                )}
              </>
            )}
          </div>
        )}
        {testResult?.warning && <Notice variant="warning">{testResult.warning}</Notice>}

        <div className="flex gap-2">
          <Button
            onClick={handleSubmit}
            fullWidth
            disabled={saving || (isGooglePse && !formData.cx.trim())}
          >
            {saving ? t("saving") : t("save")}
          </Button>
          <Button onClick={onClose} variant="ghost" fullWidth>
            {t("cancel")}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
