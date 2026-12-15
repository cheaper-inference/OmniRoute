"use client";
import { useRef, useSyncExternalStore, type ClipboardEvent, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import Textarea from "@/shared/components/Textarea";
import Checkbox from "@/shared/components/Checkbox";
import Button from "@/shared/components/Button";
import type { ChatThread, ChatSnapshot } from "@/lib/playground/chatThread";
import { readerFor } from "@/lib/playground/chatReader";
import { webLink, suggestedAction } from "@/lib/playground/composer";

interface Props {
  thread: ChatThread;
  state: ChatSnapshot;
  submit: () => void;
  help: string;
}

type Undo = { before: string; after: string; start: number; end: number };

export default function ChatComposer({ thread, state, submit, help }: Props) {
  const t = useTranslations("playground");
  const tc = useTranslations("playground.composer");
  const store = readerFor(thread, state.id);
  const { spell, suggest, dismissed } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  );
  const current = suggest ? suggestedAction(state) : undefined;
  const suggestion =
    current && current.id !== dismissed ? tc("review", { item: current.item }) : "";
  function dismiss() {
    const latest = state.messages.at(-1);
    if (!latest || latest.role !== "assistant") return;
    store.update({ dismissed: latest.id });
  }
  const inputRef = useRef<HTMLTextAreaElement>(null);
  function accept() {
    const next = suggestedAction(thread.getSnapshot());
    if (!next || !current || current.id !== next.id || current.item !== next.item || !suggestion)
      return;
    dismiss();
    thread.update({ draft: suggestion });
    inputRef.current?.focus();
  }
  const { undoRef, composingRef, paste, keydown } = useDraftInput(
    thread,
    state,
    submit,
    suggestion,
    accept,
    dismiss
  );
  return (
    <>
      {suggestion && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border px-2 py-1">
          <div className="min-w-0 flex-1 text-sm">
            <p className="text-xs font-medium text-text-muted">{tc("suggested")}</p>
            <p dir="auto">{suggestion}</p>
          </div>
          <Button size="sm" variant="outline" onClick={accept}>
            {tc("insert")}
          </Button>
          <Button size="sm" variant="ghost" onClick={dismiss}>
            {tc("dismiss")}
          </Button>
        </div>
      )}
      <Textarea
        ref={inputRef}
        value={state.draft}
        onChange={(e) => {
          undoRef.current = null;
          dismiss();
          thread.update({ draft: e.target.value });
        }}
        onKeyDown={keydown}
        onPaste={paste}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
        placeholder={t("typeMessageWithShortcut")}
        rows={1}
        aria-label={t("typeMessageWithShortcut")}
        aria-describedby={help}
        dir="auto"
        className="min-h-12 resize-y text-sm"
        spellCheck={spell}
      />
      <WritingOptions store={store} spell={spell} suggest={suggest} />
    </>
  );
}

function useDraftInput(
  thread: ChatThread,
  state: ChatSnapshot,
  submit: () => void,
  suggestion: string,
  accept: () => void,
  dismiss: () => void
) {
  const undoRef = useRef<Undo | null>(null);
  const composingRef = useRef(false);
  function paste(event: ClipboardEvent<HTMLTextAreaElement>) {
    if (composingRef.current) return;
    const input = event.currentTarget;
    const { selectionStart: start, selectionEnd: end, value } = input;
    const markdown = webLink(value, start, end, event.clipboardData.getData("text/plain"));
    if (!markdown) return;
    event.preventDefault();
    // The browser's editing command keeps the replacement in native undo
    // history. Engines without it get a single scoped undo for this change.
    if (document.activeElement === input && document.execCommand?.("insertText", false, markdown))
      return;
    input.setRangeText(markdown, start, end, "end");
    undoRef.current = { before: value, after: input.value, start, end };
    thread.update({ draft: input.value });
  }
  function keydown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229 || composingRef.current) return;
    if (undoLink(e)) return;
    if (suggestion && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (e.key === "Tab") {
        e.preventDefault();
        accept();
        return;
      }
      if (e.key === "Escape") {
        dismiss();
        return;
      }
    }
    if (e.key !== "Enter" || e.shiftKey) return;
    e.preventDefault();
    submit();
  }
  function undoLink(e: KeyboardEvent<HTMLTextAreaElement>) {
    const entry = undoRef.current;
    if (
      entry &&
      (e.ctrlKey || e.metaKey) &&
      !e.shiftKey &&
      e.key.toLowerCase() === "z" &&
      entry.after === state.draft
    ) {
      e.preventDefault();
      undoRef.current = null;
      thread.update({ draft: entry.before });
      const input = e.currentTarget;
      requestAnimationFrame(() => input.setSelectionRange(entry.start, entry.end));
      return true;
    }
    return false;
  }
  return { undoRef, composingRef, paste, keydown };
}

function WritingOptions({
  store,
  spell,
  suggest,
}: {
  store: ReturnType<typeof readerFor>;
  spell: boolean;
  suggest: boolean;
}) {
  const tc = useTranslations("playground.composer");
  return (
    <details className="text-xs text-text-muted">
      <summary className="w-fit cursor-pointer py-1">{tc("settings")}</summary>
      <div className="flex flex-wrap gap-x-4 gap-y-2 py-1 text-text-main">
        <Checkbox
          label={tc("spell")}
          checked={spell}
          onChange={(e) => {
            store.update({ spell: e.currentTarget.checked });
          }}
        />
        <Checkbox
          label={tc("suggest")}
          checked={suggest}
          onChange={(e) => {
            store.update({ suggest: e.currentTarget.checked });
          }}
        />
      </div>
    </details>
  );
}
