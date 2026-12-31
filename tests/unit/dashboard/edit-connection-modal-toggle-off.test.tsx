// @vitest-environment jsdom
//
// Settings of a connection that were on and are switched off in the edit dialog must stay off.
// The PUT route merges { ...stored, ...incoming } and JSON drops `undefined`, so a key sent as
// `undefined` keeps the stored `true`.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => ({ notify: vi.fn() }),
}));

vi.mock("@/store/emailPrivacyStore", () => ({
  default: () => ({ hidden: false, toggle: vi.fn() }),
}));

const { default: EditConnectionModal } =
  await import("../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal.tsx");

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({}))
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

/** Opens the dialog, switches `key` off if it is on, saves, and returns what the route stores. */
async function saveSwitchedOff(stored: Record<string, unknown>, key: string, label: string) {
  const onSave =
    vi.fn<(updates: { providerSpecificData?: Record<string, unknown> }) => Promise<void>>();
  const provider = "anthropic-compatible-toggle-off";
  act(() => {
    root.render(
      <EditConnectionModal
        isOpen
        providerId={provider}
        connection={{
          id: "relay",
          name: "Relay",
          provider,
          authType: "apikey",
          providerSpecificData: stored,
        }}
        onSave={onSave}
        onClose={vi.fn()}
      />
    );
  });
  const advanced = Array.from(document.body.querySelectorAll("button")).find((element) =>
    element.textContent?.includes("advancedSettings")
  );
  await act(async () => advanced!.click());
  const control = () =>
    document.body.querySelector<HTMLElement>(`[role="switch"][aria-label="${label}"]`);
  expect(control()?.getAttribute("aria-checked")).toBe(String(stored[key] === true));
  if (stored[key] === true) await act(async () => control()!.click());
  const button = Array.from(document.body.querySelectorAll("button")).find(
    (element) => element.textContent === "save"
  );
  await act(async () => button!.click());
  const sent = JSON.parse(JSON.stringify(onSave.mock.lastCall![0].providerSpecificData));
  return { ...stored, ...sent };
}

describe("EditConnectionModal: a setting that was on can be switched off", () => {
  it.each([
    ["disableCooling", "disableCoolingLabel"],
    ["requireUserLastMessage", "Require conversation to end with a user message"],
    ["passthroughModels", "perModelQuotaLabel"],
  ])("%s", async (key, label) => {
    const stored = { baseUrl: "https://relay.example.test/v1", [key]: true };
    expect((await saveSwitchedOff(stored, key, label))[key]).toBe(false);
  });

  // An explicit `false` overrides the provider's own per-model default, so it is only written
  // when the user really switches the setting off.
  it("does not write passthroughModels when it was never set", async () => {
    const stored = { baseUrl: "https://relay.example.test/v1" };
    const saved = await saveSwitchedOff(stored, "passthroughModels", "perModelQuotaLabel");
    expect(saved).not.toHaveProperty("passthroughModels");
  });
});
