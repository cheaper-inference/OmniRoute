// @vitest-environment jsdom
/**
 * Profile passkey card. Renders the mode and the empty list. Does not start a
 * WebAuthn ceremony. The profile page wiring is pinned by a source read.
 */
import React from "react";
import { act } from "react";
import fs from "node:fs";
import path from "node:path";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const translate = (key: string) => key;
vi.mock("next-intl", () => ({
  useTranslations: () => translate,
}));

const PasskeysCard = (
  await import("../../../src/app/(dashboard)/dashboard/profile/components/PasskeysCard")
).default;

const cleanupCallbacks: Array<() => void> = [];

afterEach(() => {
  while (cleanupCallbacks.length) cleanupCallbacks.pop()!();
  vi.restoreAllMocks();
});

describe("PasskeysCard", () => {
  it("shows the title, the off mode, and the empty list", async () => {
    globalThis.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        mode: "off",
        effectiveMode: "off",
        reason: null,
        max: 20,
        passkeys: [],
      }),
    })) as unknown as typeof fetch;

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    cleanupCallbacks.push(() => {
      act(() => root.unmount());
      container.remove();
    });
    await act(async () => {
      root.render(<PasskeysCard />);
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(container.textContent).toContain("passkeysTitle");
    expect(container.textContent).toContain("passkeyEmpty");
    expect(container.textContent).toContain("passkeyAdd");
    expect(container.querySelector("select")).toBeTruthy();
    expect(container.textContent).not.toContain("publicKey");
  });

  it("is mounted on the profile page", () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), "src/app/(dashboard)/dashboard/profile/page.tsx"),
      "utf8"
    );
    expect(source).toContain("<PasskeysCard");
  });
});
