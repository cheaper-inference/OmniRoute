// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SubscriptionTab from "@/app/(dashboard)/dashboard/settings/components/proxy/SubscriptionTab";

// The component lists `t` in effect/callback dependencies, so the translator must be referentially
// stable across renders (a fresh function per render re-fires the load effect forever).
const translate = (key: string) => key;
vi.mock("next-intl", () => ({
  useTranslations: () => translate,
  useLocale: () => "en",
}));

describe("Proxy subscription form: selector-only (feedless) subscription", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function mockFetch() {
    return vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const body = url.includes("/api/providers") ? { connections: [] } : { items: [] };
      return Response.json(body, { status: init?.method === "POST" ? 201 : 200 });
    });
  }

  async function mount() {
    const fetchMock = mockFetch();
    vi.stubGlobal("fetch", fetchMock);
    await act(async () => root.render(<SubscriptionTab />));
    return fetchMock;
  }

  async function click(text: string) {
    const button = Array.from(document.body.querySelectorAll("button")).find((item) =>
      item.textContent?.includes(text)
    );
    if (!button) throw new Error(`Missing button: ${text}`);
    await act(async () => button.click());
  }

  async function type(placeholder: string, value: string) {
    const input = document.body.querySelector<HTMLInputElement>(
      `input[placeholder="${placeholder}"]`
    );
    if (!input) throw new Error(`Missing input: ${placeholder}`);
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    if (!setter) throw new Error("Missing input value setter");
    await act(async () => {
      setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  function writes(fetchMock: ReturnType<typeof mockFetch>) {
    return fetchMock.mock.calls.filter(([, init]) => init?.method === "POST");
  }

  it("posts a subscription with an empty feed URL when a control URL is set", async () => {
    const fetchMock = await mount();
    await click("proxySubscription.addSubscription");
    await type("proxySubscription.namePlaceholder", "selector only");
    await type("proxySubscription.controlUrlPlaceholder", "http://127.0.0.1:9090");
    await click("proxySubscription.createSubscription");

    const posts = writes(fetchMock);
    expect(posts).toHaveLength(1);
    expect(posts[0][0]).toBe("/api/v1/management/proxy-subscriptions");
    const payload: unknown = JSON.parse(String(posts[0][1]?.body));
    expect(payload).toHaveProperty("name", "selector only");
    expect(payload).toHaveProperty("url", "");
    expect(payload).toHaveProperty("controlUrl", "http://127.0.0.1:9090");
    expect(document.body.textContent).not.toContain("proxySubscription.urlRequired");
  });

  it("shows the server reason and field detail when saving fails", async () => {
    const fetchMock = await mount();
    await click("proxySubscription.addSubscription");
    await type("proxySubscription.namePlaceholder", "selector only");
    await type("proxySubscription.controlUrlPlaceholder", "http://127.0.0.1:9090");
    fetchMock.mockResolvedValueOnce(
      Response.json(
        {
          error: {
            message: "Invalid subscription",
            details: [{ field: "name", message: "Already in use" }],
          },
        },
        { status: 400 }
      )
    );
    await click("proxySubscription.createSubscription");

    expect(writes(fetchMock)).toHaveLength(1);
    expect(document.body.textContent).toContain("Invalid subscription: name: Already in use");
  });

  it("rejects an empty feed URL when there is no control URL, without posting", async () => {
    const fetchMock = await mount();
    await click("proxySubscription.addSubscription");
    await type("proxySubscription.namePlaceholder", "no feed no control");
    await click("proxySubscription.createSubscription");

    expect(writes(fetchMock)).toHaveLength(0);
    expect(document.body.textContent).toContain("proxySubscription.urlRequired");
  });

  it("shows a rule about one connection as checked, and removes it", async () => {
    const subscription = {
      id: "s1",
      name: "feed",
      url: "https://feed.example/list",
      enabled: true,
      mode: "rule",
      ruleProviders: ["account:c1"],
      updateIntervalMinutes: 60,
      lastNodes: [],
    };
    const fetchMock = vi.fn(async (input: RequestInfo | URL) =>
      Response.json(
        String(input).includes("/api/providers")
          ? { connections: ["c1", "c2"].map((id) => ({ id, name: `plan ${id}`, provider: "p" })) }
          : { items: [subscription] }
      )
    );
    vi.stubGlobal("fetch", fetchMock);
    await act(async () => root.render(<SubscriptionTab />));
    await click("edit");
    const box = (name: string) => {
      const label = Array.from(document.body.querySelectorAll("label")).find((item) =>
        item.textContent?.includes(name)
      );
      const input = label?.querySelector("input") ?? label?.control;
      if (!(input instanceof HTMLElement)) throw new Error(`Missing checkbox: ${name}`);
      return input as HTMLInputElement;
    };
    const checked = (name: string) =>
      box(name).checked ?? box(name).getAttribute("aria-checked") === "true";
    expect([checked("plan c1"), checked("plan c2")]).toEqual([true, false]);
    await act(async () => box("plan c1").click());
    expect(checked("plan c1")).toBe(false);
  });
});
