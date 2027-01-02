"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import { Card, Button, ModelSelectModal, ManualConfigModal } from "@/shared/components";
import { InlineCode } from "@omniroute/ui-kit/inline-code";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";
import Image from "next/image";
import CliStatusBadge from "./CliStatusBadge";
import { useTranslations } from "next-intl";
import { DEFAULT_DISPLAY_BASE_URL } from "@/shared/hooks";
import Notice from "@/shared/components/Notice";
import CodePreview from "@/shared/components/CodePreview";
import { CardSection } from "@/shared/components/Card";

type Translate = ReturnType<typeof useTranslations<"cliTools">>;
type Translated = { t: Translate };
type TextField = Translated & { onChange: (value: string) => void };
type Toggle = (open: boolean) => void;
interface PiStatus {
  installed?: boolean;
  runnable?: boolean;
  commandPath?: string | null;
  modelsPath?: string;
  configError?: string | null;
  error?: string;
  hasOmniRoute?: boolean;
  omniRouteOwned?: boolean;
  omniRouteUnowned?: boolean;
  baseUrl?: string | null;
  model?: string | null;
}
type PiBackup = { id: string; originalFile: string; createdAt: string };
type RestoreProps = Translated & {
  restoringBackup: string | null;
  onRestore: (id: string) => Promise<void>;
};
type PiMessage = { type: "success" | "error"; text: string; containerEphemeralTarget?: boolean };
type Outcome = { ok: boolean; message: PiMessage };
interface PiToolCardProps {
  tool: { name: string; image?: string; color?: string };
  isExpanded?: boolean;
  onToggle?: () => void;
  baseUrl: string;
  hasActiveProviders: boolean;
  apiKeys: readonly { id: string; key: string }[];
  activeProviders: React.ComponentProps<typeof ModelSelectModal>["activeProviders"];
  cloudEnabled: boolean;
  batchStatus: { configStatus?: string | null } | null;
  lastConfiguredAt: string | null;
}
type PiCard = ReturnType<typeof derivePiCardState> &
  Translated &
  Pick<PiToolCardProps, "apiKeys" | "hasActiveProviders" | "cloudEnabled"> & {
    status: ReturnType<typeof usePiStatus>;
    actions: ReturnType<typeof usePiActions>;
    setSelectedApiKeyId: (id: string) => void;
    showBackups: boolean;
    setShowBackups: Toggle;
    openModelModal: () => void;
    openManualConfig: () => void;
    apply: () => Promise<void>;
  };

/** Pi loads this provider with its OpenAI-compatible transport. */
const PI_PROVIDER_API = "openai-completions";

const PI_SETTINGS_URL = "/api/cli-tools/pi-settings";
const PI_BACKUPS_URL = "/api/cli-tools/backups";
const JSON_HEADERS = { "Content-Type": "application/json" };

/** Pi requires an explicit `/v1` suffix on OmniRoute's base URL. */
function ensurePiV1BaseUrl(baseUrl: string) {
  const trimmed = String(baseUrl || "")
    .trim()
    .replace(/\/+$/, "");
  return trimmed.endsWith("/v1") ? trimmed : `${trimmed}/v1`;
}

/** The message a failed CLI-tools API response carries, or the fallback. */
function apiErrorText(data: { error?: string | { message?: string } } | null, fallback: string) {
  return (typeof data?.error === "string" ? data.error : data?.error?.message) || fallback;
}

/**
 * Sends one mutating request and turns its outcome into the card message.
 * `readSuccessBody: false` keeps a success that carries no JSON body from
 * being misreported as a failure (backup restore).
 */
