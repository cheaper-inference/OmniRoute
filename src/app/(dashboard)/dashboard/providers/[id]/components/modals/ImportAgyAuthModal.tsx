"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useNotificationStore } from "@/store/notificationStore";
import {
  Button,
  Checkbox,
  Input,
  Modal,
  SegmentedControl,
  SegmentedPanel,
  SegmentedTabs,
  Textarea,
} from "@/shared/components";

interface ImportAgyAuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
  /** The `agy-acp` provider signs in only through the CLI; hide the token tabs. */
  acpOnly?: boolean;
}

type AgyImportTopTab = "acp" | "local" | "single" | "bulk";
type AgyInputMode = "upload" | "paste";

interface AgyBulkEntry {
  name: string;
  json: unknown;
  parseError: string | null;
  email: string | null;
}

interface AgyBulkResult {
  success: number;
  failed: number;
  total: number;
}

interface AgyBulkError {
  index: number;
  name: string;
  message: string;
}

type JsonRecord = Record<string, unknown>;

const SINGLE_PLACEHOLDER = `{\n  "token": {\n    "access_token": "ya29...",\n    "refresh_token": "1//0..."\n  },\n  "id_token_email": "user@gmail.com"\n}`;
const BULK_PLACEHOLDER = `[\n  { "token": { "access_token": "...", "refresh_token": "..." }, "id_token_email": "a@gmail.com" },\n  { "token": { "access_token": "...", "refresh_token": "..." }, "id_token_email": "b@gmail.com" }\n]`;
const FILE_INPUT_CLASS =
  "cursor-pointer py-1 file:mr-3 file:rounded file:border-0 file:bg-bg-subtle file:px-3 file:py-1 file:text-sm file:font-medium file:text-text-main";

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function pickEmail(doc: JsonRecord): string | null {
  if (typeof doc.id_token_email === "string") return doc.id_token_email;
  if (typeof doc.email === "string") return doc.email;
  return null;
}

/** Client-side shape check mirroring parseAndValidateAgyToken (nested `token.*` or flat). */
function previewAgyJson(json: unknown): { valid: boolean; email: string | null } {
  const doc = asRecord(json);
  if (!doc) return { valid: false, email: null };
  const token = asRecord(doc.token) ?? doc;
  if (!token.access_token || !token.refresh_token) return { valid: false, email: null };
  return { valid: true, email: pickEmail(doc) };
}

async function postJson(url: string, body: unknown): Promise<{ ok: boolean; data: JsonRecord }> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as JsonRecord;
  return { ok: res.ok, data };
}

function errorText(data: JsonRecord, fallback: string): string {
  return typeof data.error === "string" && data.error ? data.error : fallback;
}

function useLocalDetect(onSuccess: () => void) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const [detecting, setDetecting] = useState(false);
  const [overwrite, setOverwrite] = useState(true);

  const detect = async () => {
    if (detecting) return;
    setDetecting(true);
    try {
      const { ok, data } = await postJson("/api/providers/agy-auth/apply-local", {
        overwriteExisting: overwrite,
      });
      if (!ok) {
        notify.error(errorText(data, t("agyImportLocalNotFound")));
        return;
      }
      notify.success(data.created ? t("agyImportLocalCreated") : t("agyImportLocalRefreshed"));
      onSuccess();
    } catch {
      notify.error(t("agyImportLocalFailed"));
    } finally {
      setDetecting(false);
    }
  };

  return { detecting, overwrite, setOverwrite, detect };
}

