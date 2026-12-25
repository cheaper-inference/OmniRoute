/**
 * Which models describe an image, or a video frame, when nobody chose one by hand.
 */
import { resolveProviderId } from "@/shared/constants/providers";
import { isNoAuthProviderKey } from "@/shared/utils/noAuthProviders";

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
  /** Most of its recent calls failed. */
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

/** A bare id is an OpenAI one, as in `resolveVisionBridgeBaseUrl`. */
function providerOf(model: string): string {
  return model.includes("/") ? model.split("/")[0] : "openai";
}

/** Who may describe the image after `failedModel`. */
export function describersAfter<T extends Describer>(
  failedModel: string,
  candidates: readonly T[]
): readonly T[] {
  const failedProvider = providerOf(failedModel);
  const own = candidates.filter((c) => providerOf(c.fullName) === failedProvider);
  if (!own.some((c) => c.preferred)) return candidates;

  // The provider's other describer, then the other listed providers, and it stops there: the
  // providers outside the list offer their flagships first.
  if (own.some((c) => !c.failing)) {
    return [...own, ...candidates.filter((c) => c.preferred && !own.includes(c))];
  }

  // Everything this provider offers keeps failing, so the account itself is the problem. Any other
  // connected provider may answer, but not one the operator never set up.
  return candidates.filter((c) => {
    const provider = providerOf(c.fullName);
    return !isNoAuthProviderKey(provider, resolveProviderId(provider));
  });
}