async function sendPiRequest(
  request: () => Promise<Response>,
  options: { failureText: string } & (
    | { readSuccessBody?: true; successText: (data: { message?: string }) => string }
    | { readSuccessBody: false; successText: () => string }
  )
): Promise<Outcome> {
  try {
    const res = await request();
    if (res.ok && options.readSuccessBody === false) {
      return { ok: true, message: { type: "success", text: options.successText() } };
    }
    const data = await res.json();
    if (res.ok) return { ok: true, message: { type: "success", text: options.successText(data) } };
    return {
      ok: false,
      message: {
        type: "error",
        text: apiErrorText(data, options.failureText),
        containerEphemeralTarget: Boolean(data.containerEphemeralTarget),
      },
    };
  } catch (error) {
    return {
      ok: false,
      message: { type: "error", text: error instanceof Error ? error.message : String(error) },
    };
  }
}

function buildPiManualConfigs({
  modelsPath,
  baseUrl,
  apiKeyHint,
  selectedModel,
}: {
  modelsPath?: string;
  baseUrl: string;
  apiKeyHint?: string;
  selectedModel: string;
}) {
  return [
    {
      filename: modelsPath || "~/.pi/agent/models.json",
      content: JSON.stringify(
        {
          providers: {
            omniroute: {
              baseUrl: ensurePiV1BaseUrl(baseUrl),
              api: PI_PROVIDER_API,
              apiKey: apiKeyHint || "<API_KEY_FROM_DASHBOARD>",
              omnirouteManaged: true,
              models: selectedModel ? [{ id: selectedModel, name: selectedModel }] : [],
            },
          },
        },
        null,
        2
      ),
    },
  ];
}

/**
 * Runtime/config state from `GET /pi-settings` plus the backups list. The model
 * and endpoint fields start from the live config once, then stay user-owned.
 */