function useSingleImport(onSuccess: () => void) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const [json, setJson] = useState<unknown>(null);
  const [pasteText, setPasteText] = useState("");
  const [name, setName] = useState("");
  // null until the user edits the field: the token's own email follows the preview, so
  // replacing the token can never send the previous account's address as an override.
  const [emailOverride, setEmailOverride] = useState<string | null>(null);
  const [overwrite, setOverwrite] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [detectedEmail, setDetectedEmail] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const email = emailOverride ?? detectedEmail ?? "";

  const preview = (value: unknown) => {
    setDetectedEmail(null);
    setJson(null);
    const result = previewAgyJson(value);
    if (!result.valid) {
      setParseError(t("agyImportInvalidToken"));
      return;
    }
    setParseError(null);
    setDetectedEmail(result.email);
    setJson(value);
  };

  const parseAndPreview = (text: string, failureMessage: string) => {
    try {
      preview(JSON.parse(text));
    } catch {
      setJson(null);
      setDetectedEmail(null);
      setParseError(failureMessage);
    }
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) parseAndPreview(await file.text(), t("agyImportParseFileFailed"));
  };

  const onPaste = (text: string) => {
    setPasteText(text);
    if (text.trim()) {
      parseAndPreview(text, t("agyImportParsePasteFailed"));
      return;
    }
    setJson(null);
    setParseError(null);
    setDetectedEmail(null);
  };

  const submit = async () => {
    if (submitting || !json) return;
    setSubmitting(true);
    try {
      const { ok, data } = await postJson("/api/providers/agy-auth/import", {
        source: { kind: "json", json },
        name: name.trim() || undefined,
        email: email.trim() || undefined,
        overwriteExisting: overwrite,
      });
      if (!ok) {
        const duplicate = data.code === "duplicate_account";
        notify.error(duplicate ? t("agyImportDuplicate") : errorText(data, t("agyImportFailed")));
        return;
      }
      notify.success(t("agyImportSuccess"));
      onSuccess();
    } catch {
      notify.error(t("agyImportFailed"));
    } finally {
      setSubmitting(false);
    }
  };

  return {
    ...{ json, pasteText, name, setName, email, setEmailOverride, overwrite, setOverwrite },
    ...{ submitting, detectedEmail, parseError, onFile, onPaste, submit },
  };
}

function toBulkEntry(json: unknown, fallbackName: string, invalidToken: string): AgyBulkEntry {
  const { valid, email } = previewAgyJson(json);
  return { name: email || fallbackName, json, parseError: valid ? null : invalidToken, email };
}

async function readBulkFile(
  file: File,
  labels: { invalidJson: string; invalidToken: string }
): Promise<AgyBulkEntry> {
  let json: unknown;
  try {
    json = JSON.parse(await file.text());
  } catch {
    return { name: file.name, json: null, parseError: labels.invalidJson, email: null };
  }
  return toBulkEntry(json, file.name.replace(/\.json$/, ""), labels.invalidToken);
}

function useBulkStaging() {
  const t = useTranslations("providers");
  const [entries, setEntries] = useState<AgyBulkEntry[]>([]);
  const [pasteText, setPasteText] = useState("");

  const onFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const labels = {
      invalidJson: t("agyImportInvalidJson"),
      invalidToken: t("agyImportInvalidToken"),
    };
    const staged = await Promise.all(files.map((file) => readBulkFile(file, labels)));
    setEntries((prev) => [...prev, ...staged]);
  };

  const onPaste = (text: string) => {
    setPasteText(text);
    const trimmed = text.trim();
    if (!trimmed) {
      setEntries([]);
      return;
    }
    try {
      const parsed: unknown = JSON.parse(trimmed);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      setEntries(
        items.map((item, i) =>
          toBulkEntry(item, t("agyImportAccountN", { index: i + 1 }), t("agyImportInvalidToken"))
        )
      );
    } catch {
      setEntries([]);
    }
  };

  return { entries, pasteText, onFiles, onPaste };
}

