import { act, cleanup, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";

import {
  setDisplayTimeZone,
  useDisplayTimeZonePreference,
} from "@/shared/hooks/useDisplayTimeZone";

const key = "omniroute:display-time-zone";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  setDisplayTimeZone("");
  localStorage.removeItem(key);
});

it("keeps an unsaved zone until a relevant storage event replaces it", () => {
  localStorage.setItem(key, "Europe/Berlin");
  const { result } = renderHook(useDisplayTimeZonePreference);
  const denied = () => {
    throw new Error("storage unavailable");
  };
  vi.stubGlobal("localStorage", { getItem: denied, setItem: denied });
  act(() => {
    setDisplayTimeZone("Asia/Tokyo");
  });
  expect(result.current).toEqual({ preference: "Asia/Tokyo", timeZone: "Asia/Tokyo" });

  vi.unstubAllGlobals();
  const notify = (key: string | null) =>
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key }));
    });
  notify("unrelated");
  expect(result.current.preference).toBe("Asia/Tokyo");
  notify(key);
  expect(result.current.preference).toBe("Europe/Berlin");

  localStorage.removeItem(key);
  notify(null);
  expect(result.current).toEqual({
    preference: "",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
});

it("uses the browser zone when reads fail and rejects invalid preferences without writing", () => {
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", {
    getItem: () => {
      throw new Error("read denied");
    },
    setItem,
  });
  const { result } = renderHook(useDisplayTimeZonePreference);
  expect(result.current).toEqual({
    preference: "",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
  expect(setDisplayTimeZone("Invalid/Zone")).toBeUndefined();
  expect(setItem).not.toHaveBeenCalled();
});

it("renders UTC on the server even when the browser has a saved preference", () => {
  localStorage.setItem(key, "Asia/Tokyo");
  function Zone() {
    return <span>{useDisplayTimeZonePreference().timeZone}</span>;
  }
  expect(renderToString(<Zone />)).toBe("<span>UTC</span>");
});
