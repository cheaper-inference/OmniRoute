// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { usePinnedSidebarItems } from "@/shared/hooks/usePinnedSidebarItems";

const key = "sidebar-pinned-items";

afterEach(() => {
  cleanup();
  localStorage.removeItem(key);
});

it("keeps unique string IDs in storage order and writes only those IDs on toggle", () => {
  localStorage.setItem(
    key,
    JSON.stringify(["logs", null, 42, ["nested"], "analytics", false, "logs", { id: "settings" }])
  );
  const { result } = renderHook(usePinnedSidebarItems);
  expect([...result.current.pinnedItems]).toEqual(["logs", "analytics"]);
  act(() => result.current.togglePinItem("usage"));
  expect(localStorage.getItem(key)).toBe(JSON.stringify(["logs", "analytics", "usage"]));
});

it.each(["{", "null", '"logs"', '{"id":"logs"}'])("recovers from invalid stored pins %s", (raw) => {
  localStorage.setItem(key, raw);
  const { result } = renderHook(usePinnedSidebarItems);
  expect(result.current.pinnedItems.size).toBe(0);
  act(() => result.current.togglePinItem("logs"));
  expect([...result.current.pinnedItems]).toEqual(["logs"]);
});
