"use client";

import { useState, useEffect, useCallback, type ComponentProps } from "react";
import Icon from "@/shared/components/Icon";
import { Card, Button, Badge, Modal, Input, ModelSelectModal } from "@/shared/components";
import Select from "@/shared/components/Select";
import { MITM_TOOL_HOSTS } from "@/shared/constants/mitmToolHosts";
import { useTranslations } from "next-intl";

import ProviderIcon from "@/shared/components/ProviderIcon";
import { CANONICAL_EFFORT_VALUES } from "@/shared/reasoning/effortStandardization";
import { cn } from "@/shared/utils/cn";
import { CARD_TOGGLE_CLASS, cardToggleProps } from "./cardToggle";
import Notice from "@/shared/components/Notice";
import { StoreEditionNotice } from "@/shared/components/StoreEditionNotice";
import { useStoreEdition } from "@/shared/hooks/useStoreEdition";

// Reasoning-effort override per Antigravity model row (ported from upstream
// decolua/9router#2584). Empty value ("") means "Default" — preserve whatever
// thinking/effort Antigravity's own request already carries; an explicit tier overrides
// it end-to-end via `reasoningEffortOverride` (see `open-sse/translator/request/antigravity-to-openai.ts`).
const REASONING_EFFORT_OPTIONS = ["", ...CANONICAL_EFFORT_VALUES];

/** Read the `{ model?, reasoningEffort? }` entry for an alias, upgrading a legacy plain
 * string mapping (still possible right after a save that only touched other aliases). */
function getMappingEntry(mappings: Record<string, unknown>, alias: string) {
  const raw = mappings[alias];
  if (typeof raw === "string") return { model: raw };
  if (raw && typeof raw === "object") return raw as { model?: string; reasoningEffort?: string };
  return {};
}

export default function AntigravityToolCard(props: ComponentProps<typeof AntigravityMitmCard>) {
  const storeEdition = useStoreEdition();
  if (!storeEdition) return <AntigravityMitmCard {...props} />;

  return (
    <Card padding="sm">
      <h3 className="ci-heading" data-size="sm">
        {props.tool.name}
      </h3>
      <StoreEditionNotice className="mt-2" />
    </Card>
  );
}

