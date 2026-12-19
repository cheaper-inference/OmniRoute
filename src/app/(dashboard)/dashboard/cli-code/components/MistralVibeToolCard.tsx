"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { Button, Card, ManualConfigModal, ModelSelectModal } from "@/shared/components";
import { CardSection } from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import Input from "@/shared/components/Input";
import { Spinner } from "@/shared/components/Loading";
import Notice from "@/shared/components/Notice";
import ProviderIcon from "@/shared/components/ProviderIcon";
import Select from "@/shared/components/Select";
import type { ToolBatchStatus } from "@/shared/types/cliBatchStatus";
import { cn } from "@/shared/utils/cn";
import CliStatusBadge from "./CliStatusBadge";
import { CARD_TOGGLE_CLASS, cardToggleProps } from "./cardToggle";

const SETTINGS_ENDPOINT = "/api/cli-tools/vibe-settings";
const PRESETS_KEY = "omniroute.mistralVibeEndpointPresets";
const CUSTOM_ENDPOINT = "__custom__";

type Message = { type: "success" | "error"; text: string } | null;
type ModelOption = { value: string; label?: string };
type ApiKeyOption = { id: string; name?: string; key?: string };
type EndpointOption = { id: string; label: string; url: string };
type SavedEndpoint = { name: string; baseUrl: string };
type Backup = { id: string; createdAt: string };

type VibeStatus = {
  installed?: boolean;
  runnable?: boolean;
  hasOmniRoute?: boolean;
  apiKeyConfigured?: boolean;
  configPath?: string;
  envPath?: string;
  config?: {
    activeModel?: string | null;
    provider?: {
      name?: string;
      api_base?: string | null;
      api_key_env_var?: string | null;
    } | null;
    model?: {
      name?: string;
      provider?: string;
      alias?: string | null;
    } | null;
  };
  error?: { message?: string } | string;
};

interface MistralVibeToolCardProps {
  tool: { name: string; description?: string };
  isExpanded?: boolean;
  onToggle?: () => void;
  apiKeys?: ApiKeyOption[];
  activeProviders?: Array<{
    provider: string;
    id?: string | number;
    providerSpecificData?: unknown;
  }>;
  hasActiveProviders?: boolean;
  availableModels?: ModelOption[];
  batchStatus?: ToolBatchStatus | null;
  lastConfiguredAt?: string | null;
}

const errorText = (body: unknown, fallback: string): string => {
  if (!body || typeof body !== "object") return fallback;
  const error = (body as { error?: unknown }).error;
  if (typeof error === "string") return error;
  if (
    error &&
    typeof error === "object" &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }
  return fallback;
};

const ensureV1 = (value: string): string => {
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return `${trimmed.replace(/(?:\/v1)+$/, "")}/v1`;
};

const readPresets = (): SavedEndpoint[] => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(PRESETS_KEY) ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is SavedEndpoint =>
      Boolean(
        item &&
        typeof item === "object" &&
        typeof item.name === "string" &&
        typeof item.baseUrl === "string"
      )
    );
  } catch {
    return [];
  }
};

const getTunnelUrl = (body: unknown): string => {
  if (!body || typeof body !== "object") return "";
  const record = body as Record<string, unknown>;
  for (const key of ["apiUrl", "publicUrl", "tunnelUrl"]) {
    if (typeof record[key] === "string" && record[key]) return ensureV1(record[key]);
  }
  return "";
};

const buildManualToml = (baseUrl: string, model: string): string => {
  const selectedModel = model || "provider/model-id";
  const resolvedBaseUrl = baseUrl || "http://127.0.0.1:<API_PORT>/v1";
  return [
    'active_model = "omniroute"',
    "",
    "[[providers]]",
    'name = "omniroute"',
    `api_base = "${resolvedBaseUrl}"`,
    'api_key_env_var = "OMNIROUTE_API_KEY"',
    'api_style = "openai"',
    'backend = "generic"',
    "emits_finish_reason = true",
    "",
    "[[models]]",
    `name = "${selectedModel}"`,
    'provider = "omniroute"',
    'alias = "omniroute"',
    "",
  ].join("\n");
};