function useBulkImport(onSuccess: () => void) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const staging = useBulkStaging();
  const [overwrite, setOverwrite] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<AgyBulkError[]>([]);
  const [result, setResult] = useState<AgyBulkResult | null>(null);

  const submit = async () => {
    if (submitting || !staging.entries.length) return;
    const valid = staging.entries.filter((e) => e.json && !e.parseError);
    if (!valid.length) {
      notify.error(t("agyImportNoValidEntries"));
      return;
    }
    setSubmitting(true);
    setErrors([]);
    setResult(null);
    try {
      const { ok, data } = await postJson("/api/providers/agy-auth/import-bulk", {
        entries: valid.map((e) => ({
          name: e.name,
          email: e.email || undefined,
          json: e.json,
        })),
        overwriteExisting: overwrite,
      });
      if (!ok) {
        notify.error(errorText(data, t("agyImportBulkFailed")));
        return;
      }
      const imported = Number(data.success ?? 0);
      const failed = Number(data.failed ?? 0);
      const summary = { success: imported, failed, total: valid.length };
      setResult(summary);
      if (Array.isArray(data.errors)) setErrors(data.errors as AgyBulkError[]);
      if (imported === 0) {
        // Nothing changed: stay open so the per-entry errors in the result panel are readable.
        notify.error(t("agyImportBulkFailed"));
        return;
      }
      if (failed > 0) notify.warning(t("agyImportResultsSummary", summary));
      else notify.success(t("agyImportBulkSuccess", { count: imported }));
      onSuccess();
    } catch {
      notify.error(t("agyImportBulkRunFailed"));
    } finally {
      setSubmitting(false);
    }
  };

  return { ...staging, overwrite, setOverwrite, submitting, errors, result, submit };
}

function ModalActions({
  onClose,
  onSubmit,
  busy,
  disabled,
  submitLabel,
}: {
  onClose: () => void;
  onSubmit: () => void;
  busy: boolean;
  disabled: boolean;
  submitLabel: string;
}) {
  const t = useTranslations("providers");
  return (
    <div className="flex justify-end gap-2 pt-4 border-t border-border/50">
      <Button variant="secondary" onClick={onClose} disabled={busy}>
        {t("cancel")}
      </Button>
      <Button variant="primary" onClick={onSubmit} loading={busy} disabled={disabled}>
        {submitLabel}
      </Button>
    </div>
  );
}

function LocalTab({ onClose, onSuccess }: ImportAgyAuthModalProps) {
  const t = useTranslations("providers");
  const local = useLocalDetect(onSuccess);
  return (
    <div className="space-y-4 pt-1">
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm space-y-2">
        <p className="font-semibold text-primary">{t("agyImportLocalHeading")}</p>
        <p className="text-xs text-text-muted leading-relaxed">{t("agyImportLocalIntro")}</p>
        <ul className="text-xs text-text-muted list-disc list-inside space-y-1">
          <li>{t("agyImportLocalSourceEnv")}</li>
          <li>{t("agyImportLocalSourceKeyring")}</li>
          <li>{t("agyImportLocalSourceCli")}</li>
        </ul>
        <p className="text-xs text-text-muted">{t("agyImportLocalNote")}</p>
      </div>
      <Checkbox
        label={t("agyImportLocalOverwrite")}
        checked={local.overwrite}
        onChange={(e) => local.setOverwrite(e.target.checked)}
      />
      <ModalActions
        onClose={onClose}
        onSubmit={local.detect}
        busy={local.detecting}
        disabled={local.detecting}
        submitLabel={t("agyImportLocalSubmit")}
      />
    </div>
  );
}

/**
 * The ACP sign-in state: start → link + code → stored connection. The link
 * lives as long as the server keeps that sign-in alive (15 minutes); once it is
 * gone, the only honest answer is to start again.
 */
type MissingCliState = {
  installCommand: string;
  installEnabled: boolean;
};

async function runExplicitAgyInstall(fallbackMessage: string): Promise<string | null> {
  try {
    const { ok, data } = await postJson("/api/providers/agy-auth/install-cli", { confirm: true });
    return ok ? null : errorText(data, fallbackMessage);
  } catch {
    return fallbackMessage;
  }
}

async function postAcpStartRequest(
  fallbackMessage: string
): Promise<
  | { kind: "ok"; url: string; loginId: string }
  | { kind: "missing"; message: string; missing: MissingCliState }
  | { kind: "error"; message: string }
