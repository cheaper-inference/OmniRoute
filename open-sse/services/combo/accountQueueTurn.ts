import { AsyncLocalStorage } from "node:async_hooks";
import {
  acquireMany,
  buildAccountSemaphoreKey,
  canAdoptAccountSlot,
  waitForAccountSlot,
  type AcquireManyOptions,
  type SemaphoreRequirement,
} from "../accountSemaphore.ts";

/** An account a reservation can move to, and the cap its slot is taken under. */
export interface AccountSlotCandidate {
  connectionId: string;
  key: string;
  cap: number;
}

export interface AccountQueueTurn {
  target: string;
  readonly key: string;
  deadline: number;
  isHeld(): boolean;
  /** Whether credential selection may still take this account instead of the reserved one. */
  canMoveTo(connectionId: string | null | undefined): boolean;
  /** Take a free slot on this account and give back the reserved one. False when it has no room. */
  moveTo(connectionId: string | null | undefined): Promise<boolean>;
  take(): (() => void) | undefined;
  dispose(): void;
}

export function createAccountQueueTurn(
  target: string,
  key: string,
  deadline: number,
  release: () => void,
  siblings: readonly AccountSlotCandidate[] = []
): AccountQueueTurn {
  let held = true;
  let slot = { key, release };
  const findSibling = (connectionId: string | null | undefined) =>
    held ? siblings.find((sibling) => sibling.connectionId === connectionId) : undefined;
  return {
    target,
    get key() {
      return slot.key;
    },
    deadline,
    isHeld() {
      return held;
    },
    canMoveTo(connectionId) {
      return findSibling(connectionId) !== undefined;
    },
    async moveTo(connectionId) {
      const next = findSibling(connectionId);
      if (!next) return false;
      if (next.key === slot.key) return true;
      let releaseNext: () => void;
      try {
        // Reserve first, then give the old slot back: the request never runs without a slot.
        releaseNext = await waitForAccountSlot(next.key, next.cap, { failFast: true });
      } catch (error) {
        if ((error as { code?: string })?.code === "SEMAPHORE_QUEUE_FULL") return false;
        throw error;
      }
      if (!held) {
        releaseNext();
        return false;
      }
      const previous = slot;
      slot = { key: next.key, release: releaseNext };
      previous.release();
      return true;
    },
    take() {
      if (!held) return undefined;
      held = false;
      return slot.release;
    },
    dispose() {
      if (held) {
        held = false;
        slot.release();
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
