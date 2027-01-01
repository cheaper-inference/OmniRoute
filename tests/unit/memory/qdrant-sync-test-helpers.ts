import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export async function drainSetImmediate(rounds = 3): Promise<void> {
  for (let i = 0; i < rounds; i++) {
    await new Promise((resolve) => setImmediate(resolve));
  }
}

export async function waitForCondition(
  predicate: () => boolean,
  timeoutMs = 2000,
  label = "condition"
): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.fail(`Timed out waiting for ${label} after ${timeoutMs}ms`);
}

export async function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(message)), ms);
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

export interface ManualClock {
  /** Moves the clock forward, firing due timers in order and letting their work settle. */
  advance(ms: number): Promise<void>;
  /** Waits in real time, without moving the clock, until `predicate` holds. */
  until(predicate: () => boolean, label: string): Promise<void>;
  restore(): void;
}

/**
 * Replaces `setTimeout`/`clearTimeout` so that a test decides the order in which a local timeout, a
 * late response and a delayed cleanup happen. On real timers a slow machine can change that order.
 */
export function installManualClock(): ManualClock {
  const realSetTimeout = globalThis.setTimeout;
  const realClearTimeout = globalThis.clearTimeout;
  const pending = new Map<number, { dueAt: number; fire: () => void }>();
  let now = 0;
  let nextId = 0;

  globalThis.setTimeout = ((callback: (...args: unknown[]) => void, ms = 0, ...args: unknown[]) => {
    const id = ++nextId;
    pending.set(id, { dueAt: now + Math.max(1, ms), fire: () => callback(...args) });
    const handle = { manualId: id, ref: () => handle, unref: () => handle, hasRef: () => false };
    return handle;
  }) as unknown as typeof setTimeout;
  globalThis.clearTimeout = ((handle?: { manualId?: number } | null) => {
    if (handle?.manualId !== undefined) pending.delete(handle.manualId);
    else realClearTimeout(handle as Parameters<typeof clearTimeout>[0]);
  }) as unknown as typeof clearTimeout;

  const nextDue = (limit: number) =>
    [...pending]
      .filter(([, timer]) => timer.dueAt <= limit)
      .sort(([idA, a], [idB, b]) => a.dueAt - b.dueAt || idA - idB)[0];

  return {
    async advance(ms) {
      const target = now + ms;
      await drainSetImmediate(10);
      for (let due = nextDue(target); due; due = nextDue(target)) {
        const [id, timer] = due;
        pending.delete(id);
        now = Math.max(now, timer.dueAt);
        timer.fire();
        await drainSetImmediate(10);
      }
      now = target;
    },
    async until(predicate, label) {
      const deadline = Date.now() + 20_000;
      while (!predicate()) {
        if (Date.now() > deadline) assert.fail(`Timed out waiting for ${label}`);
        await new Promise((resolve) => setImmediate(resolve));
      }
    },
    restore() {
      globalThis.setTimeout = realSetTimeout;
      globalThis.clearTimeout = realClearTimeout;
    },
  };
}

export async function resetIsolatedStorage(
  dataDir: string,
  deps: {
    resetDbInstance: () => void;
    updateSettings: (settings: Record<string, unknown>) => Promise<unknown>;
    invalidateMemorySettingsCache: () => void;
  }
): Promise<void> {
  await drainSetImmediate();
  deps.resetDbInstance();
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      if (fs.existsSync(dataDir)) {
        fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      }
      break;
    } catch (error: unknown) {
      const code = (error as { code?: string } | null)?.code;
      if ((code === "EBUSY" || code === "EPERM") && attempt < 9) {
        await new Promise((resolve) => setTimeout(resolve, 50 * (attempt + 1)));
      } else {
        throw error;
      }
    }
  }
  fs.mkdirSync(dataDir, { recursive: true });
  await deps.updateSettings({ requireLogin: false, qdrantEnabled: false, qdrantHost: "" });
  deps.invalidateMemorySettingsCache();
}

export function makeParams(id: string): { params: Promise<{ id: string }> } {
  return { params: Promise.resolve({ id }) };
}

export function makeJsonRequest(url: string, method: "POST" | "PUT", body: unknown): Request {
  return new Request(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function createIsolatedDataDir(prefix: string): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}
