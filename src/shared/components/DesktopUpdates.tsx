"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { IdleUpdate } from "../../../electron/types";
import Button from "./Button";
import Toggle from "./Toggle";

// The shell only receives a boolean. A view with work outside the DOM (queue,
// approvals, live tools or launches) marks its owner with data-desktop-busy.
export function trackDesktopWork(doc: Document) {
  const edited = new WeakSet<Element>();
  function onEdit(event: Event) {
    if (event.target instanceof Element) edited.add(event.target);
  }
  doc.addEventListener("input", onEdit, true);
  return {
    busy() {
      if (
        doc.querySelector(
          '[data-desktop-busy="true"], [aria-busy="true"], [role="alertdialog"], [role="dialog"], dialog[open]'
        )
      )
        return true;
      for (const field of doc.querySelectorAll("textarea, input, [contenteditable=true]")) {
        if (field instanceof HTMLInputElement) {
          if (field.type === "file" && field.files?.length) return true;
          if (
            ["text", "password", "email", "url", "tel"].includes(field.type) &&
            edited.has(field) &&
            field.value
          )
            return true;
        } else if (field instanceof HTMLTextAreaElement) {
          if (
            !field.readOnly &&
            field.value &&
            (edited.has(field) || field.value !== field.defaultValue)
          )
            return true;
        } else if (field.textContent && field.textContent.trim()) return true;
      }
      return false;
    },
    dispose: () => doc.removeEventListener("input", onEdit, true),
  };
}

export default function DesktopUpdates({ settings = false }: { settings?: boolean }) {
  const t = useTranslations("desktopUpdates");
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
      setStatus(next);
    });
    api
      .getIdleUpdate()
      .then((next) => {
        if (current && !received) setStatus(next);
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    const work = !settings && api.onIdleCheck ? trackDesktopWork(document) : null;
    const stop = work && api.onIdleCheck(work.busy);
    return () => {
      current = false;
      dispose();
      stop?.();
      work?.dispose();
    };
  }, [settings]);

  if (!status?.supported || status.installing) return null;
  const { enabled, minutes, version, seconds, deferred, available, recovery, verified } = status;
  if (!settings && (!version || deferred || recovery)) return null;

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
  function configure(nextEnabled: boolean, nextMinutes: number) {
    void perform(() =>
      window.electronAPI.configureIdleUpdate({ enabled: nextEnabled, minutes: nextMinutes })
    );
  }

  return (
    <section
      aria-label={t("title")}
      className={
        settings
          ? "space-y-3 border-t border-border pt-4"
          : "shrink-0 border-b border-border bg-bg px-4 py-2"
      }
    >
      {settings && (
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
          <label className="flex flex-wrap items-center gap-2 text-sm">
            {t("quiet")}
            <select
              className="rounded border border-border bg-transparent px-2 py-1"
              value={minutes}
              disabled={!enabled || saving}
              onChange={(event) => configure(enabled, Number(event.target.value))}
            >
              {[1, 5, 10, 15, 30, 60, 120].map((m) => (
                <option value={m} key={m}>
                  {m === 1 ? t("oneMinute") : t("minutes", { minutes: String(m) })}
                </option>
              ))}
            </select>
          </label>
          {recovery && (
            <p role="alert" className="text-sm">
              {t("recovery", { version: recovery.version, previous: recovery.previous })}
            </p>
          )}
          {verified && <p role="status">{t("verified", { version: verified })}</p>}
          {available && !version && (
            <Button
              type="button"
              size="sm"
              disabled={saving || status.downloading}
              onClick={() =>
                void perform(async () => {
                  const result = await window.electronAPI.downloadUpdate();
                  if (!result.success) setFailed(true);
                })
              }
            >
              {status.downloading ? t("downloading") : t("download", { version: available })}
            </Button>
          )}
        </>
      )}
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
      {(status.invalid || failed) && (
        <p role="alert" className="text-sm">
          {t("failed")}
        </p>
      )}
    </section>
  );
}
