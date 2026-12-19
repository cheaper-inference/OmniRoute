import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useBannerDismissal } from "@/app/(dashboard)/dashboard/useBannerDismissal";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.removeItem("banner-a");
  localStorage.removeItem("banner-b");
});

it("updates every same-tab subscriber for just the dismissed banner", () => {
  const first = renderHook(() => useBannerDismissal("banner-a", "dismiss-a"));
  const duplicate = renderHook(() => useBannerDismissal("banner-a", "dismiss-a"));
  const other = renderHook(() => useBannerDismissal("banner-b", "dismiss-b"));
  act(() => first.result.current.dismiss());
  expect(first.result.current.visible).toBe(false);
  expect(duplicate.result.current.visible).toBe(false);
  expect(other.result.current.visible).toBe(true);
});

it("keeps the banner visible when storage is unavailable", () => {
  const blocked = () => {
    throw new Error("storage blocked");
  };
  vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
  const banner = renderHook(() => useBannerDismissal("banner-a", "dismiss-a"));
  act(() => banner.result.current.dismiss());
  expect(banner.result.current.visible).toBe(true);
});
