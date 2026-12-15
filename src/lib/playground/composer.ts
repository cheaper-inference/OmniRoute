import type { ChatSnapshot } from "./chatThread";

function inlineCodeMarker(line: string, inline: string) {
  for (const match of line.matchAll(/(?<!\\)`+/g)) {
    if (!inline) inline = match[0];
    else if (inline === match[0]) inline = "";
  }
  return inline;
}

function inCode(text: string, index: number) {
  const prefix = text.slice(0, index);
  // A selection can include the indentation or part of a closing marker.
  const lineStart = prefix.lastIndexOf("\n") + 1;
  if (/^ {0,3}(?:\t|`{3,}|~{3,})|^ {4}/.test(text.slice(lineStart))) return true;
  let fence = "";
  let inline = "";
  for (const line of prefix.split("\n")) {
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker.startsWith(fence) && line.trim() === marker) fence = "";
      continue;
    }
    if (fence) continue;
    inline = inlineCodeMarker(line, inline);
  }
  return !!fence || !!inline;
}

export function webLink(value: string, start: number, end: number, pasted: string) {
  const text = pasted.trim();
  if (start >= end || !/^https?:\/\//i.test(text) || /[\s\\]/.test(text)) return;
  let url: URL;
  try {
    url = new URL(text);
  } catch {
    return;
  }
  if (!url.hostname || url.username || url.password || inCode(value, start)) return;
  const label = value.slice(start, end);
  if (!label.trim() || /[\n\r`]/.test(label)) return;
  const escaped = label.replace(/[\\[\]*_~<>]/g, "\\$&");
  const href = url.href.replace(/[()]/g, (char) => (char === "(" ? "%28" : "%29"));
  return "[" + escaped + "](" + href + ")";
}

// The most recent completed assistant turn can suggest a review of an
// outstanding item. Never read pending prompts or start another inference.
export function suggestedAction(state: ChatSnapshot) {
  if (state.loading || state.error || state.suspended || state.queue.length || state.draft) return;
  const last = state.messages.at(-1);
  if (last?.role !== "assistant" || last.delivery || state.messages.at(-2)?.delivery !== "applied")
    return;
  for (const line of last.content.slice(0, 8000).split("\n")) {
    const item = /^\s*(?:[-*+]\s+\[ \]|TODO:)\s+(.{1,180})$/iu.exec(line)?.[1]?.trim();
    if (item) return { id: last.id, item };
  }
}

export function tabIndexFor(event: KeyboardEvent, mode: string) {
  if (
    !mode ||
    event.defaultPrevented ||
    event.isComposing ||
    event.keyCode === 229 ||
    event.repeat ||
    event.metaKey
  )
    return;
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.closest("input,textarea,select,[role=dialog],[role=textbox]"))
  )
    return;
  if (!event.altKey || event.ctrlKey || event.shiftKey !== (mode === "shift")) return;
  const key = /^Digit([1-4])$/.exec(event.code)?.[1];
  if (key) return Number(key) - 1;
}
