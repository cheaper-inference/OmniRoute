// Metadata held back by a redaction window must reach the client inside the frame it arrived
// on, before the stream's terminal event. Emitting the held tail later, as a frame of its own,
// produced a bare path map with no protocol envelope after `message_stop` /
// `response.completed` / `[DONE]`, which SDK clients reject or drop.
//
// So the frame that owns an unresolved tail is not written yet: it waits in an ordered queue
// (with everything after it, so the wire order never changes) until the tail resolves. A later
// frame on the same path takes the tail over through the window and frees the earlier frame;
// a frame that writes answer text hands back, masked, the tails it does not continue, so the
// reply never waits on them; a terminal event (or the end of the stream) folds every remaining
// tail, masked, back into the field it came from and writes the queue out.
//
// A carried value is the exception: its frame does not wait. The window keeps the value whole,
// and the caller writes it once, masked, in a frame of its own before the stream ends.
//
// A leaf module on purpose: sseTextTransform.ts imports it, and it imports nothing.

/** The path-keyed redaction window of the metadata strings (see streamingCredentialTransform). */
export interface MetadataWindow {
  /**
   * Redact one value; part of it may stay held under `path`. `final` releases it whole.
   * `holdShort` keeps a short value held too, even when nothing in it looks like a key yet.
   */
  process: (text: string, path: string, final: boolean, holdShort?: boolean) => string;
  /** True only when the held value cannot continue in the next value. */
  separates?: (text: string, path: string) => boolean;
  /** Whether a tail is still held under `path`. */
  holds: (path: string) => boolean;
  /** Take the tail held under `path`, masked as a standalone value. */
  release: (path: string) => string;
  /** Bytes currently held under `path`, so the queue can be charged for them up front. */
  heldBytes?: (path: string) => number;
  /** The text held under `path`, as it arrived. */
  held?: (path: string) => string;
}

type Frame = object;
type Owner = { holder: Record<string, unknown>; key: string; frame: Frame; bytes: number };
type FrameEntry = {
  kind: "frame";
  frame: Frame;
  render: () => string;
  text: string;
  bytes: number;
  tails: number;
  stale: boolean;
};
type Entry = { kind: "text"; text: string; bytes: number } | FrameEntry;
type Sink = (text: string) => void;

/** The path is the identity of a buffer. The deepest usage field we know of takes 54. */
const MAX_PATH_LENGTH = 1_024;

function assertPath(path: string): void {
  if (path.length > MAX_PATH_LENGTH)
    throw new Error("[PII] Credential metadata path limit exceeded");
}

export interface MetadataHold {
  /** Redact `holder[key]` (a string of `frame`) in place through the window. */
  redact: (
    holder: Record<string, unknown>,
    key: string,
    path: string,
    frame: Frame,
    mode: { stop: boolean; snapshot: boolean }
  ) => void;
  /**
   * Redact `holder[key]` through the window without making its frame wait: what the window
   * keeps is owed to no frame and leaves through `takeCarried`.
   */
  carry: (holder: Record<string, unknown>, key: string, path: string) => void;
  /** Take every carried value still held, masked, under the key it was read from. */
  takeCarried: () => Record<string, string> | null;
  /** Write raw SSE text, behind any frame still waiting on a held tail. */
  write: (text: string, sink: Sink) => void;
  /** Write a frame; it waits while it owns a held tail or an earlier frame still waits. */
  writeFrame: (frame: Frame, render: () => string, sink: Sink) => void;
  /**
   * Fold back, masked, every tail held by a frame other than `frame`. The frames that waited
   * on them go out with the next write. A value that continues one of those paths later is
   * then masked on its own.
   */
  releaseUntouched: (frame: Frame) => void;
  /** Fold every held tail into its own field, masked, and write out every waiting frame. */
  releaseAll: (sink: Sink) => void;
  /** Drop waiting output after the stream errored or was cancelled. */
  clear: () => void;
}

class DeferredFrames {
  private readonly queue: Entry[] = [];
  private readonly queuedFrames = new Map<Frame, FrameEntry>();
  private readonly tailSizes = new Map<Frame, number>();
  private readonly tailCounts = new Map<Frame, number>();
  private readonly encoder = new TextEncoder();
  private headIndex = 0;
  private queuedBytes = 0;

  constructor(private readonly maxDeferredBytes: number) {}

  private byteLength(text: string): number {
    return this.encoder.encode(text).length;
  }

  private owned(frame: Frame): boolean {
    return (this.tailCounts.get(frame) ?? 0) > 0;
  }

  assertBound(): void {
    if (this.queuedBytes > this.maxDeferredBytes)
      throw new Error("[PII] Credential stream buffer limit exceeded");
  }

  removeTail(owner: Owner): void {
    const count = (this.tailCounts.get(owner.frame) ?? 1) - 1;
    const size = (this.tailSizes.get(owner.frame) ?? owner.bytes) - owner.bytes;
    if (count) {
      this.tailCounts.set(owner.frame, count);
      this.tailSizes.set(owner.frame, size);
    } else {
      this.tailCounts.delete(owner.frame);
      this.tailSizes.delete(owner.frame);
    }
    const entry = this.queuedFrames.get(owner.frame);
    if (entry) {
      entry.tails -= owner.bytes;
      this.queuedBytes -= owner.bytes;
    }
  }

  addTail(owner: Owner): void {
    this.tailCounts.set(owner.frame, (this.tailCounts.get(owner.frame) ?? 0) + 1);
    this.tailSizes.set(owner.frame, (this.tailSizes.get(owner.frame) ?? 0) + owner.bytes);
    const entry = this.queuedFrames.get(owner.frame);
    if (entry) {
      entry.tails += owner.bytes;
      this.queuedBytes += owner.bytes;
    }
  }

