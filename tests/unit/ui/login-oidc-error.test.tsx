// @vitest-environment jsdom
/** The login page explains a rejected OIDC sign-in (#23885), with or without the password form. */
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import en from "../../../src/i18n/messages/en.json";

const messages = en.auth as Record<string, string>;
const translate = (key: string) => messages[key];
vi.mock("next-intl", () => ({ useTranslations: () => translate }));
const router = { push: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

const LoginPage = (await import("../../../src/app/login/page")).default;

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let unmount = () => {};

async function render(search: string, settings: Record<string, boolean>) {
  window.history.replaceState(null, "", `/login${search}`);
  globalThis.fetch = vi.fn(async () => ({
    ok: true,
    json: async () => ({
      requireLogin: true,
      hasPassword: true,
      setupComplete: true,
      oidcEnabled: true,
      oidcDisablePasswordLogin: false,
      ...settings,
    }),
  })) as unknown as typeof fetch;
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  unmount = () => {
    act(() => root.unmount());
    container.remove();
  };
  await act(async () => root.render(<LoginPage />));
  return container;
}

afterEach(() => {
  unmount();
  window.history.replaceState(null, "", "/");
});

describe.each([
  ["password form", false],
  ["OIDC only", true],
])("LoginPage OIDC error, %s", (_mode, oidcOnly) => {
  it("shows the message for the code", async () => {
    const container = await render("?oidc_error=role_not_allowed", {
      oidcDisablePasswordLogin: oidcOnly,
    });
    expect(container.querySelector('input[type="password"]') === null).toBe(oidcOnly);
    expect(container.querySelector('[role="alert"]')?.textContent).toContain(
      "Your account does not have access"
    );
  });

  it("never prints an unknown code", async () => {
    const container = await render("?oidc_error=raw_value_from_url", {
      oidcDisablePasswordLogin: oidcOnly,
    });
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      messages.errorOccurredRetry
    );
    expect(container.textContent).not.toContain("raw_value_from_url");
  });

  it("shows no alert without the parameter", async () => {
    const container = await render("", { oidcDisablePasswordLogin: oidcOnly });
    expect(container.textContent).toContain(messages.continueWithOidc);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });
});

it.each([true, false])(
  "shows the message without a local password, setupComplete=%s",
  async (setupComplete) => {
    const container = await render("?oidc_error=role_not_allowed", {
      hasPassword: false,
      setupComplete,
    });
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(messages.oidcAccessDenied);
  }
);
