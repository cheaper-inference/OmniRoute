// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";

import {
  ACTIVE_ONLY_STORAGE_KEY,
  readActiveOnlyPreference,
  writeActiveOnlyPreference,
} from "@/app/(dashboard)/dashboard/api-manager/apiManagerPageStorage";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("persists only the enabled filter and removes its key when disabled", () => {
  const storage = window.sessionStorage;
  try {
    writeActiveOnlyPreference(true, storage);
    expect(storage.getItem("omniroute-api-manager-active-only")).toBe("true");
    expect(readActiveOnlyPreference(storage)).toBe(true);
    writeActiveOnlyPreference(false, storage);
    expect(storage.getItem(ACTIVE_ONLY_STORAGE_KEY)).toBeNull();
    expect(readActiveOnlyPreference(storage)).toBe(false);
  } finally {
    storage.removeItem(ACTIVE_ONLY_STORAGE_KEY);
  }
});

it("ignores noncanonical stored values instead of hiding inactive entries", () => {
  for (const value of ["false", "1", "TRUE", " true ", ""]) {
    expect(readActiveOnlyPreference({ getItem: () => value })).toBe(false);
  }
});

it("keeps all entries visible when browser storage is unavailable", () => {
  vi.stubGlobal("localStorage", undefined);
  expect(readActiveOnlyPreference()).toBe(false);
  expect(() => writeActiveOnlyPreference(true)).not.toThrow();
});

it("tolerates a browser that blocks access to the storage object itself", () => {
  vi.spyOn(globalThis, "localStorage", "get").mockImplementation(() => {
    throw new DOMException("Storage blocked", "SecurityError");
  });
  expect(readActiveOnlyPreference()).toBe(false);
  expect(() => writeActiveOnlyPreference(false)).not.toThrow();
});
