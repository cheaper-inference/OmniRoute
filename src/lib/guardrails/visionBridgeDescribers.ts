/**
 * Which models describe an image, or a video frame, when nobody chose one by hand.
 */

/**
 * Cheapest first. The registry lists each provider's flagship first, and a short caption does not
 * need one. A provider missing here offers all its vision models.
 */
export const PREFERRED_IMAGE_DESCRIBERS: ReadonlyMap<string, readonly string[]> = new Map([
  ["openai", ["gpt-6-luna", "gpt-5.6-luna"]],
  ["anthropic", ["claude-haiku-5-5", "claude-haiku-4-5-20251001"]],
]);

type Describer = {
  fullName: string;
  /** Offered because `PREFERRED_IMAGE_DESCRIBERS` lists it. */
  preferred: boolean;
  /** Its last two calls failed. */
  failing: boolean;
};

/** The preferred describers of a provider among `models`, cheapest first. */
export function pickPreferredDescribers<T extends { id: string }>(
  providerAlias: string,
  models: readonly T[]
): T[] {
  const ids = PREFERRED_IMAGE_DESCRIBERS.get(providerAlias) ?? [];
  return ids.flatMap((id) => models.filter((model) => model.id === id));
}

/** The place of a model in the list of its provider, from 0, or -1 when it is not listed. */
export function preferredPlace(model: string): number {
  const slash = model.indexOf("/");
  const ids = PREFERRED_IMAGE_DESCRIBERS.get(model.slice(0, slash)) ?? [];
  return ids.indexOf(model.slice(slash + 1));
}

/** A bare id is an OpenAI one, as in `resolveVisionBridgeBaseUrl`. */
function providerOf(model: string): string {
  return model.includes("/") ? model.split("/")[0] : "openai";
}

/**
 * Who describes the image after `failedModel`, in order: the provider's other describers, then the
 * other listed providers. It stops there, because the providers outside the list offer their
 * flagships first. `null` when any connected provider may answer.
 */
export function describersAfter<T extends Describer>(
  failedModel: string,
  candidates: readonly T[]
): T[] | null {
  const failedProvider = providerOf(failedModel);
  const own = candidates.filter((c) => providerOf(c.fullName) === failedProvider);
  if (!own.some((c) => c.preferred)) return null;

  // Everything this provider offers keeps failing, so the account itself is the problem.
  if (own.every((c) => c.failing)) return null;

  const others = candidates.filter((c) => c.preferred && !own.includes(c));
  return [...own, ...others].sort((a, b) => Number(a.failing) - Number(b.failing));
}
