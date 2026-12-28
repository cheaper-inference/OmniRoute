/**
 * Settings hot-reload notification registry. Split out of settings.ts so
 * updateSettings() can notify runtime appliers without importing
 * runtimeSettings.ts (which transitively imports settings readers) — that
 * dynamic back-edge closed several cycles. runtimeSettings registers its
 * applier at module init; until then notification is a no-op (nothing has
 * registered runtime state to refresh yet).
 */
export type SettingsReloadApplier = (
  settings: Record<string, unknown>,
  opts: { source: string }
) => Promise<void> | void;

let applier: SettingsReloadApplier | null = null;

export function registerSettingsReloadApplier(next: SettingsReloadApplier): void {
  applier = next;
}

export async function applyRegisteredSettingsReload(
  settings: Record<string, unknown>,
  opts: { source: string }
): Promise<void> {
  if (applier) await applier(settings, opts);
}
