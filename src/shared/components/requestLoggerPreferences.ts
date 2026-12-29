import {
  normalizeExcludedCategories,
  type CallLogCategory,
} from "@/shared/utils/callLogCategories";

export const DEFAULT_REFRESH_INTERVAL_SEC = 10;
export const MIN_REFRESH_INTERVAL_SEC = 1;
export const MAX_REFRESH_INTERVAL_SEC = 300;
export const REFRESH_INTERVAL_STORAGE_KEY = "loggerRefreshIntervalSec";

type RefreshIntervalStorage = Pick<Storage, "getItem" | "setItem">;

function getBrowserStorage(): RefreshIntervalStorage | null {
  if (globalThis.window === undefined) return null;
  try {
    // Blocked storage throws on property access, before any getItem/setItem call.
    return window.localStorage;
  } catch {
    return null;
  }
}

export function clampRefreshIntervalSec(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_REFRESH_INTERVAL_SEC;
  return Math.min(MAX_REFRESH_INTERVAL_SEC, Math.max(MIN_REFRESH_INTERVAL_SEC, Math.round(value)));
}

export function readSavedRefreshIntervalSec(
  storage: RefreshIntervalStorage | null = getBrowserStorage()
): number {
  if (!storage) return DEFAULT_REFRESH_INTERVAL_SEC;
  try {
    const saved = storage.getItem(REFRESH_INTERVAL_STORAGE_KEY);
    if (!saved) return DEFAULT_REFRESH_INTERVAL_SEC;
    return clampRefreshIntervalSec(Number.parseInt(saved, 10));
  } catch {
    return DEFAULT_REFRESH_INTERVAL_SEC;
  }
}

export function writeSavedRefreshIntervalSec(
  value: number,
  storage: RefreshIntervalStorage | null = getBrowserStorage()
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(REFRESH_INTERVAL_STORAGE_KEY, String(clampRefreshIntervalSec(value)));
    return true;
  } catch {
    // Storage may be unavailable in private browsing or locked-down embeds.
    // The in-memory control still updates, so persistence failure is non-fatal.
    return false;
  }
}

// ── /dashboard/logs persistent visibility filters ─────────────────────────

export const LOG_FILTER_PREFERENCES_STORAGE_KEY = "omniroute:logs:persistentFilters:v1";

export interface LogFilterPreferences {
  hideInternal: boolean;
  excludedCategories: CallLogCategory[];
}

export const DEFAULT_LOG_FILTER_PREFERENCES: LogFilterPreferences = {
  hideInternal: true,
  excludedCategories: [],
};

/** True when the saved visibility filters can hide rows from the list. */
export function hasActiveLogFilters(prefs: LogFilterPreferences): boolean {
  return prefs.hideInternal || prefs.excludedCategories.length > 0;
}

/** Coerces untrusted (possibly corrupt or stale-schema) data into valid preferences. */
export function sanitizeLogFilterPreferences(raw: unknown): LogFilterPreferences {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ...DEFAULT_LOG_FILTER_PREFERENCES, excludedCategories: [] };
  }
  const record = raw as Record<string, unknown>;
  return {
    hideInternal:
      typeof record.hideInternal === "boolean"
        ? record.hideInternal
        : DEFAULT_LOG_FILTER_PREFERENCES.hideInternal,
    excludedCategories: normalizeExcludedCategories(record.excludedCategories),
  };
}

export function readSavedLogFilterPreferences(
  storage: RefreshIntervalStorage | null = getBrowserStorage()
): LogFilterPreferences {
  if (!storage) return sanitizeLogFilterPreferences(null);
  try {
    const saved = storage.getItem(LOG_FILTER_PREFERENCES_STORAGE_KEY);
    return sanitizeLogFilterPreferences(saved ? JSON.parse(saved) : null);
  } catch {
    return sanitizeLogFilterPreferences(null);
  }
}

export function writeSavedLogFilterPreferences(
  prefs: LogFilterPreferences,
  storage: RefreshIntervalStorage | null = getBrowserStorage()
): boolean {
  if (!storage) return false;
  try {
    const sanitized = sanitizeLogFilterPreferences(prefs);
    storage.setItem(LOG_FILTER_PREFERENCES_STORAGE_KEY, JSON.stringify(sanitized));
    return true;
  } catch {
    return false;
  }
}
