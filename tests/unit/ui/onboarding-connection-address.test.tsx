// @vitest-environment jsdom
// The provider step of the first-run wizard has a "Custom URL (optional)" field. The address typed
// there must reach POST /api/providers in the place the server saves it.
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
// What POST /api/providers keeps of the body: a field it does not know is dropped.
const { createProviderSchema } = await import("../../../src/shared/validation/schemas/provider");

const ADDRESS = "https://gateway.example.com/v1";

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
let posted: unknown[];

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

const field = (label: string) =>
  container.querySelector<HTMLInputElement>(`input[aria-label="${label}"]`);

async function type(label: string, value: string): Promise<void> {
  const input = field(label);
  if (!input) throw new Error(`Not found: ${label}`);
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  await act(async () => {
    setValue?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function choose(provider: string): Promise<void> {
  const card = container.querySelector(`input[type="radio"][value="${provider}"]`);
  await click(card, `card of ${provider}`);
}

/** Adds the connection and returns the address the server would save. */
async function add(): Promise<unknown> {
  await type("apiKeyRequired", "sk-test-0000");
  await click(button("addProvider"), "addProvider");
  await waitForText("testDesc");
  const saved = createProviderSchema.parse(posted.at(-1));
  return saved.providerSpecificData?.baseUrl;
}

beforeEach(async () => {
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
  await act(async () => {
    root.render(<OnboardingWizard />);
  });
  await waitForText("getStarted");
  await click(button("getStarted"), "getStarted");
  await click(button("continue"), "tiers continue");
  await waitForText("securityDesc");
  await click(button("continue"), "security continue");
  await waitForText("providerDesc");
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

it.each(["openai", "anthropic", "groq", "mistral"])(
  "saves the address typed for %s",
  async (provider) => {
    await choose(provider);
    await type("customUrlOptional", `  ${ADDRESS}  `);

    expect(await add()).toBe(ADDRESS);
  }
);

it.each(["gemini", "openrouter"])("does not ask for an address for %s", async (provider) => {
  await choose(provider);

  expect(field("customUrlOptional")).toBeNull();
  expect(await add()).toBeUndefined();
});

it("saves no address when the field is empty", async () => {
  await choose("openai");
  await type("customUrlOptional", "   ");

  expect(await add()).toBeUndefined();
});

it.each(["groq", "gemini"])("does not carry the address to the card of %s", async (next) => {
  await choose("openai");
  await type("customUrlOptional", ADDRESS);
  await choose(next);

  expect(await add()).toBeUndefined();
});

it("shows the full Messages address as the example for Anthropic", async () => {
  await choose("anthropic");

  expect(container.textContent).toContain("https://api.anthropic.com/v1/messages");
});
