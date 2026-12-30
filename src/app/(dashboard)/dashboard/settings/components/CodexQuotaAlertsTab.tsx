"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card, Toggle } from "@/shared/components";
import Icon from "@/shared/components/Icon";

type SaveStatus = "" | "saved" | "loadError" | "saveError";

function QuotaAlertsStatus({ status }: { status: SaveStatus }) {
  const t = useTranslations("settings");
  if (status === "") return null;
  if (status === "saved") {
    return (
      <span role="status" className="text-xs font-medium text-success flex items-center gap-1">
        <Icon name="check_circle" size={14} /> {t("saved")}
      </span>
    );
  }
  return (
    <span role="alert" className="text-xs font-medium text-error flex items-center gap-1">
      <Icon name="error" size={14} />{" "}
      {t(status === "loadError" ? "codexQuotaAlertsLoadError" : "codexQuotaAlertsSaveError")}
    </span>
  );
}

export default function CodexQuotaAlertsTab() {
  const t = useTranslations("settings");
  const [enabled, setEnabled] = useState(false);
  // Stays false when the read fails: an unknown setting is not shown as an editable "off".
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<SaveStatus>("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/settings")
      .then((res) => {
        if (!res.ok) throw new Error("load failed");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setEnabled(data?.codexQuotaAlerts?.enabled === true);
        setLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setStatus("loadError");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const save = async (next: boolean) => {
    if (saving || !loaded) return;
    const previous = enabled;
    setEnabled(next);
    setSaving(true);
    setStatus("");
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codexQuotaAlerts: { enabled: next } }),
      });
      if (!res.ok) throw new Error("save failed");
      setStatus("saved");
    } catch {
      setEnabled(previous);
      setStatus("saveError");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card
      icon="notifications"
      title={t("codexQuotaAlertsTitle")}
      subtitle={t("codexQuotaAlertsDesc")}
      action={
        <div className="flex items-center gap-3">
          <QuotaAlertsStatus status={status} />
          <Toggle
            checked={enabled}
            onChange={(value) => void save(value)}
            disabled={!loaded || saving}
            ariaLabel={t("codexQuotaAlertsTitle")}
          />
        </div>
      }
    >
      <p className="text-xs text-text-muted flex items-start gap-1.5 leading-relaxed">
        <Icon name="info" size={14} className="mt-0.5" />
        <span>{t("codexQuotaAlertsHint")}</span>
      </p>
    </Card>
  );
}
