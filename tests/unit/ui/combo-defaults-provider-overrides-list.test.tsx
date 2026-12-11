// @vitest-environment jsdom
//
// GET /api/providers returns { connections, total }. The Combo Defaults tab read that
// body as an array of connections, so building the "Add provider" list threw and the
// provider override picker always showed "All providers added", with no provider to pick.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

const { default: ComboDefaultsTab } =
  await import("../../../src/app/(dashboard)/dashboard/settings/components/ComboDefaultsTab");

function okJson(data: unknown) {
  return Promise.resolve({ ok: true, json: () => Promise.resolve(data) } as Response);
}

const containers: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

async function waitFor(fn: () => boolean, timeoutMs = 2000) {
  const start = Date.now();
  while (!fn()) {
    if (Date.now() - start > timeoutMs) throw new Error("waitFor timed out");
    await new Promise((r) => setTimeout(r, 20));
  }
}

afterEach(() => {
  for (const { root, el } of containers.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.unstubAllGlobals();
});

describe("ComboDefaultsTab provider override picker", () => {
  it("offers the providers that have an active connection", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string) => {
        if (String(url).includes("/combo-defaults")) return okJson({ comboDefaults: {} });
        if (String(url).includes("/api/providers"))
          return okJson({
            connections: [
              { id: "a", provider: "openai", isActive: true },
              { id: "b", provider: "anthropic", isActive: false },
            ],
            total: 2,
          });
        return okJson({});
      })
    );
    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    act(() => root.render(<ComboDefaultsTab />));
    containers.push({ root, el });

    const trigger = () =>
      el.querySelector<HTMLButtonElement>('button[aria-label="selectProviderPlaceholder"]');
    await waitFor(() => trigger() !== null);
    await new Promise((r) => setTimeout(r, 200));
    act(() => {
      trigger()!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    await waitFor(() => document.querySelector('[role="listbox"]') !== null);
    const options = [...document.querySelectorAll('[role="option"]')].map((o) => o.textContent);
    expect(options).toContain("openai");
    expect(options).not.toContain("anthropic");
  });
});
