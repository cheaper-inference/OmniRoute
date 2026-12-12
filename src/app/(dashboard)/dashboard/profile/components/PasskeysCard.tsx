"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Input from "@/shared/components/Input";
import Modal from "@/shared/components/Modal";
import Select from "@/shared/components/Select";
import {
  isPasskeyMode,
  normalizePasskeyList,
  passkeysApi,
  registerPasskey,
  type ApiResult,
  type PasskeyList,
  type PasskeyMode,
  type PublicPasskey,
} from "./passkeysApi";

type Translate = ReturnType<typeof useTranslations>;

function ConfirmModal(props: {
  title: string;
  t: Translate;
  busy: boolean;
  confirmLabel?: string;
  danger?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  children: ReactNode;
}) {
  const { title, t, busy, confirmLabel, danger, onCancel, onConfirm, children } = props;
  return (
    <Modal
      isOpen
      title={title}
      onClose={onCancel}
      footer={
        <>
          <Button type="button" variant="ghost" onClick={onCancel}>
            {t("passkeyCancel")}
          </Button>
          <Button
            type="button"
            variant={danger ? "danger" : "primary"}
            loading={busy}
            onClick={onConfirm}
          >
            {confirmLabel ?? t("passkeyConfirm")}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  );
}

function PasskeyRow(props: {
  passkey: PublicPasskey;
  t: Translate;
  onRename: () => void;
  onRemove: () => void;
}) {
  const { passkey, t, onRename, onRemove } = props;
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border py-3">
      <div>
        <div className="text-sm text-text-main">{passkey.name}</div>
        <div className="text-xs text-text-muted">
          {t("passkeyRpId")}: {passkey.rpId}
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onRename}>
          {t("passkeyRename")}
        </Button>
        <Button type="button" variant="destructive-ghost" size="sm" onClick={onRemove}>
          {t("passkeyRemove")}
        </Button>
      </div>
    </div>
  );
}

function usePasskeyList(t: Translate, setError: (message: string) => void) {
  const [list, setList] = useState<PasskeyList>({ mode: "off", max: 20, passkeys: [] });
  const load = useCallback(async () => {
    try {
      const result = await passkeysApi.list();
      if (result.ok) setList(normalizePasskeyList(result.body ?? {}));
      else setError(result.message ?? t("passkeyLoadFailed"));
    } catch {
      setError(t("passkeyLoadFailed"));
    }
  }, [t, setError]);
  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);
  return { list, load };
}

function PasskeyListSection(props: {
  list: PasskeyList;
  t: Translate;
  busy: boolean;
  error: string;
  notice: string;
  onMode: (mode: PasskeyMode) => void;
  onAdd: () => void;
  onRename: (passkey: PublicPasskey) => void;
  onRemove: (passkey: PublicPasskey) => void;
}) {
  const { list, t, busy, error, notice, onMode, onAdd, onRename, onRemove } = props;
  const atLimit = list.passkeys.length >= list.max;
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg">{t("passkeysTitle")}</h2>
        <p className="mt-1 text-sm text-text-muted">{t("passkeysDescription")}</p>
      </div>
      {error ? (
        <div role="alert" className="rounded-lg bg-error-bg p-3 text-sm text-error">
          {error}
        </div>
      ) : null}
      {notice ? <p className="text-sm text-text-muted">{notice}</p> : null}
      <Select
        native
        label={t("passkeyModeLabel")}
        value={list.mode}
        options={[
          { value: "off", label: t("passkeyModeOff") },
          { value: "on", label: t("passkeyModeOn") },
          { value: "only", label: t("passkeyModeOnly") },
        ]}
        onChange={(event) => {
          const next = event.target.value;
          if (isPasskeyMode(next) && next !== list.mode) onMode(next);
        }}
      />
      {list.passkeys.length === 0 ? (
        <p className="text-sm text-text-muted">{t("passkeyEmpty")}</p>
      ) : (
        <div className="flex flex-col">
          {list.passkeys.map((passkey) => (
            <PasskeyRow
              key={passkey.id}
              passkey={passkey}
              t={t}
              onRename={() => onRename(passkey)}
              onRemove={() => onRemove(passkey)}
            />
          ))}
        </div>
      )}
      {atLimit ? <p className="text-sm text-text-muted">{t("passkeyMaxReached")}</p> : null}
      <Button
        type="button"
        variant="secondary"
        icon="passkey"
        disabled={atLimit || busy}
        onClick={onAdd}
      >
        {t("passkeyAdd")}
      </Button>
    </div>
  );
}

type Dialog =
  | { kind: "add" }
  | { kind: "rename"; passkey: PublicPasskey }
  | { kind: "remove"; passkey: PublicPasskey }
  | { kind: "mode"; mode: PasskeyMode }
  | null;

/**
 * Profile card for dashboard passkeys. The mode, the list, and add/rename/remove
 * all go through the passkey routes. Credential material is never rendered.
 */
