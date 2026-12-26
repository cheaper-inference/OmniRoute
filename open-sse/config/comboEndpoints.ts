export const COMBO_ENDPOINTS = [
  "chat",
  "search",
  "web-fetch",
  "embeddings",
  "rerank",
  "images",
  "image-edits",
  "videos",
  "music",
  "ocr",
  "audio-speech",
  "audio-transcriptions",
  "audio-translations",
  "audio-generation",
] as const;

export type ComboEndpoint = (typeof COMBO_ENDPOINTS)[number];

export const COMBO_NON_CHAT_STRATEGIES = [
  "priority",
  "fill-first",
  "round-robin",
  "weighted",
  "random",
  "strict-random",
  "least-used",
  "p2c",
] as const;

/**
 * Whether `strategy` is permitted on a capability route for `endpoint`.
 * `search` and `web-fetch` additionally allow `jev` when `COMBO_JEV_STRATEGY_ENABLED` is on (#23979).
 */
export function isAllowedCapabilityRouteStrategy(
  endpoint: ComboEndpoint,
  strategy: string,
  options?: { jevEnabled?: boolean }
): boolean {
  if (endpoint === "chat") return true;
  if ((COMBO_NON_CHAT_STRATEGIES as readonly string[]).includes(strategy)) return true;
  if ((endpoint === "search" || endpoint === "web-fetch") && strategy === "jev") {
    return options?.jevEnabled === true;
  }
  return false;
}
