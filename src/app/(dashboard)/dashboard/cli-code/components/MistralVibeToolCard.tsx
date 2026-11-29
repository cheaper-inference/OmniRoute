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

/** Configure Mistral Vibe CLI (`~/.vibe/config.toml` and `.env`) for OmniRoute. */
export default function MistralVibeToolCard({
  tool,
  isExpanded = true,
  onToggle = () => undefined,
  apiKeys = [],
  activeProviders = [],
  hasActiveProviders = false,
  availableModels = [],
  batchStatus = null,
  lastConfiguredAt = null,
}: MistralVibeToolCardProps) {
  const t = useTranslations("cliTools");
  const [status, setStatus] = useState<VibeStatus | null>(null);
  const [checking, setChecking] = useState(true);
  const [applying, setApplying] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [message, setMessage] = useState<Message>(null);
  const [model, setModel] = useState("");
  const [selectedKeyId, setSelectedKeyId] = useState("");
  const [endpoints, setEndpoints] = useState<EndpointOption[]>([]);
  const [selectedEndpoint, setSelectedEndpoint] = useState("");
  const [customEndpoint, setCustomEndpoint] = useState("");
  const [selectingModel, setSelectingModel] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [backups, setBackups] = useState<Backup[]>([]);
  const [showBackups, setShowBackups] = useState(false);
  const [restoringBackup, setRestoringBackup] = useState<string | null>(null);

  const effectiveKeyId = selectedKeyId || apiKeys[0]?.id || "";

  const hydrateStatus = useCallback((next: VibeStatus) => {
    setStatus(next);
    setModel(next.config?.model?.name ?? "");
  }, []);

  const refreshStatus = useCallback(async () => {
    setChecking(true);
    try {
      const response = await fetch(SETTINGS_ENDPOINT);
      const body = (await response.json()) as VibeStatus;
      if (!response.ok) throw new Error(errorText(body, "Failed to read Mistral Vibe settings"));
      hydrateStatus(body);
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setChecking(false);
    }
  }, [hydrateStatus]);

  const refreshEndpoints = useCallback(async () => {
    const requests = [
      fetch("/api/settings"),
      fetch("/api/tunnels/cloudflared"),
      fetch("/api/tunnels/tailscale"),
      fetch("/api/tunnels/ngrok"),
    ];
    const results = await Promise.allSettled(requests);
    const bodies = await Promise.all(
      results.map(async (result) =>
        result.status === "fulfilled" && result.value.ok ? result.value.json() : null
      )
    );
    const settings = (bodies[0] ?? {}) as Record<string, unknown>;
    const next: EndpointOption[] = [];
    if (typeof settings.apiPort === "number") {
      next.push({
        id: "local",
        label: "Local",
        url: `http://127.0.0.1:${settings.apiPort}/v1`,
      });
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
    setEndpoints(next);
    setSelectedEndpoint((current) => current || next[0]?.id || CUSTOM_ENDPOINT);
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

  useEffect(() => {
    if (!isExpanded) return;
    void (async () => {
      await Promise.all([refreshStatus(), refreshEndpoints(), refreshBackups()]);
    })();
  }, [isExpanded, refreshBackups, refreshEndpoints, refreshStatus]);

  const baseUrl = useMemo(() => {
    if (selectedEndpoint === CUSTOM_ENDPOINT) return ensureV1(customEndpoint);
    return endpoints.find((endpoint) => endpoint.id === selectedEndpoint)?.url ?? "";
  }, [customEndpoint, endpoints, selectedEndpoint]);

  const manualToml = useMemo(() => {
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
  }, [baseUrl, model]);

  const apply = async () => {
    setApplying(true);
    setMessage(null);
    try {
      const response = await fetch(SETTINGS_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          baseUrl,
          keyId: effectiveKeyId || null,
          model,
        }),
      });
      const body: unknown = await response.json();
      if (!response.ok) throw new Error(errorText(body, "Failed to apply settings"));
      setMessage({ type: "success", text: t("settingsApplied") });
      await Promise.all([refreshStatus(), refreshBackups()]);
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setApplying(false);
    }
  };

  const reset = async () => {
    setResetting(true);
    setMessage(null);
    try {
      const response = await fetch(SETTINGS_ENDPOINT, { method: "DELETE" });
      const body: unknown = await response.json();
      if (!response.ok) throw new Error(errorText(body, "Failed to reset settings"));
      setMessage({ type: "success", text: t("settingsReset") });
      await Promise.all([refreshStatus(), refreshBackups()]);
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setResetting(false);
    }
  };

  const restoreBackup = async (backupId: string) => {
    setRestoringBackup(backupId);
    setMessage(null);
    try {
      const response = await fetch("/api/cli-tools/backups", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ tool: "mistral-vibe", backupId }),
      });
      const body: unknown = await response.json();
      if (!response.ok) throw new Error(errorText(body, "Failed to restore backup"));
      setMessage({ type: "success", text: t("backupRestored") });
      await Promise.all([refreshStatus(), refreshBackups()]);
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setRestoringBackup(null);
    }
  };

  const configured = Boolean(status?.hasOmniRoute);
  const cliReady = Boolean(status?.installed && status?.runnable);
  const effectiveConfigStatus = status
    ? cliReady
      ? configured
        ? "configured"
        : "not_configured"
      : "not_installed"
    : (batchStatus?.config.status ?? null);
  const rowClass = "flex items-center gap-2";
  const labelClass = "w-32 shrink-0 text-right text-sm font-semibold text-text-main";

  return (
    <Card padding="sm" className="overflow-hidden">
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
                lastConfiguredAt={lastConfiguredAt ?? batchStatus?.config.lastConfiguredAt ?? null}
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

      {isExpanded && (
        <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4">
          {checking && (
            <div role="status" className="flex items-center gap-2 text-text-muted">
              <Spinner decorative size="sm" />
              <span>{t("checkingCli", { tool: "Mistral Vibe" })}</span>
            </div>
          )}

          {!checking && status && !cliReady && (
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
          )}

          {status?.config?.provider?.api_base && (
            <div className={rowClass}>
              <span className={labelClass}>{t("current")}</span>
              <Icon name="arrow_forward" size={14} className="text-text-muted" />
              <span className="min-w-0 flex-1 truncate px-2 py-1.5 text-xs text-text-muted">
                {status.config.provider.api_base}
              </span>
            </div>
          )}

          <div className={rowClass}>
            <span className={labelClass} id="mistral-vibe-endpoint-label">
              {t("baseUrl")}
            </span>
            <Icon name="arrow_forward" size={14} className="text-text-muted" />
            <Select
              id="mistral-vibe-endpoint"
              aria-labelledby="mistral-vibe-endpoint-label"
              className="min-w-0 w-auto flex-1"
              nativeSize="xs"
              value={selectedEndpoint}
              onChange={(event) => setSelectedEndpoint(event.target.value)}
            >
              {endpoints.map((endpoint) => (
                <option key={endpoint.id} value={endpoint.id}>
                  {endpoint.label}: {endpoint.url || "Enter a URL"}
                </option>
              ))}
            </Select>
          </div>
          {selectedEndpoint === CUSTOM_ENDPOINT && (
            <div className={rowClass}>
              <span className={labelClass}>{t("customUrl")}</span>
              <Icon name="arrow_forward" size={14} className="text-text-muted" />
              <Input
                aria-label={t("customEndpointAria")}
                className="min-w-0 w-auto flex-1"
                size="xs"
                type="url"
                value={customEndpoint}
                onChange={(event) => setCustomEndpoint(event.target.value)}
                placeholder="https://gateway.example/v1"
              />
            </div>
          )}

          <div className={rowClass}>
            <span className={labelClass} id="mistral-vibe-api-key-label">
              {t("apiKey")}
            </span>
            <Icon name="arrow_forward" size={14} className="text-text-muted" />
            <Select
              id="mistral-vibe-api-key"
              aria-labelledby="mistral-vibe-api-key-label"
              className="min-w-0 w-auto flex-1"
              nativeSize="xs"
              value={effectiveKeyId}
              onChange={(event) => setSelectedKeyId(event.target.value)}
            >
              <option value="">{t("useDefaultKey")}</option>
              {apiKeys.map((key) => (
                <option key={key.id} value={key.id}>
                  {key.key || key.name || key.id}
                </option>
              ))}
            </Select>
          </div>

          <div className={rowClass}>
            <span className={labelClass}>{t("model")}</span>
            <Icon name="arrow_forward" size={14} className="text-text-muted" />
            <Button
              variant="outline"
              size="sm"
              disabled={!hasActiveProviders}
              onClick={() => setSelectingModel(true)}
            >
              {t("selectModel")}
            </Button>
            <Input
              aria-label={t("mainModelAria")}
              className="min-w-0 w-auto flex-1"
              size="xs"
              value={model}
              onChange={(event) => setModel(event.target.value)}
              placeholder={availableModels[0]?.value || "provider/model-id"}
            />
            {model && (
              <Button
                variant="ghost"
                size="icon-sm"
                title={t("clear")}
                onClick={() => setModel("")}
                aria-label={t("clear")}
                className="text-text-muted hover:text-error"
              >
                <Icon name="close" size={14} />
              </Button>
            )}
          </div>

          {message && (
            <Notice
              variant={message.type === "success" ? "success" : "critical"}
              icon={message.type === "success" ? "check_circle" : "error"}
            >
              {message.text}
            </Notice>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              loading={applying}
              disabled={!cliReady || !model || !baseUrl}
              onClick={apply}
            >
              <Icon name="save" size={14} className="mr-1" />
              {t("apply")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              loading={resetting}
              disabled={!configured}
              onClick={reset}
            >
              <Icon name="restore" size={14} className="mr-1" />
              {t("reset")}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setShowManual(true)}>
              <Icon name="content_copy" size={14} className="mr-1" />
              {t("manualConfig")}
            </Button>
            <div className="flex-1" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowBackups((current) => !current);
                if (!showBackups) void refreshBackups();
              }}
            >
              <Icon name="history" size={14} className="mr-1" />
              {t("backups")}
              {backups.length > 0 && ` (${backups.length})`}
            </Button>
          </div>

          {showBackups && (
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
                        onClick={() => void restoreBackup(backup.id)}
                      >
                        {restoringBackup === backup.id ? "..." : t("restore")}
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardSection>
          )}
        </div>
      )}

      {selectingModel && (
        <ModelSelectModal
          isOpen
          onClose={() => setSelectingModel(false)}
          onSelect={(selection) => {
            const value = (selection as { value?: unknown })?.value;
            if (typeof value === "string") setModel(value);
            setSelectingModel(false);
          }}
          selectedModel={model}
          activeProviders={activeProviders}
          title={t("selectModelForTool", { tool: tool.name })}
        />
      )}
      <ManualConfigModal
        isOpen={showManual}
        onClose={() => setShowManual(false)}
        title={t("mistralVibeManualConfigTitle")}
        configs={[
          { filename: status?.configPath || "~/.vibe/config.toml", content: manualToml },
          {
            filename: status?.envPath || "~/.vibe/.env",
            content: "OMNIROUTE_API_KEY=<API_KEY_FROM_DASHBOARD>\n",
          },
        ]}
      />
    </Card>
  );
}