> {
  try {
    const { ok, data } = await postJson("/api/providers/agy-auth/acp-login/start", {});
    if (ok && typeof data.url === "string" && typeof data.loginId === "string") {
      return { kind: "ok", url: data.url, loginId: data.loginId };
    }
    const message = errorText(data, fallbackMessage);
    if (data.code === "agy_not_found" && typeof data.installCommand === "string") {
      return {
        kind: "missing",
        message,
        missing: {
          installCommand: data.installCommand,
          installEnabled: data.installEnabled === true,
        },
      };
    }
    return { kind: "error", message };
  } catch {
    return { kind: "error", message: fallbackMessage };
  }
}

async function postAcpCompleteRequest(
  loginId: string,
  code: string,
  fallbackMessage: string,
  expiredMessage: string
): Promise<{ ok: true } | { ok: false; expired: boolean; message: string }> {
  try {
    const { ok, data } = await postJson("/api/providers/agy-auth/acp-login/complete", {
      loginId,
      code,
    });
    if (ok) return { ok: true };
    const expired = data.code === "login_expired";
    return {
      ok: false,
      expired,
      message: expired ? expiredMessage : errorText(data, fallbackMessage),
    };
  } catch {
    return { ok: false, expired: false, message: fallbackMessage };
  }
}

function useAcpLogin(onSuccess: () => void) {
  const t = useTranslations("providers");
  const notify = useNotificationStore();
  const [step, setStep] = useState<"idle" | "starting" | "waiting" | "completing">("idle");
  const [loginId, setLoginId] = useState("");
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [missingCli, setMissingCli] = useState<MissingCliState | null>(null);
  const [installingCli, setInstallingCli] = useState(false);

  const start = async () => {
    if (step === "starting") return;
    setStep("starting");
    setError("");
    setCode("");
    setMissingCli(null);
    const outcome = await postAcpStartRequest(t("agyImportAcpStartFailed"));
    if (outcome.kind === "ok") {
      setUrl(outcome.url);
      setLoginId(outcome.loginId);
      return setStep("waiting");
    }
    setStep("idle");
    if (outcome.kind === "missing") {
      setMissingCli(outcome.missing);
      return setError(outcome.message);
    }
    notify.error(outcome.message);
  };

  const installCli = async () => {
    if (installingCli || !missingCli?.installEnabled) return;
    setInstallingCli(true);
    setError("");
    const failure = await runExplicitAgyInstall(t("agyImportAcpInstallFailed"));
    setInstallingCli(false);
    if (failure) return setError(failure);
    setMissingCli(null);
    notify.success(t("agyImportAcpInstallSuccess"));
  };

  const finish = async () => {
    if (step === "completing" || !code.trim()) return;
    setStep("completing");
    setError("");
    const outcome = await postAcpCompleteRequest(
      loginId,
      code.trim(),
      t("agyImportAcpFinishFailed"),
      t("agyImportAcpExpired")
    );
    if (!("expired" in outcome)) {
      notify.success(t("agyImportAcpCreated"));
      return onSuccess();
    }
    if (outcome.expired) {
      setLoginId("");
      setUrl("");
      setStep("idle");
    } else {
      setStep("waiting");
    }
    setError(outcome.message);
  };

  const copyLink = () => {
    void navigator.clipboard.writeText(url).catch(() => {});
  };

  return {
    step,
    url,
    code,
    setCode,
    error,
    missingCli,
    installingCli,
    installCli,
    start,
    finish,
    copyLink,
  };
}