function usePiStatus(isExpanded: boolean, baseUrl: string) {
  const [piStatus, setPiStatus] = useState<PiStatus | null>(null);
  const [checkingPi, setCheckingPi] = useState(false);
  const [backups, setBackups] = useState<PiBackup[]>([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [endpointUrl, setEndpointUrl] = useState(baseUrl || DEFAULT_DISPLAY_BASE_URL);
  const hasInitializedModel = useRef(false);
  const hasInitializedEndpoint = useRef(false);

  const fetchBackups = useCallback(async () => {
    try {
      const res = await fetch(`${PI_BACKUPS_URL}?tool=pi`);
      if (res.ok) {
        const data = await res.json();
        setBackups(data.backups || []);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const checkPiStatus = useCallback(async () => {
    setCheckingPi(true);
    try {
      const res = await fetch(PI_SETTINGS_URL);
      const data = await res.json();
      setPiStatus(data);
      // Sync the local model field with whatever is already configured so the
      // card opens showing the live value instead of a blank input.
      if (data.model && !hasInitializedModel.current) {
        setSelectedModel(data.model);
        hasInitializedModel.current = true;
      }
      if (data.baseUrl && !hasInitializedEndpoint.current) {
        setEndpointUrl(data.baseUrl);
        hasInitializedEndpoint.current = true;
      }
    } catch (error) {
      setPiStatus({ error: error instanceof Error ? error.message : String(error) });
    } finally {
      setCheckingPi(false);
    }
  }, []);

  useEffect(() => {
    if (!(isExpanded && !piStatus)) return;
    // Async continuation so every setState happens after an await
    // (react-hooks/set-state-in-effect: no synchronous setState in effects).
    void (async () => {
      await Promise.all([checkPiStatus(), fetchBackups()]);
    })();
  }, [isExpanded, piStatus, checkPiStatus, fetchBackups]);

  const refresh = useCallback(async () => {
    await checkPiStatus();
    await fetchBackups();
  }, [checkPiStatus, fetchBackups]);

  const editEndpoint = (value: string) => {
    hasInitializedEndpoint.current = true;
    setEndpointUrl(value);
  };
  const clearModel = () => {
    setSelectedModel("");
    hasInitializedModel.current = false;
  };

  return {
    piStatus,
    checkingPi,
    backups,
    refresh,
    selectedModel,
    setSelectedModel,
    endpointUrl,
    editEndpoint,
    clearModel,
  };
}

/** Apply / reset / restore-backup actions and the message they leave on the card. */
function usePiActions(t: Translate, refresh: () => Promise<void>, clearModel: () => void) {
  const [applying, setApplying] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [restoringBackup, setRestoringBackup] = useState<string | null>(null);
  const [message, setMessage] = useState<PiMessage | null>(null);

  const settle = async (outcome: Outcome, onSuccess = () => {}) => {
    setMessage(outcome.message);
    if (!outcome.ok) return;
    onSuccess();
    await refresh();
  };

  const handleApply = async (body: {
    baseUrl: string;
    apiKey: string | null;
    keyId: string | null;
    model: string;
  }) => {
    setApplying(true);
    setMessage(null);
    try {
      const outcome = await sendPiRequest(
        () =>
          fetch(PI_SETTINGS_URL, {
            method: "POST",
            headers: JSON_HEADERS,
            body: JSON.stringify(body),
          }),
        { successText: (data) => data.message || t("applied"), failureText: t("failed") }
      );
      await settle(outcome);
    } finally {
      setApplying(false);
    }
  };

  const handleReset = async () => {
    setRestoring(true);
    setMessage(null);
    try {
      const outcome = await sendPiRequest(() => fetch(PI_SETTINGS_URL, { method: "DELETE" }), {
        successText: (data) => data.message || t("resetDone"),
        failureText: t("failed"),
      });
      await settle(outcome, clearModel);
    } finally {
      setRestoring(false);
    }
  };

  const handleRestoreBackup = async (backupId: string) => {
    setRestoringBackup(backupId);
    try {
      const outcome = await sendPiRequest(
        () =>
          fetch(PI_BACKUPS_URL, {
            method: "POST",
            headers: JSON_HEADERS,
            body: JSON.stringify({ tool: "pi", backupId }),
          }),
        {
          successText: () => t("backupRestoredReloading"),
          failureText: t("failedRestoreBackup"),
          readSuccessBody: false,
        }
      );
      await settle(outcome);
    } finally {
      setRestoringBackup(null);
    }
  };

  return {
    applying,
    restoring,
    restoringBackup,
    message,
    handleApply,
    handleReset,
    handleRestoreBackup,
  };
}

function PiCardHeader({
  tool,
  t,
  isExpanded,
  onToggle,
  statusBadge,
}: Translated &
  Required<Pick<PiToolCardProps, "tool" | "isExpanded" | "onToggle">> & {
    statusBadge: Pick<PiToolCardProps, "batchStatus" | "lastConfiguredAt"> & {
      effectiveConfigStatus: string | null;
    };
  }) {
  return (
    <div className="flex items-center justify-between hover:cursor-pointer" onClick={onToggle}>
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-lg flex items-center justify-center shrink-0">
          {tool.image ? (
            <Image
              src={tool.image}
              alt={tool.name}
              width={32}
              height={32}
              className="size-8 object-contain rounded-lg"
              sizes="32px"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <span className="inline-flex" style={{ color: tool.color }}>
              <Icon name="terminal" size={20} />
            </span>
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="ci-heading" data-size="sm">
              {tool.name}
            </h3>
            <CliStatusBadge {...statusBadge} />
          </div>
          <p className="text-xs text-text-muted truncate">{t("toolDescriptions.pi")}</p>
        </div>
      </div>
      <Icon
        name="expand_more"
        size={20}
        className={`text-text-muted transition-transform ${isExpanded ? "rotate-180" : ""}`}
      />
    </div>
  );
}

function runtimeHeadline(t: Translate, piStatus: PiStatus, cliReady: boolean) {
  if (cliReady) return t("cliDetectedReady", { tool: "Pi" });
  return piStatus.installed
    ? t("cliNotRunnable", { tool: "Pi" })
    : t("cliNotDetected", { tool: "Pi" });
}

function PiRuntimeStatus({
  t,
  piStatus,
  cliReady,
}: Translated & { piStatus: PiStatus; cliReady: boolean }) {
  return (
    <CardSection className="flex items-start gap-3">
      <Icon
        name={cliReady ? "check_circle" : "warning"}
        size={18}
        className={cliReady ? "text-success" : "text-warning"}
      />
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">{runtimeHeadline(t, piStatus, cliReady)}</p>
        {piStatus.commandPath && (
          <p className="text-xs text-text-muted">
            {t("binary")}: <InlineCode>{piStatus.commandPath}</InlineCode>
          </p>
        )}
        {piStatus.modelsPath && (
          <p className="text-xs text-text-muted">
            {t("configPath")}: <InlineCode>{piStatus.modelsPath}</InlineCode>
          </p>
        )}
      </div>
    </CardSection>
  );
}

function PiInstallHint({ t }: Translated) {
  return (
    <CardSection>
      <p className="text-sm font-medium mb-1">{t("piInstallTitle")}</p>
      <p className="text-xs text-text-muted mb-2">{t("piInstallInstructions")}</p>
      <CodePreview showHeader={false} variant="surface" code={t("piInstallCommand")} />
      <a
        className="mt-2 inline-block text-xs text-primary hover:underline"
        href="https://github.com/earendil-works/pi"
        target="_blank"
        rel="noreferrer"
      >
        {t("openToolDocs")}
      </a>
    </CardSection>
  );
}

/** Corrupt / foreign models.json — do not let this read as "empty". */
function PiConfigErrorNotice({ t, configError }: Translated & { configError: string }) {
  return (
    <Notice variant="critical" icon="error" title={t("piConfigInvalidTitle")}>
      {configError}
    </Notice>
  );
}

function PiConfiguredNotice({ t, piStatus }: Translated & { piStatus: PiStatus }) {
  return (
    <Notice variant="success" icon="check_circle" title={t("piOmnirouteConfigured")}>
      <p>
        {t("provider")}: <strong>{piStatus.baseUrl || "—"}</strong>
      </p>
      <p>
        {t("model")}: <strong>{piStatus.model || "—"}</strong>
      </p>
      {piStatus.omniRouteUnowned && <p className="text-xs text-warning">{t("piUnownedNote")}</p>}
    </Notice>
  );
}

function PiEndpointField({ t, endpointUrl, onChange }: TextField & { endpointUrl: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-text-muted" htmlFor="pi-omniroute-endpoint">
        {t("piEndpoint")}
      </label>
      <Input
        id="pi-omniroute-endpoint"
        type="url"
        value={endpointUrl}
        onChange={(event) => onChange(event.target.value)}
        placeholder={DEFAULT_DISPLAY_BASE_URL}
        autoComplete="url"
      />
      <p className="text-xs text-text-muted">{t("piEndpointHelp")}</p>
    </div>
  );
}

function PiModelField({
  t,
  selectedModel,
  onChange,
  onPick,
  onManual,
  hasActiveProviders,
}: TextField & {
  selectedModel: string;
  onPick: () => void;
  onManual: () => void;
  hasActiveProviders: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-text-muted">{t("model")}</label>
      <div className="flex items-center gap-2">
        <Input
          type="text"
          value={selectedModel}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t("providerModelPlaceholder")}
          className="flex-1"
        />
        <Button variant="outline" size="sm" onClick={onPick} disabled={!hasActiveProviders}>
          {t("select")}
        </Button>
        <Button variant="ghost" size="sm" icon="edit" onClick={onManual}>
          {t("manualConfig")}
        </Button>
      </div>
      <p className="text-xs text-text-muted">{t("piModelHelp")}</p>
    </div>
  );
}

function PiApiKeyField({
  t,
  apiKeys,
  effectiveApiKeyId,
  onChange,
  cloudEnabled,
}: TextField & Pick<PiToolCardProps, "apiKeys" | "cloudEnabled"> & { effectiveApiKeyId: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-text-muted">{t("apiKey")}</label>
      {apiKeys && apiKeys.length > 0 ? (
        <Select value={effectiveApiKeyId} onChange={(e) => onChange(e.target.value)}>
          {apiKeys.map((key) => (
            <option key={key.id} value={key.id}>
              {key.key}
            </option>
          ))}
        </Select>
      ) : (
        <p className="text-sm text-text-muted">
          {cloudEnabled ? t("noApiKeysAvailable") : t("usingDefaultOmniroute")}
        </p>
      )}
    </div>
  );
}

function PiActionButtons({
  t,
  configured,
  canReset,
  selectedModel,
  actions,
  onApply,
}: Translated & {
  configured: boolean;
  canReset: boolean;
  selectedModel: string;
  actions: PiCard["actions"];
  onApply: PiCard["apply"];
}) {
  return (
    <div className="flex items-center gap-2 pt-2">
      <Button
        variant="primary"
        size="sm"
        icon="save"
        onClick={onApply}
        disabled={!selectedModel}
        loading={actions.applying}
      >
        {configured ? t("updateConfig") : t("applyConfig")}
      </Button>
      {canReset && (
        <Button
          variant="outline"
          size="sm"
          icon="restart_alt"
          onClick={actions.handleReset}
          loading={actions.restoring}
        >
          {t("reset")}
        </Button>
      )}
    </div>
  );
}

function PiMessageBanner({ message }: { message: PiMessage }) {
  const success = message.type === "success";
  return (
    <Notice variant={success ? "success" : "critical"} icon={success ? "check_circle" : "error"}>
      <span className={message.containerEphemeralTarget ? "whitespace-pre-line" : ""}>
        {message.text}
      </span>
    </Notice>
  );
}

/** Copy-paste fallback for remote/headless installs. */
function PiManualPreview({ t }: Translated) {
  return (
    <CardSection>
      <p className="text-xs font-medium text-text-muted mb-2">{t("piManualConfigTitle")}</p>
      <pre className="text-xs font-mono overflow-x-auto whitespace-pre text-text-main">
        {t("piManualConfigSample")}
      </pre>
      <p className="text-xs text-text-muted mt-2">{t("piManualConfigHint")}</p>
      <p className="text-xs text-text-muted mt-2">{t("piManualMergeHint")}</p>
    </CardSection>
  );
}

function PiBackupRow({
  t,
  backup,
  restoringBackup,
  onRestore,
}: RestoreProps & { backup: PiBackup }) {
  return (
    <div className="flex items-center justify-between gap-2 p-2 rounded bg-bg-subtle/50 text-xs">
      <div className="flex flex-col">
        <span className="font-medium">{backup.originalFile}</span>
        <span className="text-text-muted">{new Date(backup.createdAt).toLocaleString()}</span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onRestore(backup.id)}
        loading={restoringBackup === backup.id}
      >
        {t("restore")}
      </Button>
    </div>
  );
}

function PiBackupsSection({
  t,
  backups,
  restoringBackup,
  onRestore,
  showBackups,
  setShowBackups,
}: RestoreProps & { backups: PiBackup[]; showBackups: boolean; setShowBackups: Toggle }) {
  return (
    <div className="border-t border-border pt-3 mt-1">
      <Button variant="ghost" size="sm" tone="muted" onClick={() => setShowBackups(!showBackups)}>
        <Icon
          name="chevron_right"
          size={16}
          className={`transition-transform ${showBackups ? "rotate-90" : ""}`}
        />
        <Icon name="backup" size={16} />
        {t("backups")} {backups.length > 0 && `(${backups.length})`}
      </Button>
      {showBackups && backups.length > 0 && (
        <div className="mt-2 flex flex-col gap-1.5 pl-6">
          {backups.map((b) => (
            <PiBackupRow
              key={b.id}
              t={t}
              backup={b}
              restoringBackup={restoringBackup}
              onRestore={onRestore}
            />
          ))}
        </div>
      )}
      {showBackups && backups.length === 0 && (
        <p className="mt-2 pl-6 text-xs text-text-muted">{t("noBackupsAvailable")}</p>
      )}
    </div>
  );
}

/** Configuration form shown once pi runs and its models.json is readable. */
function PiConfigureSection({ card }: { card: PiCard }) {
  const { t, status, actions, configStatus } = card;
  return (
    <>
      {configStatus === "configured" && status.piStatus && (
        <PiConfiguredNotice t={t} piStatus={status.piStatus} />
      )}
      <PiEndpointField t={t} endpointUrl={status.endpointUrl} onChange={status.editEndpoint} />
      <PiModelField
        t={t}
        selectedModel={status.selectedModel}
        onChange={status.setSelectedModel}
        onPick={card.openModelModal}
        onManual={card.openManualConfig}
        hasActiveProviders={card.hasActiveProviders}
      />
      <PiApiKeyField
        t={t}
        apiKeys={card.apiKeys}
        effectiveApiKeyId={card.effectiveApiKeyId}
        onChange={card.setSelectedApiKeyId}
        cloudEnabled={card.cloudEnabled}
      />
      <PiActionButtons
        t={t}
        configured={configStatus === "configured"}
        canReset={card.canReset}
        selectedModel={status.selectedModel}
        actions={actions}
        onApply={card.apply}
      />
      {actions.message && <PiMessageBanner message={actions.message} />}
      <PiManualPreview t={t} />
      <PiBackupsSection
        t={t}
        backups={status.backups}
        restoringBackup={actions.restoringBackup}
        onRestore={actions.handleRestoreBackup}
        showBackups={card.showBackups}
        setShowBackups={card.setShowBackups}
      />
    </>
  );
}

function PiExpandedBody({ card }: { card: PiCard }) {
  const { t, status, cliReady } = card;
  const { piStatus, checkingPi } = status;
  // models.json the user (or another tool) hand-edited into something Pi
  // cannot load. Show the reason instead of pretending it is merely empty.
  const configError = piStatus?.configError;
  return (
    <div className="mt-6 pt-6 border-t border-border">
      {checkingPi && (
        <div role="status" className="flex items-center gap-2 text-text-muted text-sm">
          <Spinner decorative size="sm" />
          <span>{t("checkingCli", { tool: "Pi" })}</span>
        </div>
      )}
      {piStatus && !checkingPi && (
        <div className="flex flex-col gap-4">
          <PiRuntimeStatus t={t} piStatus={piStatus} cliReady={cliReady} />
          {!cliReady && <PiInstallHint t={t} />}
          {configError && <PiConfigErrorNotice t={t} configError={configError} />}
          {cliReady && !configError && <PiConfigureSection card={card} />}
        </div>
      )}
    </div>
  );
}

/** (#523) The key *id*, not the masked string: the backend resolves the real secret from the DB. */
function resolveApiKeyId(selectedApiKeyId: string, apiKeys: PiToolCardProps["apiKeys"]) {
  return selectedApiKeyId || (apiKeys?.length > 0 ? apiKeys[0].id : "");
}

/** Config status, reset ownership and the effective key / endpoint the card acts on. */
function derivePiCardState({
  piStatus,
  batchStatus,
  selectedApiKeyId,
  apiKeys,
  endpointUrl,
  baseUrl,
}: Pick<PiToolCardProps, "baseUrl" | "apiKeys" | "batchStatus"> & {
  piStatus: PiStatus | null;
  selectedApiKeyId: string;
  endpointUrl: string;
}) {
  const cliReady = !!(piStatus?.installed && piStatus?.runnable);
  let configStatus: "configured" | "not_configured" | null = null;
  if (cliReady) configStatus = piStatus.hasOmniRoute ? "configured" : "not_configured";
  return {
    cliReady,
    configStatus,
    effectiveConfigStatus: configStatus || batchStatus?.configStatus || null,
    // Only offer Reset for an entry OmniRoute owns; a hand-edited provider that
    // merely points at this instance is not ours to delete.
    canReset: configStatus === "configured" && piStatus?.omniRouteOwned !== false,
    effectiveApiKeyId: resolveApiKeyId(selectedApiKeyId, apiKeys),
    effectiveBaseUrl: endpointUrl || baseUrl || DEFAULT_DISPLAY_BASE_URL,
  };
}

function PiModals({
  card,
  activeProviders,
  modalOpen,
  setModalOpen,
  showManual,
  setShowManual,
}: Pick<PiToolCardProps, "activeProviders"> & {
  card: PiCard;
  modalOpen: boolean;
  setModalOpen: Toggle;
  showManual: boolean;
  setShowManual: Toggle;
}) {
  const { t, status, apiKeys, effectiveApiKeyId } = card;
  const handleSelectModel = (model: unknown) => {
    if (
      !model ||
      typeof model !== "object" ||
      !("value" in model) ||
      typeof model.value !== "string"
    )
      return;
    status.setSelectedModel(model.value);
    setModalOpen(false);
  };
  return (
    <>
      <ModelSelectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelect={handleSelectModel}
        selectedModel={status.selectedModel}
        activeProviders={activeProviders}
        title={t("selectModelForTool", { tool: "Pi" })}
      />
      {showManual && (
        <ManualConfigModal
          isOpen={showManual}
          onClose={() => setShowManual(false)}
          title={t("piManualConfiguration")}
          configs={buildPiManualConfigs({
            modelsPath: status.piStatus?.modelsPath,
            baseUrl: card.effectiveBaseUrl,
            apiKeyHint: apiKeys?.find((k) => k.id === effectiveApiKeyId)?.key,
            selectedModel: status.selectedModel,
          })}
        />
      )}
    </>
  );
}

/**
 * Pi Coding Agent integration card.
 *
 * Pi loads custom providers from `~/.pi/agent/models.json` (relocatable with
 * `PI_CODING_AGENT_DIR`). OmniRoute registers itself as an `openai-completions`
 * provider named `omniroute` with an explicit model list — Pi never auto-lists
 * models for custom endpoints.
 */
export default function PiToolCard({
  tool,
  isExpanded = false,
  onToggle = () => {},
  baseUrl,
  hasActiveProviders,
  apiKeys,
  activeProviders,
  cloudEnabled,
  batchStatus,
  lastConfiguredAt,
}: PiToolCardProps) {
  const t = useTranslations("cliTools");
  const status = usePiStatus(isExpanded, baseUrl);
  const actions = usePiActions(t, status.refresh, status.clearModel);
  const [selectedApiKeyId, setSelectedApiKeyId] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [showManualConfigModal, setShowManualConfigModal] = useState(false);
  const [showBackups, setShowBackups] = useState(false);
  const derived = derivePiCardState({
    piStatus: status.piStatus,
    batchStatus,
    selectedApiKeyId,
    apiKeys,
    endpointUrl: status.endpointUrl,
    baseUrl,
  });

  const card = {
    ...derived,
    t,
    status,
    actions,
    hasActiveProviders,
    apiKeys,
    cloudEnabled,
    setSelectedApiKeyId,
    showBackups,
    setShowBackups,
    openModelModal: () => setModalOpen(true),
    openManualConfig: () => setShowManualConfigModal(true),
    apply: () =>
      actions.handleApply({
        baseUrl: ensurePiV1BaseUrl(derived.effectiveBaseUrl),
        apiKey: !cloudEnabled ? "sk_omniroute" : null,
        keyId: derived.effectiveApiKeyId?.trim() || null,
        model: status.selectedModel,
      }),
  };

  return (
    <Card padding="sm" className="overflow-hidden">
      <PiCardHeader
        tool={tool}
        t={t}
        isExpanded={isExpanded}
        onToggle={onToggle}
        statusBadge={{
          effectiveConfigStatus: derived.effectiveConfigStatus,
          batchStatus,
          lastConfiguredAt,
        }}
      />
      {isExpanded && <PiExpandedBody card={card} />}
      <PiModals
        card={card}
        activeProviders={activeProviders}
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        showManual={showManualConfigModal}
        setShowManual={setShowManualConfigModal}
      />
    </Card>
  );
}
