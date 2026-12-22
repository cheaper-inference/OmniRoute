"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Icon from "@/shared/components/Icon";
import Modal from "@/shared/components/Modal";
import Button from "@/shared/components/Button";
import NumberInput from "@/shared/components/NumberInput";
import { translateUsageOrFallback, type UsageTranslationValues } from "./i18nFallback";

export interface QuotaCutoffModalWindow {
  /** Stable key — must match the quota name surfaced by the usage fetcher. */
  key: string;
  /** Human-readable label rendered next to the input. */
  displayName: string;
}

interface QuotaCutoffModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Stable identity used to distinguish refreshes from connection changes. */
  connectionId: string;
  /** Label shown in the modal title. */
  connectionName: string;
  /** Used in the modal title for context (e.g. "(codex)"). */
  provider: string;
  /**
   * Windows this connection exposes — discovered from its live quota cache
   * so the modal works for any provider with usage data, not just providers
   * that registered with quotaPreflight at startup.
   */
  windows: QuotaCutoffModalWindow[];
  /** Currently persisted per-window overrides on the connection. */
  current: Record<string, number> | null;
  /** Per-(provider, window) defaults from resilience settings. */
  providerDefaults: Record<string, number>;
  /** Global fallback used when no provider/window default exists. */
  globalDefaultPercent: number;
  /** True when `providerSpecificData.quotaPreflightEnabled === false` disables preflight cutoffs. */
  quotaPreflightDisabled?: boolean;
  /** True when `providerSpecificData.limitPolicy.enabled === false` disables local limit policy. */
  limitPolicyDisabled?: boolean;
  /** Clears hidden opt-out flags (`quotaPreflightEnabled: false` / `limitPolicy.enabled: false`). */
  onReenableQuotaChecks?: () => Promise<void>;
  /**
   * Called when the user clicks Save. Receives the patch in the same shape
   * the API expects: each window key is either a number (set override) or
   * null (clear that window's override). `null` for the whole patch means
   * "clear every override" — currently invoked via the "Reset all" button.
   */
  onSave: (patch: Record<string, number | null> | null) => Promise<void>;
}

type TranslateFn = (key: string, fallback: string, values?: UsageTranslationValues) => string;

function resolveEffectiveCutoffPatch(
  patch: Record<string, number | null>,
  quotaPreflightDisabled: boolean,
  current: Record<string, number> | null
): Record<string, number | null> | null {
  if (Object.keys(patch).length > 0) return patch;
  if (quotaPreflightDisabled && current && Object.keys(current).length > 0) return { ...current };
  return null;
}

function resolveOptOutWarningCopy(
  quotaPreflightDisabled: boolean,
  limitPolicyDisabled: boolean,
  tr: TranslateFn
): { title: string; description: string } {
  if (quotaPreflightDisabled && limitPolicyDisabled) {
    return {
      title: tr("quotaCutoffsDisabledBothTitle", "Quota checks are disabled for this account"),
      description: tr(
        "quotaCutoffsDisabledBothDesc",
        "Preflight cutoffs (quotaPreflightEnabled: false) and local limit policy (limitPolicy.enabled: false) are disabled. Configured cutoffs are currently ignored until re-enabled or saved."
      ),
    };
  }
  if (quotaPreflightDisabled) {
    return {
      title: tr("quotaCutoffsDisabledTitle", "Quota cutoffs are disabled for this account"),
      description: tr(
        "quotaCutoffsDisabledDesc",
        "Preflight cutoff evaluation is opted out (quotaPreflightEnabled: false). Configured cutoffs are currently ignored until re-enabled or saved."
      ),
    };
  }
  return {
    title: tr("quotaLimitPolicyDisabledTitle", "Local quota limit policy is disabled"),
    description: tr(
      "quotaLimitPolicyDisabledDesc",
      "Local limit policy enforcement is disabled (limitPolicy.enabled: false) on this account. Re-enable it to restore default quota filtering."
    ),
  };
}

