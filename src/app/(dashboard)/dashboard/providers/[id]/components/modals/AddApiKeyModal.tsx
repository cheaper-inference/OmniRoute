"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import {
  Button,
  Badge,
  Checkbox,
  Input,
  Modal,
  NumberInput,
  SegmentedControl,
  Select,
  Textarea,
  Toggle,
  TALL_MODAL_PROPS,
  Notice,
} from "@/shared/components";
import { CHATGPT_WEB_CODEX_CONNECTOR_NAME } from "@/shared/constants/chatgptWebCodex";
import { surfacesValidationWarning } from "@/shared/providers/validationWarnings";
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";
import { useNotificationStore } from "@/store/notificationStore";
import {
  providerAllowsOptionalApiKey,
  supportsBulkApiKey,
  resolveWebProviderHost,
} from "@/shared/constants/providers";
import { parseBulkApiKeys } from "@/shared/utils/bulkApiKeyParser";
import { isAzureOpenAIProvider } from "@/domain/azureDeployments";
import { freeOnlyImportHintKey, providerSupportsFreeOnlyImport } from "@/shared/utils/freeModels";
import {
  isBaseUrlConfigurableProvider,
  getProviderBaseUrlDefault,
  getProviderBaseUrlHint,
  getProviderBaseUrlPlaceholder,
  isGlmProvider,
  getWebSessionCredentialLabel,
  getWebSessionCredentialHint,
  getWebSessionCredentialCheckLabel,
  getAddCredentialModalTitle,
  getLocalProviderMetadata,
  normalizeAndValidateHttpBaseUrl,
  extractCommandCodeCredentialInput,
  combineModalCredential,
  providerText,
  validationBadgeProps,
  validationResultState,
  validationErrorMessage,
  type CommandCodeAuthFlowState,
} from "../../providerPageHelpers";
import type { BeginConnectionSave } from "../../hooks/savedConnections";
import { useApiKeyDialogSession } from "../../hooks/useApiKeyDialogSession";
import { getWebSessionCredentialRequirement } from "../../webSessionCredentials";
import { useOpenRouterPresetControl } from "../OpenRouterPresetInput";
import WebSessionCredentialGuide from "../WebSessionCredentialGuide";
import HarImportButton from "../HarImportButton";
import CcCompatibleRequestDefaultsFields from "./CcCompatibleRequestDefaultsFields";
import {
  assignM365RefreshToken,
  buildAddProviderSpecificData,
  getByteplusConnectionSettings,
} from "./connectionProviderSpecificData";
import { ByteplusEndpointModeField } from "./ByteplusEndpointModeField";
import CacheControlPassthroughField from "./CacheControlPassthroughField";
import { withConnectionCacheControlPassthrough } from "./connectionCacheControlPassthrough";
import CommandCodeZdrToggle from "./CommandCodeZdrToggle";
import { buildProviderValidateRequestBody } from "./providerValidateRequestBody";
import { getCommandCodeAuthPhaseLabel } from "./commandCodeAuthPhase";
import { createInitialAddApiKeyFormData } from "./addApiKeyInitialFormData";
import { computeConnectionDefaultName } from "./computeConnectionDefaultName";
import { remainingBulkText, saveBulkKeys, type BulkKeyResult } from "./saveBulkKeys";
import AgentrouterConsoleFields from "./AgentrouterConsoleFields";
import QuotaScrapingFields from "./QuotaScrapingFields";
import GlmTeamQuotaFields from "./GlmTeamQuotaFields";
import { getVertexCredentialCopy } from "./vertexCredentialCopy";
import * as ProviderRegion from "./AlibabaProviderRegionField";
export interface AddApiKeyModalProps {
  isOpen: boolean;
  provider?: string;
  providerName?: string;
  providerWebsite?: string;
  providerApiKeyUrl?: string;
  initialBaseUrl?: string;
  // #15006 — pass live connection NAMES (not a count): after a delete the count
  // no longer matches the highest suffix, so a count-derived default collides
  // with a live connection and the backend name-upsert overwrites it.
  existingConnectionNames?: string[];
  isCompatible?: boolean;
  isAnthropic?: boolean;
  isCcCompatible?: boolean;
  isCommandCode?: boolean;
  commandCodeAuthState?: CommandCodeAuthFlowState;
  onStartCommandCodeAuth?: () => void;
  onBulkSaveStart?: BeginConnectionSave;
  onSave: (data: {
    name: string;
    allowOverwrite?: boolean;
    apiKey?: string;
    priority: number;
    baseUrl?: string;
    defaultModel?: string;
    providerSpecificData?: Record<string, unknown>;
  }) => Promise<void | unknown>;
  onClose: () => void;
}

