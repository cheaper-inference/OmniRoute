"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, NumberInput, Toggle } from "@/shared/components";
import { fieldNumber, fieldText } from "./numberFieldText";
import Icon from "@/shared/components/Icon";
import { useTranslations } from "next-intl";
import IconChip from "@/shared/components/IconChip";

type StickyLimit = { input: number | null; display: number };
type RoutingSettings = {
  accountRoundRobin: boolean;
  stickyRoundRobinLimit: StickyLimit;
  comboRoundRobin: boolean;
  comboStickyRoundRobinLimit: StickyLimit;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function routingFields(value: unknown): Record<string, unknown> {
  if (value == null) throw new TypeError("Missing routing settings");
  return isRecord(value) ? value : {};
}

type Translate = ReturnType<typeof useTranslations>;

async function patchSettings(body: Record<string, unknown>): Promise<unknown> {
  const res = await fetch("/api/settings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("settings patch failed");
  return res.json();
}

async function patchComboDefaultsStrategy(strategy: string) {
  const res = await fetch("/api/settings/combo-defaults", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comboDefaults: { strategy } }),
  });
  if (!res.ok) throw new Error("combo-defaults patch failed");
}

function stickyLimit(value: unknown, fallback: number): StickyLimit {
  return {
    input: fieldNumber(value),
    // Keep summary coercion in the render path, outside the settings request's catch.
    get display() {
      const n = typeof value === "number" ? value : parseInt(String(value), 10);
      return Number.isFinite(n) ? n : fallback;
    },
  };
}

/** Loads/persists the routing-strategy settings and tracks loading/busy state.
 * Extracted out of the component body to keep RoutingStrategyCard's own render
 * function under the complexity/size gate. */
function useRoutingStrategySettings() {
  const [settings, setSettings] = useState<RoutingSettings>({
    accountRoundRobin: false,
    stickyRoundRobinLimit: stickyLimit(3, 3),
    comboRoundRobin: false,
    comboStickyRoundRobinLimit: stickyLimit(1, 1),
  });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (!res.ok) return;
        const response: unknown = await res.json();
        if (cancelled) return;
        const data = routingFields(response ?? {});
        setSettings({
          accountRoundRobin: data.fallbackStrategy === "round-robin",
          stickyRoundRobinLimit: stickyLimit(data.stickyRoundRobinLimit ?? 3, 3),
          comboRoundRobin: data.comboStrategy === "round-robin",
          comboStickyRoundRobinLimit: stickyLimit(data.comboStickyRoundRobinLimit ?? 1, 1),
        });
      } catch (e: unknown) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const run = useCallback(async (fn: () => Promise<void>) => {
    setBusy(true);
    try {
      await fn();
    } catch (e: unknown) {
      console.error(e);
    } finally {
      setBusy(false);
    }
  }, []);

  return { settings, setSettings, loading, busy, run };
}

type SectionProps = {
  t: Translate;
  busy: boolean;
  settings: RoutingSettings;
  setSettings: React.Dispatch<React.SetStateAction<RoutingSettings>>;
  run: (fn: () => Promise<void>) => Promise<void>;
};

function AccountRoundRobinSection({ t, busy, settings, setSettings, run }: SectionProps) {
  const accountRoundRobin = settings.accountRoundRobin;
  return (
    <>
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm sm:text-base">{t("accountRoundRobin")}</p>
          <p className="text-xs sm:text-sm text-text-muted">{t("accountRoundRobinDesc")}</p>
        </div>
        <Toggle
          checked={accountRoundRobin}
          ariaLabel={t("accountRoundRobin")}
          disabled={busy}
          onChange={() =>
            run(async () => {
              const next = accountRoundRobin ? "fill-first" : "round-robin";
              const updated = await patchSettings({ fallbackStrategy: next });
              setSettings((prev) => ({
                ...prev,
                accountRoundRobin:
                  (routingFields(updated).fallbackStrategy || next) === "round-robin",
              }));
            })
          }
        />
      </div>

      {accountRoundRobin && (
        <div className="flex items-start sm:items-center justify-between gap-4 pt-2 border-t border-border/50">
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm sm:text-base">{t("stickyLimit")}</p>
            <p className="text-xs sm:text-sm text-text-muted">{t("stickyLimitDesc")}</p>
          </div>
          <NumberInput
            aria-label={t("stickyLimit")}
            min={1}
            max={1000}
            disabled={busy}
            className="w-16 sm:w-20 text-center shrink-0"
            value={settings.stickyRoundRobinLimit.input}
            onValueChange={(value) =>
              setSettings((prev) => ({
                ...prev,
                stickyRoundRobinLimit: stickyLimit(fieldText(value), 3),
              }))
            }
            onValueCommit={(value) =>
              run(async () => {
                const limit = Math.min(1000, Math.max(1, value || 3));
                const updated = await patchSettings({ stickyRoundRobinLimit: limit });
                setSettings((prev) => ({
                  ...prev,
                  stickyRoundRobinLimit: stickyLimit(
                    routingFields(updated).stickyRoundRobinLimit ?? limit,
                    3
                  ),
                }));
              })
            }
          />
        </div>
      )}
    </>
  );
}