const ROW_CLASS = "flex items-center gap-2";
const LABEL_CLASS = "w-32 shrink-0 text-right text-sm font-semibold text-text-main";

function resolveConfigStatus(
  status: VibeStatus | null,
  cliReady: boolean,
  configured: boolean,
  batchStatus: ToolBatchStatus | null
) {
  if (!status) return batchStatus?.config.status ?? null;
  if (!cliReady) return "not_installed";
  return configured ? "configured" : "not_configured";
}

function parseEndpointOptions(bodies: unknown[]): EndpointOption[] {
  const settings = (bodies[0] ?? {}) as Record<string, unknown>;
  const next: EndpointOption[] = [];
  if (typeof settings.apiPort === "number") {
    next.push({ id: "local", label: "Local", url: `http://127.0.0.1:${settings.apiPort}/v1` });
  }
  if (typeof settings.cloudUrl === "string" && typeof settings.machineId === "string") {
    next.push({
      id: "cloud",
      label: "Cloud",
      url: ensureV1(`${settings.cloudUrl.replace(/\/+$/, "")}/${settings.machineId}`),
    });
  }
  ["cloudflared", "tailscale", "ngrok"].forEach((name, index) => {
    const url = getTunnelUrl(bodies[index + 1]);
    if (url) next.push({ id: name, label: name, url });
  });
  readPresets().forEach((preset, index) => {
    next.push({ id: `saved-${index}`, label: preset.name, url: ensureV1(preset.baseUrl) });
  });
  next.push({ id: CUSTOM_ENDPOINT, label: "Custom", url: "" });
  return next;
}

/**
 * The endpoint the saved config points at: the listed option with that URL, or
 * Custom when none has it. Empty when the CLI is not configured for OmniRoute.
 */
function findSavedEndpoint(endpoints: EndpointOption[], savedBaseUrl: string): string {
  if (!savedBaseUrl) return "";
  const listed = endpoints.find(
    (endpoint) => endpoint.id !== CUSTOM_ENDPOINT && endpoint.url === savedBaseUrl
  );
  return listed?.id ?? CUSTOM_ENDPOINT;
}

function useMistralVibeEndpoints(savedApiBase: string) {
  const [endpoints, setEndpoints] = useState<EndpointOption[]>([]);
  // Only what the operator picked or typed. Until then the card shows the saved
  // endpoint, so applying another model does not move the CLI to the first option.
  const [pickedEndpoint, setSelectedEndpoint] = useState("");
  const [typedEndpoint, setCustomEndpoint] = useState<string | null>(null);
  const savedBaseUrl = ensureV1(savedApiBase);
  const savedEndpoint = findSavedEndpoint(endpoints, savedBaseUrl);
  const selectedEndpoint = pickedEndpoint || savedEndpoint || endpoints[0]?.id || CUSTOM_ENDPOINT;
  const customEndpoint = typedEndpoint ?? (savedEndpoint === CUSTOM_ENDPOINT ? savedBaseUrl : "");

  const refreshEndpoints = useCallback(async () => {
    const requests = [
      fetch("/api/settings"),
      fetch("/api/tunnels/cloudflared"),
      fetch("/api/tunnels/tailscale"),
      fetch("/api/tunnels/ngrok"),
    ];
    const results = await Promise.allSettled(requests);
    const bodies = await Promise.all(
      results.map(async (r) => (r.status === "fulfilled" && r.value.ok ? r.value.json() : null))
    );
    setEndpoints(parseEndpointOptions(bodies));
  }, []);

  const baseUrl = useMemo(() => {
    if (selectedEndpoint === CUSTOM_ENDPOINT) return ensureV1(customEndpoint);
    return endpoints.find((endpoint) => endpoint.id === selectedEndpoint)?.url ?? "";
  }, [customEndpoint, endpoints, selectedEndpoint]);

  return {
    endpoints,
    selectedEndpoint,
    setSelectedEndpoint,
    customEndpoint,
    setCustomEndpoint,
    baseUrl,
    refreshEndpoints,
  };
}

