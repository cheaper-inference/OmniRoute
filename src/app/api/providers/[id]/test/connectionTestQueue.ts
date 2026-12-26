import { getProcessStore } from "@/shared/utils/processSingleton";

/**
 * How long a probe waits for the one running ahead of it. The batch route and the CLI give up on a
 * test after 30 s, waiting included: at 10 s the next in line still has 20 s for its own probe, and
 * the one behind it still starts in time. A healthy probe answers well before this.
 */
export const CONNECTION_TEST_MAX_WAIT_MS = 10_000;

interface QueuedConnectionTest {
  /** Resolves when this probe stops waiting and starts. */
  started: Promise<void>;
  /** Resolves when this probe ends, whatever its outcome. */
  finished: Promise<void>;
}

// The last probe queued for each connection; the ones ahead of it are reached through it.
const lastConnectionTest = getProcessStore(
  "providerConnectionTestQueue",
  () => new Map<string, QueuedConnectionTest>()
);

async function waitForTurn(ahead: QueuedConnectionTest, maxWaitMs: number): Promise<void> {
  // The limit counts from the moment the probe ahead starts. Counted from arrival, everyone behind
  // a stuck probe would be released together and refuse each other's health writes.
  await ahead.started;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, maxWaitMs);
  });
  await Promise.race([ahead.finished, limit]);
  clearTimeout(timer);
}

/**
 * POST /api/providers starts the auto-test of a newly added connection as a follow-up, and the
 * onboarding wizard asks for the explicit test as soon as that request answers. Probing twice at
 * once makes the second probe snapshot health that the first has not persisted yet, so its
 * guarded write is deferred as `connection_changed` and a working key is reported as failed.
 *
 * Probes of one connection therefore run one after another. Each still runs its own probe, because
 * the key may have been replaced meanwhile and the earlier verdict cannot be reused. A probe that
 * reaches the wait limit runs beside the stuck one, and the guarded write decides between them.
 */
export async function runQueuedConnectionTest<T>(
  connectionId: string,
  run: () => Promise<T>,
  maxWaitMs = CONNECTION_TEST_MAX_WAIT_MS
): Promise<T> {
  // Take the place in line before the first await, so callers in the same turn see each other.
  const ahead = lastConnectionTest.get(connectionId);
  const started = ahead ? waitForTurn(ahead, maxWaitMs) : Promise.resolve();
  const result = started.then(run);
  const settled = () => {};
  const entry = { started, finished: result.then(settled, settled) };
  lastConnectionTest.set(connectionId, entry);
  try {
    return await result;
  } finally {
    if (lastConnectionTest.get(connectionId) === entry) lastConnectionTest.delete(connectionId);
  }
}
