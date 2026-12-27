// @vitest-environment jsdom
// The first-run wizard offered "Google AI" with a provider id that POST /api/providers refuses
// ("Invalid provider"). Every card of the provider step must post an id that the route accepts.
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

// One stable function, like the real hook: the free-provider card reloads when `t` changes.
vi.mock("next-intl", () => {
  const translate = (key: string) => key;
  return { useTranslations: () => translate };
});

vi.mock("@/shared/hooks", () => ({
  useDisplayBaseUrl: () => "https://api.example.com",
}));

const { default: OnboardingWizard } =
  await import("../../../src/app/(dashboard)/dashboard/onboarding/page");
// The check that POST /api/providers applies to a catalog provider id.
const { isManagedProviderConnectionId } = await import("../../../src/lib/providers/catalog");

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
let posted: Array<{ provider: string; providerSpecificData?: unknown }>;

function jsonResponse(body: unknown): Response {
  return { ok: true, status: 200, json: async () => body } as Response;
}

async function waitForText(text: string): Promise<void> {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    if (container.textContent?.includes(text)) return;
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
  throw new Error(`Timed out waiting for text: ${text}`);
}

async function click(element: Element | null | undefined, what: string): Promise<void> {
  if (!(element instanceof HTMLElement)) throw new Error(`Not found: ${what}`);
  await act(async () => {
    element.click();
  });
}

function button(label: string): Element | undefined {
  return Array.from(container.querySelectorAll("button")).find(
    (candidate) => candidate.textContent?.trim() === label
  );
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  posted = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = (init?.method ?? "GET").toUpperCase();
      if (url === "/api/settings") return jsonResponse({ setupComplete: false });
      if (url === "/api/settings/require-login") return jsonResponse({ hasPassword: true });
      if (url === "/api/providers/free-onboarding") return jsonResponse({ providers: [] });
      if (url === "/api/providers" && method === "POST") {
        posted.push(JSON.parse(String(init?.body)));
        return jsonResponse({});
      }
      throw new Error(`Unexpected request: ${method} ${url}`);
    })
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

it("posts a provider id that the create route accepts, at its default address, for every card", async () => {
  await act(async () => {
    root.render(<OnboardingWizard />);
  });
  await waitForText("getStarted");
  await click(button("getStarted"), "getStarted");
  await click(button("continue"), "tiers continue");
  await waitForText("securityDesc");
  await click(button("continue"), "security continue");
  await waitForText("providerDesc");

  const cards = () => Array.from(container.querySelectorAll('[role="radio"], input[type="radio"]'));
  const count = cards().length;
  expect(count).toBeGreaterThan(0);

  for (let index = 0; index < count; index += 1) {
    await click(cards()[index], `provider card ${index}`);
    const key = container.querySelector<HTMLInputElement>('input[type="password"]');
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    await act(async () => {
      setValue?.call(key, "sk-test-0000");
      key?.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await click(button("addProvider"), "addProvider");
    await waitForText("testDesc");
    await click(button("back"), "back");
    await waitForText("providerDesc");
  }

  expect(posted).toHaveLength(count);
  expect(new Set(posted.map((body) => body.provider)).size).toBe(count);
  expect(posted.filter((body) => !isManagedProviderConnectionId(body.provider))).toEqual([]);
  expect(posted.filter((body) => body.providerSpecificData !== undefined)).toEqual([]);
});
