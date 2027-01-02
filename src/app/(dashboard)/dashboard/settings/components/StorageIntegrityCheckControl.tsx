"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button, Card } from "@/shared/components";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import Notice from "@/shared/components/Notice";

type IntegrityState = {
  integrityCheck: "ok" | "error" | null;
  lastIntegrityCheckAt: string | number | null;
};

function formatCheckedAt(
  value: IntegrityState["lastIntegrityCheckAt"],
  locale: string
): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleString(locale);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function readIntegrityState(data: unknown): IntegrityState {
  const { integrityCheck: result, lastIntegrityCheckAt: checkedAt } = isRecord(data) ? data : {};
  return {
    integrityCheck: result === "ok" || result === "error" ? result : null,
    lastIntegrityCheckAt: !checkedAt
      ? null
      : typeof checkedAt === "number" || typeof checkedAt === "boolean"
        ? Number(checkedAt)
        : String(checkedAt),
  };
}

function useStoredIntegrity(setState: React.Dispatch<React.SetStateAction<IntegrityState>>) {
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/settings/database");
        if (!res.ok || cancelled) return;
        const data: unknown = await res.json().catch(() => null);
        if (!cancelled && isRecord(data) && data.stats) {
          setState(readIntegrityState(data.stats));
        }
      } catch {
        // Keep the last known state on load failure.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [setState]);
}

export default function StorageIntegrityCheckControl() {
  const locale = useLocale();
  const t = useTranslations("settings");
  const [state, setState] = useState<IntegrityState>({
    integrityCheck: null,
    lastIntegrityCheckAt: null,
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useStoredIntegrity(setState);

  const checkedLabel = formatCheckedAt(state.lastIntegrityCheckAt, locale);

  const handleRunCheck = async () => {
    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await fetch("/api/settings/database/integrity-check", { method: "POST" });
      const data: unknown = await res.json().catch(() => null);
      if (res.ok) {
        setState(readIntegrityState(data));
        setStatus({ type: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: extractApiErrorMessage(data, t("storageIntegrityCheckFailed")),
        });
      }
    } catch {
      setStatus({ type: "error", message: t("storageIntegrityCheckFailed") });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card.Section className="mb-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{t("storageIntegrityCheck")}</p>
          <p className="text-sm text-text-muted">
            {state.integrityCheck === "ok" ? (
              <span className="text-success">{t("storageIntegrityOk")}</span>
            ) : state.integrityCheck === "error" ? (
              <span className="text-error">{t("storageIntegrityError")}</span>
            ) : (
              t("storageIntegrityNotChecked")
            )}
            {checkedLabel ? ` · ${t("storageIntegrityLastCheck", { date: checkedLabel })}` : ""}
          </p>
        </div>
        <Button onClick={handleRunCheck} loading={loading}>
          {t("storageIntegrityRunCheck")}
        </Button>
      </div>
      {status.message ? (
        <Notice variant="critical" className="mt-3">
          {status.message}
        </Notice>
      ) : null}
    </Card.Section>
  );
}
