"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { IdleUpdate } from "../../../electron/types";
import Button from "./Button";
import Toggle from "./Toggle";
import Select from "./Select";

// A completed write acknowledges only the edit it saved. Older requests
// cannot clear a newer unsaved input, even when both saves end out of order.
const autosaves = new WeakMap<HTMLInputElement, symbol | false>();
export async function saveDesktopField(field: HTMLInputElement, save: () => Promise<boolean>) {
  const edit = Symbol();
  autosaves.set(field, edit);
  if ((await save()) && autosaves.get(field) === edit) autosaves.set(field, false);
}

function hasDraft(field: Element, edited: WeakSet<Element>) {
  if (field instanceof HTMLInputElement) {
    if (autosaves.has(field)) return autosaves.get(field) !== false;
    if (field.type === "file") return !!field.files?.length;
    return (
      ["text", "password", "email", "url", "tel"].includes(field.type) &&
      edited.has(field) &&
      !!field.value
    );
  }
  if (field instanceof HTMLTextAreaElement) {
    return (
      !field.readOnly && !!field.value && (edited.has(field) || field.value !== field.defaultValue)
    );
  }
  return !!field.textContent?.trim();
}

// The shell only receives a boolean. A view with work outside the DOM (queue,
// approvals, live tools or launches) marks its owner with data-desktop-busy.
export function trackDesktopWork(doc: Document) {
  const edited = new WeakSet<Element>();
  function onEdit(event: Event) {
    if (event.target instanceof HTMLInputElement) autosaves.delete(event.target);
    if (event.target instanceof Element) edited.add(event.target);
  }
  doc.addEventListener("input", onEdit, true);
  return {
    busy() {
      if (
        doc.querySelector(
          '[data-desktop-busy="true"], [aria-busy="true"], [role="alertdialog"], [role~="dialog"], dialog[open]'
        )
      )
        return true;
      for (const field of doc.querySelectorAll("textarea, input, [contenteditable=true]")) {
        if (hasDraft(field, edited)) return true;
      }
      return false;
    },
    dispose: () => doc.removeEventListener("input", onEdit, true),
  };
}

function useUpdateStatus(settings: boolean) {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<IdleUpdate | null>(null);
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    const api = window.electronAPI;
    if (!api?.getIdleUpdate || !api.onIdleUpdate) return;
    let current = true;
    let received = false;
    const dispose = api.onIdleUpdate((next) => {
      received = true;
      setFailed(false);
      setStatus(next);
    });
    const work = !settings && api.onIdleCheck ? trackDesktopWork(document) : null;
    const stop = work && api.onIdleCheck(work.busy);
    api
      .getIdleUpdate()
      .then((next) => {
        if (current && !received) setStatus(next);
      })
      .catch(() => {
        if (current && !received) setFailed(true);
      });
    return () => {
      current = false;
      dispose();
      stop?.();
      work?.dispose();
    };
  }, [settings, attempt]);
  function retry() {
    setFailed(false);
    setAttempt((value) => value + 1);
  }

  async function perform(action: () => Promise<unknown>) {
    setSaving(true);
    setFailed(false);
    try {
      await action();
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }
  async function download() {
    await perform(async () => {
      const result = await window.electronAPI.downloadUpdate();
      if (!result.success) setFailed(true);
    });
  }

  return { status, failed, saving, perform, download, retry };
}

type UpdateProps = {
  status: IdleUpdate;
  saving: boolean;
  perform: (action: () => Promise<unknown>) => Promise<void>;
};

function Preferences({
  status,
  saving,
  perform,
  download,
}: UpdateProps & { download: () => Promise<void> }) {
  const t = useTranslations("desktopUpdates");
  const { enabled, minutes, recovery, verified } = status;
  function configure(nextEnabled: boolean, nextMinutes: number) {
    void perform(() =>
      window.electronAPI.configureIdleUpdate({ enabled: nextEnabled, minutes: nextMinutes })
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-medium">{t("title")}</p>
          <p className="text-xs text-text-muted">{t("description")}</p>
        </div>
        <Toggle
          checked={enabled}
          disabled={saving || !!recovery || status.invalid}
          ariaLabel={t("title")}
          onChange={(checked) => configure(checked, minutes)}
        />
      </div>
      <Select
        native
        compact
        label={t("quiet")}
        value={minutes}
        disabled={!enabled || saving}
        onChange={(event) => configure(enabled, Number(event.target.value))}
        options={[1, 5, 10, 15, 30, 60, 120].map((m) => ({
          value: String(m),
          label: m === 1 ? t("oneMinute") : t("minutes", { minutes: String(m) }),
        }))}
      />
      {status.available && !status.version && (
        <Button
          type="button"
          size="sm"
          disabled={saving || status.downloading}
          onClick={() => void download()}
        >
          {status.downloading ? t("downloading") : t("download", { version: status.available })}
        </Button>
      )}
      {recovery && (
        <p role="alert" className="text-sm">
          {t("recovery", { version: recovery.version, previous: recovery.previous })}
        </p>
      )}
      {verified && <p role="status">{t("verified", { version: verified })}</p>}
    </>
  );
}

function PendingUpdate({ status, saving, perform, settings }: UpdateProps & { settings: boolean }) {
  const t = useTranslations("desktopUpdates");
  const { version, seconds, deferred, enabled } = status;
  return (
    <>
      {version && (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <p className="min-w-0 flex-1 break-words" role={seconds === null ? "status" : "timer"}>
            {seconds !== null
              ? t("countdown", { version, seconds: String(seconds) })
              : deferred
                ? t("deferred", { version })
                : enabled
                  ? t("waiting", { version })
                  : t("pending", { version })}
          </p>
          {!deferred && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={saving}
              onClick={() => void perform(() => window.electronAPI.deferIdleUpdate())}
            >
              {t("later")}
            </Button>
          )}
          {settings && (
            <Button
              type="button"
              size="sm"
              disabled={saving || status.invalid}
              onClick={() => void perform(() => window.electronAPI.installUpdate())}
            >
              {t("install")}
            </Button>
          )}
        </div>
      )}
    </>
  );
}

function showPending({ version, deferred, recovery }: IdleUpdate) {
  return !!version && !deferred && !recovery;
}

export default function DesktopUpdates({ settings = false }: { settings?: boolean }) {
  const t = useTranslations("desktopUpdates");
  const { status, saving, failed, perform, download, retry } = useUpdateStatus(settings);
  if (!status && failed && settings)
    return (
      <div role="alert" className="space-y-2 text-sm">
        <p>{t("loadFailed")}</p>
        <Button type="button" size="sm" variant="outline" onClick={retry}>
          {t("retry")}
        </Button>
      </div>
    );
  if (!status?.supported || status.installing) return null;
  if (!settings && !showPending(status)) return null;
  const props = { status, saving, perform };

  return (
    <section
      aria-label={t("title")}
      className={
        settings
          ? "space-y-3 border-t border-border pt-4"
          : "shrink-0 border-b border-border bg-bg px-4 py-2"
      }
    >
      {settings && <Preferences {...props} download={download} />}
      <PendingUpdate {...props} settings={settings} />
      {status.activityReview && (
        <p role="alert" className="text-sm">
          {t("activityReview")}
        </p>
      )}
      {(status.invalid || failed) && (
        <p role="alert" className="text-sm">
          {t("failed")}
        </p>
      )}
    </section>
  );
}
