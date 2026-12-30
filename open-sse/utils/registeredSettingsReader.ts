// src/lib/db/readCache.ts registers its cached settings reader here, so open-sse modules can
// read settings without importing src/ (boundary ratchet, scripts/quality/measure-boundary.mjs).
// Same process-wide symbol pattern as registeredCredentialRefresher.ts. readCache is loaded by
// src/lib/db/settings.ts, so any process that can hold settings has registered it.
const SETTINGS_READER_KEY = Symbol.for("omniroute.settingsReader");

export type SettingsReader = () => Promise<Record<string, unknown>>;

export function registerSettingsReader(reader: SettingsReader | null): void {
  const store = globalThis as Record<symbol, unknown>;
  if (reader) store[SETTINGS_READER_KEY] = reader;
  else delete store[SETTINGS_READER_KEY];
}

/** Cached settings, or an empty object when src/lib/db/readCache.ts has not loaded. */
export async function readRegisteredSettings(): Promise<Record<string, unknown>> {
  const reader = (globalThis as Record<symbol, unknown>)[SETTINGS_READER_KEY];
  return typeof reader === "function" ? await (reader as SettingsReader)() : {};
}
