import { AsyncLocalStorage } from "node:async_hooks";
import {
  acquireMany,
  buildAccountSemaphoreKey,
  canAdoptAccountSlot,
  type AcquireManyOptions,
  type SemaphoreRequirement,
} from "../accountSemaphore.ts";

export interface AccountQueueTurn {
  target: string;
  key: string;
  deadline: number;
  isHeld(): boolean;
  take(): (() => void) | undefined;
  dispose(): void;
}

export function createAccountQueueTurn(
  target: string,
  key: string,
  deadline: number,
  release: () => void
): AccountQueueTurn {
  let held = true;
  return {
    target,
    key,
    deadline,
    isHeld() {
      return held;
    },
    take() {
      if (!held) return undefined;
      held = false;
      return release;
    },
    dispose() {
      if (held) {
        held = false;
        release();
      }
    },
  };
}

const storageKey = Symbol.for("omniroute.accountQueueTurn.v1");
const registry = globalThis as typeof globalThis & {
  [storageKey]?: AsyncLocalStorage<AccountQueueTurn>;
};
const storage = (registry[storageKey] ??= new AsyncLocalStorage<AccountQueueTurn>());

export function getActiveAccountQueueTurn(): AccountQueueTurn | undefined {
  return storage.getStore();
}

export function accountQueueTurnMatchesConnection(
  turn: AccountQueueTurn | undefined,
  provider: string,
  connectionId: string | null | undefined,
  connectionProvider?: string | null
): boolean {
  if (!turn?.isHeld() || !connectionId) return false;
  return (
    turn.key === buildAccountSemaphoreKey({ provider, accountKey: connectionId }) ||
    (Boolean(connectionProvider && connectionProvider !== provider) &&
      turn.key ===
        buildAccountSemaphoreKey({ provider: connectionProvider!, accountKey: connectionId }))
  );
}

export function dispatchWithAccountQueueTurn<T>(
  turn: AccountQueueTurn | undefined,
  target: string,
  dispatch: () => Promise<T>,
  disposeAfter = false
): Promise<T> {
  const run = turn?.target === target ? storage.run(turn, dispatch) : dispatch();
  return disposeAfter && turn ? run.finally(() => turn.dispose()) : run;
}

/** Adopt the account's FIFO position while acquiring the remaining hierarchy, without holding a child behind a full parent. */
export async function acquireAccountQueueGates(
  requirements: SemaphoreRequirement[],
  options: AcquireManyOptions,
  accountKey: string | null
): Promise<() => void> {
  const turn = storage.getStore();
  if (!turn) return acquireMany(requirements, options);
  if (turn.key !== accountKey) {
    // Release an unused reservation immediately when credential selection chose a different
    // account (e.g. lease, API-key preference, or affinity pin) so we never hold an idle slot
    // on one account while waiting or running on another.
    turn.dispose();
    return acquireMany(requirements, options);
  }
  const releaseAccount = turn.take();
  if (!releaseAccount) return acquireMany(requirements, options);
  const remaining = () => Math.min(options.timeoutMs || Infinity, turn.deadline - Date.now());
  const cap = requirements.find((item) => item.key === accountKey)?.maxConcurrency;
  try {
    options.signal?.throwIfAborted();
    if (remaining() <= 0)
      throw Object.assign(new Error("Account queue deadline expired"), {
        code: "SEMAPHORE_TIMEOUT",
      });
    if (accountKey && cap && canAdoptAccountSlot(accountKey, cap)) {
      // We own one running permit. The other applicable gates still have to admit this request.
      const others = requirements.filter((item) => item.key !== accountKey);
      const releaseOthers = await acquireMany(others, { ...options, failFast: true });
      return () => {
        releaseOthers();
        releaseAccount();
      };
    }
  } catch (error) {
    if ((error as { code?: string })?.code !== "SEMAPHORE_QUEUE_FULL") {
      releaseAccount();
      throw error;
    }
  }
  releaseAccount();
  const timeoutMs = remaining();
  if (timeoutMs <= 0)
    throw Object.assign(new Error("Account queue deadline expired"), {
      code: "SEMAPHORE_TIMEOUT",
    });
  return acquireMany(requirements, { ...options, timeoutMs });
}
