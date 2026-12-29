/**
 * Lets a stream wrapper tell the consumer of its output that it just released frames it had
 * held back on purpose. The consumer (the throughput watchdog) must not count that held
 * interval as upstream silence. Keyed by the stream object, so the two modules stay decoupled.
 */
const listeners = new WeakMap<object, Set<() => void>>();

/** Run `listener` whenever `stream` releases held frames. Returns an unsubscribe function. */
export function onStreamHoldRelease(stream: object, listener: () => void): () => void {
  let set = listeners.get(stream);
  if (!set) {
    set = new Set();
    listeners.set(stream, set);
  }
  set.add(listener);
  return () => {
    set.delete(listener);
  };
}

/** Called by the wrapper right before the held frames reach its reader. */
export function notifyStreamHoldRelease(stream: object): void {
  for (const listener of listeners.get(stream) ?? []) {
    try {
      listener();
    } catch {
      // a listener must never break the stream
    }
  }
}
