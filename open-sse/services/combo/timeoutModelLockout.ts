/**
 * Model lockout for a combo target the per-target timer gave up on.
 *
 * The combo names a model as the step spells it ("claude-opus-5-5-high"). Account selection asks
 * for the resolved id ("claude-opus-5-5"), so a lockout kept only under the step's name is never
 * found and the stalled account is picked again. The step's name still matters: the check before
 * dispatch reads it. The lockout is therefore recorded under both.
 */
import { recordModelLockoutFailure } from "../accountFallback.ts";
import { canonicalizeExactModel } from "../accountFallback/exactModelLock.ts";

/** Kept by identity, like the reasoning checkpoints, so nothing new reaches the client. */
const resolvedModels = new WeakMap<Response, string>();

export function attachResolvedModel(response: Response, model: string | null): Response {
  if (model) resolvedModels.set(response, model);
  return response;
}

/**
 * recordModelLockoutFailure for the failed `response` of a target. When the response is a local
 * timeout that knows its resolved model, that name is locked too, unless both names share a key:
 * a second write there would count one stall twice and double the backoff.
 */
export function recordTargetModelLockout(
  response: Response,
  ...args: Parameters<typeof recordModelLockoutFailure>
): ReturnType<typeof recordModelLockoutFailure> {
  const lockout = recordModelLockoutFailure(...args);
  const [provider, connectionId, model, ...rest] = args;
  const resolved = resolvedModels.get(response);
  if (
    resolved &&
    canonicalizeExactModel(provider, resolved) !== canonicalizeExactModel(provider, model)
  ) {
    recordModelLockoutFailure(provider, connectionId, resolved, ...rest);
  }
  return lockout;
}
