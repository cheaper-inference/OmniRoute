// @vitest-environment jsdom
import React from "react";
import { renderToString } from "react-dom/server";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useTheme } from "@/shared/hooks/useTheme";

const store = vi.hoisted(() => ({ theme: "system", initTheme: vi.fn() }));
vi.mock("@/store/themeStore", () => ({ default: () => store }));

afterEach(() => {
  cleanup();
  store.theme = "system";
  store.initTheme.mockClear();
  vi.unstubAllGlobals();
});

it("follows system changes only while system mode is selected", () => {
  const preference = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", () => preference);
  const { result, rerender, unmount } = renderHook(useTheme);
  expect(result.current.isDark).toBe(false);

  function change(matches: boolean) {
    act(() => {
      preference.matches = matches;
      preference.dispatchEvent(new Event("change"));
    });
  }

  store.initTheme.mockClear();
  change(true);
  expect(result.current.isDark).toBe(true);
  expect(store.initTheme).toHaveBeenCalledOnce();

  store.theme = "light";
  rerender();
  expect(result.current.isDark).toBe(false);
  store.initTheme.mockClear();
  change(false);
  change(true);
  expect(result.current.isDark).toBe(false);
  expect(store.initTheme).not.toHaveBeenCalled();

  store.theme = "system";
  rerender();
  expect(result.current.isDark).toBe(true);
  unmount();
  change(false);
  expect(store.initTheme).not.toHaveBeenCalled();
});

it("uses the light server snapshot even when the browser prefers dark", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  function ThemeLabel() {
    return <span>{useTheme().isDark ? "dark" : "light"}</span>;
  }
  expect(renderToString(<ThemeLabel />)).toBe("<span>light</span>");
});
