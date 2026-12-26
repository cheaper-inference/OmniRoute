"use client";

import { useState, useEffect, useEffectEvent, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Slider } from "@omniroute/ui-kit/slider";
import { Button, Card, Toggle } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import IconChip from "@/shared/components/IconChip";
import { useResetTimeout } from "@/shared/hooks/useResetTimeout";

interface ModelsDevStatus {
  enabled: boolean;
  lastSync: string | null;
  lastSyncModelCount: number;
  lastSyncCapabilityCount: number;
  nextSync: string | null;
  intervalMs: number;
  providerCount: number;
  modelCount: number;
  capabilityCount: number;
}

interface SyncResult {
  success: boolean;
  modelCount: number;
  providerCount: number;
  capabilityCount: number;
  error?: string;
}

// Slider works in "checkpoint space": position p ∈ [0, 3] maps linearly onto
// these hour values, so the evenly spaced tick labels always match the thumb.
const INTERVAL_CHECKPOINTS = [1, 6, 24, 168];
const SNAP_THRESHOLD = 0.15;

function positionToHours(pos: number): number {
  const p = Math.min(INTERVAL_CHECKPOINTS.length - 1, Math.max(0, pos));
  const lower = Math.floor(p);
  const upper = Math.ceil(p);
  if (lower === upper) return INTERVAL_CHECKPOINTS[lower];
  const t = p - lower;
  return Math.round(
    INTERVAL_CHECKPOINTS[lower] + (INTERVAL_CHECKPOINTS[upper] - INTERVAL_CHECKPOINTS[lower]) * t
  );
}

function hoursToPosition(hours: number): number {
  const cps = INTERVAL_CHECKPOINTS;
  if (hours <= cps[0]) return 0;
  for (let i = 0; i < cps.length - 1; i++) {
    if (hours <= cps[i + 1]) {
      return i + (hours - cps[i]) / (cps[i + 1] - cps[i]);
    }
  }
  return cps.length - 1;
}

// Magnetic checkpoints: snap to a reference point when released nearby,
// otherwise keep the freely chosen position.
function snapPosition(pos: number): number {
  for (let i = 0; i < INTERVAL_CHECKPOINTS.length; i++) {
    if (Math.abs(pos - i) <= SNAP_THRESHOLD) return i;
  }
  return pos;
}

function formatInterval(hours: number): string {
  return hours === 168 ? "7d" : `${hours}h`;
}

// One kit slider mark per checkpoint position (0..3), labelled 1h / 6h / 24h / 7d.
const INTERVAL_MARKS = INTERVAL_CHECKPOINTS.map((hours, position) => ({
  value: position,
  label: formatInterval(hours),
}));

async function fetchSyncStatusData(): Promise<ModelsDevStatus | null> {
  try {
    const res = await fetch("/api/settings/models-dev?action=status");
    if (res.ok) return (await res.json()) as ModelsDevStatus;
  } catch {
    // Silently fail — sync may not be initialized yet
  }
  return null;
}