async function runVibeSettingsMutation(options: {
  request: () => Promise<Response>;
  fallbackErr: string;
  successMsg: string;
  setBusy: (busy: boolean) => void;
  setMessage: (msg: Message) => void;
  refreshAll: () => Promise<void>;
}) {
  options.setBusy(true);
  options.setMessage(null);
  try {
    const response = await options.request();
    const body: unknown = await response.json();
    if (!response.ok) throw new Error(errorText(body, options.fallbackErr));
    options.setMessage({ type: "success", text: options.successMsg });
    await options.refreshAll();
  } catch (error) {
    options.setMessage({
      type: "error",
      text: error instanceof Error ? error.message : String(error),
    });
  } finally {
    options.setBusy(false);
  }
}

function useMistralVibeStatusAndBackups() {
  const [status, setStatus] = useState<VibeStatus | null>(null);
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState<Message>(null);
  const [model, setModel] = useState("");
  const [backups, setBackups] = useState<Backup[]>([]);

  const refreshStatus = useCallback(async () => {
    setChecking(true);
    try {
      const response = await fetch(SETTINGS_ENDPOINT);
      const body = (await response.json()) as VibeStatus;
      if (!response.ok) throw new Error(errorText(body, "Failed to read Mistral Vibe settings"));
      setStatus(body);
      setModel(body.config?.model?.name ?? "");
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setChecking(false);
    }
  }, []);

  const refreshBackups = useCallback(async () => {
    try {
      const response = await fetch("/api/cli-tools/backups?tool=mistral-vibe");
      const body = (await response.json()) as { backups?: Backup[] };
      if (response.ok) setBackups(body.backups ?? []);
    } catch {
      setBackups([]);
    }
  }, []);

  return {
    status,
    checking,
    message,
    setMessage,
    model,
    setModel,
    backups,
    refreshStatus,
    refreshBackups,
  };
}

function useMistralVibeCardState(isExpanded: boolean, apiKeys: ApiKeyOption[]) {
  const t = useTranslations("cliTools");
  const [applying, setApplying] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [selectedKeyId, setSelectedKeyId] = useState("");
  const [restoringBackup, setRestoringBackup] = useState<string | null>(null);
  const sb = useMistralVibeStatusAndBackups();
  const ep = useMistralVibeEndpoints(sb.status?.config?.provider?.api_base ?? "");
  const effectiveKeyId = selectedKeyId || apiKeys[0]?.id || "";

  const { refreshEndpoints } = ep;
  const { refreshStatus, refreshBackups } = sb;

  useEffect(() => {
    if (!isExpanded) return;
    void Promise.all([refreshStatus(), refreshEndpoints(), refreshBackups()]);
  }, [isExpanded, refreshEndpoints, refreshBackups, refreshStatus]);

  const refreshAll = async () => {
    await Promise.all([sb.refreshStatus(), sb.refreshBackups()]);
  };

  return {
    ...ep,
    ...sb,
    applying,
    resetting,
    effectiveKeyId,
    setSelectedKeyId,
    restoringBackup,
    apply: () =>
      runVibeSettingsMutation({
        request: () =>
          fetch(SETTINGS_ENDPOINT, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              baseUrl: ep.baseUrl,
              keyId: effectiveKeyId || null,
              model: sb.model,
            }),
          }),
        fallbackErr: "Failed to apply settings",
        successMsg: t("settingsApplied"),
        setBusy: setApplying,
        setMessage: sb.setMessage,
        refreshAll,
      }),
    reset: () =>
      runVibeSettingsMutation({
        request: () => fetch(SETTINGS_ENDPOINT, { method: "DELETE" }),
        fallbackErr: "Failed to reset settings",
        successMsg: t("settingsReset"),
        setBusy: setResetting,
        setMessage: sb.setMessage,
        refreshAll,
      }),
    restoreBackup: (backupId: string) =>
      runVibeSettingsMutation({
        request: () =>
          fetch("/api/cli-tools/backups", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ tool: "mistral-vibe", backupId }),
          }),
        fallbackErr: "Failed to restore backup",
        successMsg: t("backupRestored"),
        setBusy: (busy) => setRestoringBackup(busy ? backupId : null),
        setMessage: sb.setMessage,
        refreshAll,
      }),
  };
}

