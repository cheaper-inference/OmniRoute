// @vitest-environment jsdom
/**
 * Login page passkey button. Missing flags keep the password form. An explicit
 * passkeyAvailable shows the button. passwordLoginAllowed false hides the form.
 */
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const translate = (key: string) => key;
vi.mock("next-intl", () => ({
  useTranslations: () => translate,
}));
const router = { push: vi.fn(), replace: vi.fn(), refresh: vi.fn() };
vi.mock("next/navigation", () => ({
  useRouter: () => router,
}));
vi.mock("@simplewebauthn/browser", () => ({
  startAuthentication: vi.fn(async () => ({
    id: "abc",
    rawId: "abc",
    type: "public-key",
    response: { clientDataJSON: "e30", authenticatorData: "e30", signature: "c2ln" },
    clientExtensionResults: {},
  })),
  startRegistration: vi.fn(),
}));

const LoginPage = (await import("../../../src/app/login/page")).default;

type Reply = { ok: boolean; status?: number; body: unknown };
const cleanupCallbacks: Array<() => void> = [];

function mockFetch(routes: Record<string, Reply>) {
  const calls: Array<{ url: string; body: unknown }> = [];
  globalThis.fetch = vi.fn(async (url: string, init?: RequestInit) => {
    calls.push({ url, body: init?.body ? JSON.parse(String(init.body)) : undefined });
    const reply = routes[url] ?? { ok: false, body: {} };
    return {
      ok: reply.ok,
      status: reply.status ?? (reply.ok ? 200 : 400),
      headers: { get: () => null },
      json: async () => reply.body,
    } as Response;
  }) as unknown as typeof fetch;
  return calls;
}

const BASE = {
  requireLogin: true,
  authenticated: false,
  hasPassword: true,
  setupComplete: true,
  oidcEnabled: false,
  oidcDisablePasswordLogin: false,
};

async function render() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  cleanupCallbacks.push(() => {
    act(() => root.unmount());
    container.remove();
  });
  await act(async () => {
    root.render(<LoginPage />);
  });
  await act(async () => {});
  return container;
}

function button(container: HTMLElement, label: string): HTMLButtonElement | undefined {
  return [...container.querySelectorAll("button")].find(
    (item) => item.textContent?.trim() === label
  ) as HTMLButtonElement | undefined;
}

beforeEach(() => {
  sessionStorage.clear();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  while (cleanupCallbacks.length) cleanupCallbacks.pop()!();
  vi.restoreAllMocks();
});

describe("LoginPage passkey button", () => {
  it("keeps the password form when the passkey flags are omitted", async () => {
    mockFetch({ "/api/settings/require-login": { ok: true, body: BASE } });
    const container = await render();
    expect(container.querySelector('input[type="password"]')).toBeTruthy();
    expect(container.textContent).not.toContain("signInWithPasskey");
  });

  it("shows passkey sign-in when the server says it is available", async () => {
    mockFetch({
      "/api/settings/require-login": {
        ok: true,
        body: { ...BASE, passkeyAvailable: true, passwordLoginAllowed: true },
      },
    });
    const container = await render();
    expect(container.querySelector('input[type="password"]')).toBeTruthy();
    if (window.isSecureContext) {
      expect(container.textContent).toContain("signInWithPasskey");
    } else {
      expect(container.textContent).toContain("passkeyNeedsHttps");
    }
  });

  it("hides the password form when remote password login is refused", async () => {
    mockFetch({
      "/api/settings/require-login": {
        ok: true,
        body: { ...BASE, passkeyAvailable: true, passwordLoginAllowed: false },
      },
    });
    const container = await render();
    expect(container.querySelector('input[type="password"]')).toBeNull();
    expect(container.textContent).toContain("passwordLoginDisabledRemote");
    if (window.isSecureContext) {
      expect(container.textContent).toContain("signInWithPasskey");
      expect(container.textContent).toContain("passkeyOnlyHint");
    }
  });

  it("sends the assertion and completes sign-in", async () => {
    if (!window.isSecureContext) return;
    const calls = mockFetch({
      "/api/settings/require-login": {
        ok: true,
        body: { ...BASE, passkeyAvailable: true, passwordLoginAllowed: true },
      },
      "/api/auth/passkey/login/options": {
        ok: true,
        body: { challenge: "chal", rpId: "localhost", allowCredentials: [] },
      },
      "/api/auth/passkey/login/verify": { ok: true, body: { success: true } },
    });
    const container = await render();
    const passkeyButton = button(container, "signInWithPasskey");
    expect(passkeyButton).toBeTruthy();
    await act(async () => {
      passkeyButton!.click();
    });
    await act(async () => {});
    expect(calls.map((call) => call.url)).toContain("/api/auth/passkey/login/verify");
    expect(sessionStorage.getItem("omniroute_login_time")).toBeTruthy();
  });
});
