// @vitest-environment jsdom
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { persistLocale } from "@/shared/lib/persistLocale";

// Regression guard (release v3.8.44 e2e finding): LocaleAutoDetect called
// router.refresh() on EVERY first visit — even when the detected browser
// locale was exactly the one the server had just rendered — re-navigating the
// page mid-interaction (Playwright: "Execution context was destroyed") and
// flashing for every new visitor. It must refresh ONLY when the detected
// locale differs from <html lang>.

const refresh = vi.fn();
const expiredLocaleCookie = "NEXT_LOCALE=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}));

describe("LocaleAutoDetect refresh gating", () => {
  const cleanups: Array<() => void> = [];

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    refresh.mockReset();
    // Fresh visit: no locale cookie.
    document.cookie = expiredLocaleCookie;
    localStorage.removeItem("NEXT_LOCALE");
    document.documentElement.dir = "ltr";
    Object.defineProperty(navigator, "languages", { value: ["en-US"], configurable: true });
  });

  afterEach(() => {
    while (cleanups.length) cleanups.pop()?.();
    vi.restoreAllMocks();
  });

  async function mount() {
    const { LocaleAutoDetect } = await import("@/shared/components/LocaleAutoDetect");
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    await act(async () => {
      root.render(React.createElement(LocaleAutoDetect));
    });
    cleanups.push(() => {
      act(() => root.unmount());
      container.remove();
    });
  }

  it("does NOT refresh when the detected locale equals the server-rendered <html lang>", async () => {
    document.documentElement.lang = "en";
    await mount();
    expect(refresh).not.toHaveBeenCalled();
  });

  it("refreshes when the detected locale differs from the server-rendered <html lang>", async () => {
    document.documentElement.lang = "fr";
    await mount();
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it("persists the detected locale before refreshing server content on a first visit", async () => {
    document.documentElement.lang = "en";
    Object.defineProperty(navigator, "languages", { value: ["ar"], configurable: true });
    refresh.mockImplementation(() => {
      expect(document.cookie).toContain("NEXT_LOCALE=ar");
      expect(localStorage.getItem("NEXT_LOCALE")).toBe("ar");
      expect(document.documentElement.lang).toBe("ar");
      expect(document.documentElement.dir).toBe("rtl");
    });

    await mount();

    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["missing", expiredLocaleCookie],
    ["stale", "NEXT_LOCALE=en; path=/"],
  ])(
    "restores the selected language before refreshing when the cookie is %s",
    async (_, cookie) => {
      persistLocale("ar");
      document.cookie = cookie;
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      refresh.mockImplementation(() => {
        expect(document.cookie).toContain("NEXT_LOCALE=ar");
        expect(document.documentElement.lang).toBe("ar");
        expect(document.documentElement.dir).toBe("rtl");
      });

      await mount();

      expect(localStorage.getItem("NEXT_LOCALE")).toBe("ar");
      expect(refresh).toHaveBeenCalledTimes(1);
    }
  );

  it("restores a missing cookie without refreshing when the saved language is already rendered", async () => {
    persistLocale("fr");
    document.cookie = expiredLocaleCookie;

    await mount();

    expect(document.cookie).toContain("NEXT_LOCALE=fr");
    expect(refresh).not.toHaveBeenCalled();
  });

  it("keeps the cookie language when browser storage is blocked", async () => {
    document.cookie = "NEXT_LOCALE=fr; path=/";
    document.documentElement.lang = "fr";
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Storage is blocked", "SecurityError");
    });

    await mount();

    expect(document.cookie).toContain("NEXT_LOCALE=fr");
    expect(document.documentElement.lang).toBe("fr");
    expect(refresh).not.toHaveBeenCalled();
  });

  it("detects the browser language when the stored language is unsupported and the cookie is missing", async () => {
    localStorage.setItem("NEXT_LOCALE", "unsupported");
    document.documentElement.lang = "fr";

    await mount();

    expect(document.cookie).toContain("NEXT_LOCALE=en");
    expect(document.documentElement.lang).toBe("en");
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  // Alias wiring guard: the component must hand `LOCALE_ALIASES` to
  // `detectBrowserLocale`. `fil` (Filipino) is the discriminating input — no
  // locale code starts with `fil`, so with the real config it resolves to `phi`
  // ONLY through the declared alias; a forgotten third argument yields null and
  // no cookie is written.
  it("persists the aliased locale for a Filipino browser (fil → phi)", async () => {
    document.documentElement.lang = "en";
    Object.defineProperty(navigator, "languages", { value: ["fil"], configurable: true });
    await mount();
    expect(document.cookie).toContain("NEXT_LOCALE=phi");
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  // Script-tagged Traditional Chinese must not fall through to zh-CN (Simplified,
  // the first zh-* locale in config order): `zh-hant` is a declared alias of zh-TW.
  it("persists zh-TW for a zh-Hant-TW browser, not zh-CN", async () => {
    document.documentElement.lang = "en";
    Object.defineProperty(navigator, "languages", { value: ["zh-Hant-TW"], configurable: true });
    await mount();
    expect(document.cookie).toContain("NEXT_LOCALE=zh-TW");
    expect(refresh).toHaveBeenCalledTimes(1);
  });
});