function MistralVibeBackupsSection({
  backups,
  restoringBackup,
  onRestore,
}: {
  backups: Backup[];
  restoringBackup: string | null;
  onRestore: (id: string) => void;
}) {
  const t = useTranslations("cliTools");
  return (
    <CardSection className="mt-2">
      <h4 className="ci-heading mb-2 flex items-center gap-1 text-text-main" data-size="xs">
        <Icon name="history" size={14} />
        {t("configBackups")}
      </h4>
      {backups.length === 0 ? (
        <p className="text-xs text-text-muted">{t("noBackupsYet")}</p>
      ) : (
        <div className="space-y-1.5">
          {backups.map((backup) => (
            <div
              key={backup.id}
              className="flex items-center gap-2 rounded bg-bg-subtle px-2 py-1.5 text-xs"
            >
              <Icon name="description" size={14} className="text-text-muted" />
              <span className="flex-1 truncate font-mono" title={backup.id}>
                {backup.id}
              </span>
              <span className="whitespace-nowrap text-text-muted">
                {new Date(backup.createdAt).toLocaleString()}
              </span>
              <Button
                variant="secondary"
                size="2xs"
                disabled={restoringBackup === backup.id}
                onClick={() => onRestore(backup.id)}
              >
                {restoringBackup === backup.id ? "..." : t("restore")}
              </Button>
            </div>
          ))}
        </div>
      )}
    </CardSection>
  );
}

function MistralVibeEndpointRows({
  status,
  endpoints,
  selectedEndpoint,
  customEndpoint,
  onSelectEndpoint,
  onCustomEndpointChange,
}: {
  status: VibeStatus | null;
  endpoints: EndpointOption[];
  selectedEndpoint: string;
  customEndpoint: string;
  onSelectEndpoint: (value: string) => void;
  onCustomEndpointChange: (value: string) => void;
}) {
  const t = useTranslations("cliTools");
  return (
    <>
      {status?.config?.provider?.api_base && (
        <div className={ROW_CLASS}>
          <span className={LABEL_CLASS}>{t("current")}</span>
          <Icon name="arrow_forward" size={14} className="text-text-muted" />
          <span className="min-w-0 flex-1 truncate px-2 py-1.5 text-xs text-text-muted">
            {status.config.provider.api_base}
          </span>
        </div>
      )}

      <div className={ROW_CLASS}>
        <span className={LABEL_CLASS} id="mistral-vibe-endpoint-label">
          {t("baseUrl")}
        </span>
        <Icon name="arrow_forward" size={14} className="text-text-muted" />
        <Select
          id="mistral-vibe-endpoint"
          aria-labelledby="mistral-vibe-endpoint-label"
          className="min-w-0 w-auto flex-1"
          nativeSize="xs"
          value={selectedEndpoint}
          onChange={(event) => onSelectEndpoint(event.target.value)}
        >
          {endpoints.map((endpoint) => (
            <option key={endpoint.id} value={endpoint.id}>
              {endpoint.label}: {endpoint.url || "Enter a URL"}
            </option>
          ))}
        </Select>
      </div>
      {selectedEndpoint === CUSTOM_ENDPOINT && (
        <div className={ROW_CLASS}>
          <span className={LABEL_CLASS}>{t("customUrl")}</span>
          <Icon name="arrow_forward" size={14} className="text-text-muted" />
          <Input
            aria-label={t("customEndpointAria")}
            className="min-w-0 w-auto flex-1"
            size="xs"
            type="url"
            value={customEndpoint}
            onChange={(event) => onCustomEndpointChange(event.target.value)}
            placeholder="https://gateway.example/v1"
          />
        </div>
      )}
    </>
  );
}

