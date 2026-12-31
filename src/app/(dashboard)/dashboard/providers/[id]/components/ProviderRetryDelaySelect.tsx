"use client";

// Per-provider rate-limit retry delay. Stored in resilience settings as
// `providerQuotaOverrides[providerId].rateLimitCooldownSeconds` and applied by
// open-sse/services/rotationConfig.ts::overrideFor ONLY when the upstream sent no
// retry hint (Retry-After / reset headers / body retryDelay always win). "Auto"
// removes the field so the engine's scaled connection-cooldown backoff applies.

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card, IconChip } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import Select from "@/shared/components/Select";
import { useNotificationStore } from "@/store/notificationStore";

export const RETRY_DELAY_AUTO = "auto";
export const RETRY_DELAY_OPTION_SECONDS = [15, 30, 60, 120, 300, 600, 1800, 3600] as const;

// PATCH replaces the entire map. Preserve opaque fields, including other providers' settings.
type ProviderQuotaOverrideEntry = Record<string, unknown>;
type ProviderQuotaOverrides = Record<string, ProviderQuotaOverrideEntry>;

/**
 * Returns the full `providerQuotaOverrides` map to PATCH (the route replaces the whole map),
 * setting or clearing only `rateLimitCooldownSeconds` for `providerId` and preserving every
 * other provider and every other field (rpm / concurrency / providerConcurrency).
 */
export function computeRetryDelayOverrides(
  current: ProviderQuotaOverrides | null | undefined,
  providerId: string,
  value: string
): ProviderQuotaOverrides {
  const next: ProviderQuotaOverrides = { ...(current || {}) };
  const entry: ProviderQuotaOverrideEntry = { ...(next[providerId] || {}) };
  const seconds = Number(value);
  if (value === RETRY_DELAY_AUTO || !Number.isFinite(seconds) || seconds < 1) {
    delete entry.rateLimitCooldownSeconds;
  } else {
    entry.rateLimitCooldownSeconds = Math.trunc(seconds);
  }
  if (Object.keys(entry).length > 0) next[providerId] = entry;
  else delete next[providerId];
  return next;
}

export function computeDefaultConnectionConcurrencyOverrides(
  current: ProviderQuotaOverrides | null | undefined,
  providerId: string,
  value: string
): ProviderQuotaOverrides {
  const next: ProviderQuotaOverrides = { ...current };
  const entry = { ...(next[providerId] || {}) };
  if (value === RETRY_DELAY_AUTO) delete entry.defaultConnectionConcurrency;
  else entry.defaultConnectionConcurrency = Number(value);
  if (Object.keys(entry).length) next[providerId] = entry;
  else delete next[providerId];
  return next;
}

/** Select value for the stored override ("auto" when unset). */
export function retryDelaySelectValue(
  overrides: ProviderQuotaOverrides | null | undefined,
  providerId: string
): string {
  const seconds = overrides?.[providerId]?.rateLimitCooldownSeconds;
  return typeof seconds === "number" && seconds > 0 ? String(seconds) : RETRY_DELAY_AUTO;
}

function formatSeconds(seconds: number): string {
  if (seconds % 3600 === 0) return `${seconds / 3600}h`;
  if (seconds % 60 === 0) return `${seconds / 60}m`;
  return `${seconds}s`;
}

/** Presets plus a stored non-preset value (set through the API), sorted ascending. */
function retryDelayOptionSeconds(selected: string): number[] {
  const optionSeconds: number[] = [...RETRY_DELAY_OPTION_SECONDS];
  if (selected !== RETRY_DELAY_AUTO && !optionSeconds.includes(Number(selected))) {
    optionSeconds.push(Number(selected));
    optionSeconds.sort((a, b) => a - b);
  }
  return optionSeconds;
}

