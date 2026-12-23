"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { RadioGroup, RadioGroupItem } from "@omniroute/ui-kit/radio-group";
import { ScopeChip } from "@omniroute/ui-kit/scope-chip";
import { Card, Button, Input } from "@/shared/components";
import Icon from "@/shared/components/Icon";

const MODES = [
  { value: "disabled", labelKey: "ipModeDisabled", icon: "block" },
  { value: "blacklist", labelKey: "ipModeBlacklist", icon: "do_not_disturb" },
  { value: "whitelist", labelKey: "ipModeWhitelist", icon: "verified_user" },
  { value: "whitelist-priority", labelKey: "ipModeWhitelistPriority", icon: "priority_high" },
];

type IPFilterConfig = {
  enabled: boolean;
  mode: string;
  blacklist: string[];
  whitelist: string[];
  tempBans: { ip: string; until: string; reason: string; remainingMs: number }[];
};

type ListTarget = "blacklist" | "whitelist";

const EMPTY_CONFIG: IPFilterConfig = {
  enabled: false,
  mode: "blacklist",
  blacklist: [],
  whitelist: [],
  tempBans: [],
};

export default function IPFilterSection() {
  const [config, setConfig] = useState<IPFilterConfig>(EMPTY_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  // Load and save failures are tracked separately: a failed save must not replace the
  // load error and hide its Retry while the card still shows the empty default config.
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [newIP, setNewIP] = useState("");
  const [listTarget, setListTarget] = useState<ListTarget>("blacklist");
  const inFlight = useRef(false);
  const t = useTranslations("settings");
  const common = useTranslations("common");

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/settings/ip-filter");
        if (!res.ok) throw new Error("ip_filter_load_failed");
        const data = (await res.json()) as IPFilterConfig;
        if (!cancelled) {
          setConfig(data);
          setLoadError(false);
        }
      } catch {
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadAttempt]);

  // #23783: every failure used to be swallowed (`if (res.ok) ...; catch {}`), so a 401
  // (e.g. after a password change invalidated the session) looked like a successful add
  // and the input cleared. Return whether the write landed so the caller only clears the
  // field on success, and render the failure instead of leaving the UI unchanged.
  const updateConfig = async (updates: Record<string, unknown>): Promise<boolean> => {
    // One mutation at a time: a second request would race the first response (the last
    // one wins) and could clear `saving` while the other is still in flight.
    if (inFlight.current) return false;
    inFlight.current = true;
    setSaving(true);
    setSaveError(false);
    try {
      const res = await fetch("/api/settings/ip-filter", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("ip_filter_save_failed");
      setConfig((await res.json()) as IPFilterConfig);
      // The PUT returns the full config, so a successful save also recovers a failed load.
      setLoadError(false);
      return true;
    } catch {
      setSaveError(true);
      return false;
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  };

  const setMode = (mode: string) => {
    if (mode === "disabled") {
      void updateConfig({ enabled: false });
    } else {
      void updateConfig({ enabled: true, mode });
    }
  };

  // The target is passed explicitly: reading `listTarget` here would read the value React
  // had not committed yet when the button also called setListTarget() in the same click,
  // so each add landed in the list chosen by the PREVIOUS click.
  const addIP = async (target: ListTarget) => {
    const ip = newIP.trim();
    if (!ip) return;
    const key = target === "blacklist" ? "addBlacklist" : "addWhitelist";
    if (await updateConfig({ [key]: ip })) {
      // Keep a newer draft typed while the request was in flight: only clear the field
      // when it still holds the IP that was submitted.
      setNewIP((current) => (current.trim() === ip ? "" : current));
    }
  };

  const removeIP = (ip: string, list: ListTarget) => {
    if (saving) return;
    const key = list === "blacklist" ? "removeBlacklist" : "removeWhitelist";
    void updateConfig({ [key]: ip });
  };

  const removeBan = (ip: string) => {
    if (saving) return;
    void updateConfig({ removeBan: ip });
  };

  const retryLoad = () => {
    // A load must not race an in-flight save: the stale GET could overwrite the freshly
    // saved config (or raise a false load error after the save landed).
    if (inFlight.current || saving) return;
    setLoading(true);
    setLoadError(false);
    setLoadAttempt((attempt) => attempt + 1);
  };

  const activeMode = !config.enabled ? "disabled" : config.mode;

  return (
    <Card title={t("ipAccessControl")} subtitle={t("ipAccessControlDesc")} icon="security">
      {/* Mode selector */}
      <RadioGroup
        aria-label={t("ipAccessMode")}
        columns={4}
        minItemWidth="8rem"
        value={activeMode}
        onValueChange={setMode}
        disabled={loading || saving}
        className="mb-5"
      >
        {MODES.map((m) => (
          <RadioGroupItem
            key={m.value}
            card
            value={m.value}
            label={
              <span className="inline-flex items-center gap-1.5">
                <Icon name={m.icon} size={18} className="text-text-muted" />
                {t(m.labelKey)}
              </span>
            }
          />
        ))}
      </RadioGroup>

      {loadError && (
        <p role="alert" className="mb-4 text-sm text-error">
          {common("failedToLoad")}
          <Button
            variant="ghost"
            size="sm"
            className="ml-3"
            onClick={retryLoad}
            disabled={loading || saving}
          >
            {common("retry")}
          </Button>
        </p>
      )}

      {saveError && (
        <p role="alert" className="mb-4 text-sm text-error">
          {t("settingSaveFailed")}
        </p>
      )}

      {config.enabled && (
        <div className="flex flex-col gap-4">
          {/* Add IP */}
          <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
            <div className="flex-1">
              <Input
                label={t("addIpAddress")}
                placeholder={t("ipAddressPlaceholder")}
                value={newIP}
                onChange={(e) => setNewIP(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !saving && void addIP(listTarget)}
              />
            </div>
            <div className="flex gap-1 pb-[2px]">
              <Button
                size="sm"
                variant={listTarget === "blacklist" ? "danger" : "secondary"}
                disabled={saving}
                onClick={() => {
                  setListTarget("blacklist");
                  void addIP("blacklist");
                }}
              >
                {t("block")}
              </Button>
              <Button
                size="sm"
                variant={listTarget === "whitelist" ? "primary" : "secondary"}
                disabled={saving}
                onClick={() => {
                  setListTarget("whitelist");
                  void addIP("whitelist");
                }}
              >
                {t("allow")}
              </Button>
            </div>
          </div>

          {/* Blacklist */}
          {config.blacklist.length > 0 && (
            <div>
              <p className="ci-eyebrow mb-2" data-weight="medium">
                {t("blocked", { count: config.blacklist.length })}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {config.blacklist.map((ip) => (
                  <ScopeChip
                    key={ip}
                    tone="danger"
                    className="font-mono"
                    onRemove={() => !saving && removeIP(ip, "blacklist")}
                    removeLabel={`${t("remove")} ${ip}`}
                  >
                    {ip}
                  </ScopeChip>
                ))}
              </div>
            </div>
          )}

          {/* Whitelist */}
          {config.whitelist.length > 0 && (
            <div>
              <p className="ci-eyebrow mb-2" data-weight="medium">
                {t("allowed", { count: config.whitelist.length })}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {config.whitelist.map((ip) => (
                  <ScopeChip
                    key={ip}
                    tone="success"
                    className="font-mono"
                    onRemove={() => !saving && removeIP(ip, "whitelist")}
                    removeLabel={`${t("remove")} ${ip}`}
                  >
                    {ip}
                  </ScopeChip>
                ))}
              </div>
            </div>
          )}

          {/* Temp Bans */}
          {config.tempBans.length > 0 && (
            <div>
              <p className="ci-eyebrow mb-2" data-weight="medium">
                {t("temporaryBans", { count: config.tempBans.length })}
              </p>
              <div className="flex flex-col gap-1.5">
                {config.tempBans.map((ban) => (
                  <div
                    key={ban.ip}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg
                               bg-warning-bg border border-warning/30 text-sm"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="font-mono text-xs text-warning shrink-0">{ban.ip}</span>
                      <span className="text-xs text-text-muted truncate">— {ban.reason}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-muted tabular-nums">
                        {t("minLeft", { min: Math.ceil(ban.remainingMs / 60000) })}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        disabled={saving}
                        onClick={() => removeBan(ban.ip)}
                        aria-label={`${t("remove")} ${ban.ip}`}
                      >
                        <Icon name="delete" size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