function MistralVibeModelAndKeyRows({
  apiKeys,
  effectiveKeyId,
  onSelectKey,
  model,
  onModelChange,
  hasActiveProviders,
  availableModels,
  onOpenModelSelect,
}: {
  apiKeys: ApiKeyOption[];
  effectiveKeyId: string;
  onSelectKey: (value: string) => void;
  model: string;
  onModelChange: (value: string) => void;
  hasActiveProviders: boolean;
  availableModels: ModelOption[];
  onOpenModelSelect: () => void;
}) {
  const t = useTranslations("cliTools");
  return (
    <>
      <div className={ROW_CLASS}>
        <span className={LABEL_CLASS} id="mistral-vibe-api-key-label">
          {t("apiKey")}
        </span>
        <Icon name="arrow_forward" size={14} className="text-text-muted" />
        <Select
          id="mistral-vibe-api-key"
          aria-labelledby="mistral-vibe-api-key-label"
          className="min-w-0 w-auto flex-1"
          nativeSize="xs"
          value={effectiveKeyId}
          onChange={(event) => onSelectKey(event.target.value)}
        >
          <option value="">{t("useDefaultKey")}</option>
          {apiKeys.map((key) => (
            <option key={key.id} value={key.id}>
              {key.key || key.name || key.id}
            </option>
          ))}
        </Select>
      </div>

      <div className={ROW_CLASS}>
        <span className={LABEL_CLASS}>{t("model")}</span>
        <Icon name="arrow_forward" size={14} className="text-text-muted" />
        <Button
          variant="outline"
          size="sm"
          disabled={!hasActiveProviders}
          onClick={onOpenModelSelect}
        >
          {t("selectModel")}
        </Button>
        <Input
          aria-label={t("mainModelAria")}
          className="min-w-0 w-auto flex-1"
          size="xs"
          value={model}
          onChange={(event) => onModelChange(event.target.value)}
          placeholder={availableModels[0]?.value || "provider/model-id"}
        />
        {model && (
          <Button
            variant="ghost"
            size="icon-sm"
            title={t("clear")}
            onClick={() => onModelChange("")}
            aria-label={t("clear")}
            className="text-text-muted hover:text-error"
          >
            <Icon name="close" size={14} />
          </Button>
        )}
      </div>
    </>
  );
}

function MistralVibeActionButtons({
  cliReady,
  configured,
  applying,
  resetting,
  canApply,
  backupCount,
  onApply,
  onReset,
  onShowManual,
  onToggleBackups,
}: {
  cliReady: boolean;
  configured: boolean;
  applying: boolean;
  resetting: boolean;
  canApply: boolean;
  backupCount: number;
  onApply: () => void;
  onReset: () => void;
  onShowManual: () => void;
  onToggleBackups: () => void;
}) {
  const t = useTranslations("cliTools");
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="primary"
        size="sm"
        loading={applying}
        disabled={!cliReady || !canApply}
        onClick={onApply}
      >
        <Icon name="save" size={14} className="mr-1" />
        {t("apply")}
      </Button>
      <Button
        variant="outline"
        size="sm"
        loading={resetting}
        disabled={!configured}
        onClick={onReset}
      >
        <Icon name="restore" size={14} className="mr-1" />
        {t("reset")}
      </Button>
      <Button variant="ghost" size="sm" onClick={onShowManual}>
        <Icon name="content_copy" size={14} className="mr-1" />
        {t("manualConfig")}
      </Button>
      <div className="flex-1" />
      <Button variant="ghost" size="sm" onClick={onToggleBackups}>
        <Icon name="history" size={14} className="mr-1" />
        {t("backups")}
        {backupCount > 0 && ` (${backupCount})`}
      </Button>
    </div>
  );
}

function MistralVibeCardHeader({
  tool,
  isExpanded,
  onToggle,
  effectiveConfigStatus,
  lastConfiguredAt,
}: {
  tool: { name: string; description?: string };
  isExpanded: boolean;
  onToggle: () => void;
  effectiveConfigStatus: string | null;
  lastConfiguredAt: string | null;
}) {
  return (
    <div
      className={cn("flex cursor-pointer items-center justify-between", CARD_TOGGLE_CLASS)}
      {...cardToggleProps(isExpanded, onToggle)}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center">
          <ProviderIcon providerId="mistral" size={32} type="color" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="ci-heading" data-size="sm">
              {tool.name}
            </h3>
            <CliStatusBadge
              effectiveConfigStatus={effectiveConfigStatus}
              batchStatus={null}
              lastConfiguredAt={lastConfiguredAt}
            />
          </div>
          <p className="truncate text-xs text-text-muted">{tool.description}</p>
        </div>
      </div>
      <Icon
        name="expand_more"
        size={20}
        className={cn("text-text-muted transition-transform", isExpanded && "rotate-180")}
      />
    </div>
  );
}

