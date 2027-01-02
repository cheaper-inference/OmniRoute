import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import GlobalError from "@/app/global-error";

vi.unmock("next-intl");

afterEach(() => {
  vi.unstubAllGlobals();
});

it.each([
  {
    stored: '{"state":{"theme":"dark","palette":"classic"}}',
    systemDark: false,
    theme: "dark",
    palette: null,
  },
  {
    stored: '{"state":{"theme":"light","palette":"unknown"}}',
    systemDark: true,
    theme: "light",
    palette: "editions",
  },
  { stored: '{"state":null}', systemDark: true, theme: "dark", palette: "editions" },
  { stored: "false", systemDark: true, theme: "dark", palette: "editions" },
  { stored: "{", systemDark: true, theme: "light", palette: "editions" },
])(
  "resolves the error page appearance for $stored",
  async ({ stored, systemDark, theme, palette }) => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.stubGlobal("localStorage", { getItem: (key: string) => (key === "theme" ? stored : null) });
    vi.stubGlobal("matchMedia", () => ({ matches: systemDark }));
    const page = document.implementation.createHTMLDocument();
    const root = createRoot(page);
    try {
      await act(async () => {
        root.render(<GlobalError error={new Error("test")} reset={vi.fn()} />);
      });
      expect(page.documentElement.getAttribute("data-theme")).toBe(theme);
      expect(page.documentElement.getAttribute("data-ci-appearance")).toBe(palette);
    } finally {
      act(() => root.unmount());
    }
  }
);

it("loads the localized error title from the selected language", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  document.cookie = "NEXT_LOCALE=de";
  const page = document.implementation.createHTMLDocument();
  const root = createRoot(page);
  try {
    await act(async () => {
      root.render(<GlobalError error={new Error("test")} reset={vi.fn()} />);
    });
    await act(async () => {
      await vi.dynamicImportSettled();
    });
    const messages = await import("@/i18n/global-error-messages/de.json");
    expect(page.querySelector("h1")?.textContent).toBe(
      messages.default.publicSystem.globalError.title
    );
  } finally {
    document.cookie = "NEXT_LOCALE=; Max-Age=0";
    act(() => root.unmount());
  }
});
