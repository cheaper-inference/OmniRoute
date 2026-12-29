// src/lib/providerModels/nativeVision.ts registers the full native-vision rule here: it needs
// provider-node and vision-bridge data that live in src/, and open-sse must not import src/
// (boundary ratchet, scripts/quality/measure-boundary.mjs). Same process-wide symbol pattern as
// registeredSettingsReader.ts.
const NATIVE_VISION_CHECK_KEY = Symbol.for("omniroute.nativeVisionCheck");

export type NativeVisionCheck = (provider: string | null | undefined, model: string) => boolean;

export function registerNativeVisionCheck(check: NativeVisionCheck | null): void {
  const store = globalThis as Record<symbol, unknown>;
  if (check) store[NATIVE_VISION_CHECK_KEY] = check;
  else delete store[NATIVE_VISION_CHECK_KEY];
}

/** The registered rule, or null when src/lib/providerModels/nativeVision.ts has not loaded. */
export function getRegisteredNativeVisionCheck(): NativeVisionCheck | null {
  const check = (globalThis as Record<symbol, unknown>)[NATIVE_VISION_CHECK_KEY];
  return typeof check === "function" ? (check as NativeVisionCheck) : null;
}
