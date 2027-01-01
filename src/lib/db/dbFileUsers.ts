/**
 * Connections to the database file other than the main one: read workers, the health check, the
 * snapshot that backup cleanup takes and the log export.
 * A restore waits for them, because Windows cannot replace a file that is still open (#23817).
 */
declare global {
  // Shared by every bundle, like the swap guard in core.ts.
  var __omnirouteDbFileUsers: Set<Promise<void>> | undefined;
}

const DEFAULT_WAIT_MS = 30_000;

/** Count `run` as a user of the database file until it settles. */
export function trackDbFileUser<T>(run: Promise<T>): Promise<T> {
  const users = (globalThis.__omnirouteDbFileUsers ??= new Set());
  const settled: Promise<void> = run.then(
    () => void users.delete(settled),
    () => void users.delete(settled)
  );
  users.add(settled);
  return run;
}

export function isDbFileInUse(): boolean {
  return Boolean(globalThis.__omnirouteDbFileUsers?.size);
}

/** Wait until nothing else has the file open. False: the limit or an abort came first. */
export async function waitForDbFileUsers(
  timeoutMs = DEFAULT_WAIT_MS,
  signal?: AbortSignal
): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let expired = false;
  const limit = new Promise<void>((resolve) => {
    const stop = () => {
      expired = true;
      resolve();
    };
    timer = setTimeout(stop, timeoutMs);
    signal?.addEventListener("abort", stop, { once: true });
  });
  // A read can start while an earlier one is awaited, so look again after each round.
  while (!expired && globalThis.__omnirouteDbFileUsers?.size) {
    await Promise.race([Promise.all(globalThis.__omnirouteDbFileUsers), limit]);
  }
  clearTimeout(timer);
  return !isDbFileInUse();
}
