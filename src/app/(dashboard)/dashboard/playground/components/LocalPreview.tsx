"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Button from "@/shared/components/Button";
import { useConfirmDialog } from "@/shared/hooks/useConfirmDialog";
import { FileTrigger } from "@/shared/components/FileInput";
import Modal from "@/shared/components/Modal";
import Textarea from "@/shared/components/Textarea";
import {
  ALLOWED_PREVIEWS,
  MAX_FILE,
  MAX_MARKDOWN,
  editorText,
  inspectLocalFile,
  previewLog,
  saveMarkdown,
  writeSelectedCopy,
  downloadApprovedCopy,
  type ApprovedCopy,
  type LocalDocument,
} from "@/lib/playground/localPreview";
import { ArchiveTree, CsvTable, SearchableText } from "./PreviewViews";

export { SearchableText } from "./PreviewViews";

const PREFERENCE = "omniroute.playground.markdown-view";
function preferSource() {
  try {
    return localStorage.getItem(PREFERENCE) === "source";
  } catch {
    return false;
  }
}

function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    function beforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = true;
    }
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [dirty]);
}

function usePreview() {
  const t = useTranslations("previewFiles");
  const { requestConfirm, confirmDialog } = useConfirmDialog();
  const [stack, setStack] = useState<LocalDocument[]>([]);
  const [source, setSource] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [opening, setOpening] = useState(false);
  const [notice, setNotice] = useState<
    "failed" | "saved" | "downloaded" | "unsupported" | "offline" | null
  >(null);
  const generation = useRef(0);
  const file = stack.at(-1);
  const dirty = file?.kind === "markdown" && editorText(draft) !== editorText(file.source);

  useUnsavedWarning(dirty);

  async function discard(back = false) {
    if (
      saving ||
      (dirty &&
        !(await requestConfirm({ message: t("discard"), confirmText: t("discardChanges") })))
    )
      return;
    generation.current++;
    if (dirty) previewLog("INFO", "discarded");
    setStack((prev) => (back ? prev.slice(0, -1) : []));
    setDraft("");
    setOpening(false);
    setEditing(false);
    setSource(false);
    setNotice(null);
  }

  async function open(read: () => Promise<LocalDocument>) {
    const id = ++generation.current;
    setOpening(true);
    setNotice(null);
    try {
      const next = await read();
      if (id !== generation.current) return;
      setStack((previous) => [...previous, next]);
      setDraft(next.kind === "markdown" ? next.source : "");
      setSource(next.kind === "markdown" && preferSource());
      previewLog("DEBUG", "opened");
    } catch {
      if (id === generation.current) {
        previewLog("WARNING", "unavailable");
        setNotice("unsupported");
      }
    } finally {
      if (id === generation.current) setOpening(false);
    }
  }

  return {
    t,
    stack,
    setStack,
    file,
    source,
    setSource,
    editing,
    setEditing,
    draft,
    setDraft,
    saving,
    setSaving,
    opening,
    notice,
    setNotice,
    dirty,
    open,
    discard,
    confirmDialog,
  };
}

type PreviewState = ReturnType<typeof usePreview>;

function markdownActions(state: PreviewState) {
  const { file, setSource, setEditing, draft, saving, setSaving, setNotice, setStack, dirty } =
    state;
  function changeMode(next: boolean) {
    setEditing(false);
    setSource(next);
    if (file?.kind === "markdown") {
      try {
        localStorage.setItem(PREFERENCE, next ? "source" : "preview");
      } catch {
        /* The current view still works. */
      }
    }
  }

  async function save() {
    if (file?.kind !== "markdown" || !dirty || saving) return;
    setSaving(true);
    setNotice(null);
    try {
      let saved = false;
      const copy = await saveMarkdown(file, draft, async (name, content) => {
        saved = (await writeSelectedCopy(name, content)) === "saved";
      });
      if (saved) {
        setStack((previous) => [...previous.slice(0, -1), copy]);
        state.setDraft(copy.source);
        setEditing(false);
        previewLog("INFO", "saved");
      }
      setNotice(saved ? "saved" : "downloaded");
    } catch {
      previewLog("ERROR", "save-failed");
      setNotice("failed");
    } finally {
      setSaving(false);
    }
  }

  return { changeMode, save };
}
function PreviewControls({ state }: { state: PreviewState }) {
  const { t, file, source, editing, setEditing, saving, dirty } = state;
  const { changeMode, save } = markdownActions(state);
  return (
    <>
      {(file?.kind === "markdown" || file?.kind === "csv") && (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={source && !editing ? "primary" : "outline"}
            onClick={() => changeMode(true)}
          >
            {t("source")}
          </Button>
          <Button
            size="sm"
            variant={!source && !editing ? "primary" : "outline"}
            onClick={() => changeMode(false)}
          >
            {file.kind === "csv" ? t("table") : t("preview")}
          </Button>
          {file.kind === "markdown" && (
            <>
              <Button
                size="sm"
                variant={editing ? "primary" : "outline"}
                onClick={() => setEditing(true)}
              >
                {t("edit")}
              </Button>
              <Button size="sm" disabled={!dirty || saving} onClick={() => void save()}>
                {t("save")}
              </Button>
            </>
          )}
          <span className="text-xs text-text-muted">{file.encoding}</span>
        </div>
      )}
    </>
  );
}