function MistralVibeStatusNotices({
  checking,
  status,
  cliReady,
}: {
  checking: boolean;
  status: VibeStatus | null;
  cliReady: boolean;
}) {
  const t = useTranslations("cliTools");
  if (checking) {
    return (
      <div role="status" className="flex items-center gap-2 text-text-muted">
        <Spinner decorative size="sm" />
        <span>{t("checkingCli", { tool: "Mistral Vibe" })}</span>
      </div>
    );
  }
  if (status && !cliReady) {
    return (
      <Notice
        variant="warning"
        icon="warning"
        title={
          status.installed
            ? t("cliNotRunnable", { tool: "Mistral Vibe" })
            : t("cliNotInstalled", { tool: "Mistral Vibe" })
        }
      >
        {t("mistralVibeInstallHint")}
      </Notice>
    );
  }
  return null;
}

/**
 * `config.toml` names OmniRoute but `.env` has no key for it. A restored backup
 * leaves the CLI like this, because a backup holds `config.toml` only.
 */
function MistralVibeMissingKeyNotice({ status }: { status: VibeStatus | null }) {
  const t = useTranslations("cliTools");
  if (!status?.hasOmniRoute || status.apiKeyConfigured !== false) return null;
  return (
    <Notice variant="warning" icon="warning">
      {t("mistralVibeApiKeyMissing", { envPath: status.envPath || "~/.vibe/.env" })}
    </Notice>
  );
}

function MistralVibeExpandedBody({
  state,
  cliReady,
  configured,
  apiKeys,
  hasActiveProviders,
  availableModels,
  showBackups,
  onOpenModelSelect,
  onShowManual,
  onToggleBackups,
}: {
  state: ReturnType<typeof useMistralVibeCardState>;
  cliReady: boolean;
  configured: boolean;
  apiKeys: ApiKeyOption[];
  hasActiveProviders: boolean;
  availableModels: ModelOption[];
  showBackups: boolean;
  onOpenModelSelect: () => void;
  onShowManual: () => void;
  onToggleBackups: () => void;
}) {
  return (
    <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4">
      <MistralVibeStatusNotices
        checking={state.checking}
        status={state.status}
        cliReady={cliReady}
      />
      <MistralVibeMissingKeyNotice status={state.status} />
      <MistralVibeEndpointRows
        status={state.status}
        endpoints={state.endpoints}
        selectedEndpoint={state.selectedEndpoint}
        customEndpoint={state.customEndpoint}
        onSelectEndpoint={state.setSelectedEndpoint}
        onCustomEndpointChange={state.setCustomEndpoint}
      />
      <MistralVibeModelAndKeyRows
        apiKeys={apiKeys}
        effectiveKeyId={state.effectiveKeyId}
        onSelectKey={state.setSelectedKeyId}
        model={state.model}
        onModelChange={state.setModel}
        hasActiveProviders={hasActiveProviders}
        availableModels={availableModels}
        onOpenModelSelect={onOpenModelSelect}
      />
      {state.message && (
        <Notice
          variant={state.message.type === "success" ? "success" : "critical"}
          icon={state.message.type === "success" ? "check_circle" : "error"}
        >
          {state.message.text}
        </Notice>
      )}
      <MistralVibeActionButtons
        cliReady={cliReady}
        configured={configured}
        applying={state.applying}
        resetting={state.resetting}
        canApply={Boolean(state.model && state.baseUrl)}
        backupCount={state.backups.length}
        onApply={() => void state.apply()}
        onReset={() => void state.reset()}
        onShowManual={onShowManual}
        onToggleBackups={onToggleBackups}
      />
      {showBackups && (
        <MistralVibeBackupsSection
          backups={state.backups}
          restoringBackup={state.restoringBackup}
          onRestore={(id) => void state.restoreBackup(id)}
        />
      )}
    </div>
  );
}