function ComboRoundRobinSection({ t, busy, settings, setSettings, run }: SectionProps) {
  const comboRoundRobin = settings.comboRoundRobin;
  return (
    <>
      <div className="flex items-start sm:items-center justify-between gap-4 pt-4 border-t border-border/50">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm sm:text-base">{t("comboRoundRobin")}</p>
          <p className="text-xs sm:text-sm text-text-muted">{t("comboRoundRobinDesc")}</p>
        </div>
        <Toggle
          checked={comboRoundRobin}
          ariaLabel={t("comboRoundRobin")}
          disabled={busy}
          onChange={() =>
            run(async () => {
              const next = comboRoundRobin ? "fallback" : "round-robin";
              const defaultComboStrategy = next === "round-robin" ? "round-robin" : "priority";
              await patchComboDefaultsStrategy(defaultComboStrategy);
              const updated = await patchSettings({ comboStrategy: next });
              setSettings((prev) => ({
                ...prev,
                comboRoundRobin: (routingFields(updated).comboStrategy || next) === "round-robin",
              }));
            })
          }
        />
      </div>

      {comboRoundRobin && (
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div>
            <p className="font-medium">{t("comboStickyLimit")}</p>
            <p className="text-sm text-text-muted">{t("comboStickyLimitDesc")}</p>
          </div>
          <NumberInput
            aria-label={t("comboStickyLimit")}
            min={1}
            max={1000}
            disabled={busy}
            className="w-20 text-center"
            value={settings.comboStickyRoundRobinLimit.input}
            onValueChange={(value) =>
              setSettings((prev) => ({
                ...prev,
                comboStickyRoundRobinLimit: stickyLimit(fieldText(value), 1),
              }))
            }
            onValueCommit={(value) =>
              run(async () => {
                const limit = Math.min(1000, Math.max(1, value || 1));
                const updated = await patchSettings({ comboStickyRoundRobinLimit: limit });
                setSettings((prev) => ({
                  ...prev,
                  comboStickyRoundRobinLimit: stickyLimit(
                    routingFields(updated).comboStickyRoundRobinLimit ?? limit,
                    1
                  ),
                }));
              })
            }
          />
        </div>
      )}
    </>
  );
}

function RoutingSummaryFooter({
  t,
  accountRoundRobin,
  comboRoundRobin,
  accountStickyDisplay,
  comboStickyDisplay,
}: {
  t: Translate;
  accountRoundRobin: boolean;
  comboRoundRobin: boolean;
  accountStickyDisplay: number;
  comboStickyDisplay: number;
}) {
  return (
    <p className="text-xs text-text-muted italic pt-2 border-t border-border/50">
      {accountRoundRobin
        ? t("routingStrategyAccountSummary", { limit: accountStickyDisplay })
        : t("routingStrategyFillFirstSummary")}
      {comboRoundRobin
        ? t("routingStrategyComboSummary", { limit: comboStickyDisplay })
        : t("routingStrategyComboFallbackSummary")}
    </p>
  );
}

/**
 * 9router-style Routing Strategy card (Profile → Routing Strategy parity).
 * Settings → Routing, first card on the page.
 */
export default function RoutingStrategyCard() {
  const t = useTranslations("settings");
  const tc = useTranslations("common");
  const { settings, setSettings, loading, busy, run } = useRoutingStrategySettings();

  const accountRoundRobin = settings.accountRoundRobin;
  const comboRoundRobin = settings.comboRoundRobin;
  const accountStickyDisplay = settings.stickyRoundRobinLimit.display;
  const comboStickyDisplay = settings.comboStickyRoundRobinLimit.display;

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <IconChip className="shrink-0">
          <Icon name="route" size={20} />
        </IconChip>
        <div>
          <h3 className="text-base sm:text-lg">{t("routingStrategyTitle")}</h3>
          <p className="text-xs text-text-muted">{t("routingStrategySubtitle")}</p>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-text-muted">{tc("loading")}</p>
      ) : (
        <div className="flex flex-col gap-4">
          <AccountRoundRobinSection
            t={t}
            busy={busy}
            settings={settings}
            setSettings={setSettings}
            run={run}
          />
          <ComboRoundRobinSection
            t={t}
            busy={busy}
            settings={settings}
            setSettings={setSettings}
            run={run}
          />
          <RoutingSummaryFooter
            t={t}
            accountRoundRobin={accountRoundRobin}
            comboRoundRobin={comboRoundRobin}
            accountStickyDisplay={accountStickyDisplay}
            comboStickyDisplay={comboStickyDisplay}
          />
        </div>
      )}
    </Card>
  );
}
