/**
 * The settings read a catalog build starts from. `settingsLoaded` is false when the read
 * failed; such a build is not shared between callers.
 */
import { getSettings } from "@/lib/db/settings";

import { getModelCatalogCacheVersion } from "./catalogCache";

let readCatalogSettings = getSettings;

export function __setCatalogSettingsReaderForTest(reader: typeof getSettings | null): void {
  readCatalogSettings = reader ?? getSettings;
}

export async function readCatalogBuildSettings() {
  const generation = getModelCatalogCacheVersion();
  let settings: Record<string, unknown> = {};
  let settingsLoaded = true;
  try {
    settings = await readCatalogSettings();
  } catch {
    settingsLoaded = false;
  }
  return { generation, settings, settingsLoaded };
}

export type CatalogSettingsRead = Awaited<ReturnType<typeof readCatalogBuildSettings>>;
