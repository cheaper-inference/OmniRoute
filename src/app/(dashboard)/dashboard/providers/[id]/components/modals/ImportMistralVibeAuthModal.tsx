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
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";

interface ImportMistralVibeAuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

interface RuntimeStatus {
  hasLocalEnvKey: boolean;
  envPath: string;
}

function stripSurroundingQuotes(value: string): string {
  if (value.length < 2) return value;
  const first = value[0];
  const last = value[value.length - 1];
  const isQuoted = (first === '"' && last === '"') || (first === "'" && last === "'");
  return isQuoted ? value.slice(1, -1) : value;
}

function parseEnvLine(rawLine: string): { isAssignment: boolean; key?: string; value?: string } {
  const line = rawLine.trim();
  if (!line || line.startsWith("#")) return { isAssignment: false };
  const withoutExport = line.startsWith("export ") ? line.slice(7).trim() : line;
  const sep = withoutExport.indexOf("=");
  if (sep <= 0) return { isAssignment: false };
  const key = withoutExport.slice(0, sep).trim();
  const value = stripSurroundingQuotes(withoutExport.slice(sep + 1).trim()).trim();
  return { isAssignment: true, key, value };
}

function extractMistralApiKey(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const lines = trimmed.split(/\r?\n/);
  let sawKeyValueSyntax = false;
  for (const rawLine of lines) {
    const parsed = parseEnvLine(rawLine);
    if (!parsed.isAssignment) continue;
    sawKeyValueSyntax = true;
    if (parsed.key === "MISTRAL_API_KEY") return parsed.value || null;
  }

  if (sawKeyValueSyntax) return null;
  const nonEmpty = lines.filter((l) => l.trim() && !l.trim().startsWith("#"));
  return nonEmpty.length === 1 ? trimmed : null;
}

function MistralVibeAutoDetectPanel({
  checkingLocal,
  runtimeStatus,
  loading,
  onClose,
  onAutoImport,
}: {
  checkingLocal: boolean;
  runtimeStatus: RuntimeStatus | null;
  loading: boolean;
  onClose: () => void;
  onAutoImport: () => void;
}) {
  const t = useTranslations("providers");
  return (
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
          onClick={onAutoImport}
          loading={loading}
          disabled={checkingLocal || !runtimeStatus?.hasLocalEnvKey}
        >
          {t("mistralVibeAutoImportButton")}
        </Button>
      </div>
    </SegmentedPanel>
  );
}

function useMistralVibeRuntimeStatus() {
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus | null>(null);
  const [checkingLocal, setCheckingLocal] = useState(true);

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

  return { runtimeStatus, checkingLocal };
}

async function postVibeImport(
  url: string,
  body: Record<string, unknown>,
  failMessage: string,
  successMessage: string,
  onSuccess: () => void,
  setLoading: (loading: boolean) => void,
  setError: (error: string | null) => void,
  notifySuccess: (msg: string) => void
) {
  setLoading(true);
  setError(null);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setError(extractApiErrorMessage(data, failMessage));
      return;
    }
    notifySuccess(successMessage);
    onSuccess();
  } catch {
    setError(failMessage);
  } finally {
    setLoading(false);
  }
}

