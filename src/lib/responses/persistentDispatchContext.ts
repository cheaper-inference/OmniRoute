/**
 * Request-scoped AsyncLocalStorage context capturing the dispatched provider,
 * exact selected connectionId, transport, and resolved owner identity during
 * `/v1/responses` handling without modifying external HTTP response headers.
 */
import { AsyncLocalStorage } from "node:async_hooks";

export interface PersistentDispatchMetadata {
  provider: string;
  connectionId: string | null;
  model: string;
  transport: "openai-responses" | "codex-app-server";
  noLog: boolean;
}

export interface PersistentDispatchCapture {
  ownerKeyId: string;
  noLog: boolean;
  meta: PersistentDispatchMetadata | null;
}

const storage = new AsyncLocalStorage<PersistentDispatchCapture>();

export function runWithPersistentDispatchCapture<T>(
  capture: PersistentDispatchCapture,
  fn: () => T
): T {
  return storage.run(capture, fn);
}

export function getPersistentDispatchCapture(): PersistentDispatchCapture | undefined {
  return storage.getStore();
}

export function recordPersistentDispatchMetadata(meta: PersistentDispatchMetadata): void {
  const store = storage.getStore();
  if (store) {
    store.meta = meta;
  }
}
