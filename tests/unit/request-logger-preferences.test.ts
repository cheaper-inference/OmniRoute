import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LOG_FILTER_PREFERENCES,
  DEFAULT_REFRESH_INTERVAL_SEC,
  LOG_FILTER_PREFERENCES_STORAGE_KEY,
  MAX_REFRESH_INTERVAL_SEC,
  MIN_REFRESH_INTERVAL_SEC,
  REFRESH_INTERVAL_STORAGE_KEY,
  clampRefreshIntervalSec,
  readSavedLogFilterPreferences,
  readSavedRefreshIntervalSec,
  sanitizeLogFilterPreferences,
  writeSavedLogFilterPreferences,
  writeSavedRefreshIntervalSec,
} from "../../src/shared/components/requestLoggerPreferences.ts";

function createStorage(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
    values,
  };
}

test("clampRefreshIntervalSec keeps refresh intervals within supported bounds", () => {
  assert.equal(clampRefreshIntervalSec(Number.NaN), DEFAULT_REFRESH_INTERVAL_SEC);
  assert.equal(clampRefreshIntervalSec(0), MIN_REFRESH_INTERVAL_SEC);
  assert.equal(clampRefreshIntervalSec(17.4), 17);
  assert.equal(clampRefreshIntervalSec(999), MAX_REFRESH_INTERVAL_SEC);
});

test("readSavedRefreshIntervalSec reads and clamps persisted values", () => {
  const storage = createStorage({ [REFRESH_INTERVAL_STORAGE_KEY]: "17" });
  assert.equal(readSavedRefreshIntervalSec(storage), 17);

  storage.values.set(REFRESH_INTERVAL_STORAGE_KEY, "999");
  assert.equal(readSavedRefreshIntervalSec(storage), MAX_REFRESH_INTERVAL_SEC);

  storage.values.set(REFRESH_INTERVAL_STORAGE_KEY, "not-a-number");
  assert.equal(readSavedRefreshIntervalSec(storage), DEFAULT_REFRESH_INTERVAL_SEC);
});

test("writeSavedRefreshIntervalSec persists clamped values outside React state updaters", () => {
  const storage = createStorage();

  assert.equal(writeSavedRefreshIntervalSec(0, storage), true);
  assert.equal(storage.values.get(REFRESH_INTERVAL_STORAGE_KEY), String(MIN_REFRESH_INTERVAL_SEC));

  assert.equal(writeSavedRefreshIntervalSec(17, storage), true);
  assert.equal(storage.values.get(REFRESH_INTERVAL_STORAGE_KEY), "17");
});

test("refresh interval persistence degrades gracefully when storage is unavailable", () => {
  const throwingStorage = {
    getItem: () => {
      throw new Error("storage blocked");
    },
    setItem: () => {
      throw new Error("storage blocked");
    },
  };

  assert.equal(readSavedRefreshIntervalSec(null), DEFAULT_REFRESH_INTERVAL_SEC);
  assert.equal(readSavedRefreshIntervalSec(throwingStorage), DEFAULT_REFRESH_INTERVAL_SEC);
  assert.equal(writeSavedRefreshIntervalSec(17, null), false);
  assert.equal(writeSavedRefreshIntervalSec(17, throwingStorage), false);
});

// ── /dashboard/logs persistent visibility filter preferences ──────────────

test("log filter defaults: hideInternal=true, no excluded categories", () => {
  assert.equal(DEFAULT_LOG_FILTER_PREFERENCES.hideInternal, true);
  assert.deepEqual(DEFAULT_LOG_FILTER_PREFERENCES.excludedCategories, []);
});

test("sanitizeLogFilterPreferences: null/undefined/non-object returns defaults", () => {
  for (const raw of [null, undefined, 42, "string", [], true]) {
    const result = sanitizeLogFilterPreferences(raw);
    assert.equal(result.hideInternal, true);
    assert.deepEqual(result.excludedCategories, []);
  }
});

test("sanitizeLogFilterPreferences: valid object preserves values", () => {
  const result = sanitizeLogFilterPreferences({
    hideInternal: false,
    excludedCategories: ["embeddings", "music"],
  });
  assert.equal(result.hideInternal, false);
  assert.deepEqual(result.excludedCategories, ["embeddings", "music"]);
});

test("sanitizeLogFilterPreferences: invalid hideInternal falls back to default", () => {
  const result = sanitizeLogFilterPreferences({ hideInternal: "yes", excludedCategories: [] });
  assert.equal(result.hideInternal, true);
});

test("sanitizeLogFilterPreferences: invalid categories dropped, canonical order", () => {
  const result = sanitizeLogFilterPreferences({
    hideInternal: true,
    excludedCategories: ["music", "invalid", "embeddings", "music"],
  });
  assert.deepEqual(result.excludedCategories, ["embeddings", "music"]);
});

test("sanitizeLogFilterPreferences: non-array excludedCategories returns empty", () => {
  const result = sanitizeLogFilterPreferences({
    hideInternal: true,
    excludedCategories: "music",
  });
  assert.deepEqual(result.excludedCategories, []);
});

test("log filter write + read round-trip through mock storage", () => {
  const storage = createStorage();

  const written = writeSavedLogFilterPreferences(
    { hideInternal: false, excludedCategories: ["embeddings", "chat"] },
    storage
  );
  assert.ok(written);

  const read = readSavedLogFilterPreferences(storage);
  assert.equal(read.hideInternal, false);
  assert.deepEqual(read.excludedCategories, ["embeddings", "chat"]);
});

test("log filter read: missing key returns defaults", () => {
  const storage = createStorage();
  const read = readSavedLogFilterPreferences(storage);
  assert.equal(read.hideInternal, true);
  assert.deepEqual(read.excludedCategories, []);
});

test("log filter read: corrupt JSON returns defaults", () => {
  const storage = createStorage({ [LOG_FILTER_PREFERENCES_STORAGE_KEY]: "{invalid json" });
  const read = readSavedLogFilterPreferences(storage);
  assert.equal(read.hideInternal, true);
  assert.deepEqual(read.excludedCategories, []);
});

test("log filter read/write: null storage degrades gracefully", () => {
  const read = readSavedLogFilterPreferences(null);
  assert.equal(read.hideInternal, true);
  assert.deepEqual(read.excludedCategories, []);

  const written = writeSavedLogFilterPreferences(
    { hideInternal: true, excludedCategories: [] },
    null
  );
  assert.equal(written, false);
});

test("default storage: a throwing window.localStorage getter falls back to defaults", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "window");
  const blockedWindow = Object.defineProperty({}, "localStorage", {
    get() {
      throw new DOMException("Access is denied for this document.", "SecurityError");
    },
  });
  Object.defineProperty(globalThis, "window", { configurable: true, value: blockedWindow });
  try {
    assert.deepEqual(readSavedLogFilterPreferences(), DEFAULT_LOG_FILTER_PREFERENCES);
    assert.equal(writeSavedLogFilterPreferences(DEFAULT_LOG_FILTER_PREFERENCES), false);
    assert.equal(readSavedRefreshIntervalSec(), DEFAULT_REFRESH_INTERVAL_SEC);
    assert.equal(writeSavedRefreshIntervalSec(17), false);
  } finally {
    if (original) Object.defineProperty(globalThis, "window", original);
    else Reflect.deleteProperty(globalThis, "window");
  }
});

test("log filter storage key is versioned", () => {
  assert.equal(LOG_FILTER_PREFERENCES_STORAGE_KEY, "omniroute:logs:persistentFilters:v1");
});