export default function PasskeysCard() {
  const t = useTranslations("common");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const { list, load } = usePasskeyList(t, setError);

  /** Runs one request with the busy flag; on success shows the notice, closes the dialog, reloads. */
  async function perform(
    action: () => Promise<ApiResult & { cancelled?: boolean }>,
    success: string,
    fallback = t("passkeyLoadFailed")
  ) {
    setBusy(true);
    setError("");
    try {
      const result = await action();
      if (!result.ok) {
        setError(result.cancelled ? t("passkeyCancelled") : (result.message ?? fallback));
        return;
      }
      setNotice(success);
      setDialog(null);
      setName("");
      setPassword("");
      await load();
    } catch {
      setError(t("passkeyLoadFailed"));
    } finally {
      setBusy(false);
    }
  }

  const open = (next: Dialog, initialName = "") => {
    setName(initialName);
    setPassword("");
    setDialog(next);
  };
  const close = () => setDialog(null);

  return (
    <Card>
      <PasskeyListSection
        list={list}
        t={t}
        busy={busy}
        error={error}
        notice={notice}
        onMode={(mode) => open({ kind: "mode", mode })}
        onAdd={() => open({ kind: "add" })}
        onRename={(passkey) => open({ kind: "rename", passkey }, passkey.name)}
        onRemove={(passkey) => open({ kind: "remove", passkey })}
      />
      <PasskeyDialog
        dialog={dialog}
        t={t}
        busy={busy}
        name={name}
        password={password}
        setName={setName}
        setPassword={setPassword}
        onCancel={close}
        perform={perform}
      />
    </Card>
  );
}

type Perform = (
  action: () => Promise<ApiResult & { cancelled?: boolean }>,
  success: string,
  fallback?: string
) => Promise<void>;

type DialogProps = {
  dialog: Dialog;
  t: Translate;
  busy: boolean;
  name: string;
  password: string;
  setName: (value: string) => void;
  setPassword: (value: string) => void;
  onCancel: () => void;
  perform: Perform;
};

function PasskeyDialog(props: DialogProps) {
  const { dialog } = props;
  if (!dialog) return null;
  if (dialog.kind === "add" || dialog.kind === "rename") return <PasskeyEditDialog {...props} />;
  return <PasskeyConfirmDialog {...props} />;
}

function PasskeyEditDialog({
  dialog,
  t,
  busy,
  name,
  password,
  setName,
  setPassword,
  onCancel,
  perform,
}: DialogProps) {
  const nameField = (
    <Input label={t("passkeyName")} value={name} onChange={(e) => setName(e.target.value)} />
  );
  if (dialog?.kind === "rename") {
    const { id } = dialog.passkey;
    return (
      <ConfirmModal
        t={t}
        busy={busy}
        onCancel={onCancel}
        title={t("passkeyRename")}
        onConfirm={() => void perform(() => passkeysApi.rename(id, name), t("passkeySaved"))}
      >
        {nameField}
      </ConfirmModal>
    );
  }
  return (
    <ConfirmModal
      t={t}
      busy={busy}
      onCancel={onCancel}
      title={t("passkeyAdd")}
      onConfirm={() => void perform(() => registerPasskey(name, password), t("passkeySaved"))}
    >
      <div className="flex flex-col gap-3">
        {nameField}
        <PasswordField t={t} password={password} setPassword={setPassword} />
      </div>
    </ConfirmModal>
  );
}

function PasswordField(props: {
  t: Translate;
  password: string;
  setPassword: (v: string) => void;
}) {
  return (
    <Input
      type="password"
      label={props.t("passkeyCurrentPassword")}
      value={props.password}
      onChange={(e) => props.setPassword(e.target.value)}
    />
  );
}

function PasskeyConfirmDialog({
  dialog,
  t,
  busy,
  password,
  setPassword,
  onCancel,
  perform,
}: DialogProps) {
  if (dialog?.kind === "remove") {
    const { id, name: label, rpId } = dialog.passkey;
    return (
      <ConfirmModal
        t={t}
        busy={busy}
        onCancel={onCancel}
        danger
        title={t("passkeyRemove")}
        confirmLabel={t("passkeyRemove")}
        onConfirm={() =>
          void perform(() => passkeysApi.remove(id), t("passkeyRemoved"), t("passkeyLastRemote"))
        }
      >
        <p className="text-sm text-text-muted">
          {label} — {rpId}
        </p>
      </ConfirmModal>
    );
  }
  if (dialog?.kind !== "mode") return null;
  const { mode } = dialog;
  return (
    <ConfirmModal
      t={t}
      busy={busy}
      onCancel={onCancel}
      title={t("passkeyModeLabel")}
      onConfirm={() =>
        void perform(() => passkeysApi.saveMode(mode, password), t("passkeyModeSaved"))
      }
    >
      <PasswordField t={t} password={password} setPassword={setPassword} />
    </ConfirmModal>
  );
}