  // One string of a waiting frame changed. The charge moves by the size of that string as it
  // is written, and the frame is rendered again once, when it leaves the queue.
  refresh(frame: Frame, before: string, after: string): void {
    const entry = this.queuedFrames.get(frame);
    if (!entry) return;
    const grown = this.byteLength(JSON.stringify(after)) - this.byteLength(JSON.stringify(before));
    this.queuedBytes += grown;
    entry.bytes += grown;
    entry.stale = true;
    this.assertBound();
  }

  drain(sink: Sink): void {
    while (this.headIndex < this.queue.length) {
      const head = this.queue[this.headIndex];
      if (head.kind === "frame" && this.owned(head.frame)) {
        if (this.headIndex > 0 && this.headIndex * 2 >= this.queue.length) {
          this.queue.splice(0, this.headIndex);
          this.headIndex = 0;
        }
        return;
      }
      this.headIndex++;
      this.queuedBytes -= head.bytes + (head.kind === "frame" ? head.tails : 0);
      if (head.kind === "frame") this.queuedFrames.delete(head.frame);
      sink(head.kind === "frame" && head.stale ? head.render() : head.text);
    }
    this.queue.length = 0;
    this.headIndex = 0;
    this.queuedBytes = 0;
  }

  private push(entry: Entry): void {
    this.queue.push(entry);
    if (entry.kind === "frame") this.queuedFrames.set(entry.frame, entry);
    this.queuedBytes += entry.bytes + (entry.kind === "frame" ? entry.tails : 0);
    // Unresolved fragments must never be emitted early to make room.
    this.assertBound();
  }

  write(text: string, sink: Sink): void {
    this.drain(sink);
    if (this.queue.length === 0) sink(text);
    else this.push({ kind: "text", text, bytes: this.byteLength(text) });
  }

  writeFrame(frame: Frame, render: () => string, sink: Sink): void {
    this.drain(sink);
    if (this.queue.length === 0 && !this.owned(frame)) {
      sink(render());
      return;
    }
    const text = render();
    this.push({
      kind: "frame",
      frame,
      render,
      text,
      bytes: this.byteLength(text),
      tails: this.tailSizes.get(frame) ?? 0,
      stale: false,
    });
  }

  clear(): void {
    this.queuedFrames.clear();
    this.tailSizes.clear();
    this.tailCounts.clear();
    this.queue.length = 0;
    this.headIndex = 0;
    this.queuedBytes = 0;
  }
}

export function createMetadataHold(window: MetadataWindow, maxDeferredBytes: number): MetadataHold {
  const owners = new Map<string, Owner>();
  // Path to key of the values that were carried. A final value on the same path takes the
  // held text with it, so the window says which of them are still held.
  const carried = new Map<string, string>();
  const frames = new DeferredFrames(maxDeferredBytes);
  const removeOwner = (path: string) => {
    const owner = owners.get(path);
    if (!owner) return;
    owners.delete(path);
    frames.removeTail(owner);
  };
  const fold = (owner: Owner, tail: string) => {
    const emitted = owner.holder[owner.key];
    const before = typeof emitted === "string" ? emitted : "";
    owner.holder[owner.key] = before + tail;
    frames.refresh(owner.frame, before, before + tail);
  };
  const releasePath = (path: string) => {
    const owner = owners.get(path);
    if (!owner) return;
    removeOwner(path);
    fold(owner, window.release(path));
  };
  return {
    redact(holder, key, path, frame, { stop, snapshot }) {
      assertPath(path);
      // A snapshot is sanitized as a standalone value: an earlier tail on the same path goes
      // back to its own frame instead of being prepended to the snapshot (no duplication).
      const text = holder[key] as string;
      if (snapshot || (owners.has(path) && window.separates?.(text, path))) releasePath(path);
      const before = holder[key] as string;
      const previous = owners.get(path);
      const held = (previous && window.held?.(path)) || "";
      let after = window.process(text, path, stop || snapshot);
      removeOwner(path);
      // The window masks the tail and this value as one text. A tail that comes out as it went
      // in was ordinary text, and goes back to the frame that brought it.
      if (held && after.startsWith(held)) {
        fold(previous, held);
        after = after.slice(held.length);
      }
      holder[key] = after;
      frames.refresh(frame, before, after);
      // Transfer the old tail's charge before assigning its successor.
      if (window.holds(path)) {
        const owner = { holder, key, frame, bytes: window.heldBytes?.(path) ?? 0 };
        owners.set(path, owner);
        frames.addTail(owner);
      }
      frames.assertBound();
    },
    carry(holder, key, path) {
      assertPath(path);
      holder[key] = window.process(holder[key] as string, path, false, true);
      carried.set(path, key);
    },
    takeCarried() {
      let values: Record<string, string> | null = null;
      for (const [path, key] of carried) {
        if (window.holds(path)) (values ??= {})[key] = window.release(path);
      }
      carried.clear();
      return values;
    },
    write: (text, sink) => frames.write(text, sink),
    writeFrame: (frame, render, sink) => frames.writeFrame(frame, render, sink),
    releaseUntouched(frame) {
      for (const [path, owner] of Array.from(owners)) if (owner.frame !== frame) releasePath(path);
    },
    releaseAll(sink) {
      for (const path of Array.from(owners.keys())) releasePath(path);
      frames.drain(sink);
    },
    clear() {
      owners.clear();
      carried.clear();
      frames.clear();
    },
  };
}