function useMistralVibeImportModal(onSuccess: () => void) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const [tab, setTab] = useState<"auto" | "upload" | "paste">("auto");
  const { runtimeStatus, checkingLocal } = useMistralVibeRuntimeStatus();
  const [pasteText, setPasteText] = useState("");
  const [detectedKey, setDetectedKey] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function applyInputText(raw: string) {
    if (!raw.trim()) {
      setDetectedKey(null);
      setParseError(null);
      return;
    }
    const key = extractMistralApiKey(raw);
    setDetectedKey(key);
    setParseError(key ? null : t("mistralVibeInvalidInput"));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => applyInputText(String(ev.target?.result ?? ""));
    reader.readAsText(file);
  }

  const runImport = (url: string, body: Record<string, unknown>, failKey: string, okKey: string) =>
    postVibeImport(
      url,
      body,
      t(failKey),
      t(okKey),
      onSuccess,
      setLoading,
      setError,
      notify.success
    );

  return {
    tab,
    setTab,
    runtimeStatus,
    checkingLocal,
    pasteText,
    setPasteText,
    detectedKey,
    parseError,
    loading,
    error,
    setError,
    applyInputText,
    handleFileChange,
    handleAutoImport: () =>
      runImport(
        "/api/oauth/mistral-vibe/auto-import",
        {},
        "mistralVibeAutoImportFailed",
        "mistralVibeAutoImportSuccess"
      ),
    handleImportToken: () =>
      detectedKey
        ? runImport(
            "/api/oauth/mistral-vibe/import-token",
            { token: detectedKey },
            "mistralVibeImportFailed",
            "mistralVibeImportSuccess"
          )
        : Promise.resolve(),
  };
}

export default function ImportMistralVibeAuthModal({
  onClose,
  onSuccess,
}: ImportMistralVibeAuthModalProps) {
  const t = useTranslations("providers");
  const state = useMistralVibeImportModal(onSuccess);

  return (
    <Modal isOpen onClose={onClose} title={t("mistralVibeImportTitle")} size="md">
      <div className="flex flex-col gap-4">
        <p className="text-sm text-text-muted">
          {t.rich("mistralVibeImportDescription", {
            envPath: (chunks) => <code>{chunks}</code>,
          })}
        </p>

        <SegmentedTabs
          value={state.tab}
          onChange={(next) => {
            state.setTab(next as typeof state.tab);
            state.setError(null);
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

          <MistralVibeAutoDetectPanel
            checkingLocal={state.checkingLocal}
            runtimeStatus={state.runtimeStatus}
            loading={state.loading}
            onClose={onClose}
            onAutoImport={state.handleAutoImport}
          />

          <MistralVibeUploadPanel onFileChange={state.handleFileChange} />

          <MistralVibePastePanel
            pasteText={state.pasteText}
            onTextChange={(nextText) => {
              state.setPasteText(nextText);
              state.applyInputText(nextText);
            }}
          />
        </SegmentedTabs>

        {state.tab !== "auto" && state.parseError && (
          <p className="text-sm text-error">{state.parseError}</p>
        )}
        {state.tab !== "auto" && state.detectedKey && (
          <Notice variant="success" icon="check_circle">
            {t("mistralVibeValidKeyDetected")}
          </Notice>
        )}
        {state.error && <p className="text-sm text-error">{state.error}</p>}

        {state.tab !== "auto" && (
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={onClose} disabled={state.loading}>
              {t("cancel")}
            </Button>
            <Button
              onClick={state.handleImportToken}
              loading={state.loading}
              disabled={!state.detectedKey}
            >
              {state.loading ? t("mistralVibeSaving") : t("mistralVibeSaveConnection")}
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}

function MistralVibeUploadPanel({
  onFileChange,
}: {
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const t = useTranslations("providers");
  return (
    <SegmentedPanel value="upload" className="flex flex-col gap-3">
      <Input
        type="file"
        accept=".env,.txt,text/plain"
        aria-label={t("mistralVibeUploadLabel")}
        onChange={onFileChange}
        inputClassName="cursor-pointer py-1 file:mr-3 file:rounded file:border-0 file:bg-bg-subtle file:px-3 file:py-1 file:text-sm file:font-medium file:text-text-main"
      />
    </SegmentedPanel>
  );
}

function MistralVibePastePanel({
  pasteText,
  onTextChange,
}: {
  pasteText: string;
  onTextChange: (value: string) => void;
}) {
  const t = useTranslations("providers");
  return (
    <SegmentedPanel value="paste" className="flex flex-col gap-3">
      <Textarea
        mono
        className="h-28 resize-none text-sm"
        aria-label={t("mistralVibePasteLabel")}
        placeholder={t("mistralVibePastePlaceholder")}
        value={pasteText}
        onChange={(e) => onTextChange(e.target.value)}
      />
    </SegmentedPanel>
  );
}
