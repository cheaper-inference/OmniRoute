// @vitest-environment jsdom
import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SidebarProvider } from "@omniroute/ui-kit/sidebar";

process.env.NEXT_PUBLIC_OMNIROUTE_E2E_MODE = "1";
vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard/providers",
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));
let isElectron = false;
vi.mock("@/shared/hooks/useElectron", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/shared/hooks/useElectron")>()),
  useIsElectron: () => isElectron,
}));
vi.mock("@/shared/components/LanguageSelector", () => ({
  default: () => <div data-testid="lang" />,
}));

const { default: Header } = await import("@/shared/components/Header");
const { default: ThemeToggle } = await import("@/shared/components/ThemeToggle");

// The shell re-checks for a PageHeader from a MutationObserver that defers to the next animation
// frame. jsdom paces real frames on a ~16 ms timer that a loaded CI runner can push past any
// fixed wait (run 46329038716 failed with the title still mounted after 50 ms), so these tests
// queue the frames and run them on demand.
let frames = new Map<number, FrameRequestCallback>();
let nextFrameId = 0;
function stubAnimationFrames() {
  frames = new Map();
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    nextFrameId += 1;
    frames.set(nextFrameId, cb);
    return nextFrameId;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    frames.delete(id);
  });
}

/** Mutate the DOM, let the observer callback (a microtask) queue its frame, then run the frames. */
async function mutateAndRunFrames(mutate: () => void) {
  await act(async () => {
    mutate();
    await Promise.resolve();
    const callbacks = [...frames.values()];
    frames.clear();
    for (const cb of callbacks) cb(performance.now());
  });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  isElectron = false;
  delete (window as unknown as { electronAPI?: unknown }).electronAPI;
});

