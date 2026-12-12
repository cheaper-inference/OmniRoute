import type { ChatMessage, ChatThread } from "./chatThread";

function initialView(id: string) {
  return {
    id,
    open: false,
    query: "",
    active: "",
    matches: [] as string[],
    progress: 0,
    total: 0,
    follow: true,
    anchor: null as { id: string; offset: number } | null,
    scrollTop: 0,
    spell: false,
    suggest: false,
    dismissed: "",
  };
}
export type Reader = ReturnType<typeof initialView>;
function createReader(id: string) {
  let state = initialView(id);
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    update(changes: Partial<Reader>) {
      state = { ...state, ...changes };
      for (const listener of listeners) listener();
    },
  };
}
export type ReaderStore = ReturnType<typeof createReader>;

// Keep UI state separate from exported threads, HTTP bodies and the durable queue.
// A new thread or fork never inherits the old thread's cursor or options.
const readers = new WeakMap<ChatThread, ReaderStore>();
export function readerFor(thread: ChatThread, id: string) {
  const view = readers.get(thread);
  if (view?.getSnapshot().id === id) return view;
  const next = createReader(id);
  readers.set(thread, next);
  return next;
}

export function nextMatch(ids: string[], active: string, step: number) {
  if (!ids.length) return "";
  const index = ids.indexOf(active);
  if (index < 0) return step < 0 ? ids[ids.length - 1] : ids[0];
  return ids[(index + step + ids.length) % ids.length];
}

// The active reply is replaced on each chunk. Scan history in batches and
// reconcile the moving tail independently, without restarting a pending scan.
export function searchMessages(thread: ChatThread, store: ReaderStore) {
  const view = store.getSnapshot();
  const needle = view.query.trim().toLowerCase();
  if (!needle || !view.open) return;
  const seen = new WeakMap<ChatMessage, boolean>();
  let snapshot = thread.getSnapshot().messages;
  let cursor = 0;
  let matches: string[] = [];
  let handle: ReturnType<typeof setTimeout> | undefined;

  function add(message: ChatMessage) {
    let found = seen.get(message);
    if (found === undefined) {
      found = message.role !== "system" && message.content.toLowerCase().includes(needle);
      seen.set(message, found);
    }
    if (found) matches.push(message.id);
  }
  function publish() {
    const active = store.getSnapshot().active;
    store.update({
      progress: cursor,
      total: snapshot.length,
      matches,
      active: cursor === snapshot.length && !matches.includes(active) ? (matches[0] ?? "") : active,
    });
  }
  function sync() {
    const live = thread.getSnapshot().messages;
    if (live === snapshot) return;
    const last = live.at(-1);
    const sameTail =
      last &&
      live.length === snapshot.length &&
      live[0]?.id === snapshot[0]?.id &&
      last.id === snapshot.at(-1)?.id;
    snapshot = live;
    if (sameTail) {
      if (cursor < live.length) return;
      if (matches.at(-1) === last.id) matches = matches.slice(0, -1);
      else if (last.content.toLowerCase().includes(needle)) matches = matches.slice();
      else return;
      add(last);
      publish();
      return;
    }
    cursor = 0;
    matches = [];
    clearTimeout(handle);
    publish();
    handle = setTimeout(scan, 0);
  }
  function scan() {
    matches = matches.slice();
    const end = Math.min(cursor + 64, snapshot.length);
    while (cursor < end) add(snapshot[cursor++]);
    publish();
    if (cursor < snapshot.length) handle = setTimeout(scan, 0);
  }
  const unsubscribe = thread.subscribe(sync);
  handle = setTimeout(scan, 0);
  return () => {
    clearTimeout(handle);
    unsubscribe();
  };
}

export function scrollStrip(element: HTMLElement, event: WheelEvent) {
  if (event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY || event.defaultPrevented)
    return;
  const width = element.scrollWidth - element.clientWidth;
  if (width <= 0) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientWidth : 1;
  const direction = getComputedStyle(element).direction === "rtl" ? -1 : 1;
  const before = element.scrollLeft;
  const offset = Math.max(0, Math.min(width, before * direction + event.deltaY * unit));
  element.scrollLeft = direction * offset;
  if (before !== element.scrollLeft) event.preventDefault();
}

export function observeStrip(element: HTMLElement) {
  const wheel = (event: WheelEvent) => scrollStrip(element, event);
  element.addEventListener("wheel", wheel, { passive: false });
  return () => element.removeEventListener("wheel", wheel);
}
