/**
 * Serializes retention passes so the deferred boot cleanup and the scheduled
 * cleanup never roll up or delete the same usage_history day concurrently.
 *
 * @module lib/db/cleanup/retentionPassGate
 */

let tail: Promise<void> = Promise.resolve();

/** Run `task` after every earlier task has settled; a failure does not block the next caller. */
export function runRetentionPassExclusive<T>(task: () => Promise<T>): Promise<T> {
  const result = tail.then(task, task);
  tail = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}
