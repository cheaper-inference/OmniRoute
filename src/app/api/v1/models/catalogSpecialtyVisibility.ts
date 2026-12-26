import { PROVIDER_ID_TO_ALIAS } from "@/shared/constants/models";

type HiddenModelLookup = (provider: string | null | undefined, model: string) => boolean;

/**
 * True when any of the given provider keys hides `modelId` for `modality`.
 *
 * OpenRouter visibility is managed chat-scoped even for rows whose output
 * modality is audio/video/image: the management catalog keys every OpenRouter
 * row as "chat" (`catalogRowModality`), so a hide recorded for an OpenRouter
 * specialty id only sets `hiddenModalities.chat`. Resolve OpenRouter hidden
 * lookups under that same scope so the audio/video/... registry loops honor it.
 */
export function isHiddenUnderAnyKey(
  keysToCheck: string[],
  modelId: string,
  modality: string,
  getHiddenModelsForModality: (modality: string) => HiddenModelLookup
): boolean {
  const isHidden = getHiddenModelsForModality(modality);
  if (keysToCheck.includes("openrouter")) {
    const isHiddenChat = getHiddenModelsForModality("chat");
    return keysToCheck.some((key) => isHidden(key, modelId) || isHiddenChat(key, modelId));
  }
  return keysToCheck.some((key) => isHidden(key, modelId));
}

/**
 * Builds the helper that strips the provider prefix from a specialty model ID to get the
 * provider-relative path (e.g. "openrouter/google/chirp-3" -> "google/chirp-3"). This is the
 * correct key used by the hidden-model lookup — using .split("/").pop() here would discard all
 * but the last segment and miss stored flags for providers whose model IDs carry a sub-path
 * (e.g. OpenRouter scoped models).
 *
 * Also strip the provider's short alias: dual-prefix registries (getAllVideoModels)
 * emit `<providerId>/<id>` and `<alias>/<id>`, and the alias row must resolve to
 * the same bare `<id>` hidden flags are stored under (e.g. alibaba's "ali/happyhorse-1.1-i2v").
 */
export function specialtyRelativeIdResolver(
  resolveCanonicalProviderId: (providerId: string) => string,
  providerIdToAlias: Record<string, string>
): (modelId: string, provider: string) => string {
  return (modelId: string, provider: string): string => {
    const canonical = resolveCanonicalProviderId(provider);
    const prefixes = [
      provider,
      canonical,
      providerIdToAlias[provider],
      providerIdToAlias[canonical],
      PROVIDER_ID_TO_ALIAS[provider],
      PROVIDER_ID_TO_ALIAS[canonical],
    ];
    for (const prefix of prefixes) {
      if (prefix && modelId.startsWith(`${prefix}/`)) {
        return modelId.slice(prefix.length + 1);
      }
    }
    return modelId;
  };
}