describe("Header on the kit shell", () => {
  it(
    "renders the sidebar trigger, page title, product switcher and actions",
    { timeout: 20_000 },
    () => {
      const open = vi.fn();
      render(
        <SidebarProvider>
          <Header onOpenCommandPalette={open} />
        </SidebarProvider>
      );
      const header = document.querySelector<HTMLElement>("header.ci-sidebar-shell-header")!;
      expect(header).not.toBeNull();
      // F renders the header inside the kit inset's <main>: it must not claim the page banner
      expect(header.getAttribute("role")).toBeNull();
      expect(screen.getByRole("button", { name: "Collapse sidebar" })).not.toBeNull();
      expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(/Providers/);
      expect(screen.getByRole("navigation", { name: "Keak products" })).not.toBeNull();
      // jsdom omits the separators that the browser derives from the flex layout.
      const desktopQuickNav = screen.getByRole("button", { name: /^Quick nav\s*Ctrl\s*K$/ });
      const mobileQuickNav = screen.getByRole("button", { name: "Open quick navigation" });
      fireEvent.click(desktopQuickNav);
      expect(open).toHaveBeenCalledTimes(1);
      fireEvent.click(mobileQuickNav);
      expect(open).toHaveBeenCalledTimes(2);
      expect(screen.getByRole("button", { name: "Logout" }).className).toContain(
        "ci-button--ghost"
      );
      expect(header.querySelector(".material-symbols-outlined")).toBeNull();
    }
  );

  it("keeps the action group at full width so a long page subtitle truncates instead", () => {
    render(
      <SidebarProvider>
        <Header onOpenCommandPalette={() => {}} />
      </SidebarProvider>
    );
    // At 1280 px the Cache page subtitle squeezed this group and wrapped "Keak OmniRoute" and
    // "Quick nav" onto two lines; the title column (min-w-0 + truncate) must give way instead.
    const actions = screen.getByRole("button", { name: "Logout" }).parentElement!;
    expect(actions.className).toContain("shrink-0");
    const title = screen.getByRole("heading", { level: 1 });
    expect(title.className).toContain("truncate");
    expect(title.closest("div.min-w-0")).not.toBeNull();
  });

  it("shows the quick navigation shortcut as kit keys, hidden below lg", () => {
    render(
      <SidebarProvider>
        <Header onOpenCommandPalette={vi.fn()} />
      </SidebarProvider>
    );
    const group = document.querySelector<HTMLElement>('[data-slot="kbd-group"]')!;
    expect(group.className).toContain("hidden");
    expect(group.className).toContain("lg:inline-flex");
    const keys = Array.from(group.querySelectorAll('[data-slot="kbd"]'));
    expect(keys.map((key) => key.textContent)).toEqual(["Ctrl", "K"]);
  });

  it("shows the Mac ⌘ key instead of Ctrl", () => {
    const platform = vi.spyOn(navigator, "platform", "get").mockReturnValue("MacIntel");
    render(
      <SidebarProvider>
        <Header onOpenCommandPalette={vi.fn()} />
      </SidebarProvider>
    );
    const keys = [...document.querySelectorAll('[data-slot="kbd"]')].map((key) => key.textContent);
    expect(keys).toContain("⌘");
    expect(keys).not.toContain("Ctrl");
    platform.mockRestore();
  });

  // F4 (wave-1 checkpoint, api-manager/endpoint): 67+ dashboard pages render a kit PageHeader
  // (its own h1), so the shell title repeated it ("API Keys" × "API Key Management") and the
  // page carried two h1s. The shell drops its title while a PageHeader is mounted (removed from
  // the DOM, not CSS-hidden, so h1 locators still find the page's own heading first).
  it("drops its title and icon tile while the page renders a kit PageHeader, and brings them back after", async () => {
    stubAnimationFrames();
    // The shell renders the Header inside #main-content (SidebarInset); the detection is scoped there.
    render(
      <SidebarProvider>
        <main id="main-content">
          <Header />
        </main>
      </SidebarProvider>
    );
    const shell = () => document.querySelector("header.ci-sidebar-shell-header")!;
    const tile = () => shell().querySelector("span.size-9");
    expect(shell().querySelector("h1")?.textContent).toMatch(/Providers/);
    const hadTile = tile() !== null;

    const pageHeader = document.createElement("header");
    pageHeader.className = "ci-page-header";
    pageHeader.innerHTML = "<h1>Providers page</h1>";
    await mutateAndRunFrames(() => {
      document.getElementById("main-content")!.appendChild(pageHeader);
    });
    expect(shell().querySelector("h1")).toBeNull();
    expect(tile()).toBeNull();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);

    await mutateAndRunFrames(() => {
      pageHeader.remove();
    });
    expect(shell().querySelector("h1")?.textContent).toMatch(/Providers/);
    expect(tile() !== null).toBe(hadTile);
  });

  it("ignores a PageHeader outside the content region (e.g. inside a portalled dialog)", async () => {
    stubAnimationFrames();
    render(
      <SidebarProvider>
        <main id="main-content">
          <Header />
        </main>
      </SidebarProvider>
    );
    const portal = document.createElement("div");
    portal.setAttribute("role", "dialog");
    portal.innerHTML = '<header class="ci-page-header"><h1>Dialog</h1></header>';
    await mutateAndRunFrames(() => {
      document.body.appendChild(portal);
    });
    expect(document.querySelector("header.ci-sidebar-shell-header h1")?.textContent).toMatch(
      /Providers/
    );
    portal.remove();
  });

  it(
    "grows the kit header by the safe-area inset instead of squeezing its controls",
    { timeout: 20_000 },
    () => {
      const { unmount } = render(
        <SidebarProvider>
          <Header />
        </SidebarProvider>
      );
      let style = document.querySelector("header")!.getAttribute("style") ?? "";
      expect(style).toContain("padding-top: var(--ios-safe-top, 0px)");
      expect(style).toContain(
        "height: calc(4rem + var(--ci-border-default) + var(--ios-safe-top, 0px))"
      );
      unmount();

      isElectron = true;
      (window as unknown as { electronAPI?: unknown }).electronAPI = { platform: "darwin" };
      render(
        <SidebarProvider>
          <Header />
        </SidebarProvider>
      );
      style = document.querySelector("header")!.getAttribute("style") ?? "";
      expect(style).toContain("padding-top: var(--desktop-safe-top)");
      expect(style).toContain(
        "height: calc(4rem + var(--ci-border-default) + var(--desktop-safe-top))"
      );
    }
  );

  it(
    "ThemeToggle is a ghost icon button with a translated name that flips",
    { timeout: 20_000 },
    () => {
      render(<ThemeToggle />);
      const btn = screen.getByRole("button", { name: /Switch to (dark|light) mode/ });
      expect(btn.className).toContain("ci-button--ghost");
      expect(btn.querySelector("svg.oi-icon")).not.toBeNull();
      const before = btn.getAttribute("aria-label");
      fireEvent.click(btn);
      expect(
        screen
          .getByRole("button", { name: /Switch to (dark|light) mode/ })
          .getAttribute("aria-label")
      ).not.toBe(before);
    }
  );
});