function MistralVibeToolCardModals({
  toolName,
  selectingModel,
  showManual,
  model,
  activeProviders,
  status,
  baseUrl,
  onCloseModelSelect,
  onSelectModel,
  onCloseManual,
}: {
  toolName: string;
  selectingModel: boolean;
  showManual: boolean;
  model: string;
  activeProviders: NonNullable<MistralVibeToolCardProps["activeProviders"]>;
  status: VibeStatus | null;
  baseUrl: string;
  onCloseModelSelect: () => void;
  onSelectModel: (value: string) => void;
  onCloseManual: () => void;
}) {
  const t = useTranslations("cliTools");
  const manualToml = useMemo(() => buildManualToml(baseUrl, model), [baseUrl, model]);

  return (
    <>
      {selectingModel && (
        <ModelSelectModal
          isOpen
          onClose={onCloseModelSelect}
          onSelect={(selection) => {
            const value = (selection as { value?: unknown })?.value;
            if (typeof value === "string") onSelectModel(value);
            onCloseModelSelect();
          }}
          selectedModel={model}
          activeProviders={activeProviders}
          title={t("selectModelForTool", { tool: toolName })}
        />
      )}
      <ManualConfigModal
        isOpen={showManual}
        onClose={onCloseManual}
        title={t("mistralVibeManualConfigTitle")}
        configs={[
          { filename: status?.configPath || "~/.vibe/config.toml", content: manualToml },
          {
            filename: status?.envPath || "~/.vibe/.env",
            content: "OMNIROUTE_API_KEY=<API_KEY_FROM_DASHBOARD>\n",
          },
        ]}
      />
    </>
  );
}

const EMPTY_KEYS: ApiKeyOption[] = [];
const EMPTY_PROVIDERS: NonNullable<MistralVibeToolCardProps["activeProviders"]> = [];
const EMPTY_MODELS: ModelOption[] = [];
const NOOP = () => undefined;

/** Configure Mistral Vibe CLI (`~/.vibe/config.toml` and `.env`) for OmniRoute. */
export default function MistralVibeToolCard(props: MistralVibeToolCardProps) {
  const isExpanded = props.isExpanded ?? true;
  const onToggle = props.onToggle ?? NOOP;
  const apiKeys = props.apiKeys ?? EMPTY_KEYS;
  const activeProviders = props.activeProviders ?? EMPTY_PROVIDERS;
  const availableModels = props.availableModels ?? EMPTY_MODELS;

  const state = useMistralVibeCardState(isExpanded, apiKeys);
  const [selectingModel, setSelectingModel] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [showBackups, setShowBackups] = useState(false);

  const configured = Boolean(state.status?.hasOmniRoute);
  const cliReady = Boolean(state.status?.installed && state.status?.runnable);
  const effectiveConfigStatus = resolveConfigStatus(
    state.status,
    cliReady,
    configured,
    props.batchStatus ?? null
  );

  return (
    <Card padding="sm" className="overflow-hidden">
      <MistralVibeCardHeader
        tool={props.tool}
        isExpanded={isExpanded}
        onToggle={onToggle}
        effectiveConfigStatus={effectiveConfigStatus}
        lastConfiguredAt={
          props.lastConfiguredAt ?? props.batchStatus?.config.lastConfiguredAt ?? null
        }
      />
      {isExpanded && (
        <MistralVibeExpandedBody
          state={state}
          cliReady={cliReady}
          configured={configured}
          apiKeys={apiKeys}
          hasActiveProviders={Boolean(props.hasActiveProviders)}
          availableModels={availableModels}
          showBackups={showBackups}
          onOpenModelSelect={() => setSelectingModel(true)}
          onShowManual={() => setShowManual(true)}
          onToggleBackups={() => {
            setShowBackups((current) => !current);
            if (!showBackups) void state.refreshBackups();
          }}
        />
      )}
      <MistralVibeToolCardModals
        toolName={props.tool.name}
        selectingModel={selectingModel}
        showManual={showManual}
        model={state.model}
        activeProviders={activeProviders}
        status={state.status}
        baseUrl={state.baseUrl}
        onCloseModelSelect={() => setSelectingModel(false)}
        onSelectModel={state.setModel}
        onCloseManual={() => setShowManual(false)}
      />
    </Card>
  );
}