function AntigravityMitmCard({
  tool,
  isExpanded = false,
  onToggle = () => {},
  baseUrl,
  apiKeys,
  activeProviders,
  hasActiveProviders,
  cloudEnabled,
}) {
  const t = useTranslations("cliTools");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [sudoPassword, setSudoPassword] = useState("");
  const [selectedApiKeyId, setSelectedApiKeyId] = useState("");
  const [message, setMessage] = useState(null);
  const [modelMappings, setModelMappings] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [currentEditingAlias, setCurrentEditingAlias] = useState(null);
  // Model aliases drive the API-Key-compatible / passthrough provider groups in
  // ModelSelectModal — without them, custom OpenAI/Anthropic-compatible
  // providers don't surface in the picker even when active.
  const [modelAliases, setModelAliases] = useState({});

  // (#523) Store the key *id* (not the masked string) so the backend can
  // resolve the real secret from DB before writing to config files. Default to
  // the first available key while the user hasn't picked one — derived during
  // render instead of synced through an effect (react-hooks/set-state-in-effect).
  const effectiveApiKeyId = selectedApiKeyId || (apiKeys?.length > 0 ? apiKeys[0].id : "");

  const loadSavedMappings = useCallback(async () => {
    try {
      const res = await fetch(`/api/cli-tools/antigravity-mitm/alias?tool=${tool.id}`);
      if (res.ok) {
        const data = await res.json();
        const aliases = data.aliases || {};

        if (Object.keys(aliases).length > 0) {
          setModelMappings(aliases);
        }
      }
    } catch (error) {
      console.log("Error loading saved mappings:", error);
    }
  }, [tool.id]);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/cli-tools/antigravity-mitm");
      if (res.ok) {
        const data = await res.json();
        setStatus(data);
      }
    } catch (error) {
      console.log("Error fetching status:", error);
      setStatus({ running: false });
    }
  }, []);

  const fetchModelAliases = useCallback(async () => {
    try {
      const res = await fetch("/api/models/alias");
      const data = await res.json();
      if (res.ok) setModelAliases(data.aliases || {});
    } catch (error) {
      console.log("Error fetching model aliases:", error);
    }
  }, []);

  useEffect(() => {
    if (!(isExpanded && !status)) return;
    // Load in an async continuation so every setState happens after an await
    // (react-hooks/set-state-in-effect: no synchronous setState in effect bodies).
    void (async () => {
      await Promise.all([fetchStatus(), loadSavedMappings(), fetchModelAliases()]);
    })();
  }, [isExpanded, status, fetchStatus, loadSavedMappings, fetchModelAliases]);

  // MITM elevation is decided by the *server* OS, not by this browser's user
  // agent. The server reports `isWin` and `needsSudoPassword` in GET status —
  // a Windows browser hitting a Linux server still needs sudo, and a Linux
  // browser hitting a Windows server does not (#822).
  const serverIsWindows = status?.isWin === true;
  const canRunWithoutPassword =
    serverIsWindows || status?.hasCachedPassword === true || status?.needsSudoPassword === false;

  const handleStart = () => {
    if (canRunWithoutPassword) {
      doStart("");
    } else {
      setShowPasswordModal(true);
      setMessage(null);
    }
  };

  const handleStop = () => {
    if (canRunWithoutPassword) {
      doStop("");
    } else {
      setShowPasswordModal(true);
      setMessage(null);
    }
  };

  const doStart = async (password) => {
    setLoading(true);
    setMessage(null);
    try {
      // (#523) Prefer keyId lookup so the backend writes the real key to disk.
      const selectedKeyId =
        effectiveApiKeyId?.trim() || (apiKeys?.length > 0 ? apiKeys[0].id : null);

      const res = await fetch("/api/cli-tools/antigravity-mitm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: !cloudEnabled ? "sk_omniroute" : null,
          keyId: selectedKeyId,
          sudoPassword: password,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: t("mitmStarted") });
        setShowPasswordModal(false);
        setSudoPassword("");
        fetchStatus();
      } else {
        setMessage({
          type: "error",
          text:
            (typeof data.error === "string" ? data.error : data.error?.message) || t("failedStart"),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const doStop = async (password) => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/cli-tools/antigravity-mitm", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sudoPassword: password }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: t("mitmStopped") });
        setShowPasswordModal(false);
        setSudoPassword("");
        fetchStatus();
      } else {
        setMessage({
          type: "error",
          text:
            (typeof data.error === "string" ? data.error : data.error?.message) || t("failedStop"),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPassword = () => {
    if (!sudoPassword.trim()) {
      setMessage({ type: "error", text: t("sudoPasswordRequiredError") });
      return;
    }
    if (status?.running) {
      doStop(sudoPassword);
    } else {
      doStart(sudoPassword);
    }
  };

  const openModelSelector = (alias) => {
    setCurrentEditingAlias(alias);
    setModalOpen(true);
  };

  const handleModelSelect = (model) => {
    if (currentEditingAlias) {
      setModelMappings((prev) => ({
        ...prev,
        [currentEditingAlias]: {
          ...getMappingEntry(prev, currentEditingAlias),
          model: model.value,
        },
      }));
    }
  };

  const handleModelMappingChange = (alias, value) => {
    setModelMappings((prev) => ({
      ...prev,
      [alias]: { ...getMappingEntry(prev, alias), model: value },
    }));
  };

  const handleReasoningEffortChange = (alias, reasoningEffort) => {
    setModelMappings((prev) => {
      const entry = { ...getMappingEntry(prev, alias) };
      if (reasoningEffort) entry.reasoningEffort = reasoningEffort;
      else delete entry.reasoningEffort;
      return { ...prev, [alias]: entry };
    });
  };

  const handleSaveMappings = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/cli-tools/antigravity-mitm/alias", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: tool.id, mappings: modelMappings }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(
          (typeof data.error === "string" ? data.error : data.error?.message) ||
            t("failedSaveMappings")
        );
      }

      setMessage({ type: "success", text: t("mappingsSaved") });
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const isRunning = status?.running;

  return (
    <Card padding="sm" className="overflow-hidden">
      <div
        className={cn("flex items-center justify-between hover:cursor-pointer", CARD_TOGGLE_CLASS)}
        {...cardToggleProps(isExpanded, onToggle)}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="size-8 flex items-center justify-center shrink-0">
            <ProviderIcon providerId={tool.id || "antigravity"} size={32} type="color" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="ci-heading" data-size="sm">
                {tool.name}
              </h3>
              {isRunning ? (
                <Badge variant="success" size="sm">
                  {t("active")}
                </Badge>
              ) : (
                <Badge variant="default" size="sm">
                  {t("inactive")}
                </Badge>
              )}
            </div>
            <p className="text-xs text-text-muted truncate">{t(`toolDescriptions.${tool.id}`)}</p>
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
          {/* Start/Stop Button - always on top */}
          <div className="flex items-center gap-2">
            {isRunning ? (
              <Button variant="danger" onClick={handleStop} disabled={loading} className="gap-2">
                <Icon name="stop_circle" size={18} />
                {t("stopMitm")}
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleStart}
                disabled={loading || !hasActiveProviders}
                className="gap-2"
              >
                <Icon name="play_circle" size={18} />
                {t("startMitm")}
              </Button>
            )}
          </div>

          {message?.type === "error" && (
            <Notice variant="critical" icon="error">
              {message.text}
            </Notice>
          )}

          {/* When running: API Key + Model Mappings */}
          {isRunning && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                  {t("apiKey")}
                </span>
                <Icon name="arrow_forward" size={14} className="text-text-muted" />
                {apiKeys.length > 0 ? (
                  <Select
                    value={effectiveApiKeyId}
                    onChange={(e) => setSelectedApiKeyId(e.target.value)}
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

              {(tool.defaultModels || []).map((model) => {
                const entry = getMappingEntry(modelMappings, model.alias);
                return (
                  <div key={model.alias} className="flex items-center gap-2">
                    <span className="w-32 shrink-0 text-sm font-semibold text-text-main text-right">
                      {model.name}
                    </span>
                    <Icon name="arrow_forward" size={14} className="text-text-muted" />
                    <Input
                      value={entry.model || ""}
                      onChange={(e) => handleModelMappingChange(model.alias, e.target.value)}
                      placeholder={t("modelPlaceholder")}
                      aria-label={model.name}
                      className="min-w-0 w-auto flex-1"
                      size="xs"
                    />
                    <Select
                      value={entry.reasoningEffort || ""}
                      onChange={(e) => handleReasoningEffortChange(model.alias, e.target.value)}
                      title={t("reasoningEffortHint")}
                      aria-label={t("reasoningEffort", { model: model.name })}
                      className="w-28 shrink-0"
                      nativeSize="xs"
                    >
                      {REASONING_EFFORT_OPTIONS.map((tier) => (
                        <option key={tier || "default"} value={tier}>
                          {tier ? t(`reasoningEffortTier.${tier}`) : t("reasoningEffortDefault")}
                        </option>
                      ))}
                    </Select>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openModelSelector(model.alias)}
                      disabled={!hasActiveProviders}
                      className="shrink-0 whitespace-nowrap text-xs"
                    >
                      {t("select")}
                    </Button>
                    {(entry.model || entry.reasoningEffort) && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleModelMappingChange(model.alias, "")}
                        title={t("clear")}
                        aria-label={t("clear")}
                        className="text-text-muted hover:text-error"
                      >
                        <Icon name="close" size={14} />
                      </Button>
                    )}
                  </div>
                );
              })}

              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSaveMappings}
                  disabled={loading || Object.keys(modelMappings).length === 0}
                >
                  <Icon name="save" size={14} className="mr-1" />
                  {t("saveMappings")}
                </Button>
              </div>
            </>
          )}

          {/* When stopped: how it works */}
          {!isRunning &&
            (() => {
              // Per-tool MITM hosts redirected to 127.0.0.1 (#505, 9router#788). List every
              // host so users on locked-down machines can add the entries to their hosts file
              // manually when the automatic (sudo-gated) edit isn't available.
              const toolName = tool.name || tool.id;
              const hosts = MITM_TOOL_HOSTS[tool.id] ?? MITM_TOOL_HOSTS.antigravity;
              return (
                <div className="flex flex-col gap-1.5 px-1">
                  <p className="text-xs text-text-muted">
                    <span className="font-medium text-text-main">{t("howItWorks")}</span>{" "}
                    {t("mitmHowWorksDesc", { toolName })}
                  </p>
                  <div className="flex flex-col gap-0.5 text-xs text-text-muted">
                    <span>{t("mitmStep1")}</span>
                    <span>{t("mitmStep2Prefix")}</span>
                    <ul className="list-none my-0.5 flex flex-col gap-0.5 font-mono text-xs text-text-muted break-all">
                      {hosts.map((host) => (
                        <li key={host}>
                          <span className="text-primary">127.0.0.1</span> {host}
                        </li>
                      ))}
                    </ul>
                    <span>{t("mitmStep2Suffix")}</span>
                    <span>{t("mitmStep3", { toolName })}</span>
                  </div>
                </div>
              );
            })()}
        </div>
      )}

      {/* Password Modal */}
      <Modal
        isOpen={showPasswordModal}
        onClose={() => {
          setShowPasswordModal(false);
          setSudoPassword("");
          setMessage(null);
        }}
        title={t("sudoPasswordRequiredTitle")}
        size="sm"
      >
        <div className="flex flex-col gap-4">
          <Notice variant="warning" icon="warning">
            {t("sudoPasswordHint")}
          </Notice>

          <Input
            type="password"
            placeholder={t("enterSudoPassword")}
            value={sudoPassword}
            onChange={(e) => setSudoPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading) handleConfirmPassword();
            }}
          />

          {message && (
            <Notice
              variant={message.type === "success" ? "success" : "critical"}
              icon={message.type === "success" ? "check_circle" : "error"}
            >
              {message.text}
            </Notice>
          )}

          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowPasswordModal(false);
                setSudoPassword("");
                setMessage(null);
              }}
              disabled={loading}
            >
              {t("cancel")}
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmPassword} loading={loading}>
              {t("confirm")}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Model Select Modal */}
      <ModelSelectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelect={handleModelSelect}
        selectedModel={
          currentEditingAlias
            ? getMappingEntry(modelMappings, currentEditingAlias).model || null
            : null
        }
        activeProviders={activeProviders}
        modelAliases={modelAliases}
        title={t("selectModelForAlias", { alias: currentEditingAlias || "" })}
      />
    </Card>
  );
}
