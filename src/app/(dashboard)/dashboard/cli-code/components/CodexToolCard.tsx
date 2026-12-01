"use client";

import { useState, useEffect, useCallback } from "react";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import { Card, Button, ModelSelectModal, ManualConfigModal } from "@/shared/components";
import { InlineCode } from "@omniroute/ui-kit/inline-code";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";
import CliStatusBadge from "./CliStatusBadge";
import { useTranslations } from "next-intl";

import ProviderIcon from "@/shared/components/ProviderIcon";
import { normalizeCodexBaseUrl, type CodexWireApi } from "@/shared/utils/codexBaseUrl";
import { isApplyDisabled, isResetDisabled } from "./codexButtonState";
import { CODEX_DEFAULT_MODELS } from "./codexToolOptions";
import { cn } from "@/shared/utils/cn";
import Checkbox from "@/shared/components/Checkbox";
import { CARD_TOGGLE_CLASS, cardToggleProps } from "./cardToggle";
import Notice from "@/shared/components/Notice";
import CodePreview from "@/shared/components/CodePreview";
import { CardSection } from "@/shared/components/Card";

const CONTEXT_WINDOWS = [256_000, 400_000, 1_000_000];

function ContextWindowSelect({
  value,
  onChange,
  label,
  disabled,
  className,
}: {
  value: number | null;
  onChange: (value: number | null) => void;
  label: string;
  disabled?: boolean;
  className?: string;
}) {
  const t = useTranslations("cliTools");
  const windows =
    value !== null && !CONTEXT_WINDOWS.includes(value)
      ? [...CONTEXT_WINDOWS, value]
      : CONTEXT_WINDOWS;
  return (
    <Select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
      aria-label={label}
      title={t("codexContextWindowHint")}
      disabled={disabled}
      className={className}
      nativeSize="xs"
    >
      <option value="">{t("codexContextWindowDefault")}</option>
      {windows.map((tokens) => (
        <option key={tokens} value={tokens}>
          {tokens === 1_000_000 ? "1M" : `${tokens / 1_000}K`}
        </option>
      ))}
    </Select>
  );
}

function codexConfigNotice(
  t: ReturnType<typeof useTranslations<"cliTools">>,
  data: { catalogWarning?: string; daemonRestarted?: boolean },
  message: string
) {
  if (data.catalogWarning) {
    return { type: "warning", text: `${message} ${t("codexCatalogWarning")}` };
  }
  if (data.daemonRestarted === undefined) return { type: "success", text: message };
  const detail = data.daemonRestarted ? t("codexDaemonRestarted") : t("codexRestartRequired");
  return { type: "success", text: `${message} ${detail}` };
}

function readModelMappings(config: string): Record<string, string> {
  const mappings: Record<string, string> = {};
  const migrationsBlock = config.split("[notice.model_migrations]")[1];
  if (!migrationsBlock) return mappings;

  const nextSection = migrationsBlock.indexOf("[");
  const section = nextSection === -1 ? migrationsBlock : migrationsBlock.slice(0, nextSection);
  for (const line of section.split("\n")) {
    const match = line.match(/^"([^"]+)"\s*=\s*"([^"]+)"/);
    if (match) mappings[match[1]] = match[2];
  }
  return mappings;
}

