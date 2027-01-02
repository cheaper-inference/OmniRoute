// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import messages from "@/i18n/messages/en.json";
import ConnectionQuotaPanel from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionQuotaPanel";
import { TokenPlanQuotaLoginSetting } from "@/app/(dashboard)/dashboard/providers/[id]/components/TokenPlanQuotaLogin";

const text = messages.providers.quotaLogin;
const AUTH_URL = "https://signin.alibabacloud.com/oauth2/v1/auth?state=s";

let container: HTMLDivElement;
let root: Root;
let status: { status: string; error?: string; loggedIn: boolean };
let completed: { status: number; body: object };
/** Methods that answer with an error. */
const failing = new Set<string>();
const sent: Array<[string, string, unknown]> = [];
const onRefresh = vi.fn();
const tab = { opener: {} as unknown, location: { href: "" }, close: vi.fn() };

beforeEach(() => {
  vi.useFakeTimers();
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  status = { status: "waiting", loggedIn: false };
  sent.length = 0;
  failing.clear();
  onRefresh.mockClear();
  Object.assign(tab, { opener: {}, location: { href: "" } });
  vi.stubGlobal(
    "open",
    vi.fn(() => tab)
  );
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit = {}) => {
      const body = init.body ? JSON.parse(String(init.body)) : undefined;
      sent.push([init.method ?? "GET", url, body]);
      if (failing.has(init.method ?? "")) {
        return Response.json({ error: { message: "Server error" } }, { status: 500 });
      }
      if (init.method === "GET") return Response.json(status);
      if (init.method === "DELETE") return Response.json({ status: "none" });
      if (body.callbackUrl) return Response.json(completed.body, { status: completed.status });
      return Response.json({ authUrl: AUTH_URL });
    })
  );
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

async function render(node: React.ReactNode) {
  await act(async () =>
    root.render(
      <NextIntlClientProvider locale="en" messages={messages}>
        {node}
      </NextIntlClientProvider>
    )
  );
}

function panel(provider = "qwen-cloud-token-plan", message: string | null = "Log in first") {
  const quotas = message
    ? {}
    : { monthly: { used: 1, total: 4, remainingPercentage: 75, resetAt: null } };
  return (
    <ConnectionQuotaPanel
      providerId={provider}
      connection={{ id: "c1", provider, name: "plan" }}
      cache={{ quotas, plan: null, message, fetchedAt: new Date().toISOString() }}
      onRefresh={onRefresh}
    />
  );
}

const button = (label: string) =>
  [...document.querySelectorAll("button")].find((node) => node.textContent?.includes(label));
const click = (label: string) => act(async () => button(label)!.click());
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

async function typeAddress(value: string) {
  const input = document.querySelector<HTMLInputElement>('[role="dialog"] input')!;
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

describe("Token Plan quota login", () => {
  it("is offered only where a Token Plan has no quota", async () => {
    await render(panel());
    expect(button(text.start)).toBeDefined();
    await render(panel("qwen-cloud-token-plan", null));
    expect(button(text.start)).toBeUndefined();
    await render(panel("bailian-other"));
    expect(button(text.start)).toBeUndefined();
  });

  it("opens the login page, waits for the login and reads the quota again", async () => {
    await render(panel());
    await click(text.start);
    expect(sent).toEqual([["POST", "/api/providers/c1/quota-login", {}]]);
    expect(tab.location.href).toBe(AUTH_URL);
    expect(tab.opener).toBeNull();
    expect(document.querySelector('[role="dialog"] a')?.getAttribute("href")).toBe(AUTH_URL);

    await wait(2_000);
    expect(document.querySelector('[role="dialog"]')?.textContent).toContain(text.waiting);
    expect(onRefresh).not.toHaveBeenCalled();

    status = { status: "done", loggedIn: true };
    await wait(2_000);
    expect(onRefresh).toHaveBeenCalledTimes(1);
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    const requests = sent.length;
    await wait(10_000);
    expect(sent.length).toBe(requests);
  });

  it("notices a login that is completed after its window was closed", async () => {
    await render(panel());
    await click(text.start);
    await act(async () =>
      document
        .querySelector('[role="dialog"]')!
        .dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
    );
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    expect(container.querySelector('[role="status"]')?.textContent).toBe(text.waiting);
    status = { status: "done", loggedIn: true };
    await wait(2_000);
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it("takes the address of a browser on another machine and lets a wrong one be corrected", async () => {
    await render(panel());
    await click(text.start);
    completed = { status: 400, body: { error: { message: "Wrong address" } } };
    await typeAddress("http://127.0.0.1:1/oauth/callback?code=x");
    await click(text.complete);
    expect(document.querySelector('[role="alert"]')?.textContent).toBe("Wrong address");
    expect(onRefresh).not.toHaveBeenCalled();

    completed = { status: 200, body: { status: "done", loggedIn: true } };
    await typeAddress("http://127.0.0.1:1/oauth/callback?code=y");
    await click(text.complete);
    expect(sent.at(-1)).toEqual([
      "POST",
      "/api/providers/c1/quota-login",
      { callbackUrl: "http://127.0.0.1:1/oauth/callback?code=y" },
    ]);
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it("shows why a login failed and offers a new one", async () => {
    await render(panel());
    await click(text.start);
    status = { status: "failed", error: "No plan", loggedIn: false };
    await wait(2_000);
    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog.querySelector('[role="alert"]')?.textContent).toBe("No plan");
    expect(dialog.textContent).toContain(text.start);
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it("shows the login in the settings and ends it there", async () => {
    await render(<TokenPlanQuotaLoginSetting />);
    expect(container.textContent).toBe(text.saveFirst);

    status = { status: "none", loggedIn: true };
    await render(<TokenPlanQuotaLoginSetting connectionId="c1" />);
    expect(container.textContent).toContain(text.loggedIn);
    await click(text.end);
    expect(sent.at(-1)?.[0]).toBe("DELETE");
    expect(container.textContent).toContain(text.loggedOut);
    expect(button(text.start)).toBeDefined();
  });

  it("does not take a status that cannot be read for a missing login", async () => {
    failing.add("GET");
    status = { status: "none", loggedIn: true };
    await render(<TokenPlanQuotaLoginSetting connectionId="c1" />);
    expect(container.textContent).toContain(text.unread);
    expect(container.querySelector('[role="alert"]')?.textContent).toBe("Server error");
    expect(button(text.start)).toBeUndefined();
    failing.clear();
    await click(text.retry);
    expect(container.textContent).toContain(text.loggedIn);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  it("says when logging out failed and lets it be tried again", async () => {
    status = { status: "none", loggedIn: true };
    await render(<TokenPlanQuotaLoginSetting connectionId="c1" />);
    failing.add("DELETE");
    await click(text.end);
    expect(container.querySelector('[role="alert"]')?.textContent).toBe("Server error");
    expect(container.textContent).toContain(text.loggedIn);
    failing.clear();
    await click(text.end);
    expect(container.textContent).toContain(text.loggedOut);
  });
});
