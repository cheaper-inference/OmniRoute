import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CLASSIC_PAGE_BACKGROUND } from "@/shared/constants/pwaThemeColors";
import {
  THEME_COLOR_FALLBACK_ATTRIBUTE,
  THEME_COLOR_META_SELECTOR,
  THEME_COLOR_PARKED_MEDIA,
  THEME_COLOR_PARKED_MEDIA_ATTRIBUTE,
  applyThemeColor,
} from "@/shared/utils/themeColorMeta";

beforeEach(() => {
  vi.stubGlobal("document", document.implementation.createHTMLDocument());
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(prefers-color-scheme: dark)",
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it("creates one fallback for an empty head and reuses it across theme changes", () => {
  applyThemeColor("system", "classic");
  const fallback = document.head.querySelector<HTMLMetaElement>(THEME_COLOR_META_SELECTOR);
  expect(fallback?.hasAttribute(THEME_COLOR_FALLBACK_ATTRIBUTE)).toBe(true);
  expect(fallback?.content).toBe(CLASSIC_PAGE_BACKGROUND.dark);

  applyThemeColor("light", "classic");
  expect(document.head.querySelectorAll(THEME_COLOR_META_SELECTOR)).toHaveLength(1);
  expect(document.head.querySelector(THEME_COLOR_META_SELECTOR)).toBe(fallback);
  expect(fallback?.content).toBe(CLASSIC_PAGE_BACKGROUND.light);
});

it("removes the fallback when a server tag without a media constraint arrives", () => {
  applyThemeColor("light", "classic");
  const server = document.createElement("meta");
  server.name = "theme-color";
  server.media = THEME_COLOR_PARKED_MEDIA;
  server.setAttribute(THEME_COLOR_PARKED_MEDIA_ATTRIBUTE, "");
  document.head.appendChild(server);

  applyThemeColor("system", "classic");
  expect(document.head.querySelectorAll(THEME_COLOR_META_SELECTOR)).toHaveLength(1);
  expect(document.head.querySelector(THEME_COLOR_META_SELECTOR)).toBe(server);
  expect(server.hasAttribute("media")).toBe(false);
  expect(server.hasAttribute(THEME_COLOR_PARKED_MEDIA_ATTRIBUTE)).toBe(false);
  expect(server.content).toBe(CLASSIC_PAGE_BACKGROUND.dark);
});