function MarkdownView({ state }: { state: PreviewState }) {
  const { file, editing, draft, setDraft, t, saving, source } = state;
  return (
    <>
      {file?.kind === "markdown" &&
        (editing ? (
          <Textarea
            rows={14}
            value={editorText(draft)}
            maxLength={MAX_MARKDOWN}
            aria-label={t("edit")}
            disabled={saving}
            onChange={(event) => setDraft(event.target.value)}
          />
        ) : source ? (
          <pre dir="auto" className="select-text whitespace-pre-wrap break-words">
            {draft}
          </pre>
        ) : (
          <article className="prose prose-sm text-text-main max-w-full break-words" dir="auto">
            <ReactMarkdown
              skipHtml
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ alt }) => <span>{alt}</span>,
                a: ({ children }) => <span>{children}</span>,
              }}
            >
              {draft}
            </ReactMarkdown>
          </article>
        ))}
    </>
  );
}

function ReadonlyView({ state }: { state: PreviewState }) {
  const { file, source, t } = state;
  return (
    <>
      {file?.kind === "csv" &&
        (source ? (
          <pre dir="auto" className="select-text whitespace-pre-wrap break-words">
            {file.source}
          </pre>
        ) : (
          <CsvTable rows={file.rows} />
        ))}
      {(file?.kind === "pdf" || file?.kind === "text" || file?.kind === "html") && (
        <>
          {file.kind !== "text" && <p className="text-xs text-text-muted">{t("textOnly")}</p>}
          <SearchableText text={file.source} />
        </>
      )}
    </>
  );
}

function PreviewBody({ state }: { state: PreviewState }) {
  const { file, opening, dirty, saving, t, notice, open } = state;
  return (
    <div
      className="space-y-3 min-w-0"
      data-desktop-busy={dirty || opening || saving ? "true" : undefined}
    >
      <p className="text-xs text-text-muted">{t("private")}</p>
      {notice && (
        <p role={notice === "saved" || notice === "downloaded" ? "status" : "alert"}>{t(notice)}</p>
      )}
      {opening && <p role="status">{t("opening")}</p>}
      {!opening && file?.kind === "zip" && (
        <ArchiveTree archive={file} open={(name) => void open(() => file.open(name))} />
      )}
      <PreviewControls state={state} />
      <MarkdownView state={state} />
      <ReadonlyView state={state} />
    </div>
  );
}

export default function LocalPreview({ approvedCopy }: { approvedCopy?: ApprovedCopy }) {
  const state = usePreview();
  const { file, opening, notice, open, setNotice, discard, stack, saving, t } = state;
  return (
    <>
      <FileTrigger
        accept={ALLOWED_PREVIEWS}
        maxSize={MAX_FILE}
        disabled={!!file || opening}
        onFilesRejected={() => setNotice("unsupported")}
        onFilesChange={([selected]) =>
          void open(async () =>
            inspectLocalFile(selected.name, new Uint8Array(await selected.arrayBuffer()))
          )
        }
      >
        <Button
          variant="outline"
          size="sm"
          icon="attach_file"
          aria-label={t("open")}
          title={t("open")}
        >
          <span className="hidden lg:inline">{t("open")}</span>
        </Button>
      </FileTrigger>
      {approvedCopy && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => void downloadApprovedCopy(approvedCopy).catch(() => setNotice("offline"))}
        >
          {t("copy")}
        </Button>
      )}
      <Modal
        isOpen={!!file || opening || !!notice}
        onClose={() => discard()}
        title={file?.name ?? t("open")}
        size="xl"
        showCloseButton={false}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            {stack.length > 1 && (
              <Button size="sm" variant="outline" disabled={saving} onClick={() => discard(true)}>
                {t("back")}
              </Button>
            )}
            <Button size="sm" variant="secondary" disabled={saving} onClick={() => discard()}>
              {t("close")}
            </Button>
          </div>
        }
      >
        <PreviewBody state={state} />
      </Modal>
      {state.confirmDialog}
    </>
  );
}
