// @vitest-environment jsdom
// The sidebar footer flips between the Essentials and All presets in one click, so a fresh
// install that starts on Essentials can always reach the full menu. It shows only on those two
// presets: a custom layout (no preset) or another preset is never overwritten from the footer.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

process.env.NEXT_PUBLIC_OMNIROUTE_E2E_MODE = "1";
// Same render budget as sidebar-pinned-items.test.tsx (kit Sidebar mount under host load).
vi.setConfig({ testTimeout: 30_000 });

vi.mock("next-intl", () => ({
  useTranslations: () => {
    const translate = (key: string) => key;
    translate.has = () => false;
    return translate;
  },
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/home",
}));

const cleanupCallbacks: Array<() => void> = [];

function makeContainer(): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  cleanupCallbacks.push(() => container.remove());
  return container;
}

async function loadHarness() {
  const { SidebarProvider, Sidebar: KitSidebar } = await import("@omniroute/ui-kit/sidebar");
  const { default: Sidebar } = await import("@/shared/components/Sidebar");
  return function Harness() {
    return (
      <SidebarProvider defaultOpen>
        <KitSidebar collapsible="icon">
          <Sidebar />
        </KitSidebar>
      </SidebarProvider>
    );
  };
}

function jsonResponse(body: unknown) {
  return { ok: true, status: 200, json: async () => body } as Response;
}

function findButton(container: HTMLElement, label: string) {
  return container.querySelector(`button[aria-label="${label}"]`);
}

describe("Sidebar footer Essentials/All toggle", () => {
  let root: Root | undefined;
  let settings: Record<string, unknown>;
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    localStorage.clear();
    settings = {};
    fetchMock = vi.fn(async (url: string) => {
      if (String(url).includes("/api/settings")) return jsonResponse(settings);
      return jsonResponse({});
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    if (root) {
      act(() => root!.unmount());
      root = undefined;
    }
    while (cleanupCallbacks.length > 0) cleanupCallbacks.pop()?.();
    document.body.innerHTML = "";
    localStorage.clear();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  async function render() {
    const Harness = await loadHarness();
    const container = makeContainer();
    root = createRoot(container);
    await act(async () => {
      root!.render(<Harness />);
    });
    return container;
  }

  it("offers 'Show all features' on the Essentials preset and switches to All", async () => {
    settings = { sidebarActivePreset: "essentials" };
    const container = await render();

    const toggle = findButton(container, "Show all features");
    expect(toggle).not.toBeNull();
    expect(findButton(container, "Show essentials only")).toBeNull();

    await act(async () => {
      toggle!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    const patchCall = fetchMock.mock.calls.find(
      ([url, init]) => String(url).includes("/api/settings") && init?.method === "PATCH"
    );
    expect(patchCall).toBeDefined();
    const body = JSON.parse(patchCall![1].body as string);
    expect(body.sidebarActivePreset).toBe("all");
    expect(body.hiddenSidebarItems).toEqual([]);

    // The settings-updated event flips the footer to the reverse action.
    expect(findButton(container, "Show essentials only")).not.toBeNull();
  });

  it("offers 'Show essentials only' on the All preset", async () => {
    settings = { sidebarActivePreset: "all" };
    const container = await render();
    expect(findButton(container, "Show essentials only")).not.toBeNull();
  });

  it("stays hidden for a custom layout or another preset", async () => {
    for (const preset of [undefined, null, "developer", "minimal"]) {
      settings = preset === undefined ? {} : { sidebarActivePreset: preset };
      const container = await render();
      expect(findButton(container, "Show all features")).toBeNull();
      expect(findButton(container, "Show essentials only")).toBeNull();
      act(() => root!.unmount());
      root = undefined;
      container.remove();
      vi.resetModules();
    }
  });
});
