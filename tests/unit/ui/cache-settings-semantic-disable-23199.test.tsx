// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CacheSettingsTab from "@/app/(dashboard)/dashboard/settings/components/CacheSettingsTab";

// Regression coverage for #23199: turning "Enable Semantic Cache" off used to hide the
// "Save Semantic Cache" button together with the rest of the settings, so the disabled
// state could never be sent to PUT /api/settings/cache-config.

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
  useFormatter: () => ({ number: (value: number) => String(value) }),
}));

const roots: Array<{ root: Root; el: HTMLDivElement }> = [];

/**
 * Mounts CacheSettingsTab into a detached container and tracks it for cleanup.
 * @returns The container element the tab was rendered into.
 */
async function render(): Promise<HTMLDivElement> {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(<CacheSettingsTab />);
  });
  roots.push({ root, el });
  return el;
}

/**
 * Finds the semantic cache master switch by its accessible name.
 * @param container - The rendered tab.
 * @returns The switch input.
 */
function getMasterToggle(container: HTMLDivElement): HTMLInputElement {
  const toggle = container.querySelector('[aria-label="semanticCacheEnable"]');
  if (!toggle) throw new Error("Semantic cache master toggle not found");
  return toggle as HTMLInputElement;
}

/**
 * Finds the "Save Semantic Cache" button, if it is rendered.
 * @param container - The rendered tab.
 * @returns The button, or undefined when it is not on screen.
 */
function findSemanticSaveButton(container: HTMLDivElement): HTMLButtonElement | undefined {
  return Array.from(container.querySelectorAll("button")).find(
    (b) => b.textContent?.trim() === "semanticCacheSave"
  );
}

/**
 * Polls the predicate inside act() until it holds or two seconds pass.
 * @param predicate - Condition to wait for.
 * @param label - Description used in the timeout error.
 */
async function waitFor(predicate: () => boolean, label: string) {
  const startedAt = Date.now();
  while (!predicate()) {
    if (Date.now() - startedAt > 2000) {
      throw new Error(`Timed out waiting for: ${label}`);
    }
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
  }
}

/**
 * Returns the parsed bodies of every PUT sent to /api/settings/cache-config.
 * @param fetchMock - The stubbed fetch.
 * @returns The request bodies in call order.
 */
function cacheConfigPutBodies(fetchMock: ReturnType<typeof vi.fn>): Record<string, unknown>[] {
  return fetchMock.mock.calls
    .filter(
      (call) => String(call[0]).includes("/api/settings/cache-config") && call[1]?.method === "PUT"
    )
    .map((call) => JSON.parse(String(call[1]?.body)) as Record<string, unknown>);
}

describe("CacheSettingsTab semantic cache master toggle (#23199)", () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/api/settings/cache-config")) {
        if (init?.method === "PUT") {
          return new Response(JSON.stringify({ ok: true }), { status: 200 });
        }
        return new Response(
          JSON.stringify({
            modelCatalogCacheTtlMs: 1500,
            semanticCacheEnabled: true,
            semanticCacheThreshold: 0.9,
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({}), { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    for (const { root, el } of roots.splice(0)) {
      act(() => root.unmount());
      el.remove();
    }
    vi.unstubAllGlobals();
  });

  it("keeps Save available after the toggle is turned off and persists only the disabled flag", async () => {
    const container = await render();
    await waitFor(() => getMasterToggle(container).checked, "semantic cache to load as enabled");

    act(() => {
      getMasterToggle(container).click();
    });
    await waitFor(() => !getMasterToggle(container).checked, "toggle to switch off");

    const saveButton = findSemanticSaveButton(container);
    expect(saveButton).toBeDefined();

    act(() => {
      saveButton?.click();
    });
    await waitFor(() => cacheConfigPutBodies(fetchMock).length === 1, "PUT request to be issued");

    // The other semantic cache fields are hidden while the cache is off, so they are left as
    // stored instead of being re-written from whatever the form happens to hold.
    expect(cacheConfigPutBodies(fetchMock)).toEqual([{ semanticCacheEnabled: false }]);
    await waitFor(
      () => container.textContent?.includes("semanticCacheSaveSuccess") ?? false,
      "save confirmation to render"
    );
  });

  it("still saves the full semantic cache settings while the cache is on", async () => {
    const container = await render();
    await waitFor(() => getMasterToggle(container).checked, "semantic cache to load as enabled");

    act(() => {
      findSemanticSaveButton(container)?.click();
    });
    await waitFor(() => cacheConfigPutBodies(fetchMock).length === 1, "PUT request to be issued");

    const [body] = cacheConfigPutBodies(fetchMock);
    expect(body.semanticCacheEnabled).toBe(true);
    expect(body.semanticCacheThreshold).toBe(0.9);
    expect(body).toHaveProperty("semanticCacheEmbeddingProvider");
  });
});
