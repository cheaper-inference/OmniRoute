// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

// i18n does not resolve to a real locale in vitest/jsdom, so mock next-intl to echo
// the key. This test asserts ONLY on i18n-independent hooks (data-testid + values)
// and the captured PUT body.
vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

const containers: HTMLElement[] = [];
const roots: Array<{ unmount: () => void }> = [];

function mount(ui: React.ReactElement): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  containers.push(container);
  const root = createRoot(container);
  roots.push(root);
  act(() => root.render(ui));
  return container;
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(async () => {
  vi.restoreAllMocks();
  await act(async () => {
    while (roots.length > 0) roots.pop()?.unmount();
  });
  for (let i = 0; i < 10; i++) await Promise.resolve();
  while (containers.length > 0) containers.pop()?.remove();
  document.body.innerHTML = "";
});

async function flush() {
  await act(async () => {
    for (let i = 0; i < 10; i++) await Promise.resolve();
  });
}

interface CapturedPut {
  url: string;
  body: Record<string, unknown>;
}

function setupFetchMock(overrides?: Record<string, unknown>): { puts: CapturedPut[] } {
  const puts: CapturedPut[] = [];
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  const initial = {
    enabled: true,
    autoTriggerTokens: 0,
    preserveSystemPrompt: true,
    engines: {},
    activeComboId: null,
    outputStyles: [],
    cavemanOutputMode: { enabled: false, intensity: "full", autoClarity: true },
    ultraEngine: "heuristic",
    ultraSlmPrewarm: false,
    ...overrides,
  };
  vi.spyOn(globalThis, "fetch").mockImplementation(
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input.toString();
      const method = (init?.method ?? "GET").toUpperCase();
      if (url.includes("/api/settings/compression/mcp-accessibility"))
        return json({ enabled: true });
      if (url.includes("/api/settings/compression")) {
        if (method === "PUT") {
          const body = JSON.parse(String(init?.body ?? "{}"));
          puts.push({ url, body });
          return json({ ...initial, ...body });
        }
        return json(initial);
      }
      return json({}, 404);
    }
  );
  return { puts };
}

describe("GrevCaching master switch", () => {
  it.each([false, true])(
    "inherits rollover activation %s before the first explicit switch",
    async (enabled) => {
      setupFetchMock({ contextRollover: { enabled } });
      const { default: Panel } =
        await import("../../../src/app/(dashboard)/dashboard/context/settings/CompressionPanel");
      const el = mount(<Panel />);
      await flush();
      expect(el.querySelector<HTMLInputElement>('[aria-label="GrevCaching"]')!.checked).toBe(
        enabled
      );
    }
  );
  it("saves only its own setting even while global compression is off", async () => {
    const { puts } = setupFetchMock({ enabled: false, grevCachingEnabled: true });
    const { default: Panel } =
      await import("../../../src/app/(dashboard)/dashboard/context/settings/CompressionPanel");
    let el!: HTMLElement;
    await act(async () => {
      el = mount(<Panel />);
    });
    await flush();
    const toggle = el.querySelector<HTMLInputElement>('[aria-label="GrevCaching"]')!;
    expect(toggle.checked).toBe(true);
    await act(async () => {
      toggle.click();
    });
    await flush();
    expect(toggle.checked).toBe(false);
    expect(puts.map((p) => p.body)).toEqual([{ grevCachingEnabled: false }]);
    await act(async () => {
      toggle.click();
    });
    await flush();
    expect(puts[1].body).toEqual({ grevCachingEnabled: true });
  });
});
