import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useLegendVisibility } from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/useLegendVisibility";

const key = "omniroute:limits:healthLegendHidden";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.removeItem(key);
});

it("keeps the session preference through a storage clear and resumes cross-tab updates after a successful write", () => {
  const first = renderHook(useLegendVisibility);
  const second = renderHook(useLegendVisibility);
  vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
    throw new Error("storage unavailable");
  });

  act(() => first.result.current.toggleLegend());
  expect(localStorage.getItem(key)).toBeNull();
  expect(second.result.current.legendHidden).toBe(true);
  first.unmount();

  act(() => window.dispatchEvent(new StorageEvent("storage", { key: null })));
  expect(second.result.current.legendHidden).toBe(true);

  act(() => second.result.current.toggleLegend());
  expect(second.result.current.legendHidden).toBe(false);
  localStorage.setItem(key, "1");
  act(() => window.dispatchEvent(new StorageEvent("storage", { key, newValue: "1" })));
  expect(second.result.current.legendHidden).toBe(true);
});
