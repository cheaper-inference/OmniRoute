"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { Card, Select } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import {
  DEFAULT_RESPONSES_PREVIOUS_RESPONSE_ID_MODE,
  RESPONSES_PREVIOUS_RESPONSE_ID_MODES,
  type ResponsesPreviousResponseIdMode,
} from "@/shared/constants/responsesPreviousResponseId";
import IconChip from "@/shared/components/IconChip";
import { useResetTimeout } from "@/shared/hooks/useResetTimeout";

const MODE_SET = new Set<string>(RESPONSES_PREVIOUS_RESPONSE_ID_MODES);

function normalizeMode(value: unknown): ResponsesPreviousResponseIdMode {
  return typeof value === "string" && MODE_SET.has(value)
    ? (value as ResponsesPreviousResponseIdMode)
    : DEFAULT_RESPONSES_PREVIOUS_RESPONSE_ID_MODE;
}

export default function ResponsesStatePolicyTab() {
  const [mode, setMode] = useState<ResponsesPreviousResponseIdMode>(
    DEFAULT_RESPONSES_PREVIOUS_RESPONSE_ID_MODE
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"" | "saved" | "error">("");
  const { schedule } = useResetTimeout();
  const t = useTranslations("settings");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setMode(normalizeMode(data?.responsesPreviousResponseIdMode));
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const save = async (nextMode: ResponsesPreviousResponseIdMode) => {
    if (saving || loading || nextMode === mode) return;
    const previousMode = mode;
    setMode(nextMode);
    setSaving(true);
    setStatus("");

    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responsesPreviousResponseIdMode: nextMode }),
      });
      if (!res.ok) {
        setMode(previousMode);
        setStatus("error");
        return;
      }
      setStatus("saved");
      schedule(() => setStatus(""), 2000);
    } catch {
      setMode(previousMode);
      setStatus("error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <div className="flex items-center gap-3 mb-3">
        <IconChip>
          <Icon name="account_tree" size={20} />
        </IconChip>
        <div className="flex-1">
          <h3 className="ci-heading" data-size="lg">
            {t("responsesStateTitle")}
          </h3>
          <p className="text-sm text-text-muted">{t("responsesStateDesc")}</p>
        </div>
        <div className="min-w-[7rem] flex justify-end">
          {status === "saved" && (
            <span className="text-xs font-medium text-success flex items-center gap-1">
              <Icon name="check_circle" size={14} /> {t("saved")}
            </span>
          )}
          {status === "error" && (
            <span className="text-xs font-medium text-error flex items-center gap-1">
              <Icon name="error" size={14} /> {t("responsesStateSaveError")}
            </span>
          )}
        </div>
      </div>

      <Select
        label={t("responsesStateModeLabel")}
        value={mode}
        disabled={loading || saving}
        onChange={(e) => save(normalizeMode(e.target.value))}
        options={[
          { value: "auto", label: t("responsesStateModeAuto") },
          { value: "strip", label: t("responsesStateModeStrip") },
          { value: "preserve", label: t("responsesStateModePreserve") },
        ]}
      />

      <p className="mt-4 text-xs text-text-muted flex items-start gap-1.5 leading-relaxed">
        <Icon name="info" size={14} className="mt-0.5" />
        <span>{t("responsesStateHint")}</span>
      </p>
    </Card>
  );
}
