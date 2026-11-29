"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useNotificationStore } from "@/store/notificationStore";
import {
  Button,
  Input,
  Modal,
  Notice,
  SegmentedControl,
  SegmentedPanel,
  SegmentedTabs,
  Textarea,
} from "@/shared/components";

interface ImportMistralVibeAuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

interface RuntimeStatus {
  hasLocalEnvKey: boolean;
  envPath: string;
}

function extractMistralApiKey(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const lines = trimmed.split(/\r?\n/);
  let sawKeyValueSyntax = false;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const withoutExport = line.startsWith("export ") ? line.slice(7).trim() : line;
    const sep = withoutExport.indexOf("=");
    if (sep > 0) {
      sawKeyValueSyntax = true;
      const key = withoutExport.slice(0, sep).trim();
      if (key === "MISTRAL_API_KEY") {
        let value = withoutExport.slice(sep + 1).trim();
        if (
          value.length >= 2 &&
          ((value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'")))
        ) {
          value = value.slice(1, -1);
        }
        return value.trim() || null;
      }
    }
  }

  if (sawKeyValueSyntax) return null;
  if (lines.filter((l) => l.trim() && !l.trim().startsWith("#")).length === 1) {
    return trimmed;
  }
  return null;
}

export default function ImportMistralVibeAuthModal({
  onClose,
  onSuccess,
}: ImportMistralVibeAuthModalProps) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();

  const [tab, setTab] = useState<"auto" | "upload" | "paste">("auto");
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus | null>(null);
  const [checkingLocal, setCheckingLocal] = useState(true);
  const [pasteText, setPasteText] = useState("");
  const [detectedKey, setDetectedKey] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/providers/mistral-vibe/runtime-status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RuntimeStatus | null) => {
        if (active && data) setRuntimeStatus(data);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setCheckingLocal(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function applyInputText(raw: string) {
    if (!raw.trim()) {
      setDetectedKey(null);
      setParseError(null);
      return;
    }
    const key = extractMistralApiKey(raw);
    if (!key) {
      setDetectedKey(null);
      setParseError(t("mistralVibeInvalidInput"));
      return;
    }
    setDetectedKey(key);
    setParseError(null);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      applyInputText(String(ev.target?.result ?? ""));
    };
    reader.readAsText(file);
  }

  async function handleAutoImport() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/oauth/mistral-vibe/auto-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || t("mistralVibeAutoImportFailed"));
        return;
      }
      notify.success(t("mistralVibeAutoImportSuccess"));
      onSuccess();
    } catch {
      setError(t("mistralVibeAutoImportFailed"));
    } finally {
      setLoading(false);
    }
  }

  async function handleImportToken() {
    if (!detectedKey) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/oauth/mistral-vibe/import-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: detectedKey }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || t("mistralVibeImportFailed"));
        return;
      }
      notify.success(t("mistralVibeImportSuccess"));
      onSuccess();
    } catch {
      setError(t("mistralVibeImportFailed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal isOpen onClose={onClose} title={t("mistralVibeImportTitle")} size="md">
      <div className="flex flex-col gap-4">
        <p className="text-sm text-text-muted">
          {t.rich("mistralVibeImportDescription", {
            envPath: (chunks) => <code>{chunks}</code>,
          })}
        </p>

        <SegmentedTabs
          value={tab}
          onChange={(next) => {
            setTab(next as typeof tab);
            setError(null);
          }}
          className="gap-4"
        >
          <SegmentedControl
            semantics="tabs"
            size="sm"
            options={[
              { value: "auto", label: t("mistralVibeTabAutoDetect") },
              { value: "upload", label: t("mistralVibeTabUpload") },
              { value: "paste", label: t("mistralVibeTabPaste") },
            ]}
          />

          <SegmentedPanel value="auto" className="flex flex-col gap-3">
            {checkingLocal ? (
              <p className="text-sm text-text-muted">{t("checking")}</p>
            ) : runtimeStatus?.hasLocalEnvKey ? (
              <Notice variant="success" icon="check_circle">
                {t("mistralVibeLocalEnvFound", { envPath: runtimeStatus.envPath })}
              </Notice>
            ) : (
              <Notice variant="warning" icon="info">
                {t("mistralVibeLocalEnvMissing", {
                  envPath: runtimeStatus?.envPath || "$VIBE_HOME/.env",
                })}
              </Notice>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={onClose} disabled={loading}>
                {t("cancel")}
              </Button>
              <Button
                onClick={handleAutoImport}
                loading={loading}
                disabled={checkingLocal || !runtimeStatus?.hasLocalEnvKey}
              >
                {t("mistralVibeAutoImportButton")}
              </Button>
            </div>
          </SegmentedPanel>

          <SegmentedPanel value="upload" className="flex flex-col gap-3">
            <Input
              type="file"
              accept=".env,.txt,text/plain"
              aria-label={t("mistralVibeUploadLabel")}
              onChange={handleFileChange}
              inputClassName="cursor-pointer py-1 file:mr-3 file:rounded file:border-0 file:bg-bg-subtle file:px-3 file:py-1 file:text-sm file:font-medium file:text-text-main"
            />
          </SegmentedPanel>

          <SegmentedPanel value="paste" className="flex flex-col gap-3">
            <Textarea
              mono
              className="h-28 resize-none text-sm"
              aria-label={t("mistralVibePasteLabel")}
              placeholder={t("mistralVibePastePlaceholder")}
              value={pasteText}
              onChange={(e) => {
                setPasteText(e.target.value);
                applyInputText(e.target.value);
              }}
            />
          </SegmentedPanel>
        </SegmentedTabs>

        {tab !== "auto" && parseError && <p className="text-sm text-error">{parseError}</p>}

        {tab !== "auto" && detectedKey && (
          <Notice variant="success" icon="check_circle">
            {t("mistralVibeValidKeyDetected")}
          </Notice>
        )}

        {error && <p className="text-sm text-error">{error}</p>}

        {tab !== "auto" && (
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={onClose} disabled={loading}>
              {t("cancel")}
            </Button>
            <Button onClick={handleImportToken} loading={loading} disabled={!detectedKey}>
              {loading ? t("mistralVibeSaving") : t("mistralVibeSaveConnection")}
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
