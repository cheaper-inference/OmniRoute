// @vitest-environment jsdom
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

const provider = "anthropic-compatible-mid-system-test";
const label = "Keep mid-conversation system messages in place";
let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function renderModal(providerSpecificData: Record<string, unknown>) {
  const onSave =
    vi.fn<(updates: { providerSpecificData?: Record<string, unknown> }) => Promise<void>>();
  act(() => {
    root.render(
      <EditConnectionModal
        isOpen
        providerId={provider}
        connection={{
          id: "relay",
          name: "Compatible relay",
          provider,
          authType: "apikey",
          providerSpecificData: {
            baseUrl: "https://relay.example.test/v1",
            ...providerSpecificData,
          },
        }}
        onSave={onSave}
        onClose={vi.fn()}
      />
    );
  });
  return onSave;
}

function toggle() {
  return document.body.querySelector<HTMLElement>(`[role="switch"][aria-label="${label}"]`)!;
}

async function save() {
  const button = Array.from(document.body.querySelectorAll("button")).find(
    (element) => element.textContent === "save"
  );
  expect(button).toBeDefined();
  await act(async () => button!.click());
}

describe("EditConnectionModal — mid-conversation system mode", () => {
  it("shows effective demote as off and clears its override when switched on", async () => {
    const onSave = renderModal({
      midConversationSystemMode: "demote",
      keepMidConversationSystem: true,
    });
    expect(toggle().getAttribute("aria-checked")).toBe("false");
    await act(async () => toggle().click());
    await save();
    expect(onSave.mock.lastCall?.[0].providerSpecificData).toMatchObject({
      midConversationSystemMode: null,
      keepMidConversationSystem: true,
    });
  });

  it("shows effective keep as on and persists an explicit false when switched off", async () => {
    const onSave = renderModal({
      midConversationSystemMode: "keep",
      keepMidConversationSystem: false,
    });
    expect(toggle().getAttribute("aria-checked")).toBe("true");
    await act(async () => toggle().click());
    await save();
    expect(onSave.mock.lastCall?.[0].providerSpecificData).toMatchObject({
      midConversationSystemMode: null,
      keepMidConversationSystem: false,
    });
  });

  it("retains the configured override and legacy setting on an unrelated save", async () => {
    const onSave = renderModal({
      midConversationSystemMode: "demote",
      keepMidConversationSystem: true,
    });
    await save();
    expect(onSave.mock.lastCall?.[0].providerSpecificData).toMatchObject({
      midConversationSystemMode: "demote",
      keepMidConversationSystem: true,
    });
  });
});