function AcpWaitingFields({
  url,
  code,
  onChangeCode,
  onCopyLink,
}: {
  url: string;
  code: string;
  onChangeCode: (value: string) => void;
  onCopyLink: () => void;
}) {
  const t = useTranslations("providers");
  return (
    <>
      <div className="rounded-lg border border-border/60 bg-bg-subtle/40 p-3 space-y-2">
        <p className="text-xs text-text-muted">{t("agyImportAcpLinkReady")}</p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer noopener"
          className="block break-all text-xs text-primary underline"
        >
          {url}
        </a>
        <Button variant="secondary" size="sm" onClick={onCopyLink}>
          {t("agyImportAcpCopyLink")}
        </Button>
      </div>
      <Input
        label={t("agyImportAcpCodeLabel")}
        value={code}
        onChange={(e) => onChangeCode(e.target.value)}
        placeholder={t("agyImportAcpCodePlaceholder")}
        autoComplete="off"
        mono
      />
    </>
  );
}

function AgyMissingCliPanel({
  missingCli,
  installingCli,
  onInstall,
}: {
  missingCli: MissingCliState;
  installingCli: boolean;
  onInstall: () => void;
}) {
  const t = useTranslations("providers");
  return (
    <div className="rounded-lg border border-border/60 bg-bg-subtle/40 p-3 space-y-2">
      <p className="text-xs text-text-muted">{t("agyImportAcpMissingCliHint")}</p>
      <pre className="overflow-x-auto rounded bg-bg p-2 text-xs font-mono text-text-main">
        {missingCli.installCommand}
      </pre>
      {missingCli.installEnabled ? (
        <Button
          variant="secondary"
          size="sm"
          onClick={onInstall}
          loading={installingCli}
          disabled={installingCli}
        >
          {installingCli ? t("agyImportAcpInstalling") : t("agyImportAcpInstallCli")}
        </Button>
      ) : null}
    </div>
  );
}

function AcpLoginTab({ onClose, onSuccess }: ImportAgyAuthModalProps) {
  const t = useTranslations("providers");
  const acp = useAcpLogin(onSuccess);
  const waiting = acp.step === "waiting" || acp.step === "completing";

  return (
    <div className="space-y-4 pt-1">
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm space-y-2">
        <p className="font-semibold text-primary">{t("agyImportAcpHeading")}</p>
        <p className="text-xs text-text-muted leading-relaxed">{t("agyImportAcpIntro")}</p>
      </div>

      {waiting ? (
        <AcpWaitingFields
          url={acp.url}
          code={acp.code}
          onChangeCode={acp.setCode}
          onCopyLink={acp.copyLink}
        />
      ) : null}

      {acp.missingCli ? (
        <AgyMissingCliPanel
          missingCli={acp.missingCli}
          installingCli={acp.installingCli}
          onInstall={acp.installCli}
        />
      ) : null}

      {acp.error ? (
        <div className="rounded p-2 bg-error/10 border border-error/20 text-xs text-error">
          {acp.error}
        </div>
      ) : null}

      <div className="flex justify-end gap-2 pt-4 border-t border-border/50">
        <Button
          variant="secondary"
          onClick={onClose}
          disabled={acp.step !== "idle" && acp.step !== "waiting"}
        >
          {t("cancel")}
        </Button>
        {waiting ? (
          <>
            <Button variant="secondary" onClick={acp.start} disabled={acp.step === "completing"}>
              {t("agyImportAcpRestart")}
            </Button>
            <Button
              variant="primary"
              onClick={acp.finish}
              loading={acp.step === "completing"}
              disabled={acp.step === "completing" || !acp.code.trim()}
            >
              {t("agyImportAcpFinish")}
            </Button>
          </>
        ) : (
          <Button variant="primary" onClick={acp.start} loading={acp.step === "starting"}>
            {t("agyImportAcpOpen")}
          </Button>
        )}
      </div>
    </div>
  );
}

function InputModeToggle({ uploadLabel, pasteLabel }: { uploadLabel: string; pasteLabel: string }) {
  return (
    <SegmentedControl
      semantics="tabs"
      size="sm"
      options={[
        { value: "upload", label: uploadLabel },
        { value: "paste", label: pasteLabel },
      ]}
    />
  );
}

