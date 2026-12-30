"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Button, Card, NumberInput } from "@/shared/components";
import {
  DEFAULT_REQUEST_BODY_LIMIT_MB,
  MAX_REQUEST_BODY_LIMIT_MB,
  MIN_REQUEST_BODY_LIMIT_MB,
} from "@/shared/constants/bodySize";
import { useTranslations } from "next-intl";
import { fieldNumber, fieldText } from "./numberFieldText";

type Message = { type: "success" | "error"; text: string };

function readBodyLimit(settings: unknown): unknown {
  if (settings == null) throw new TypeError("Missing request limit settings");
  return typeof settings === "object" && "maxBodySizeMb" in settings
    ? settings.maxBodySizeMb
    : undefined;
}

function normalizeInputValue(value: unknown): string {
  return typeof value === "number" && Number.isFinite(value)
    ? String(value)
    : String(DEFAULT_REQUEST_BODY_LIMIT_MB);
}

export default function RequestLimitsTab() {
  const t = useTranslations("settings");
  const [value, setValue] = useState(String(DEFAULT_REQUEST_BODY_LIMIT_MB));
  const [savedValue, setSavedValue] = useState(String(DEFAULT_REQUEST_BODY_LIMIT_MB));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/settings")
      .then((response) => {
        if (!response.ok) throw new Error(`Settings API returned ${response.status}`);
        return response.json();
      })
      .then((settings: unknown) => {
        if (!active) return;
        const nextValue = normalizeInputValue(readBodyLimit(settings));
        setValue(nextValue);
        setSavedValue(nextValue);
      })
      .catch((error: unknown) => {
        console.error("Failed to load request limit settings:", error);
        if (active) {
          setMessage({ type: "error", text: t("requestBodyLimitLoadFailed") });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [t]);

  const validationError = useMemo(() => {
    const trimmed = value.trim();
    if (!trimmed) return t("requestBodyLimitEmptyError");

    const parsed = Number(trimmed);
    if (!Number.isInteger(parsed)) return t("requestBodyLimitWholeNumberError");
    if (parsed < MIN_REQUEST_BODY_LIMIT_MB) {
      return t("requestBodyLimitMinimumError", { min: MIN_REQUEST_BODY_LIMIT_MB });
    }
    if (parsed > MAX_REQUEST_BODY_LIMIT_MB) {
      return t("requestBodyLimitMaximumError", { max: MAX_REQUEST_BODY_LIMIT_MB });
    }

    return null;
  }, [t, value]);

  const dirty = value.trim() !== savedValue;

  const saveLimit = useCallback(async () => {
    if (validationError || !dirty) return;

    const nextValue = Number(value.trim());
    setSaving(true);
    setMessage(null);

    try {
      const response = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maxBodySizeMb: nextValue }),
      });

      if (!response.ok) throw new Error(`Settings API returned ${response.status}`);

      const settings: unknown = await response.json();
      const saved = normalizeInputValue(readBodyLimit(settings) ?? nextValue);
      setValue(saved);
      setSavedValue(saved);
      setMessage({ type: "success", text: t("requestBodyLimitSaveSuccess") });
    } catch (error: unknown) {
      console.error("Failed to save request body limit:", error);
      setMessage({ type: "error", text: t("requestBodyLimitSaveFailed") });
    } finally {
      setSaving(false);
    }
  }, [dirty, t, validationError, value]);

  return (
    <Card title={t("requestBodyLimitTitle")} subtitle={t("requestBodyLimitDescription")}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <NumberInput
            id="request-body-limit-mb"
            label={t("requestBodyLimitInputLabel")}
            suffix="MB"
            min={MIN_REQUEST_BODY_LIMIT_MB}
            max={MAX_REQUEST_BODY_LIMIT_MB}
            // The screen shows its own range error; the field does not replace the value.
            clamp={false}
            step={1}
            value={fieldNumber(value)}
            onValueChange={(next) => {
              setValue(fieldText(next));
              setMessage(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && dirty) void saveLimit();
            }}
            error={validationError || undefined}
            className="w-40"
            disabled={loading || saving}
          />
          <Button
            size="sm"
            variant="primary"
            className="mb-1"
            disabled={loading || Boolean(validationError) || !dirty}
            onClick={saveLimit}
          >
            {saving ? t("requestBodyLimitSaving") : t("requestBodyLimitSave")}
          </Button>
          {dirty && (
            <span className="pb-2.5 text-xs text-text-muted">
              {t("requestBodyLimitCurrent", { value: savedValue })}
            </span>
          )}
        </div>
        <p className="text-xs text-text-muted">{t("requestBodyLimitChatHint")}</p>
        {message && (
          <p
            role={message.type === "success" ? "status" : "alert"}
            className={`text-xs ${message.type === "success" ? "text-success" : "text-error"}`}
          >
            {message.text}
          </p>
        )}
      </div>
    </Card>
  );
}
