// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ThemeProvider } from "@/shared/components/ThemeProvider";
import { PAGE_BACKGROUND_BY_PALETTE } from "@/shared/constants/pwaThemeColors";

const route = vi.hoisted(() => ({ pathname: "/", initTheme: vi.fn() }));
vi.mock("next/navigation", () => ({ usePathname: () => route.pathname }));
vi.mock("@/store/themeStore", () => ({
  default: Object.assign(() => ({ initTheme: route.initTheme }), {
    getState: () => ({ theme: "dark", palette: "classic" }),
  }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("renders mixed children and restores the theme color after navigation without reinitializing", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  const meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.media = "(prefers-color-scheme: dark)";
  document.head.appendChild(meta);
  try {
    const { container, rerender } = render(
      <ThemeProvider>
        Page <strong>1</strong>
      </ThemeProvider>
    );
    expect(container.textContent).toBe("Page 1");
    expect(meta.content).toBe(PAGE_BACKGROUND_BY_PALETTE.classic.dark);
    meta.content = PAGE_BACKGROUND_BY_PALETTE.editions.dark;
    route.pathname = "/dashboard";
    rerender(<ThemeProvider>Page {2}</ThemeProvider>);
    expect(container.textContent).toBe("Page 2");
    expect(meta.content).toBe(PAGE_BACKGROUND_BY_PALETTE.classic.dark);
    expect(route.initTheme).toHaveBeenCalledTimes(1);
  } finally {
    meta.remove();
  }
});