function QuotaOptOutWarningBanner({
  quotaPreflightDisabled,
  limitPolicyDisabled,
  reenabling,
  saving,
  onReenable,
  tr,
}: {
  quotaPreflightDisabled: boolean;
  limitPolicyDisabled: boolean;
  reenabling: boolean;
  saving: boolean;
  onReenable?: () => void;
  tr: TranslateFn;
}) {
  if (!quotaPreflightDisabled && !limitPolicyDisabled) return null;
  const { title, description } = resolveOptOutWarningCopy(
    quotaPreflightDisabled,
    limitPolicyDisabled,
    tr
  );
  return (
    <div
      role="alert"
      data-quota-optout-warning
      className="mb-4 rounded-lg border border-warning/40 bg-warning-bg p-3 text-xs text-text-main"
    >
      <div className="flex items-start gap-2">
        <Icon name="warning" size={16} className="mt-0.5 shrink-0 text-warning" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="font-medium text-text-main">{title}</div>
          <p className="text-text-muted leading-relaxed">{description}</p>
          {onReenable && (
            <div className="pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={onReenable}
                loading={reenabling}
                disabled={saving}
                className="border-warning/50 text-warning"
              >
                {tr("quotaCutoffsReenableButton", "Re-enable quota checks")}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function QuotaCutoffModal({
  isOpen,
  onClose,
  connectionId,
  connectionName,
  provider,
  windows,
  current,
  providerDefaults,
  globalDefaultPercent,
  quotaPreflightDisabled = false,
  limitPolicyDisabled = false,
  onReenableQuotaChecks,
  onSave,
}: QuotaCutoffModalProps) {
  const t = useTranslations("usage");
  const tr = (key: string, fallback: string, values?: UsageTranslationValues) =>
    translateUsageOrFallback(t, key, fallback, values);
  // Local draft: string per window so empty-string means "inherit".
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [reenabling, setReenabling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wasOpenRef = useRef(false);
  const seededConnectionIdRef = useRef<string | null>(null);

  // Reset drafts whenever the modal opens against a new connection.
  useEffect(() => {
    const shouldSeed =
      isOpen && (!wasOpenRef.current || seededConnectionIdRef.current !== connectionId);
    wasOpenRef.current = isOpen;
    if (!shouldSeed) return;

    seededConnectionIdRef.current = connectionId;
    const initial: Record<string, string> = {};
    for (const w of windows) {
      const persisted = current?.[w.key];
      initial[w.key] = typeof persisted === "number" ? String(persisted) : "";
    }
    setDrafts(initial);
    setError(null);
  }, [isOpen, connectionId, windows, current]);

  const resolveDefaultFor = (windowKey: string): number =>
    typeof providerDefaults[windowKey] === "number"
      ? providerDefaults[windowKey]
      : globalDefaultPercent;

  const buildPatch = (): Record<string, number | null> | "invalid" => {
    const patch: Record<string, number | null> = {};
    for (const w of windows) {
      const raw = (drafts[w.key] ?? "").trim();
      if (raw === "") {
        // Only emit an explicit null when there was previously an override
        // to clear; otherwise just omit the key.
        if (current?.[w.key] !== undefined) patch[w.key] = null;
        continue;
      }
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 0 || n > 100) return "invalid";
      if (current?.[w.key] !== n) patch[w.key] = n;
    }
    return patch;
  };

  const handleSave = async () => {
    const patch = buildPatch();
    if (patch === "invalid") {
      setError(tr("quotaThresholdInvalid", "Enter a whole number from 0 to 100."));
      return;
    }
    const effectivePatch = resolveEffectiveCutoffPatch(patch, quotaPreflightDisabled, current);
    if (!effectivePatch) {
      onClose();
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave(effectivePatch);
      onClose();
    } catch (err: any) {
      setError(err?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleReenable = async () => {
    if (!onReenableQuotaChecks) return;
    setReenabling(true);
    setError(null);
    try {
      await onReenableQuotaChecks();
    } catch (err: any) {
      setError(err?.message || "Failed to re-enable quota checks");
    } finally {
      setReenabling(false);
    }
  };

  const handleResetAll = async () => {
    setSaving(true);
    setError(null);
    try {
      await onSave(null);
      onClose();
    } catch (err: any) {
      setError(err?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const busy = saving || reenabling;
  const hasAnyOverride =
    current !== null && current !== undefined && Object.keys(current).length > 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={tr("quotaCutoffsTitle", `Quota cutoffs for ${connectionName} (${provider})`, {
        name: connectionName,
        provider,
      })}
      size="md"
      footer={
        <>
          {hasAnyOverride && (
            <Button variant="ghost" onClick={handleResetAll} disabled={busy}>
              {tr("quotaCutoffsResetAll", "Reset all")}
            </Button>
          )}
          <Button variant="ghost" onClick={onClose} disabled={busy}>
            {tr("cancel", "Cancel")}
          </Button>
          <Button onClick={handleSave} loading={saving} disabled={reenabling}>
            {tr("save", "Save")}
          </Button>
        </>
      }
    >
      <QuotaOptOutWarningBanner
        quotaPreflightDisabled={quotaPreflightDisabled}
        limitPolicyDisabled={limitPolicyDisabled}
        reenabling={reenabling}
        saving={saving}
        onReenable={onReenableQuotaChecks ? handleReenable : undefined}
        tr={tr}
      />
      <p className="text-sm text-text-muted mb-4">
        {tr(
          "quotaCutoffsExplainer",
          "Override the minimum remaining quota percentage where this account stops being selected for each quota window. Leave blank to inherit the provider default."
        )}
      </p>
      <div className="space-y-3">
        {windows.length === 0 && (
          <div className="text-sm text-text-muted italic">
            {tr("quotaCutoffsNoWindows", "No quota windows are available for this account yet.")}
          </div>
        )}
        {windows.map((w) => {
          const persisted = current?.[w.key];
          const resolvedDefault = resolveDefaultFor(w.key);
          const placeholder = `${resolvedDefault}`;
          const isOverride =
            typeof persisted === "number" && (drafts[w.key] ?? "") === String(persisted);
          return (
            <div key={w.key} className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-text-main">{w.displayName}</div>
                <div className="text-2xs text-text-muted">
                  {tr("quotaCutoffsDefaultHint", `Default min remaining: ${resolvedDefault}%`, {
                    default: resolvedDefault,
                  })}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <NumberInput
                  min={0}
                  max={100}
                  step={1}
                  value={(drafts[w.key] ?? "") === "" ? null : Number(drafts[w.key])}
                  placeholder={placeholder}
                  disabled={busy}
                  aria-label={w.displayName}
                  onValueChange={(value) =>
                    setDrafts((prev) => ({ ...prev, [w.key]: value === null ? "" : String(value) }))
                  }
                  className="w-20"
                  inputClassName={`text-center ${isOverride ? "border-primary/40" : ""}`}
                />
                <span className="text-xs text-text-muted">%</span>
              </div>
            </div>
          );
        })}
      </div>
      {error && (
        <div className="mt-3 text-sm text-error flex items-center gap-1.5">
          <Icon name="error" size={16} />
          {error}
        </div>
      )}
    </Modal>
  );
}
