"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { z } from "zod";
import Button from "@/shared/components/Button";
import { FileTrigger } from "@/shared/components/FileInput";
import Modal from "@/shared/components/Modal";
import { useNotificationStore } from "@/store/notificationStore";

type ImportMode = "merge" | "replace";

const importPreviewFileSchema = z.object({
  _meta: z.unknown().optional(),
  combos: z.array(z.unknown()).min(1),
});
const comboListSchema = z.object({
  // Legacy restores preserve this value; Replace all treats only literal true as hidden.
  combos: z.array(z.object({ name: z.string(), isHidden: z.unknown().optional() })),
});
type ImportPreviewFile = z.infer<typeof importPreviewFileSchema>;

interface PendingImport {
  file: ImportPreviewFile;
  total: number;
  fresh: number;
  conflicting: number;
  current: number;
}

interface ComboHeaderActionsProps {
  onCreate: () => void;
  onImported: () => void | Promise<void>;
}

function comboName(entry: unknown): string {
  return entry &&
    typeof entry === "object" &&
    typeof (entry as { name?: unknown }).name === "string"
    ? (entry as { name: string }).name
    : "";
}

async function downloadCombosExport(): Promise<void> {
  const res = await fetch("/api/combos/export");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `omniroute-combos-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/** Counts shown in the confirmation: entries in the file vs the visible combos already saved. */
async function summarizeImport(parsed: ImportPreviewFile) {
  const res = await fetch("/api/combos");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { combos } = comboListSchema.parse(await res.json());
  const visible = combos.filter((combo) => combo.isHidden !== true);
  const existingNames = new Set(visible.map(comboName));
  const names = parsed.combos.map(comboName);
  const conflicting = names.filter((name: string) => existingNames.has(name)).length;
  return {
    file: { _meta: parsed._meta, combos: parsed.combos },
    total: names.length,
    fresh: names.length - conflicting,
    conflicting,
    current: visible.length,
  };
}

function useComboImport(onImported: () => void | Promise<void>) {
  const t = useTranslations("combos");
  const notify = useNotificationStore();
  const [pending, setPending] = useState<PendingImport | null>(null);
  const [importing, setImporting] = useState(false);
  const previewRevision = useRef(0);

  const clearPreview = () => {
    setPending(null);
    return ++previewRevision.current;
  };

  const rejectFiles = () => {
    clearPreview();
    notify.error(t("importCombosInvalidFile"));
  };

  const handleFiles = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const revision = clearPreview();
    let parsed: ImportPreviewFile;
    try {
      parsed = importPreviewFileSchema.parse(JSON.parse(await file.text()));
    } catch (error) {
      if (revision !== previewRevision.current) return;
      console.log("Error reading combos import file:", error);
      notify.error(t("importCombosInvalidFile"));
      return;
    }
    if (revision !== previewRevision.current) return;
    try {
      const preview = await summarizeImport(parsed);
      if (revision === previewRevision.current) setPending(preview);
    } catch (error) {
      if (revision !== previewRevision.current) return;
      console.log("Error loading combos for import preview:", error);
      notify.error(t("importCombosFailed"));
    }
  };

  const runImport = async (mode: ImportMode) => {
    if (!pending) return;
    setImporting(true);
    try {
      const res = await fetch("/api/combos/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...pending.file, mode }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        notify.error(result?.error?.message || t("importCombosFailed"));
        return;
      }
      setPending(null);
      notify.success(
        t("importCombosDone", {
          created: result.created?.length ?? 0,
          skipped: result.skipped?.length ?? 0,
        })
      );
      if (Array.isArray(result.warnings) && result.warnings.length > 0) {
        notify.warning(result.warnings.join("\n"), t("importCombosWarnings"));
      }
      await onImported();
    } catch (error) {
      console.log("Error importing combos:", error);
      notify.error(t("importCombosFailed"));
    } finally {
      setImporting(false);
    }
  };

  return { pending, importing, clearPreview, handleFiles, rejectFiles, runImport };
}

function ImportConfirmModal({
  pending,
  importing,
  onCancel,
  onImport,
}: {
  pending: PendingImport | null;
  importing: boolean;
  onCancel: () => void;
  onImport: (mode: ImportMode) => void;
}) {
  const t = useTranslations("combos");
  const tc = useTranslations("common");
  return (
    <Modal
      isOpen={pending !== null}
      onClose={() => !importing && onCancel()}
      title={t("importCombosTitle")}
      size="md"
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="ghost" disabled={importing} onClick={onCancel}>
            {tc("cancel")}
          </Button>
          <Button variant="danger" disabled={importing} onClick={() => onImport("replace")}>
            {t("importCombosReplace")}
          </Button>
          <Button loading={importing} onClick={() => onImport("merge")}>
            {t("importCombosMerge")}
          </Button>
        </div>
      }
    >
      {pending && (
        <div className="flex flex-col gap-3 text-sm">
          <p className="text-text-main">
            {t("importCombosSummary", {
              total: pending.total,
              fresh: pending.fresh,
              conflicting: pending.conflicting,
            })}
          </p>
          <p className="text-text-muted">{t("importCombosMergeHint")}</p>
          <p className="text-error">{t("importCombosReplaceHint", { current: pending.current })}</p>
        </div>
      )}
    </Modal>
  );
}

/**
 * Combos page header actions: Export / Import of the combos-only file
 * (`/api/combos/export`, `/api/combos/import`) next to "Create combo".
 * Import always shows a confirmation with counts; merge is the default and
 * "Replace all" is an explicit, separately labelled choice.
 */
export default function ComboHeaderActions({ onCreate, onImported }: ComboHeaderActionsProps) {
  const t = useTranslations("combos");
  const notify = useNotificationStore();
  const { pending, importing, clearPreview, handleFiles, rejectFiles, runImport } =
    useComboImport(onImported);

  const handleExport = async () => {
    try {
      await downloadCombosExport();
    } catch (error) {
      console.log("Error exporting combos:", error);
      notify.error(t("exportCombosFailed"));
    }
  };

  return (
    <>
      <Button size="sm" variant="secondary" icon="download" onClick={handleExport}>
        {t("exportCombos")}
      </Button>
      {/* A valid file and a current combo list are both required for confirmation. */}
      <FileTrigger
        accept="application/json,.json"
        onFilesChange={(files) => void handleFiles(files)}
        onFilesRejected={rejectFiles}
      >
        <Button size="sm" variant="secondary" icon="upload">
          {t("importCombos")}
        </Button>
      </FileTrigger>
      <Button icon="add" onClick={onCreate}>
        {t("createCombo")}
      </Button>
      <ImportConfirmModal
        pending={pending}
        importing={importing}
        onCancel={clearPreview}
        onImport={(mode) => void runImport(mode)}
      />
    </>
  );
}
