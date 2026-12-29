// @vitest-environment jsdom
/**
 * UI unit test for the "Forgot password" page.
 *
 * The page used to tell people to delete a settings.json that no longer exists and to set
 * INITIAL_PASSWORD, which is ignored once a password is saved: they followed every step and stayed
 * locked out. It now only shows commands that change the saved password, and the desktop app shows
 * the data folder its own server uses.
 */
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import en from "../../../src/i18n/messages/en.json";
import { recordLoginFailure } from "../../../src/server/auth/loginGuard";

const auth = en.auth as Record<string, string>;
const translate = (key: string) => {
  if (!(key in auth)) throw new Error(`auth.${key} is missing from en.json`);
  return auth[key];
};
vi.mock("next-intl", () => ({ useTranslations: () => translate }));

const ForgotPasswordPage = (await import("../../../src/app/forgot-password/page")).default;

const NPM_COMMAND = "npx omniroute reset-password";
const DOCKER_COMMAND = "docker exec -it omniroute node bin/reset-password.mjs";
const DATA_DIR = "/home/someone/.omniroute";

const cleanupCallbacks: Array<() => void> = [];
const originalFetch = globalThis.fetch;
const fetchMock = vi.fn();

async function render(getDataDir?: () => Promise<string | null>) {
  if (getDataDir) vi.stubGlobal("electronAPI", { isElectron: true, getDataDir });
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  cleanupCallbacks.push(() => {
    act(() => root.unmount());
    container.remove();
  });
  await act(async () => root.render(<ForgotPasswordPage />));
  await act(async () => {});
  return {
    commands: [...container.querySelectorAll("[data-reset-command]")].map((el) => el.textContent),
    text: container.textContent ?? "",
  };
}

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  fetchMock.mockReset();
  globalThis.fetch = fetchMock as unknown as typeof fetch;
});

afterEach(() => {
  while (cleanupCallbacks.length) cleanupCallbacks.pop()!();
  vi.unstubAllGlobals();
  globalThis.fetch = originalFetch;
});

function expectNoDeadInstructions(text: string) {
  expect(text).not.toMatch(/settings\.json|INITIAL_PASSWORD|server\.env|passwordHash/);
  expect(text).not.toMatch(/must be stopped/i);
}

describe("forgot password page", () => {
  it("shows the npm and Docker commands in a browser", async () => {
    const { commands, text } = await render();

    expect(commands).toEqual([NPM_COMMAND, DOCKER_COMMAND]);
    expect(text).toContain(auth.resetNpmDataDir);
    expectNoDeadInstructions(text);
  });

  it("never asks the server for its data folder, which a signed-out visitor must not see", async () => {
    const { text } = await render();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(text).not.toContain(auth.resetDesktopDataDir);
  });

  // People reach this page after several wrong passwords, so the login may be locked. Without this
  // line the new password is refused and the command looks broken.
  it("says how long the login stays locked after too many wrong passwords", async () => {
    let lockedForSeconds: number | undefined;
    for (let i = 0; i < 5; i++) {
      lockedForSeconds = recordLoginFailure("forgot-page", { enabled: true }).retryAfterSeconds;
    }
    const { text } = await render();

    expect(lockedForSeconds).toBeGreaterThan(0);
    expect(text).toContain("Too many failed attempts");
    expect(text).toContain(`wait ${lockedForSeconds! / 60} minutes or restart OmniRoute`);
  });

  it("shows the desktop app its own data folder and no Docker command", async () => {
    const { commands, text } = await render(async () => DATA_DIR);

    expect(commands).toEqual([NPM_COMMAND]);
    expect(text).toContain(auth.resetDesktopDataDir);
    expect(text).toContain(DATA_DIR);
    expectNoDeadInstructions(text);
  });

  it("treats a desktop app connected to a remote server like a browser", async () => {
    const { commands, text } = await render(async () => null);

    expect(commands).toEqual([NPM_COMMAND, DOCKER_COMMAND]);
    expect(text).not.toContain(auth.resetDesktopDataDir);
  });
});