export default function CodexToolCard({
  tool,
  isExpanded = false,
  onToggle = () => {},
  baseUrl,
  apiKeys,
  activeProviders,
  cloudEnabled,
  batchStatus,
  lastConfiguredAt,
}) {
  const t = useTranslations("cliTools");
  const [codexStatus, setCodexStatus] = useState(null);
  const [checkingCodex, setCheckingCodex] = useState(false);
  const [applying, setApplying] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [message, setMessage] = useState(null);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [selectedApiKey, setSelectedApiKey] = useState("");
  const [selectedModel, setSelectedModel] = useState("gpt-5.6-sol");
  const [contextWindow, setContextWindow] = useState<number | null>(null);
  const [modelMappings, setModelMappings] = useState<Record<string, string>>({});
  const [reasoningEffort, setReasoningEffort] = useState("xhigh");
  const [wireApi, setWireApi] = useState<CodexWireApi>("responses");
  const [keepOfficialLogin, setKeepOfficialLogin] = useState(false);
  // Opt-in: the catalog file is ~60 KB per model (MBs with a large catalog) in ~/.codex.
  const [writeModelCatalog, setWriteModelCatalog] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTarget, setModalTarget] = useState<string | null>(null); // null = default model, string = mapping key
  const [modelAliases, setModelAliases] = useState({});
  const [showManualConfigModal, setShowManualConfigModal] = useState(false);
  const [customBaseUrl, setCustomBaseUrl] = useState("");
  // Profiles state
  const [profiles, setProfiles] = useState([]);
  const [showProfiles, setShowProfiles] = useState(false);
  const [newProfileName, setNewProfileName] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [activatingProfile, setActivatingProfile] = useState(null);
  const [editingProfile, setEditingProfile] = useState<string | null>(null);
  // Backups state
  const [backups, setBackups] = useState([]);
  const [showBackups, setShowBackups] = useState(false);
  const [restoringBackup, setRestoringBackup] = useState(null);
  const cliReady = !!(codexStatus?.installed && codexStatus?.runnable);
  const externalRoutingProtected = codexStatus?.externalRoutingProtected === true;

  // Store the key *id* so the backend can resolve the real secret from DB.
  // Default to the first available key while the user hasn't picked one —
  // derived during render instead of synced through an effect
  // (react-hooks/set-state-in-effect).
  const effectiveApiKey = selectedApiKey || (apiKeys?.length > 0 ? apiKeys[0].id : "");

  const fetchModelAliases = useCallback(async () => {
    try {
      const res = await fetch("/api/models/alias");
      const data = await res.json();
      if (res.ok) setModelAliases(data.aliases || {});
    } catch (error) {
      console.log("Error fetching model aliases:", error);
    }
  }, []);

  // ── Profiles ──
  const fetchProfiles = useCallback(async () => {
    try {
      const res = await fetch("/api/cli-tools/codex-profiles");
      const data = await res.json();
      if (res.ok) setProfiles(data.profiles || []);
    } catch (error) {
      console.log("Error fetching profiles:", error);
    }
  }, []);

  // ── Backups ──
  const fetchBackups = useCallback(async () => {
    try {
      const res = await fetch("/api/cli-tools/backups?tool=codex");
      const data = await res.json();
      if (res.ok) setBackups(data.backups || []);
    } catch (error) {
      console.log("Error fetching backups:", error);
    }
  }, []);

  // Parse config content and sync the form fields from a freshly fetched
  // status (was a separate codexStatus effect — runs right after each fetch
  // instead so no setState happens synchronously inside an effect body).
  const syncFormFromStatus = useCallback((status) => {
    setKeepOfficialLogin(status?.keepOfficialLogin === true);
    setContextWindow(status?.contextWindow ?? null);
    if (status && !status.config) {
      setWireApi("responses");
    }

    if (status?.config) {
      const modelMatch = status.config.match(/^model\s*=\s*"([^"]+)"/im);
      if (modelMatch) setSelectedModel(modelMatch[1]);

      const effortMatch = status.config.match(/^model_reasoning_effort\s*=\s*"([^"]+)"/im);
      if (status.externalRoutingProtected) setReasoningEffort(status.reasoningEffort ?? "none");
      else if (effortMatch) setReasoningEffort(effortMatch[1]);

      const wireMatch = status.config.match(/^wire_api\s*=\s*"([^"]+)"/im);
      setWireApi(wireMatch?.[1] === "chat" ? "chat" : "responses");

      setModelMappings(readModelMappings(status.config));
    }
  }, []);

  const checkCodexStatus = useCallback(async () => {
    setCheckingCodex(true);
    try {
      const res = await fetch("/api/cli-tools/codex-settings");
      const data = await res.json();
      setCodexStatus(data);
      syncFormFromStatus(data);
    } catch (error) {
      const fallback = { installed: false, error: error.message };
      setCodexStatus(fallback);
      syncFormFromStatus(fallback);
    } finally {
      setCheckingCodex(false);
    }
  }, [syncFormFromStatus]);

  useEffect(() => {
    if (!(isExpanded && !codexStatus)) return;
    // Load in an async continuation so every setState happens after an await
    // (react-hooks/set-state-in-effect: no synchronous setState in effect bodies).
    void (async () => {
      await Promise.all([checkCodexStatus(), fetchModelAliases(), fetchProfiles(), fetchBackups()]);
    })();
  }, [isExpanded, codexStatus, checkCodexStatus, fetchModelAliases, fetchProfiles, fetchBackups]);

  const getConfigStatus = () => {
    if (!cliReady) return null;
    if (!codexStatus.config) return "not_configured";
    const hasBaseUrl =
      codexStatus.config.includes(baseUrl) ||
      codexStatus.config.includes("localhost") ||
      codexStatus.config.includes("127.0.0.1");
    return hasBaseUrl ? "configured" : "other";
  };

  const configStatus = getConfigStatus();

  // Use batch status as fallback when card hasn't been expanded yet
  const effectiveConfigStatus = configStatus || batchStatus?.configStatus || null;

  const getEffectiveBaseUrl = () => normalizeCodexBaseUrl(customBaseUrl || baseUrl, wireApi);

  const getDisplayUrl = () => normalizeCodexBaseUrl(customBaseUrl || baseUrl, wireApi);

  const handleApplySettings = async () => {
    setApplying(true);
    setMessage(null);
    try {
      // Use sk_omniroute for localhost if no key, otherwise use selected key
      const keyToUse =
        effectiveApiKey && effectiveApiKey.trim()
          ? effectiveApiKey
          : !cloudEnabled
            ? "sk_omniroute"
            : effectiveApiKey;

      // Send both apiKey (as fallback) and keyId to look up the unmasked string natively
      const res = await fetch("/api/cli-tools/codex-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          externalRoutingProtected
            ? { externalRoutingProtected: true, reasoningEffort }
            : {
                baseUrl: getEffectiveBaseUrl(),
                apiKey: keyToUse,
                keyId: effectiveApiKey,
                model: selectedModel || CODEX_DEFAULT_MODELS[0],
                reasoningEffort,
                wireApi,
                modelMappings,
                modelCatalog: writeModelCatalog,
                keepOfficialLogin,
                contextWindow,
              }
        ),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(codexConfigNotice(t, data, t("settingsApplied")));
        checkCodexStatus();
      } else {
        setMessage({
          type: "error",
          text:
            (typeof data.error === "string" ? data.error : data.error?.message) ||
            t("failedApplySettings"),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setApplying(false);
    }
  };

  const handleResetSettings = async () => {
    setRestoring(true);
    setMessage(null);
    try {
      const res = await fetch("/api/cli-tools/codex-settings", { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        setMessage(codexConfigNotice(t, data, t("settingsReset")));
        setSelectedModel("");
        setContextWindow(null);
        checkCodexStatus();
      } else {
        setMessage({
          type: "error",
          text:
            (typeof data.error === "string" ? data.error : data.error?.message) ||
            t("failedResetSettings"),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setRestoring(false);
    }
  };

  const changeSelectedModel = (model: string) => {
    if (model !== selectedModel) setContextWindow(null);
    setSelectedModel(model);
  };

  const handleModelSelect = (model) => {
    if (modalTarget) {
      // Writing to a model mapping alias
      setModelMappings({ ...modelMappings, [modalTarget]: model.value });
    } else {
      // Writing to the default model
      changeSelectedModel(model.value);
    }
    setModalOpen(false);
    setModalTarget(null);
  };

  const handleSaveProfile = async () => {
    if (!newProfileName.trim()) return;
    setSavingProfile(true);
    setMessage(null);
    try {
      const res = await fetch("/api/cli-tools/codex-profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newProfileName.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: t("profileSaved", { name: newProfileName }) });
        setNewProfileName("");
        fetchProfiles();
      } else {
        setMessage({
          type: "error",
          text:
            (typeof data.error === "string" ? data.error : data.error?.message) ||
            t("failedSaveProfile"),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleProfileContextWindow = async (profileId: string, value: number | null) => {
    setEditingProfile(profileId);
    setMessage(null);
    try {
      const res = await fetch("/api/cli-tools/codex-profiles", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId, contextWindow: value }),
      });
      if (!res.ok) {
        setMessage({ type: "error", text: t("failedSaveProfile") });
        return;
      }
      setProfiles((saved) =>
        saved.map((profile) =>
          profile.id === profileId ? { ...profile, contextWindow: value } : profile
        )
      );
      setMessage({ type: "success", text: t("codexProfileContextSaved") });
    } catch {
      setMessage({ type: "error", text: t("failedSaveProfile") });
    } finally {
      setEditingProfile(null);
    }
  };

  const handleActivateProfile = async (profileId) => {
    setActivatingProfile(profileId);
    setMessage(null);
    try {
      const res = await fetch("/api/cli-tools/codex-profiles", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(codexConfigNotice(t, data, data.message || t("profileActivated")));
        checkCodexStatus();
        fetchBackups();
      } else {
        setMessage({
          type: "error",
          text:
            (typeof data.error === "string" ? data.error : data.error?.message) ||
            t("failedActivateProfile"),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setActivatingProfile(null);
    }
  };

  const handleDeleteProfile = async (profileId) => {
    try {
      const res = await fetch("/api/cli-tools/codex-profiles", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId }),
      });
      if (res.ok) fetchProfiles();
    } catch (error) {
      console.log("Error deleting profile:", error);
    }
  };

  const handleRestoreBackup = async (backupId) => {
    setRestoringBackup(backupId);
    setMessage(null);
    try {
      const res = await fetch("/api/cli-tools/backups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "codex", backupId }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: t("backupRestored") });
        checkCodexStatus();
        fetchBackups();
      } else {
        setMessage({
          type: "error",
          text:
            (typeof data.error === "string" ? data.error : data.error?.message) ||
            t("failedRestore"),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setRestoringBackup(null);
    }
  };

  const getManualConfigs = () => {
    const keyToUse = !cloudEnabled ? "sk_omniroute" : "<YOUR_OMNIROUTE_API_KEY>";

    let configContent = `# OmniRoute Configuration for Codex CLI
model = "${selectedModel || CODEX_DEFAULT_MODELS[0]}"`;

    if (contextWindow !== null) configContent += `\nmodel_context_window = ${contextWindow}`;

    if (reasoningEffort && reasoningEffort !== "none") {
      configContent += `\nmodel_reasoning_effort = "${reasoningEffort}"`;
    }

    if (keepOfficialLogin || wireApi === "responses") {
      configContent += `
model_provider = "omniroute"

[model_providers.omniroute]
name = "OmniRoute"
base_url = "${getEffectiveBaseUrl()}"
wire_api = "${wireApi}"
env_key = "${keepOfficialLogin ? "OMNIROUTE_API_KEY" : "OPENAI_API_KEY"}"
`;
    } else {
      configContent += `

# Utilize the built-in OpenAI provider pointed to OmniRoute
openai_base_url = "${getEffectiveBaseUrl()}"
`;
    }

    if (Object.keys(modelMappings).length > 0) {
      configContent += "\n[notice.model_migrations]\n";
      for (const [from, to] of Object.entries(modelMappings)) {
        if (to) {
          configContent += `"${from}" = "${to}"\n`;
        }
      }
    }

    const authContent = JSON.stringify({ OPENAI_API_KEY: keyToUse }, null, 2);

    return [
      {
        filename: "~/.codex/config.toml",
        content: configContent,
      },
      ...(keepOfficialLogin
        ? []
        : [
            {
              filename: "~/.codex/auth.json",
              content: authContent,
            },
          ]),
    ];
  };

  return (
    <Card padding="sm" className="overflow-hidden">
      <div
        className={cn("flex items-center justify-between hover:cursor-pointer", CARD_TOGGLE_CLASS)}
        {...cardToggleProps(isExpanded, onToggle)}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="size-8 flex items-center justify-center shrink-0">
            <ProviderIcon providerId="codex" size={32} type="color" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="ci-heading" data-size="sm">
                {tool.name}
              </h3>
              <CliStatusBadge
                effectiveConfigStatus={effectiveConfigStatus}
                batchStatus={batchStatus}
                lastConfiguredAt={lastConfiguredAt}
              />
            </div>
            <p className="text-xs text-text-muted truncate">{t("toolDescriptions.codex")}</p>
          </div>
        </div>
        <Icon
          name="expand_more"
          size={20}
          className={cn("text-text-muted transition-transform", isExpanded && "rotate-180")}
        />
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border flex flex-col gap-4">
          {checkingCodex && (
            <div role="status" className="flex items-center gap-2 text-text-muted">
              <Spinner decorative size="sm" />
              <span>{t("checkingCli", { tool: "Codex" })}</span>
            </div>
          )}

          {!checkingCodex && codexStatus && !cliReady && (
            <div className="flex flex-col gap-4">
              <Notice
                variant="warning"
                layout="inline"
                icon="warning"
                title={
                  codexStatus.installed
                    ? t("cliNotRunnable", { tool: "Codex" })
                    : t("cliNotInstalled", { tool: "Codex" })
                }
                actions={
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowInstallGuide(!showInstallGuide)}
                    >
                      <Icon
                        name={showInstallGuide ? "expand_less" : "help"}
                        size={18}
                        className="mr-1"
                      />
                      {showInstallGuide ? t("hide") : t("howToInstall")}
                    </Button>
                  </>
                }
              >
                {codexStatus.installed
                  ? t("cliFoundFailedHealthcheck", {
                      tool: "Codex",
                      reason: codexStatus.reason ? ` (${codexStatus.reason})` : "",
                    })
                  : t("installCodexPrompt")}
              </Notice>
              {showInstallGuide && (
                <CardSection>
                  <h4 className="mb-3">{t("installationGuide")}</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-text-muted mb-1">{t("platforms")}</p>
                      <CodePreview
                        showHeader={false}
                        variant="surface"
                        code="npm install -g @openai/codex"
                      />
                    </div>
                    <p className="text-text-muted">
                      {t("afterInstallationRun")} <InlineCode>codex</InlineCode> {t("toVerify")}
                    </p>
                    <div className="pt-2 border-t border-border">
                      <p className="text-text-muted text-xs">
                        {t("codexAuthNotePrefix")} <InlineCode>~/.codex/auth.json</InlineCode>{" "}
                        {t("codexAuthNoteMiddle")} <InlineCode>OPENAI_API_KEY</InlineCode>.{" "}
                        {t("codexAuthNoteSuffix")}
                      </p>
                    </div>
                  </div>
                </CardSection>
              )}
            </div>
          )}

          {!checkingCodex && cliReady && (
            <>
              {externalRoutingProtected && (
                <p className="rounded-md border border-border px-3 py-2 text-sm text-text-muted">
                  {t("codexExternalRoutingProtected")}
                </p>
              )}
              <div className="flex flex-col gap-2">
                {!externalRoutingProtected && (
                  <>
                    {/* Current Base URL */}
                    {codexStatus?.config &&
                      (() => {
                        const parsed = codexStatus.config.match(/base_url\s*=\s*"([^"]+)"/);
                        const currentBaseUrl = parsed ? parsed[1] : null;
                        return currentBaseUrl ? (
                          <div className="flex items-center gap-2">
                            <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                              {t("current")}
                            </span>
                            <Icon name="arrow_forward" size={14} className="text-text-muted" />
                            <span className="flex-1 px-2 py-1.5 text-xs text-text-muted truncate">
                              {currentBaseUrl}
                            </span>
                          </div>
                        ) : null;
                      })()}

                    {/* Base URL */}
                    <div className="flex items-center gap-2">
                      <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                        {t("baseUrl")}
                      </span>
                      <Icon name="arrow_forward" size={14} className="text-text-muted" />
                      <Input
                        value={getDisplayUrl()}
                        onChange={(e) => setCustomBaseUrl(e.target.value)}
                        placeholder={t("baseUrlPlaceholder")}
                        aria-label={t("baseUrl")}
                        className="min-w-0 w-auto flex-1"
                        size="xs"
                      />
                      {customBaseUrl &&
                        getDisplayUrl() !== normalizeCodexBaseUrl(baseUrl, wireApi) && (
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            tone="muted"
                            onClick={() => setCustomBaseUrl("")}
                            title={t("resetToDefault")}
                            aria-label={t("resetToDefault")}
                          >
                            <Icon name="restart_alt" size={14} />
                          </Button>
                        )}
                    </div>

                    {/* API Key */}
                    <div className="flex items-center gap-2">
                      <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                        {t("apiKey")}
                      </span>
                      <Icon name="arrow_forward" size={14} className="text-text-muted" />
                      {keepOfficialLogin ? (
                        <code className="text-xs text-text-muted">OMNIROUTE_API_KEY</code>
                      ) : apiKeys.length > 0 ? (
                        <Select
                          value={effectiveApiKey}
                          onChange={(e) => setSelectedApiKey(e.target.value)}
                          aria-label={t("apiKey")}
                          className="min-w-0 w-auto flex-1"
                          nativeSize="xs"
                        >
                          {apiKeys.map((key) => (
                            <option key={key.id} value={key.id}>
                              {key.key}
                            </option>
                          ))}
                        </Select>
                      ) : (
                        <span className="flex-1 text-xs text-text-muted px-2 py-1.5">
                          {cloudEnabled ? t("noApiKeysCreateOne") : t("defaultOmnirouteKey")}
                        </span>
                      )}
                    </div>

                    {/* Default Model */}
                    <div className="flex items-center gap-2">
                      <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                        {t("model")}
                      </span>
                      <Icon name="arrow_forward" size={14} className="text-text-muted" />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setModalTarget(null);
                          setModalOpen(true);
                        }}
                        disabled={!activeProviders?.length}
                        className="shrink-0 whitespace-nowrap text-xs"
                      >
                        {t("selectModel")}
                      </Button>
                      <Input
                        value={selectedModel}
                        onChange={(e) => changeSelectedModel(e.target.value)}
                        placeholder="gpt-5.6-sol"
                        aria-label={t("model")}
                        className="min-w-0 w-auto flex-1"
                        size="xs"
                      />
                      {selectedModel && (
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => {
                            setSelectedModel("");
                            setContextWindow(null);
                          }}
                          title={t("clear")}
                          aria-label={t("clear")}
                          className="text-text-muted hover:text-error"
                        >
                          <Icon name="close" size={14} />
                        </Button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                        {t("codexContextWindow")}
                      </span>
                      <Icon name="arrow_forward" size={14} className="text-text-muted" />
                      <ContextWindowSelect
                        value={contextWindow}
                        onChange={setContextWindow}
                        label={t("codexContextWindow")}
                        disabled={!selectedModel}
                        className="min-w-0 w-auto flex-1"
                      />
                    </div>
                  </>
                )}
                {/* Reasoning Effort */}
                <div className="flex items-center gap-2">
                  <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                    {t("reasoningEffort", { model: selectedModel })}
                  </span>
                  <Icon name="arrow_forward" size={14} className="text-text-muted" />
                  <Select
                    value={reasoningEffort}
                    onChange={(e) => setReasoningEffort(e.target.value)}
                    aria-label={t("reasoningEffort", { model: selectedModel })}
                    className="min-w-0 w-auto flex-1"
                    nativeSize="xs"
                  >
                    <option value="none">{t("effortNone")}</option>
                    <option value="low">{t("effortLow")}</option>
                    <option value="medium">{t("effortMedium")}</option>
                    <option value="high">{t("effortHigh")}</option>
                    <option value="xhigh">{t("effortExtraHigh")}</option>
                    <option value="max">{t("effortMax")}</option>
                    <option value="ultra">{t("effortUltra")}</option>
                  </Select>
                </div>

                {!externalRoutingProtected && (
                  <>
                    {/* Wire API */}
                    <div className="flex items-center gap-2">
                      <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                        {t("wireApi")}
                      </span>
                      <Icon name="arrow_forward" size={14} className="text-text-muted" />
                      <Select
                        value={wireApi}
                        onChange={(e) =>
                          setWireApi(e.target.value === "chat" ? "chat" : "responses")
                        }
                        aria-label={t("wireApi")}
                        className="min-w-0 w-auto flex-1"
                        nativeSize="xs"
                      >
                        <option value="chat">{t("wireApiChatCompletions")}</option>
                        <option value="responses">{t("wireApiResponses")}</option>
                      </Select>
                    </div>

                    <Checkbox
                      checked={writeModelCatalog}
                      onChange={(e) => setWriteModelCatalog(e.target.checked)}
                      title={t("codexModelCatalogHint")}
                      className="pl-[8.5rem]"
                      label={
                        <span className="text-xs text-text-main">{t("codexModelCatalog")}</span>
                      }
                    />
                    <Checkbox
                      checked={keepOfficialLogin}
                      onChange={(e) => setKeepOfficialLogin(e.target.checked)}
                      title={t("codexKeepOfficialLoginHint")}
                      className="pl-[8.5rem]"
                      label={
                        <span className="text-xs text-text-main">
                          {t("codexKeepOfficialLogin")}
                        </span>
                      }
                    />

                    <div className="h-px bg-border/50 my-2"></div>

                    <div
                      className="ci-eyebrow mb-2 text-right"
                      data-size="2xs"
                      data-weight="medium"
                    >
                      {t("modelAliases")} ([notice.model_migrations])
                    </div>
                    {CODEX_DEFAULT_MODELS.map((defaultModel) => (
                      <div key={defaultModel} className="flex items-center gap-2 group">
                        <span className="w-32 shrink-0 text-2xs font-mono text-text-main text-right truncate opacity-70 group-hover:opacity-100 transition-opacity">
                          {defaultModel}
                        </span>
                        <Icon
                          name="arrow_forward"
                          size={14}
                          className="text-border group-hover:text-primary transition-colors"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setModalTarget(defaultModel);
                            setModalOpen(true);
                          }}
                          disabled={!activeProviders?.length}
                          className="shrink-0 whitespace-nowrap text-xs"
                        >
                          {t("selectModel")}
                        </Button>
                        <Input
                          type="text"
                          value={modelMappings[defaultModel] || ""}
                          onChange={(e) =>
                            setModelMappings({ ...modelMappings, [defaultModel]: e.target.value })
                          }
                          placeholder={t("routeModelPlaceholder", { model: defaultModel })}
                          aria-label={defaultModel}
                          className="min-w-0 w-auto flex-1"
                          size="xs"
                        />
                        {modelMappings[defaultModel] && (
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => {
                              const next = { ...modelMappings };
                              delete next[defaultModel];
                              setModelMappings(next);
                            }}
                            title={t("clear")}
                            aria-label={t("clear")}
                            className="text-text-muted hover:text-error"
                          >
                            <Icon name="close" size={14} />
                          </Button>
                        )}
                      </div>
                    ))}
                  </>
                )}
              </div>

              {message && (
                <Notice
                  variant={
                    message.type === "success"
                      ? "success"
                      : message.type === "warning"
                        ? "warning"
                        : "critical"
                  }
                  icon={
                    message.type === "success"
                      ? "check_circle"
                      : message.type === "warning"
                        ? "warning"
                        : "error"
                  }
                >
                  {message.text}
                </Notice>
              )}

              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleApplySettings}
                  disabled={
                    externalRoutingProtected
                      ? reasoningEffort === (codexStatus.reasoningEffort ?? "none")
                      : isApplyDisabled({
                          selectedModel,
                          selectedApiKey: effectiveApiKey,
                          cloudEnabled: cloudEnabled && !keepOfficialLogin,
                          apiKeys,
                        })
                  }
                  loading={applying}
                >
                  <Icon name="save" size={14} className="mr-1" />
                  {t("apply")}
                </Button>
                {!externalRoutingProtected && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleResetSettings}
                      disabled={isResetDisabled({ restoring })}
                      loading={restoring}
                    >
                      <Icon name="restore" size={14} className="mr-1" />
                      {t("reset")}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowManualConfigModal(true)}
                    >
                      <Icon name="content_copy" size={14} className="mr-1" />
                      {t("manualConfig")}
                    </Button>
                  </>
                )}
                <div className="flex-1" />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowProfiles(!showProfiles);
                    if (!showProfiles) fetchProfiles();
                  }}
                >
                  <Icon name="manage_accounts" size={14} className="mr-1" />
                  {t("profiles")}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowBackups(!showBackups);
                    if (!showBackups) fetchBackups();
                  }}
                >
                  <Icon name="history" size={14} className="mr-1" />
                  {t("backups")}
                  {backups.length > 0 && ` (${backups.length})`}
                </Button>
              </div>

              {/* Profiles Section */}
              {showProfiles && (
                <CardSection className="mt-2">
                  <h4
                    className="ci-heading text-text-main mb-2 flex items-center gap-1"
                    data-size="xs"
                  >
                    <Icon name="manage_accounts" size={14} />
                    {t("savedProfiles")}
                  </h4>
                  {profiles.length === 0 ? (
                    <p className="text-xs text-text-muted">{t("noProfilesYet")}</p>
                  ) : (
                    <div className="space-y-1.5 mb-3">
                      {profiles.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center gap-2 px-2 py-1.5 bg-bg-subtle rounded text-xs"
                        >
                          <Icon name="person" size={14} className="text-text-muted" />
                          <span className="font-medium flex-1 truncate">{p.name}</span>
                          <span
                            className="text-text-muted truncate max-w-[140px]"
                            title={p.authLabel}
                          >
                            {p.authLabel}
                          </span>
                          {p.model && (
                            <ContextWindowSelect
                              value={p.contextWindow ?? null}
                              onChange={(value) => handleProfileContextWindow(p.id, value)}
                              label={t("codexProfileContextWindow", { name: p.name })}
                              disabled={!!editingProfile || !!activatingProfile}
                              className="w-auto shrink-0"
                            />
                          )}
                          <Button
                            variant="secondary"
                            size="2xs"
                            onClick={() => handleActivateProfile(p.id)}
                            disabled={!!activatingProfile || !!editingProfile}
                          >
                            {activatingProfile === p.id ? "..." : t("activate")}
                          </Button>
                          <Button
                            variant="destructive-ghost"
                            size="icon-sm"
                            onClick={() => handleDeleteProfile(p.id)}
                            title={t("deleteProfile")}
                            aria-label={t("deleteProfile")}
                            disabled={editingProfile === p.id}
                          >
                            <Icon name="delete" size={14} />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      value={newProfileName}
                      onChange={(e) => setNewProfileName(e.target.value)}
                      placeholder={t("profileNamePlaceholder")}
                      aria-label={t("profileNamePlaceholder")}
                      className="min-w-0 w-auto flex-1"
                      size="xs"
                      onKeyDown={(e) => e.key === "Enter" && handleSaveProfile()}
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleSaveProfile}
                      disabled={!newProfileName.trim()}
                      loading={savingProfile}
                    >
                      <Icon name="save" size={14} className="mr-1" />
                      {t("saveCurrent")}
                    </Button>
                  </div>
                </CardSection>
              )}

              {/* Backups Section */}
              {showBackups && (
                <CardSection className="mt-2">
                  <h4
                    className="ci-heading text-text-main mb-2 flex items-center gap-1"
                    data-size="xs"
                  >
                    <Icon name="history" size={14} />
                    {t("configBackups")}
                  </h4>
                  {backups.length === 0 ? (
                    <p className="text-xs text-text-muted">{t("noBackupsYet")}</p>
                  ) : (
                    <div className="space-y-1.5">
                      {backups.map((b) => (
                        <div
                          key={b.id}
                          className="flex items-center gap-2 px-2 py-1.5 bg-bg-subtle rounded text-xs"
                        >
                          <Icon name="description" size={14} className="text-text-muted" />
                          <span className="flex-1 truncate font-mono" title={b.id}>
                            {b.id}
                          </span>
                          <span className="text-text-muted whitespace-nowrap">
                            {new Date(b.createdAt).toLocaleString()}
                          </span>
                          <Button
                            variant="secondary"
                            size="2xs"
                            onClick={() => handleRestoreBackup(b.id)}
                            disabled={restoringBackup === b.id}
                          >
                            {restoringBackup === b.id ? "..." : t("restore")}
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardSection>
              )}
            </>
          )}
        </div>
      )}

      <ModelSelectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelect={handleModelSelect}
        selectedModel={selectedModel}
        activeProviders={activeProviders}
        modelAliases={modelAliases}
        title={t("selectModelForTool", { tool: "Codex" })}
      />

      <ManualConfigModal
        isOpen={showManualConfigModal}
        onClose={() => setShowManualConfigModal(false)}
        title={t("codexManualConfiguration")}
        configs={getManualConfigs()}
      />
    </Card>
  );
}
