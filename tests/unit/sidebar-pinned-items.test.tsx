// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

process.env.NEXT_PUBLIC_OMNIROUTE_E2E_MODE = "1";
// Render budget, not an import budget. Measured in review: the kit Sidebar mounts about 1.3–2×
// slower than the legacy one (SidebarMenuButton asChild wrapping, a Radix tooltip per rail item);
// under 5 s at host load 10–16, 9–16 s for the slowest cases at load 25–48. 30 s is headroom for
// that load, not a mask for an eager-render bug.
vi.setConfig({ testTimeout: 30_000 });

vi.mock("next-intl", () => ({
  useTranslations: () => {
    const translate = (key: string) => {
      if (key === "pinnedSection") return "Pinned";
      if (key === "pinItem") return "Pin item";
      if (key === "unpinItem") return "Unpin item";
      if (key === "usage") return "Usage";
      if (key === "logs") return "Logs";
      return key;
    };
    translate.has = (key: string) =>
      ["pinnedSection", "pinItem", "unpinItem", "usage", "logs"].includes(key);
    return translate;
  },
}));

const navigation = vi.hoisted(() => ({ pathname: "/dashboard/analytics" }));
vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
}));

const cleanupCallbacks: Array<() => void> = [];

function makeContainer(): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  cleanupCallbacks.push(() => container.remove());
  return container;
}

// The Sidebar renders inside the kit SidebarProvider + kit <Sidebar> (as DashboardShell does); the
// collapsed state comes from the provider. The kit is imported after vi.resetModules() together
// with the Sidebar so both share one SidebarContext instance.
async function loadHarness() {
  const { SidebarProvider, Sidebar: KitSidebar } = await import("@omniroute/ui-kit/sidebar");
  const { default: Sidebar } = await import("@/shared/components/Sidebar");
  return function Harness({ collapsed = false }: { collapsed?: boolean }) {
    return (
      <SidebarProvider defaultOpen={!collapsed}>
        <KitSidebar collapsible="icon">
          <Sidebar />
        </KitSidebar>
      </SidebarProvider>
    );
  };
}

async function renderSidebar(collapsed = false) {
  const Harness = await loadHarness();
  const container = makeContainer();
  const root = createRoot(container);
  cleanupCallbacks.push(() => act(() => root.unmount()));
  await act(async () => {
    root.render(<Harness collapsed={collapsed} />);
  });
  return container;
}

function storedPins() {
  const value: unknown = JSON.parse(localStorage.getItem("sidebar-pinned-items") || "[]");
  return z.array(z.string()).parse(value);
}