export default function AddApiKeyModal({
  isOpen,
  provider,
  providerName,
  providerWebsite,
  providerApiKeyUrl,
  initialBaseUrl,
  existingConnectionNames = [],
  isCompatible,
  isAnthropic,
  isCcCompatible,
  isCommandCode,
  commandCodeAuthState,
  onStartCommandCodeAuth,
  onBulkSaveStart,
  onSave,
  onClose,
}: AddApiKeyModalProps) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const showFreeModelsToggle = providerSupportsFreeOnlyImport(provider);
  const usesBaseUrl = isBaseUrlConfigurableProvider(provider);
  const defaultBaseUrl = getProviderBaseUrlDefault(provider);
  const isVertex = provider === "vertex" || provider === "vertex-partner";
  const isJamaiBase = provider === "jamaibase";
  const { defaultRegion, showsRegion } = ProviderRegion.getProviderRegionConfig(provider);
  const isModal = provider === "modal";
  const isGlm = isGlmProvider(provider);
  const isQoder = provider === "qoder";
  const isFreebuff = provider === "freebuff";
  const openRouterPreset = useOpenRouterPresetControl(provider, t);
  const isCloudflare = provider === "cloudflare-ai";
  const localProviderMetadata = getLocalProviderMetadata(provider);
  const isLocalSelfHostedProvider = !!localProviderMetadata;
  const isGooglePse = provider === "google-pse-search";
  const isChatGptWebCodex = provider === "chatgpt-web-codex";
  const isAwsPolly = provider === "aws-polly";
  const webSessionCredential = getWebSessionCredentialRequirement(provider);
  const isNoAuthWebSessionCredential = webSessionCredential?.kind === "none";
  const isWebSessionCredential = !!webSessionCredential && webSessionCredential.kind !== "none";
  // #6268 — for web-session providers, resolve the provider's public site so the
  // modal can offer a prominent "Open ‹host› →" link. Gated on webSessionCredential
  // so non-web providers never render a link.
  const webProviderHostLink = webSessionCredential
    ? resolveWebProviderHost(provider, defaultBaseUrl)
    : null;
  const resolvedApiKeyUrl =
    !webSessionCredential &&
    typeof providerApiKeyUrl === "string" &&
    /^https?:\/\//i.test(providerApiKeyUrl.trim())
      ? providerApiKeyUrl.trim()
      : null;
  const providerDisplayName = providerName || provider || "";
  const apiKeyOptional =
    providerAllowsOptionalApiKey(provider) || Boolean(isNoAuthWebSessionCredential);
  const commandCodeAuthPhaseLabel = getCommandCodeAuthPhaseLabel(commandCodeAuthState);
  const [typedName, setTypedName] = useState<string>();
  const connectionName = typedName ?? computeConnectionDefaultName(existingConnectionNames);
  const [formData, setFormData] = useState(() =>
    createInitialAddApiKeyFormData({
      provider,
      initialBaseUrl,
      defaultBaseUrl,
      showsRegion,
      defaultRegion,
    })
  );
  const [validating, setValidating] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [validationWarning, setValidationWarning] = useState<string | null>(null);
  const [validationCapabilities, setValidationCapabilities] = useState<Record<
    string,
    unknown
  > | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { copied: copiedCommandCodeField, copy } = useCopyToClipboard(1500);
  const [mode, setMode] = useState<"single" | "bulk">("single");
  const [bulkText, setBulkText] = useState("");
  const [bulkValidateKeys, setBulkValidateKeys] = useState(false);
  const [bulkResult, setBulkResult] = useState<BulkKeyResult | null>(null);
  const [bulkWarnings, setBulkWarnings] = useState<string[]>([]);
  const resetOpenRouterPreset = openRouterPreset.setValue;
  const captureDialog = useApiKeyDialogSession(provider, isOpen);
  const openProvider = useRef<string | undefined>(undefined);
  useEffect(() => {
    const previous = openProvider.current;
    openProvider.current = isOpen ? provider : undefined;
    if (!isOpen || !provider || previous === provider) return;
    setSaving(false);
    setValidating(false);
    setTypedName(undefined);
    setFormData(
      createInitialAddApiKeyFormData({
        provider,
        initialBaseUrl,
        defaultBaseUrl,
        showsRegion,
        defaultRegion,
      })
    );
    setValidationResult(null);
    setValidationWarning(null);
    setValidationCapabilities(null);
    setSaveError(null);
    setShowAdvanced(false);
    setMode("single");
    setBulkText("");
    setBulkValidateKeys(false);
    setBulkResult(null);
    setBulkWarnings([]);
    resetOpenRouterPreset("");
  }, [
    defaultBaseUrl,
    defaultRegion,
    initialBaseUrl,
    isOpen,
    provider,
    resetOpenRouterPreset,
    showsRegion,
  ]);
  const bulkSupported = supportsBulkApiKey(provider);
  const modalTitle = isVertex
    ? providerText(t, "addProviderConnectionTitle", "Add {provider} connection", {
        provider: providerDisplayName,
      })
    : getAddCredentialModalTitle(t, providerDisplayName, webSessionCredential);
  const vertexCopy = isVertex ? getVertexCredentialCopy(t) : null;
  const apiCredentialLabel = isModal
    ? providerText(t, "modalTokenIdLabel", "Token ID")
    : isAwsPolly
      ? providerText(t, "awsPollySecretAccessKeyLabel", "AWS Secret Access Key")
      : vertexCopy
        ? vertexCopy.label
        : isQoder
          ? t("personalAccessTokenLabel")
          : webSessionCredential
            ? getWebSessionCredentialLabel(t, webSessionCredential, apiKeyOptional)
            : apiKeyOptional
              ? `${t("apiKeyLabel")} (${t("optional").toLowerCase()})`
              : t("apiKeyLabel");
  const apiCredentialPlaceholder = isModal
    ? "ak-xxxxxxxxxxxxxxxx"
    : vertexCopy
      ? vertexCopy.placeholder
      : isWebSessionCredential
        ? webSessionCredential.placeholder
        : isQoder
          ? t("qoderPatPlaceholder")
          : isFreebuff
            ? "Enter Freebuff / Codebuff Auth Token (e.g. 038fcdf9-...)"
            : apiKeyOptional
              ? t("optional")
              : undefined;
  const apiCredentialHint = isModal
    ? providerText(
        t,
        "modalTokenIdHint",
        "Modal auth uses a Token ID + Token Secret pair. Create one at https://modal.com/settings → API Tokens."
      )
    : vertexCopy
      ? vertexCopy.hint
      : isQoder
        ? t("qoderPatHint")
        : isFreebuff
          ? "Freebuff uses the auth token from `freebuff login` (or use the Sign in button for the browser login)."
          : isWebSessionCredential
            ? getWebSessionCredentialHint(t, webSessionCredential, providerDisplayName, false)
            : isLocalSelfHostedProvider
              ? t("localServerApiKeyOptionalHint", {
                  provider: localProviderMetadata?.name || providerName || provider || "",
                })
              : apiKeyOptional
                ? t("apiKeyOptionalHint")
                : undefined;
  const credentialValidationFailedMessage = isWebSessionCredential
    ? providerText(
        t,
        "webSessionCredentialValidationFailed",
        "Session credential validation failed. Sign in again, copy a fresh credential, and try again."
      )
    : t("apiKeyValidationFailed");
  const validationBadge = validationResult ? validationBadgeProps(validationResult) : null;
  // Normalize raw credential field(s) into the single value stored as `apiKey`
  // (#5088 command-code extract; #5446 Modal id:secret join; else verbatim).
  const resolveCredentialInput = () =>
    isCommandCode
      ? extractCommandCodeCredentialInput(formData.apiKey)
      : isModal
        ? combineModalCredential(formData.apiKey, formData.tokenSecret)
        : formData.apiKey;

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
  const handleValidate = async () => {
    const isCurrent = captureDialog();
    setValidating(true);
    setSaveError(null);
    setValidationWarning(null);
    try {
      const res = await fetch("/api/providers/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: validateRequestBody(resolveCredentialInput()),
      });
      const data = await res.json();
      if (!isCurrent()) return;
      const ok = !!data.valid;
      const unsupported = !!data.unsupported;
      setValidationResult(validationResultState(data));
      if (surfacesValidationWarning(provider))
        setValidationWarning(validationErrorMessage(data.warning));
      setValidationCapabilities(
        ok && data.capabilities && typeof data.capabilities === "object" ? data.capabilities : null
      );
      // #5088: surface backend reason (e.g. TLS/EACCES) instead of bare "invalid".
      const reason = validationErrorMessage(data.error);
      if (!ok && !unsupported && reason) {
        setSaveError(reason);
      }
    } catch {
      if (isCurrent()) setValidationResult("failed");
    } finally {
      if (isCurrent()) setValidating(false);
    }
  };
  const copyCommandCodeValue = async (value: string | undefined, key: string) => {
    if (!value) return;
    if (!(await copy(value, key))) {
      setSaveError("Copy failed. Select the text and copy it manually.");
    }
  };

  const handleSubmit = async () => {
    const isCurrent = captureDialog();
    const credentialInput = resolveCredentialInput();
    if (
      !provider ||
      (!isCompatible && !apiKeyOptional && !credentialInput) ||
      (isAwsPolly && !formData.awsAccessKeyId.trim())
    )
      return;

    setSaving(true);
    setSaveError(null);
    try {
      if (isGooglePse && !formData.cx.trim()) {
        setSaveError(t("searchEngineIdRequired"));
        return;
      }

      let validatedBaseUrl = null;
      if (usesBaseUrl) {
        const checked = normalizeAndValidateHttpBaseUrl(formData.baseUrl, defaultBaseUrl);
        if (checked.error) {
          setSaveError(checked.error);
          return;
        }
        validatedBaseUrl = checked.value;
      }

      let isValid = Boolean(isNoAuthWebSessionCredential && !credentialInput);
      let validationError: string | null = null;
      let isUnsupported = false; // #5565/#5567: no live validator → save anyway
      let validatedProviderSpecificData: Record<string, unknown> | undefined;
      let warning: string | null = null;
      if (!isValid) {
        try {
          setValidating(true);
          setValidationResult(null);
          const res = await fetch("/api/providers/validate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: validateRequestBody(credentialInput),
          });
          const data = await res.json();
          if (!isCurrent()) return;
          isValid = !!data.valid;
          isUnsupported = !!data.unsupported;
          warning = surfacesValidationWarning(provider)
            ? validationErrorMessage(data.warning)
            : null;
          const submitReason = validationErrorMessage(data.error);
          if (!isValid && submitReason) {
            validationError = submitReason;
          }
          if (
            isValid &&
            data.providerSpecificData &&
            typeof data.providerSpecificData === "object"
          ) {
            validatedProviderSpecificData = data.providerSpecificData;
          }
          setValidationResult(validationResultState(data));
        } catch {
          if (!isCurrent()) return;
          setValidationResult("failed");
        } finally {
          if (isCurrent()) setValidating(false);
        }
      }

      if (!isValid) {
        if (isUnsupported || (apiKeyOptional && !isVertex && !credentialInput)) {
          console.debug("Validation unsupported/optional; proceeding to save as-is.");
        } else {
          setSaveError(validationError || credentialValidationFailedMessage);
          return;
        }
      }

      const providerSpecificData = buildAddProviderSpecificData({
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
      });
      const mergedProviderSpecificData = {
        ...(providerSpecificData || {}),
        ...(validatedProviderSpecificData || {}),
      };
      if (isVertex && formData.vertexProjectId.trim()) {
        mergedProviderSpecificData.projectId = formData.vertexProjectId.trim();
      }
      if (isJamaiBase && formData.jamaibaseProjectId.trim()) {
        mergedProviderSpecificData.projectId = formData.jamaibaseProjectId.trim();
      }
      assignM365RefreshToken(provider, formData, mergedProviderSpecificData);
      const connectionSpecificData = withConnectionCacheControlPassthrough(
        provider,
        mergedProviderSpecificData,
        formData.cacheControlPassthroughEnabled
      );

      const encodedCredential = isChatGptWebCodex
        ? JSON.stringify({
            version: 1,
            cookie: credentialInput.trim().replace(/^cookie\s*:\s*/i, ""),
            runtimeKey: formData.runtimeKey.trim(),
          })
        : credentialInput.trim();
      const payload = {
        name: connectionName,
        ...(typedName === undefined ? { allowOverwrite: false } : {}),
        apiKey: encodedCredential || undefined,
        priority: formData.priority,
        testStatus: "active",
        defaultModel: isCompatible ? formData.defaultModel.trim() || undefined : undefined,
        providerSpecificData:
          Object.keys(connectionSpecificData).length > 0 ? connectionSpecificData : undefined,
      };

      const error = await onSave(payload);
      if (error) {
        if (isCurrent())
          setSaveError(typeof error === "string" ? error : t("failedSaveConnection"));
      } else if (warning) {
        notify.warning(warning);
      }
    } finally {
      if (isCurrent()) setSaving(false);
    }
  };

  const handleBulkSubmit = async () => {
    if (!provider) return;
    const isCurrent = captureDialog();
    const parsed = parseBulkApiKeys(bulkText, { withAccountId: isCloudflare, provider });
    setBulkWarnings(parsed.warnings);
    if (parsed.entries.length === 0) return;

    setSaving(true);
    setBulkResult(null);
    setSaveError(null);
    let finishSave: ReturnType<BeginConnectionSave> | undefined;
    try {
      const bulkProviderSpecificData = getByteplusConnectionSettings(provider, formData);
      if (usesBaseUrl) {
        const checked = normalizeAndValidateHttpBaseUrl(formData.baseUrl, defaultBaseUrl);
        if (checked.error) {
          setSaveError(checked.error);
          return;
        }
        bulkProviderSpecificData.baseUrl = checked.value;
      }
      if (showsRegion) {
        bulkProviderSpecificData.region = formData.region.trim() || defaultRegion;
      }
      openRouterPreset.applyTo(bulkProviderSpecificData);
      if (showFreeModelsToggle && formData.importFreeModelsOnly) {
        bulkProviderSpecificData.importFreeModelsOnly = true;
      }
      const connectionSpecificData = withConnectionCacheControlPassthrough(
        provider,
        bulkProviderSpecificData,
        formData.cacheControlPassthroughEnabled
      );
      finishSave = onBulkSaveStart?.();
      const { created, ...result } = await saveBulkKeys(
        provider,
        parsed.entries,
        formData.priority,
        Object.keys(connectionSpecificData).length > 0 ? connectionSpecificData : undefined,
        bulkValidateKeys,
        t("failedSaveConnection")
      );
      finishSave?.(result.success ? created : undefined);
      if (!isCurrent()) return;
      if (
        result.success === parsed.entries.length &&
        !result.failed &&
        !parsed.warnings.length &&
        !result.warnings.length
      ) {
        onClose();
        return;
      }
      if (result.success) setBulkText(remainingBulkText(bulkText, parsed.entries, result));
      setBulkResult(result);
    } catch (err) {
      finishSave?.();
      if (isCurrent()) setSaveError(err instanceof Error ? err.message : t("failedSaveConnection"));
    } finally {
      if (isCurrent()) setSaving(false);
    }
  };

  const regionStep = ProviderRegion.useAlibabaProviderRegionStep({
    isOpen,
    provider,
    title: `${t("addConnection")} · ${providerDisplayName}`,
    onClose,
    setFormData,
  });

  if (!provider) return null;
  if (regionStep) return regionStep;

  const freeModelsToggle = showFreeModelsToggle ? (
    <Toggle
      size="sm"
      checked={formData.importFreeModelsOnly}
      onChange={(checked) => setFormData({ ...formData, importFreeModelsOnly: checked })}
      label={t("importFreeModelsOnlyLabel")}
      description={t(freeOnlyImportHintKey(provider))}
    />
  ) : null;
  const byteplusEndpointModeField = provider === "byteplus" && (
    <ByteplusEndpointModeField
      value={formData.endpointMode}
      onChange={(endpointMode) => {
        setFormData({ ...formData, endpointMode });
        setValidationResult(null);
        setValidationWarning(null);
      }}
    />
  );
  const cacheControlPassthroughField = (
    <CacheControlPassthroughField
      provider={provider}
      enabled={formData.cacheControlPassthroughEnabled}
      onChange={(enabled) => setFormData({ ...formData, cacheControlPassthroughEnabled: enabled })}
    />
  );

  return (
    <Modal isOpen={isOpen} title={modalTitle} onClose={onClose} size="lg" {...TALL_MODAL_PROPS}>
      <div className="flex flex-col gap-4">
        {webProviderHostLink && (
          <a
            href={webProviderHostLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
          >
            <Icon name="open_in_new" size={18} />
            {providerText(t, "openWebProviderSite", "Open {host}", {
              host: webProviderHostLink.host,
            })}
          </a>
        )}
        {resolvedApiKeyUrl && (
          <div className="flex justify-end">
            <a
              href={resolvedApiKeyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary underline underline-offset-2 transition-colors hover:text-text-main"
            >
              <Icon name="open_in_new" size={14} />
              {t("getApiKey")}
            </a>
          </div>
        )}
        {bulkSupported && (
          <SegmentedControl
            semantics="radio"
            aria-label={modalTitle}
            size="sm"
            value={mode}
            disabled={saving || validating}
            onChange={(next) => {
              setMode(next === "single" ? "single" : "bulk");
              if (next === "single") {
                setBulkResult(null);
                setBulkWarnings([]);
              } else setSaveError(null);
            }}
            options={[
              { value: "single", label: t("bulkTabSingle") },
              { value: "bulk", label: t("bulkTabBulkAdd") },
            ]}
          />
        )}

        {bulkSupported && mode === "bulk" && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-text-muted">
              {isCloudflare ? t("bulkAddFormatHintCloudflare") : t("bulkAddFormatHint")}
            </p>
            {openRouterPreset.input}
            {freeModelsToggle}
            {byteplusEndpointModeField}
            {cacheControlPassthroughField}
            <Textarea
              mono
              className="min-h-[140px] resize-y text-sm"
              placeholder={
                isCloudflare
                  ? "name1|account-id-1|cf-token-1\nname2|account-id-2|cf-token-2"
                  : "name1|sk-key1\nname2|sk-key2\nsk-key-only-auto-named"
              }
              value={bulkText}
              readOnly={saving}
              onChange={(e) => setBulkText(e.target.value)}
            />
            <div className="flex items-end gap-4 flex-wrap">
              <NumberInput
                label={t("priorityLabel")}
                min={1}
                max={100}
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value || 1 })}
                className="w-auto min-w-0"
                inputClassName="w-20"
              />
              <Checkbox
                label={t("bulkValidateKeys")}
                checked={bulkValidateKeys}
                onChange={(e) => setBulkValidateKeys(e.target.checked)}
              />
            </div>
            {bulkWarnings.length > 0 && (
              <div className="rounded border border-warning/25 bg-warning/10 p-2 text-xs text-warning space-y-1">
                {bulkWarnings.map((w, i) => (
                  <div key={i}>{w}</div>
                ))}
              </div>
            )}
            {bulkResult && (
              <div
                className={`text-sm font-medium ${
                  bulkResult.failed > 0 ? "text-warning" : "text-success"
                }`}
              >
                {t("bulkAddedCount", { count: bulkResult.success })}
                {bulkResult.failed > 0 && (
                  <>, {t("bulkFailedCount", { count: bulkResult.failed })}</>
                )}
                {bulkResult.errors.length > 0 && (
                  <ul className="mt-2 list-disc pl-5 text-xs text-text-muted font-normal space-y-0.5">
                    {bulkResult.errors.slice(0, 10).map((err, i) => (
                      <li key={i}>
                        {err.name}: {err.message}
                      </li>
                    ))}
                    {bulkResult.errors.length > 10 && (
                      <li>… {bulkResult.errors.length - 10} more</li>
                    )}
                  </ul>
                )}
                {bulkResult.warnings.length > 0 && (
                  <ul className="mt-2 list-disc pl-5 text-xs text-warning font-normal space-y-0.5">
                    {bulkResult.warnings.slice(0, 10).map((note, i) => (
                      <li key={i}>
                        {note.name}: {note.message}
                      </li>
                    ))}
                    {bulkResult.warnings.length > 10 && (
                      <li>… {bulkResult.warnings.length - 10} more</li>
                    )}
                  </ul>
                )}
              </div>
            )}
            {saveError && <div className="text-sm text-error">{saveError}</div>}
            <div className="flex gap-2">
              <Button onClick={handleBulkSubmit} fullWidth disabled={saving || !bulkText.trim()}>
                {saving ? t("adding") : t("bulkAddAllKeys")}
              </Button>
              <Button onClick={onClose} variant="ghost" fullWidth>
                {t("cancel")}
              </Button>
            </div>
          </div>
        )}

        {(!bulkSupported || mode === "single") && (
          <>
            {isCcCompatible && (
              <Notice variant="warning" icon="warning">
                {t("ccCompatibleValidationHint")}
              </Notice>
            )}
            {isCommandCode && onStartCommandCodeAuth && (
              <div className="rounded-lg border border-info/20 bg-info/10 px-3 py-3 text-sm">
                <div className="flex items-start gap-3">
                  <Icon name="open_in_new" size={18} className="mt-0.5 text-info" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-text-main">
                      {t("providerDetailBrowserManualConnect")}
                    </p>
                    <p className="mt-1 text-xs text-text-muted">
                      Open Command Code Studio, then paste the returned key/JSON/URL into the API
                      key field below.
                    </p>
                    {commandCodeAuthState?.message && (
                      <p className="mt-2 text-xs text-text-muted">
                        {commandCodeAuthPhaseLabel}: {commandCodeAuthState.message}
                      </p>
                    )}
                    {commandCodeAuthState?.authUrl && (
                      <div className="mt-3 space-y-2">
                        <div>
                          <p className="mb-1 text-xs font-medium text-text-main">
                            {t("providerDetailAuthUrl")}
                          </p>
                          <div className="flex gap-2">
                            <Input
                              value={commandCodeAuthState.authUrl}
                              readOnly
                              className="flex-1"
                              inputClassName="text-xs"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              icon={copiedCommandCodeField === "authUrl" ? "check" : "content_copy"}
                              onClick={() =>
                                copyCommandCodeValue(commandCodeAuthState.authUrl, "authUrl")
                              }
                            />
                          </div>
                        </div>
                        {commandCodeAuthState.callbackUrl && (
                          <div>
                            <p className="mb-1 text-xs font-medium text-text-main">
                              {t("providerDetailCallbackUrl")}
                            </p>
                            <div className="flex gap-2">
                              <Input
                                value={commandCodeAuthState.callbackUrl}
                                readOnly
                                className="flex-1"
                                inputClassName="text-xs"
                              />
                              <Button
                                variant="ghost"
                                size="sm"
                                icon={
                                  copiedCommandCodeField === "callbackUrl"
                                    ? "check"
                                    : "content_copy"
                                }
                                onClick={() =>
                                  copyCommandCodeValue(
                                    commandCodeAuthState.callbackUrl,
                                    "callbackUrl"
                                  )
                                }
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon="open_in_new"
                    loading={
                      commandCodeAuthState?.phase === "starting" ||
                      commandCodeAuthState?.phase === "polling" ||
                      commandCodeAuthState?.phase === "applying"
                    }
                    onClick={onStartCommandCodeAuth}
                  >
                    Connect in browser
                  </Button>
                </div>
              </div>
            )}
            <CommandCodeZdrToggle
              provider={provider}
              checked={formData.commandCodeZdrEnabled}
              onChange={(checked) => setFormData({ ...formData, commandCodeZdrEnabled: checked })}
            />
            <Input
              label={t("nameLabel")}
              value={connectionName}
              onChange={(e) => setTypedName(e.target.value)}
              placeholder={isQoder ? t("personalAccessTokenLabel") : t("productionKey")}
            />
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
            {!isNoAuthWebSessionCredential &&
              (() => {
                const isCheckDisabled =
                  (!isCompatible && !apiKeyOptional && !formData.apiKey) ||
                  (isGooglePse && !formData.cx.trim()) ||
                  validating ||
                  saving;
                return (
                  <div className="flex gap-2">
                    <Input
                      label={apiCredentialLabel}
                      type="password"
                      value={formData.apiKey}
                      onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !isCheckDisabled) {
                          e.preventDefault();
                          handleValidate();
                        }
                      }}
                      className="flex-1"
                      placeholder={apiCredentialPlaceholder}
                      hint={apiCredentialHint}
                      autoComplete="off"
                      spellCheck={false}
                      autoCapitalize="off"
                    />
                    <div className="pt-6">
                      <Button
                        onClick={handleValidate}
                        disabled={isCheckDisabled}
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
                );
              })()}
            {isJamaiBase && (
              <Input
                label={providerText(t, "jamaibaseProjectIdLabel", "JamAI Base project ID")}
                value={formData.jamaibaseProjectId}
                onChange={(e) => setFormData({ ...formData, jamaibaseProjectId: e.target.value })}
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
            {isChatGptWebCodex && (
              <Card.Section className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-text-main">{t("codexTunnelTitle")}</p>
                  <p className="mt-1 text-xs text-text-muted">{t("codexTunnelDescription")}</p>
                </div>
                <Input
                  label={t("tunnelIdLabel")}
                  value={formData.tunnelId}
                  onChange={(e) => setFormData({ ...formData, tunnelId: e.target.value })}
                  placeholder="tunnel_0123456789abcdef0123456789abcdef"
                  autoComplete="off"
                  spellCheck={false}
                />
                <Input
                  label={t("tunnelRuntimeKeyLabel")}
                  type="password"
                  value={formData.runtimeKey}
                  onChange={(e) => setFormData({ ...formData, runtimeKey: e.target.value })}
                  placeholder={t("tunnelRuntimeKeyPlaceholder")}
                  hint={t("tunnelRuntimeKeyHint")}
                  autoComplete="off"
                  spellCheck={false}
                />
                <Input
                  label={t("chatgptConnectorLabel")}
                  value={formData.connectorName}
                  onChange={(e) => setFormData({ ...formData, connectorName: e.target.value })}
                  placeholder={CHATGPT_WEB_CODEX_CONNECTOR_NAME}
                />
                {validationCapabilities && (
                  <div className="grid grid-cols-2 gap-2 text-xs text-text-muted">
                    <div>Browser: ready</div>
                    <div>Storage-State: checked</div>
                    <div>ChatGPT login: confirmed</div>
                    <div>Temporary Chat: ready</div>
                    <div>
                      Pro:{" "}
                      {validationCapabilities.proAvailable === true ? "available" : "not detected"}
                    </div>
                    <div>
                      Tool mode:{" "}
                      {formData.tunnelId.trim() && formData.runtimeKey.trim()
                        ? "configured"
                        : "global or read-only"}
                    </div>
                  </div>
                )}
                <div className="pt-6">
                  <Button
                    onClick={handleValidate}
                    disabled={
                      (!isCompatible && !apiKeyOptional && !formData.apiKey) ||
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
              </Card.Section>
            )}
            {isModal && (
              <Input
                label={providerText(t, "modalTokenSecretLabel", "Token Secret")}
                type="password"
                value={formData.tokenSecret}
                onChange={(e) => setFormData({ ...formData, tokenSecret: e.target.value })}
                placeholder="as-xxxxxxxxxxxxxxxx"
                hint={providerText(
                  t,
                  "modalTokenSecretHint",
                  "Paired with the Token ID above; combined as Bearer <id>:<secret>."
                )}
                autoComplete="off"
                spellCheck={false}
                autoCapitalize="off"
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
            {isGooglePse && (
              <Input
                label={t("searchEngineIdLabel")}
                value={formData.cx}
                onChange={(e) => setFormData({ ...formData, cx: e.target.value })}
                placeholder="012345678901234567890:abc123xyz"
                hint={t("searchEngineIdHint")}
              />
            )}
            {validationBadge && (
              <Badge variant={validationBadge.variant}>
                {providerText(t, validationBadge.labelKey, validationBadge.fallback)}
              </Badge>
            )}
            {saveError && <Notice variant="critical">{saveError}</Notice>}
            {validationWarning && <Notice variant="warning">{validationWarning}</Notice>}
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
            {freeModelsToggle}
            <QuotaScrapingFields
              provider={provider}
              values={formData}
              onChange={(patch) => setFormData({ ...formData, ...patch })}
              t={t}
            />
            {isCompatible && (
              <Input
                label={t("compatibleDefaultModelLabel")}
                value={formData.defaultModel}
                onChange={(e) => setFormData({ ...formData, defaultModel: e.target.value })}
                placeholder={isAnthropic ? "claude-3-5-sonnet-latest" : "gpt-6-luna"}
                hint={t("compatibleDefaultModelHint")}
                data-testid="compat-default-model-input"
              />
            )}
            {cacheControlPassthroughField}
            {isCompatible && !isCcCompatible && (
              <p className="text-xs text-text-muted">
                {isAnthropic
                  ? t("validationChecksAnthropicCompatible", {
                      provider: providerName || t("anthropicCompatibleName"),
                    })
                  : t("validationChecksOpenAiCompatible", {
                      provider: providerName || t("openaiCompatibleName"),
                    })}
              </p>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="self-start"
              onClick={() => setShowAdvanced(!showAdvanced)}
              aria-expanded={showAdvanced}
              aria-controls="add-api-key-advanced-settings"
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
                id="add-api-key-advanced-settings"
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
                {provider === "copilot-m365-web" && (
                  <Input
                    type="password"
                    autoComplete="new-password"
                    label={t("m365RefreshTokenLabel")}
                    value={formData.m365RefreshToken}
                    onChange={(e) => setFormData({ ...formData, m365RefreshToken: e.target.value })}
                    hint={t("m365RefreshTokenHint")}
                  />
                )}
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
              </div>
            )}
            {byteplusEndpointModeField}
            <Input
              label={t("validationModelIdLabel")}
              placeholder={t("validationModelIdPlaceholder")}
              value={formData.validationModelId}
              onChange={(e) => setFormData({ ...formData, validationModelId: e.target.value })}
              hint={t("validationModelIdHint")}
            />
            <NumberInput
              label={t("priorityLabel")}
              min={1}
              value={formData.priority}
              onValueChange={(value) => setFormData({ ...formData, priority: value || 1 })}
            />
            {usesBaseUrl && (
              <Input
                label={t("baseUrlLabel")}
                value={formData.baseUrl}
                onChange={(e) => setFormData({ ...formData, baseUrl: e.target.value })}
                placeholder={getProviderBaseUrlPlaceholder(provider)}
                hint={getProviderBaseUrlHint(provider, t)}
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
            <ProviderRegion.ProviderRegionField
              hideAlibaba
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
            <div className="flex gap-2">
              <Button
                onClick={handleSubmit}
                fullWidth
                disabled={
                  !connectionName ||
                  (!isCompatible && !apiKeyOptional && !formData.apiKey) ||
                  (isGooglePse && !formData.cx.trim()) ||
                  saving ||
                  validating ||
                  (usesBaseUrl && !formData.baseUrl.trim() && !defaultBaseUrl)
                }
              >
                {saving ? t("saving") : t("save")}
              </Button>
              <Button onClick={onClose} variant="ghost" fullWidth>
                {t("cancel")}
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