function SingleSourceInput({ single }: { single: ReturnType<typeof useSingleImport> }) {
  const t = useTranslations("providers");
  const [mode, setMode] = useState<AgyInputMode>("upload");
  return (
    <SegmentedTabs
      value={mode}
      onChange={(next) => setMode(next as AgyInputMode)}
      className="gap-4"
    >
      <InputModeToggle
        uploadLabel={t("agyImportUploadFile")}
        pasteLabel={t("agyImportPasteJson")}
      />
      <SegmentedPanel value="upload" className="space-y-1">
        <Input
          type="file"
          accept=".json"
          aria-label={t("agyImportUploadFile")}
          onChange={single.onFile}
          inputClassName={FILE_INPUT_CLASS}
        />
        <p className="text-xs text-text-muted">{t("agyImportFileHint")}</p>
      </SegmentedPanel>
      <SegmentedPanel value="paste">
        <Textarea
          mono
          rows={5}
          aria-label={t("agyImportPasteJson")}
          value={single.pasteText}
          onChange={(e) => single.onPaste(e.target.value)}
          placeholder={SINGLE_PLACEHOLDER}
        />
      </SegmentedPanel>
    </SegmentedTabs>
  );
}

function SingleTab({ onClose, onSuccess }: ImportAgyAuthModalProps) {
  const t = useTranslations("providers");
  const single = useSingleImport(onSuccess);
  return (
    <div className="space-y-4 pt-1">
      <SingleSourceInput single={single} />
      {single.parseError && <p className="text-xs text-error">{single.parseError}</p>}
      {single.detectedEmail && (
        <div className="rounded p-2 bg-success/10 border border-success/20 text-xs text-success">
          {t("agyImportValidToken")} <strong>{single.detectedEmail}</strong>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Input
          label={t("agyImportConnectionName")}
          value={single.name}
          onChange={(e) => single.setName(e.target.value)}
          placeholder={t("agyImportConnectionNamePlaceholder")}
        />
        <Input
          type="email"
          label={t("agyImportEmailLabel")}
          value={single.email}
          onChange={(e) => single.setEmailOverride(e.target.value)}
          placeholder="name@example.com"
        />
      </div>
      <Checkbox
        label={t("agyImportReplaceSingle")}
        checked={single.overwrite}
        onChange={(e) => single.setOverwrite(e.target.checked)}
      />
      <ModalActions
        onClose={onClose}
        onSubmit={single.submit}
        busy={single.submitting}
        disabled={single.submitting || !single.json}
        submitLabel={t("agyImportSubmitSingle")}
      />
    </div>
  );
}

function BulkSourceInput({ bulk }: { bulk: ReturnType<typeof useBulkImport> }) {
  const t = useTranslations("providers");
  const [mode, setMode] = useState<AgyInputMode>("upload");
  return (
    <SegmentedTabs
      value={mode}
      onChange={(next) => setMode(next as AgyInputMode)}
      className="gap-4"
    >
      <InputModeToggle
        uploadLabel={t("agyImportUploadFiles")}
        pasteLabel={t("agyImportPasteJsonArray")}
      />
      <SegmentedPanel value="upload" className="space-y-1">
        <Input
          type="file"
          accept=".json"
          multiple
          aria-label={t("agyImportUploadFiles")}
          onChange={bulk.onFiles}
          inputClassName={FILE_INPUT_CLASS}
        />
        <p className="text-xs text-text-muted">{t("agyImportBulkFileHint")}</p>
      </SegmentedPanel>
      <SegmentedPanel value="paste">
        <Textarea
          mono
          rows={5}
          aria-label={t("agyImportPasteJsonArray")}
          value={bulk.pasteText}
          onChange={(e) => bulk.onPaste(e.target.value)}
          placeholder={BULK_PLACEHOLDER}
        />
      </SegmentedPanel>
    </SegmentedTabs>
  );
}

function BulkStagedList({ entries }: { entries: AgyBulkEntry[] }) {
  const t = useTranslations("providers");
  if (!entries.length) return null;
  return (
    <div className="text-xs space-y-1">
      <p className="font-medium">{t("agyImportStaged", { count: entries.length })}</p>
      <div className="max-h-32 overflow-y-auto space-y-1 pr-1">
        {entries.map((e, idx) => (
          <div
            key={`${e.name}-${idx}`}
            className="flex items-center justify-between px-2.5 py-1 rounded bg-bg-subtle border border-border/40"
          >
            <span className="truncate">{e.name}</span>
            {e.parseError ? (
              <span className="text-error text-xs">{e.parseError}</span>
            ) : (
              <span className="text-success text-2xs">{t("agyImportValid")}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function BulkResultPanel({ result, errors }: { result: AgyBulkResult; errors: AgyBulkError[] }) {
  const t = useTranslations("providers");
  return (
    <div className="p-3 rounded bg-bg-subtle text-xs space-y-1">
      <p className="font-semibold">{t("agyImportResults")}</p>
      <p className="text-text-muted">{t("agyImportResultsSummary", { ...result })}</p>
      {errors.map((err, i) => (
        <p key={`${err.name}-${i}`} className="text-error text-xs">
          {err.name}: {err.message}
        </p>
      ))}
    </div>
  );
}

function BulkTab({ onClose, onSuccess }: ImportAgyAuthModalProps) {
  const t = useTranslations("providers");
  const bulk = useBulkImport(onSuccess);
  return (
    <div className="space-y-4 pt-1">
      <BulkSourceInput bulk={bulk} />
      <BulkStagedList entries={bulk.entries} />
      {bulk.result && <BulkResultPanel result={bulk.result} errors={bulk.errors} />}
      <Checkbox
        label={t("agyImportReplaceBulk")}
        checked={bulk.overwrite}
        onChange={(e) => bulk.setOverwrite(e.target.checked)}
      />
      <ModalActions
        onClose={onClose}
        onSubmit={bulk.submit}
        busy={bulk.submitting}
        disabled={bulk.submitting || !bulk.entries.length}
        submitLabel={t("agyImportSubmitBulk")}
      />
    </div>
  );
}

export function ImportAgyAuthModal({ onClose, onSuccess, acpOnly }: ImportAgyAuthModalProps) {
  const t = useTranslations("providers");
  const [topTab, setTopTab] = useState<AgyImportTopTab>("acp");

  if (acpOnly) {
    return (
      <Modal isOpen onClose={onClose} title={t("agyImportTitle")} size="lg">
        <AcpLoginTab onClose={onClose} onSuccess={onSuccess} />
      </Modal>
    );
  }

  return (
    <Modal isOpen onClose={onClose} title={t("agyImportTitle")} size="lg">
      <div className="space-y-4">
        <SegmentedTabs
          value={topTab}
          onChange={(next) => setTopTab(next as AgyImportTopTab)}
          className="gap-4"
        >
          <SegmentedControl
            semantics="tabs"
            size="sm"
            options={[
              { value: "acp", label: t("agyImportTabAcp") },
              { value: "local", label: t("agyImportTabLocal") },
              { value: "single", label: t("agyImportTabSingle") },
              { value: "bulk", label: t("agyImportTabBulk") },
            ]}
          />
          <SegmentedPanel value="acp">
            <AcpLoginTab onClose={onClose} onSuccess={onSuccess} />
          </SegmentedPanel>
          <SegmentedPanel value="local">
            <LocalTab onClose={onClose} onSuccess={onSuccess} />
          </SegmentedPanel>
          <SegmentedPanel value="single">
            <SingleTab onClose={onClose} onSuccess={onSuccess} />
          </SegmentedPanel>
          <SegmentedPanel value="bulk">
            <BulkTab onClose={onClose} onSuccess={onSuccess} />
          </SegmentedPanel>
        </SegmentedTabs>
      </div>
    </Modal>
  );
}