describe("Sidebar pinned items shortcut (#pinned-items)", () => {
  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    localStorage.clear();
    navigation.pathname = "/dashboard/analytics";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({}))
    );
  });

  afterEach(() => {
    while (cleanupCallbacks.length > 0) cleanupCallbacks.pop()?.();
    document.body.innerHTML = "";
    localStorage.clear();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it("does not render PINNED section when no items are pinned", async () => {
    const container = await renderSidebar();

    const headers = Array.from(container.querySelectorAll("span")).map((s) => s.textContent);
    expect(headers).not.toContain("Pinned");
  });

  it("hydrates and renders PINNED section when items are stored in localStorage", async () => {
    localStorage.setItem("sidebar-pinned-items", JSON.stringify(["analytics", "logs"]));

    const container = await renderSidebar();

    // Pinned section should now appear
    const headers = Array.from(container.querySelectorAll("span")).map((s) => s.textContent);
    expect(headers).toContain("Pinned");

    // The pinned shortcuts should have links to /dashboard/analytics and /dashboard/logs
    const links = Array.from(container.querySelectorAll('a[href="/dashboard/analytics"]'));
    // Since it exists in PINNED and in its original section (ANALYTICS), there should be 2 links
    expect(links.length).toBe(2);
  });

  it("allows pinning and unpinning an item, persisting to localStorage", async () => {
    const container = await renderSidebar();

    // Expand ANALYTICS if not expanded
    const analyticsHeader = Array.from(container.querySelectorAll("button[aria-expanded]")).find(
      (el) => el.textContent?.includes("analyticsSection")
    );
    if (analyticsHeader) {
      await act(async () => {
        analyticsHeader.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
    }

    // Find the pin button for analytics item
    const pinButtons = Array.from(
      container.querySelectorAll('button[title*="Pin item"], button[aria-label*="Pin item"]')
    );
    expect(pinButtons.length).toBeGreaterThan(0);

    // Click pin on the first item
    await act(async () => {
      pinButtons[0].dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    // PINNED section should now appear
    const headers = Array.from(container.querySelectorAll("span")).map((s) => s.textContent);
    expect(headers).toContain("Pinned");

    // Check localStorage was updated
    const stored = storedPins();
    expect(stored.length).toBe(1);

    // Now unpin the item by clicking its pin button
    const unpinButtons = Array.from(
      container.querySelectorAll('button[title*="Unpin item"], button[aria-label*="Unpin item"]')
    );
    expect(unpinButtons.length).toBeGreaterThan(0);

    await act(async () => {
      unpinButtons[0].dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    // PINNED section should disappear
    const headersAfter = Array.from(container.querySelectorAll("span")).map((s) => s.textContent);
    expect(headersAfter).not.toContain("Pinned");
    expect(storedPins()).toEqual([]);
  });

  it("renders pinned shortcuts in collapsed mode", async () => {
    localStorage.setItem("sidebar-pinned-items", JSON.stringify(["analytics"]));

    const container = await renderSidebar(true);

    // In collapsed mode, the link should still exist
    const links = Array.from(container.querySelectorAll('a[href="/dashboard/analytics"]'));
    expect(links.length).toBeGreaterThanOrEqual(1);
  });

  it("allows collapsing and expanding the PINNED section", async () => {
    localStorage.setItem("sidebar-pinned-items", JSON.stringify(["analytics"]));

    const container = await renderSidebar();

    // Find the Pinned section header button
    const pinnedHeader = Array.from(container.querySelectorAll("button[aria-expanded]")).find(
      (el) => el.textContent?.includes("Pinned")
    );
    expect(pinnedHeader).toBeDefined();
    if (!pinnedHeader) throw new Error("Missing pinnedHeader");

    // Click to collapse
    await act(async () => {
      pinnedHeader.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    // The shortcut item inside Pinned section should now be collapsed (hidden from DOM)
    // Only 1 link (in Analytics section) remains in DOM
    const linksCollapsed = Array.from(container.querySelectorAll('a[href="/dashboard/analytics"]'));
    expect(linksCollapsed.length).toBe(1);

    // Click to re-expand
    await act(async () => {
      pinnedHeader.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    const linksExpanded = Array.from(container.querySelectorAll('a[href="/dashboard/analytics"]'));
    expect(linksExpanded.length).toBe(2);
  });

  it("renders proportional pin icon sizing on nav items and clean text header for PINNED", async () => {
    localStorage.setItem("sidebar-pinned-items", JSON.stringify(["analytics"]));

    const container = await renderSidebar();

    // Nav item pin icon is 13px (proportional to the 14px item label) — a Lucide <Icon> now
    const navPinBtn = container.querySelector(
      'button[title*="Unpin item"], button[aria-label*="Unpin item"]'
    );
    expect(navPinBtn).not.toBeNull();
    const navPinIcon = navPinBtn?.querySelector("svg.oi-icon");
    expect(navPinIcon?.getAttribute("width")).toBe("13");
    expect(navPinIcon?.getAttribute("height")).toBe("13");

    // Section header PINNED should be clean text without redundant leading icon, consistent with other category headers
    const pinnedHeader = Array.from(container.querySelectorAll("button[aria-expanded]")).find(
      (el) => el.textContent?.includes("Pinned")
    );
    expect(pinnedHeader).toBeDefined();
    if (!pinnedHeader) throw new Error("Missing pinnedHeader");
    // Only the trailing chevron: no leading icon before the title.
    const headerPinIcon = pinnedHeader.querySelector("svg:not(:last-child)");
    expect(headerPinIcon).toBeNull();
    expect(pinnedHeader.querySelectorAll("svg")).toHaveLength(1);
  });

  it.each([false, true])(
    "keeps pinned Feature Flags reachable when hidden by a preset (collapsed: %s)",
    async (collapsed) => {
      navigation.pathname = "/dashboard/settings/feature-flags";
      localStorage.setItem("sidebar-pinned-items", JSON.stringify(["settings-feature-flags"]));
      vi.stubGlobal(
        "fetch",
        vi.fn(async () =>
          Response.json({
            hiddenSidebarItems: ["settings-feature-flags"],
          })
        )
      );
      const container = await renderSidebar(collapsed);

      const links = container.querySelectorAll('a[href="/dashboard/settings/feature-flags"]');
      expect(links).toHaveLength(1);
      expect(links[0].getAttribute("aria-current")).toBe("page");
      if (collapsed) return;
      expect(links[0].closest("[data-slot=sidebar-group]")?.textContent).toContain("Pinned");

      // Removing the shortcut must not re-enable the entry hidden by the preset.
      const unpin = links[0].parentElement?.querySelector<HTMLButtonElement>(
        'button[title="Unpin item"]'
      );
      expect(unpin).not.toBeNull();
      if (!unpin) throw new Error("Missing unpin");
      await act(async () => {
        unpin.click();
      });
      expect(
        container.querySelectorAll('a[href="/dashboard/settings/feature-flags"]')
      ).toHaveLength(0);
      expect(storedPins()).toEqual([]);
    }
  );

  it("pins Feature Flags without navigating and keeps the shortcut after settings change", async () => {
    const container = await renderSidebar();
    const settingsHeader = Array.from(
      container.querySelectorAll<HTMLButtonElement>("button[aria-expanded]")
    ).find((el) => el.textContent?.includes("Configuration"));
    expect(settingsHeader).toBeDefined();
    if (!settingsHeader) throw new Error("Missing settingsHeader");
    await act(async () => {
      settingsHeader.click();
    });
    const link = container.querySelector('a[href="/dashboard/settings/feature-flags"]');
    expect(link).not.toBeNull();
    if (!link) throw new Error("Missing link");
    const pin = link.parentElement?.querySelector<HTMLButtonElement>('button[title="Pin item"]');
    expect(pin).not.toBeNull();
    if (!pin) throw new Error("Missing pin");
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    await act(async () => {
      pin.dispatchEvent(click);
    });
    expect(click.defaultPrevented).toBe(true);
    expect(storedPins()).toEqual(["settings-feature-flags"]);

    await act(async () => {
      window.dispatchEvent(
        new CustomEvent("omniroute:settings-updated", {
          detail: {
            hiddenSidebarItems: ["settings-feature-flags"],
          },
        })
      );
    });
    expect(container.querySelectorAll('a[href="/dashboard/settings/feature-flags"]')).toHaveLength(
      1
    );
  });

  it("does not restore gated or unavailable runtime links from stored pins", async () => {
    localStorage.setItem(
      "sidebar-pinned-items",
      JSON.stringify(["radar", "radar-admin", "removed-item"])
    );
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ radarEnabled: false }))
    );
    const container = await renderSidebar();
    expect(container.querySelector('a[href="/dashboard/radar"]')).toBeNull();
    expect(
      Array.from(container.querySelectorAll("span")).map((el) => el.textContent)
    ).not.toContain("Pinned");
  });
});
