import { AsyncLocalStorage } from "node:async_hooks";

type VerifiedIdentity = { subject: string; keyIds: ReadonlySet<string> };
type UsageActor = VerifiedIdentity & { admittedKey: string | null };
const actorStorage = new AsyncLocalStorage<UsageActor | null>();

/** Enter with a subject already verified by the application, or explicitly clear the context. */
export function runWithEndUserAttribution<Result>(
  identity: VerifiedIdentity | null,
  handler: () => Result
): Result {
  const actor = identity ? { ...identity, admittedKey: null } : null;
  return actorStorage.run(actor, handler);
}

/** Called only after the existing key policy admits a request that permits logging. */
export function admitEndUserKey(keyId: string): void {
  const actor = actorStorage.getStore();
  if (actor?.keyIds.has(keyId) && actor.admittedKey === null) actor.admittedKey = keyId;
}

export function getVerifiedEndUserId(apiKeyId: string | null): string | null {
  const actor = actorStorage.getStore();
  return actor && apiKeyId && apiKeyId === actor.admittedKey ? actor.subject : null;
}

/**
 * Streaming callbacks can run in a different context, including another request.
 * `isNoLog` is read at each call: usage written under a no-log decision carries no subject.
 */
export function bindEndUserAttribution<Args extends unknown[], Result>(
  handler: (...args: Args) => Result,
  isNoLog: () => boolean = () => false
): (...args: Args) => Result {
  const actor = actorStorage.getStore() ?? null;
  return (...args: Args) => actorStorage.run(isNoLog() ? null : actor, () => handler(...args));
}