export default function ModelsDevSyncTab() {
  const t = useTranslations("settings");
  const [status, setStatus] = useState<ModelsDevStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [intervalHours, setIntervalHours] = useState(24);
  const [draftPos, setDraftPos] = useState(2);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );
  const { schedule } = useResetTimeout();
  const showLoadError = useEffectEvent(() =>
    setFeedback({ type: "error", message: t("errorPage.title") })
  );

  const fetchStatus = useCallback(async () => {
    const data = await fetchSyncStatusData();
    if (data) setStatus(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [statusData, settingsData] = await Promise.all([
          fetchSyncStatusData(),
          fetch("/api/settings").then((r) => (r.ok ? r.json() : null)),
        ]);
        if (cancelled) return;
        if (statusData) setStatus(statusData);
        if (settingsData) {
          setEnabled(settingsData.modelsDevSyncEnabled === true);
          const intervalMs = settingsData.modelsDevSyncInterval || 86400000;
          const hours = Math.round(intervalMs / 3600000);
          setIntervalHours(hours);
          setDraftPos(hoursToPosition(hours));
        }
      } catch (err) {
        console.error("Failed to fetch models.dev settings:", err);
        if (!cancelled) showLoadError();
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const triggerSync = async () => {
    setSyncing(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/settings/models-dev", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync" }),
      });
      if (res.ok) {
        const result: SyncResult = await res.json();
        if (result.success) {
          setFeedback({
            type: "success",
            message: t("modelsDevSyncResult", {
              models: result.modelCount,
              capabilities: result.capabilityCount,
            }),
          });
          fetchStatus();
        } else {
          setFeedback({ type: "error", message: result.error || t("syncFailed") });
        }
      } else {
        setFeedback({ type: "error", message: t("syncFailed") });
      }
    } catch {
      setFeedback({ type: "error", message: t("modelsDevNetworkError") });
    } finally {
      setSyncing(false);
      schedule(() => setFeedback(null), 5000);
    }
  };

  const toggleEnabled = async () => {
    const newVal = !enabled;
    setEnabled(newVal);
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modelsDevSyncEnabled: newVal }),
      });
      if (!res.ok) {
        setEnabled(!newVal);
        setFeedback({ type: "error", message: t("enableSyncError") });
      } else {
        setFeedback({ type: "success", message: t("savedSuccessfully") });
      }
    } catch {
      setEnabled(!newVal);
      setFeedback({ type: "error", message: t("modelsDevNetworkError") });
    } finally {
      setSaving(false);
      schedule(() => setFeedback(null), 3000);
    }
  };

  const updateInterval = async (hours: number) => {
    const oldInterval = intervalHours;
    setIntervalHours(hours);
    setDraftPos(hoursToPosition(hours));
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modelsDevSyncInterval: hours * 3600000 }),
      });
      if (!res.ok) {
        setIntervalHours(oldInterval);
        setDraftPos(hoursToPosition(oldInterval));
        setFeedback({ type: "error", message: t("enableSyncError") });
      } else {
        setFeedback({ type: "success", message: t("savedSuccessfully") });
      }
    } catch {
      setIntervalHours(oldInterval);
      setDraftPos(hoursToPosition(oldInterval));
      setFeedback({ type: "error", message: t("modelsDevNetworkError") });
    } finally {
      schedule(() => setFeedback(null), 3000);
    }
  };

  // Commit on release: snap to a checkpoint when near one, else keep free value.
  const commitDraftInterval = () => {
    const snapped = snapPosition(draftPos);
    if (snapped !== draftPos) setDraftPos(snapped);
    updateInterval(positionToHours(snapped));
  };

  if (loading) {
    return (
      <Card>
        <div className="flex items-center gap-3">
          <IconChip>
            <Icon name="sync" size={20} />
          </IconChip>
          <div>
            <h3 className="ci-heading" data-size="lg">
              {t("modelsDevTitle")}
            </h3>
            <p className="text-sm text-text-muted">{t("modelsDevDesc")}</p>
          </div>
        </div>
        <div className="mt-4 text-sm text-text-muted">{t("loading")}...</div>
      </Card>
    );
  }

  const formatLastSync = (iso: string | null) => {
    if (!iso) return t("never");
    const d = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return t("justNow");
    if (diffMin < 60) return t("minutesAgo", { count: diffMin });
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return t("hoursAgo", { count: diffHr });
    return d.toLocaleDateString();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Main sync card */}
      <Card>
        <div className="flex items-center gap-3 mb-5">
          <IconChip>
            <Icon name="database" size={20} />
          </IconChip>
          <div>
            <h3 className="ci-heading" data-size="lg">
              {t("modelsDevTitle")}
            </h3>
            <p className="text-sm text-text-muted">{t("modelsDevDesc")}</p>
          </div>
          {feedback && (
            <span
              className={`ml-auto text-xs font-medium flex items-center gap-1 ${
                feedback.type === "success" ? "text-success" : "text-error"
              }`}
            >
              <Icon name={feedback.type === "success" ? "check_circle" : "error"} size={14} />{" "}
              {feedback.message}
            </span>
          )}
        </div>

        {/* Enable toggle */}
        <Card.Section className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-medium">{t("modelsDevEnabled")}</p>
            <p className="text-xs text-text-muted mt-0.5">{t("modelsDevEnabledDesc")}</p>
          </div>
          <Toggle
            checked={enabled}
            onChange={toggleEnabled}
            disabled={saving}
            ariaLabel={t("modelsDevEnabled")}
          />
        </Card.Section>

        {/* Sync interval */}
        {enabled && (
          // dir="ltr": the kit places marks with `left`, so in an RTL page the 1h mark would
          // sit at the 7d end of the (mirrored) track. Pinning the slider LTR keeps them aligned.
          <Card.Section dir="ltr" className="mb-4">
            <Slider
              label={t("modelsDevInterval")}
              min={0}
              max={INTERVAL_CHECKPOINTS.length - 1}
              step="any"
              value={draftPos}
              onValueChange={setDraftPos}
              formatValue={(pos) => formatInterval(positionToHours(pos))}
              onMouseUp={commitDraftInterval}
              onTouchEnd={commitDraftInterval}
              onBlur={commitDraftInterval}
              marks={INTERVAL_MARKS}
              // The kit marks are aria-hidden and the input runs 0..3: speak the interval.
              aria-valuetext={formatInterval(positionToHours(draftPos))}
            />
          </Card.Section>
        )}

        {/* Manual sync button */}
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            icon="sync"
            loading={syncing}
            onClick={triggerSync}
            disabled={syncing}
          >
            {syncing ? t("syncing") : t("syncNow")}
          </Button>
          {status?.lastSync && (
            <span className="text-xs text-text-muted">
              {t("lastSync")}: {formatLastSync(status.lastSync)}
            </span>
          )}
        </div>
      </Card>

      {/* Stats card */}
      {status && (status.providerCount > 0 || status.modelCount > 0) && (
        <Card>
          <div className="flex items-center gap-3 mb-5">
            <IconChip>
              <Icon name="bar_chart" size={20} />
            </IconChip>
            <div>
              <h3 className="ci-heading" data-size="lg">
                {t("modelsDevStats")}
              </h3>
              <p className="text-sm text-text-muted">{t("modelsDevStatsDesc")}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card.Section className="text-center">
              <p className="text-2xl font-semibold text-info">
                {status.providerCount.toLocaleString()}
              </p>
              <p className="text-xs text-text-muted mt-1">{t("providers")}</p>
            </Card.Section>
            <Card.Section className="text-center">
              <p className="text-2xl font-semibold text-success">
                {status.modelCount.toLocaleString()}
              </p>
              <p className="text-xs text-text-muted mt-1">{t("modelsWithPricing")}</p>
            </Card.Section>
            <Card.Section className="text-center">
              <p className="text-2xl font-semibold text-primary">
                {status.capabilityCount.toLocaleString()}
              </p>
              <p className="text-xs text-text-muted mt-1">{t("capabilities")}</p>
            </Card.Section>
            <Card.Section className="text-center">
              <p className="text-2xl font-semibold text-warning">
                {status.lastSyncModelCount > 0 ? status.lastSyncModelCount.toLocaleString() : "—"}
              </p>
              <p className="text-xs text-text-muted mt-1">{t("lastSyncCount")}</p>
            </Card.Section>
          </div>

          {status.lastSync && (
            <div className="mt-4 text-xs text-text-muted text-center">
              {t("lastSyncFull")}: {new Date(status.lastSync).toLocaleString()}
            </div>
          )}
        </Card>
      )}

      {/* Info card */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <IconChip>
            <Icon name="info" size={20} />
          </IconChip>
          <div>
            <h3 className="ci-heading" data-size="lg">
              {t("modelsDevInfo")}
            </h3>
          </div>
        </div>
        <div className="text-sm text-text-muted space-y-2">
          <p>{t("modelsDevInfoDesc")}</p>
          <p>{t("modelsDevInfoResolution")}</p>
          <p className="text-xs font-mono bg-surface/50 p-2 rounded">{t("modelsDevInfoOrder")}</p>
        </div>
      </Card>
    </div>
  );
}
