"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore, useRef, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import type { ChatMessage, ChatThread } from "@/lib/playground/chatThread";
import {
  nextMatch,
  readerFor,
  searchMessages,
  type Reader,
  type ReaderStore,
} from "@/lib/playground/chatReader";

interface Props {
  thread: ChatThread;
  id: string;
  messages: ChatMessage[];
  children: ReactNode;
}

function row(container: HTMLElement, id: string) {
  return Array.from(container.querySelectorAll<HTMLElement>("[data-chat-entry]")).find(
    (node) => node.dataset.chatEntry === id
  );
}

function remember(element: HTMLElement, store: ReaderStore) {
  const top = element.getBoundingClientRect().top;
  const anchor = Array.from(element.querySelectorAll<HTMLElement>("[data-chat-entry]")).find(
    (node) => node.getBoundingClientRect().bottom > top
  );
  const point = anchor?.dataset.chatEntry
    ? {
        id: anchor.dataset.chatEntry,
        offset: anchor.getBoundingClientRect().top - top,
      }
    : null;
  store.update({ anchor: point, scrollTop: element.scrollTop });
}

function restore(element: HTMLElement, view: Reader) {
  if (view.follow) {
    element.scrollTop = element.scrollHeight;
    return;
  }
  const anchor = view.anchor && row(element, view.anchor.id);
  element.scrollTop =
    anchor && view.anchor
      ? element.scrollTop +
        anchor.getBoundingClientRect().top -
        element.getBoundingClientRect().top -
        view.anchor.offset
      : view.scrollTop;
}

function selected(element: HTMLElement) {
  const selection = element.ownerDocument.getSelection();
  return !!selection && !selection.isCollapsed && element.contains(selection.anchorNode);
}

function progress(view: Reader, t: ReturnType<typeof useTranslations<"playground.composer">>) {
  if (!view.query.trim()) return "";
  if (view.progress < view.total) return t("searching", { done: view.progress, total: view.total });
  if (!view.matches.length) return t("noMatches");
  return t("position", {
    index: view.matches.indexOf(view.active) + 1,
    total: view.matches.length,
  });
}

export default function ChatHistory({ thread, id, messages, children }: Props) {
  const store = readerFor(thread, id);
  const view = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const t = useTranslations("playground.composer");

  const viewport = useRef<HTMLDivElement>(null);

  const previous = useRef("");
  const first = messages[0]?.id;
  useEffect(() => searchMessages(thread, store), [thread, store, view.open, view.query]);
  useLayoutEffect(() => {
    const element = viewport.current;
    if (!element) return;
    restore(element, store.getSnapshot());
    return () => {
      if (!store.getSnapshot().follow) remember(element, store);
    };
  }, [store, first]);

  useLayoutEffect(() => {
    const element = viewport.current;
    if (!element || !view.follow || selected(element)) return;
    element.scrollTop = element.scrollHeight;
  }, [messages, view.follow]);

  // Moving the match never changes the browser's native text selection.
  useLayoutEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const old = row(element, previous.current);
    old?.removeAttribute("data-current-match");
    const target = view.open && view.active ? row(element, view.active) : null;
    previous.current = view.active;
    if (!target) return;
    target.dataset.currentMatch = "true";
    if (!selected(element)) {
      store.update({ follow: false });
      const offset = target.getBoundingClientRect().top - element.getBoundingClientRect().top;
      element.scrollTop += offset - 16;
      remember(element, store);
    }
  }, [store, view.active, view.open]);

  function jump() {
    store.update({ follow: true, anchor: null });
    if (viewport.current) viewport.current.scrollTop = viewport.current.scrollHeight;
  }
  return (
    <>
      <HistoryToolbar store={store} view={view} total={messages.length} jump={jump} />
      <div
        ref={viewport}
        role="region"
        aria-label={t("history")}
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto p-4 space-y-4 [&_[data-current-match]]:outline-2 [&_[data-current-match]]:outline-primary [&_[data-current-match]]:outline-offset-4"
        onScroll={(e) => {
          const el = e.currentTarget;
          const follow = !selected(el) && el.scrollHeight - el.scrollTop - el.clientHeight < 36;
          if (follow !== view.follow) store.update({ follow });
          if (!follow) remember(el, store);
        }}
      >
        {children}
      </div>
    </>
  );
}
function SearchControls({
  store,
  view,
  total,
  close,
}: {
  store: ReaderStore;
  view: Reader;
  total: number;
  close: () => void;
}) {
  const t = useTranslations("playground.composer");
  function move(step: number) {
    store.update({ active: nextMatch(view.matches, view.active, step) });
  }
  return (
    <>
      <div className="min-w-28 flex-1">
        <Input
          autoFocus
          type="search"
          aria-label={t("find")}
          dir="auto"
          value={view.query}
          onChange={(e) => {
            store.update({
              query: e.currentTarget.value,
              active: "",
              progress: 0,
              matches: [],
              total,
            });
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || e.keyCode === 229) return;
            if (e.key === "Escape") {
              e.preventDefault();
              close();
            }
            if (e.key === "Enter") {
              e.preventDefault();
              move(e.shiftKey ? -1 : 1);
            }
          }}
        />
      </div>
      <span role="status" className="text-text-muted tabular-nums">
        {progress(view, t)}
      </span>
      <Button
        size="icon-sm"
        variant="ghost"
        icon="keyboard_arrow_up"
        aria-label={t("previous")}
        disabled={!view.matches.length}
        onClick={() => move(-1)}
      />
      <Button
        size="icon-sm"
        variant="ghost"
        icon="keyboard_arrow_down"
        aria-label={t("next")}
        disabled={!view.matches.length}
        onClick={() => move(1)}
      />
    </>
  );
}

function HistoryToolbar({
  store,
  view,
  total,
  jump,
}: {
  store: ReaderStore;
  view: Reader;
  total: number;
  jump: () => void;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const t = useTranslations("playground.composer");
  function close() {
    store.update({ open: false });

    trigger.current?.focus();
  }
  return (
    <div className="flex flex-wrap items-center gap-1 px-3 py-1 text-xs">
      <Button
        ref={trigger}
        variant="ghost"
        size="sm"
        icon="search"
        aria-expanded={view.open}
        onClick={() => {
          if (view.open) close();
          else {
            store.update({ open: true });
          }
        }}
      >
        {t("find")}
      </Button>
      {view.open && <SearchControls store={store} view={view} total={total} close={close} />}
      {!view.follow && (
        <Button className="ms-auto" size="sm" variant="outline" onClick={jump}>
          {t("latest")}
        </Button>
      )}
    </div>
  );
}