// Retry delay labels have no interpolation values.
function retryDelayText(
  t: ReturnType<typeof useTranslations<"providers">>,
  key: string,
  fallback: string
): string {
  return t.has?.(key) ? t(key) : fallback;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasOverrides(data: unknown): data is { providerQuotaOverrides: ProviderQuotaOverrides } {
  return (
    isRecord(data) &&
    isRecord(data.providerQuotaOverrides) &&
    Object.values(data.providerQuotaOverrides).every(isRecord)
  );
}

function patchErrorMessage(data: unknown, fallback: string): string {
  const error = isRecord(data) ? data.error : undefined;
  const message = isRecord(error) ? error.message : undefined;
  if (typeof message === "string" && message) return message;
  if (typeof error === "string" && error) return error;
  return fallback;
}

/** Loads `providerQuotaOverrides` once and PATCHes the whole map on change (rolls back on failure). */
function useRetryDelayOverrides(providerId: string) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const [overrides, setOverrides] = useState<ProviderQuotaOverrides>({});
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/resilience", { cache: "no-store" });
        if (!response.ok) return;
        const data: unknown = await response.json();
        if (!cancelled && hasOverrides(data)) {
          setOverrides(data.providerQuotaOverrides);
        }
      } catch (error: unknown) {
        console.error("Failed to load resilience settings:", error);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = useCallback(
    async (value: string) => {
      const previous = overrides;
      const next = value.startsWith("default:")
        ? computeDefaultConnectionConcurrencyOverrides(previous, providerId, value.slice(8))
        : computeRetryDelayOverrides(previous, providerId, value);
      const failedText = retryDelayText(
        t,
        "retryDelayUpdateFailed",
        "Failed to update retry delay"
      );
      setOverrides(next);
      setSaving(true);
      try {
        const response = await fetch("/api/resilience", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ providerQuotaOverrides: next }),
        });
        const data: unknown = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(patchErrorMessage(data, failedText));
        if (hasOverrides(data)) {
          setOverrides(data.providerQuotaOverrides);
        }
        notify.success(retryDelayText(t, "retryDelaySaved", "Retry delay saved"));
      } catch (error: unknown) {
        setOverrides(previous);
        notify.error(error instanceof Error ? error.message : failedText);
      } finally {
        setSaving(false);
      }
    },
    [notify, overrides, providerId, t]
  );

  return { overrides, loaded, saving, handleChange };
}

interface ProviderRetryDelaySelectProps {
  providerId: string;
}

export default function ProviderRetryDelaySelect({ providerId }: ProviderRetryDelaySelectProps) {
  const t = useTranslations("providers");
  const { overrides, loaded, saving, handleChange } = useRetryDelayOverrides(providerId);

  const title = retryDelayText(t, "retryDelayTitle", "Retry delay");
  const selected = retryDelaySelectValue(overrides, providerId);
  const optionSeconds = retryDelayOptionSeconds(selected);

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <h2 className="text-sm">{t("defaultConnectionConcurrencyLabel")}</h2>
          <p className="text-sm text-text-muted">{t("defaultConnectionConcurrencyHint")}</p>
        </div>
        <Select
          aria-label={`∅ → ${t("accountConcurrencyCapLabel")}`}
          compact
          className="w-auto shrink-0"
          value={String(overrides?.[providerId]?.defaultConnectionConcurrency || RETRY_DELAY_AUTO)}
          disabled={!loaded || saving}
          options={[
            { value: RETRY_DELAY_AUTO, label: t("retryDelayAuto") },
            ...[1, 2, 4, 6, 8, 12, 16, 24, 32].map((n) => ({ value: String(n), label: String(n) })),
          ]}
          onChange={(event) => void handleChange(`default:${event.target.value}`)}
        />
      </div>
      <div className="flex items-center gap-3">
        <IconChip tone="warning" shape="circle" className="shrink-0">
          <Icon name="timer" />
        </IconChip>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm">{title}</h2>
          <p className="text-sm text-text-muted">
            {retryDelayText(
              t,
              "retryDelayDesc",
              "How long a connection rests after a rate-limit error when the provider does not say when to retry. Auto uses the built-in backoff; a reset time sent by the provider always wins."
            )}
          </p>
        </div>
        <Select
          aria-label={title}
          compact
          className="w-auto shrink-0"
          value={selected}
          disabled={!loaded || saving}
          options={[
            { value: RETRY_DELAY_AUTO, label: retryDelayText(t, "retryDelayAuto", "Auto") },
            ...optionSeconds.map((seconds) => ({
              value: String(seconds),
              label: formatSeconds(seconds),
            })),
          ]}
          onChange={(event) => void handleChange(event.target.value)}
        />
      </div>
    </Card>
  );
}
