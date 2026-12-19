// @vitest-environment jsdom
//
// Regression guard: EditConnectionModal only exposed the "OpenAI Responses
// store" toggle (providerSpecificData.openaiStoreEnabled) for provider ===
// "codex" connections, even though:
//  - `isResponsesConnection` (component-local) already generically covers
//    provider === "openai" and openai-compatible-responses-* connections,
//    exactly like the sibling `preserveEncryptedReasoning` toggle already
//    correctly uses it.
//  - `isOpenAIResponsesStoreEnabled()` / `applyResponsesPreviousResponseIdPolicy()`
//    (open-sse/utils/responsesStatePolicy.ts) are provider-agnostic and
//    already read this same flag off ANY connection's providerSpecificData.
//
// Net effect of the bug: an operator with a plain `provider: "openai"`
// connection (or any openai-compatible-responses-* connection) had no way,
// anywhere in the dashboard, to opt that connection into OpenAI Responses
// `store`/`previous_response_id` continuation — the backend policy was ready,
// the UI simply never rendered the control for anything but Codex.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// The shared Modal is a kit Dialog (Radix) since KEA-7886: its content is portaled to
// document.body, so queries start there (the container is a child of body).

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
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
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.clearAllMocks();
});

function renderModal(connection: Record<string, unknown>) {
  const onSave = vi.fn().mockResolvedValue(undefined);
  act(() => {
    root.render(
      <EditConnectionModal
        isOpen={true}
        connection={connection}
        providerId={connection.provider as string}
        onSave={onSave}
        onClose={vi.fn()}
      />
    );
  });
  return onSave;
}

async function clickSave() {
  const button = Array.from(document.body.querySelectorAll("button")).find(
    (el) => el.textContent === "save"
  );
  expect(button).not.toBeNull();
  await act(async () => {
    button!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await Promise.resolve();
  });
}

function findStoreToggleLabel(): Element | null {
  return (
    Array.from(document.body.querySelectorAll("span")).find(
      (el) => el.textContent === "openaiResponsesStoreLabel"
    ) ?? null
  );
}

function findStoreToggleSwitch(): Element | null {
  const label = findStoreToggleLabel();
  return label?.closest("div")?.parentElement?.querySelector('[role="switch"]') ?? null;
}

describe("EditConnectionModal — OpenAI Responses store toggle provider gating", () => {
  it("hides the store toggle for a Codex OAuth connection", () => {
    renderModal({
      id: "conn-codex-1",
      provider: "codex",
      authType: "oauth",
      name: "Codex account",
      providerSpecificData: {},
    });
    expect(findStoreToggleLabel()).toBeNull();
  });

  it("hides the store toggle and clears a stale opt-in for a Codex access-token connection", async () => {
    const onSave = renderModal({
      id: "conn-codex-pat",
      provider: "codex",
      authType: "access_token",
      name: "Codex personal access token",
      providerSpecificData: { openaiStoreEnabled: true },
    });
    expect(findStoreToggleLabel()).toBeNull();

    await clickSave();

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        providerSpecificData: expect.objectContaining({ openaiStoreEnabled: false }),
      })
    );
  });

  it("renders the store toggle for a Codex API-key connection", () => {
    renderModal({
      id: "conn-codex-2",
      provider: "codex",
      authType: "apikey",
      name: "Codex key",
      providerSpecificData: {},
    });
    expect(findStoreToggleLabel()).not.toBeNull();
  });

  it("renders the store toggle for a plain openai connection", () => {
    renderModal({
      id: "conn-openai-1",
      provider: "openai",
      authType: "apikey",
      name: "OpenAI key",
      providerSpecificData: {},
    });
    expect(findStoreToggleLabel()).not.toBeNull();
  });

  it("preserves a previously-enabled openaiStoreEnabled flag in form state for a plain openai connection", () => {
    renderModal({
      id: "conn-openai-2",
      provider: "openai",
      authType: "apikey",
      name: "OpenAI key",
      providerSpecificData: { openaiStoreEnabled: true },
    });
    expect(findStoreToggleLabel()).not.toBeNull();
    // The Toggle's checked state should reflect the persisted flag — if the
    // control isn't wired to formData at all for this provider, this would
    // be the unchecked default instead.
    const toggleSwitch = findStoreToggleSwitch();
    expect(toggleSwitch?.getAttribute("aria-checked")).toBe("true");
  });

  it("clears a stale openaiStoreEnabled flag when saving a Codex OAuth connection", async () => {
    const onSave = renderModal({
      id: "conn-codex-oauth-stale",
      provider: "codex",
      authType: "oauth",
      name: "Codex account",
      providerSpecificData: { openaiStoreEnabled: true },
    });

    await clickSave();

    expect(onSave).toHaveBeenCalledTimes(1);
    const updates = onSave.mock.calls[0][0] as {
      providerSpecificData?: { openaiStoreEnabled?: boolean };
    };
    expect(updates.providerSpecificData?.openaiStoreEnabled).toBe(false);
  });

  it("persists the Codex store opt-in for an API-key connection", async () => {
    const onSave = renderModal({
      id: "conn-codex-api-key",
      provider: "codex",
      authType: "apikey",
      name: "Codex key",
      providerSpecificData: { openaiStoreEnabled: false },
    });

    const toggleSwitch = findStoreToggleSwitch();
    expect(toggleSwitch).not.toBeNull();
    await act(async () => {
      toggleSwitch!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    await clickSave();

    expect(onSave).toHaveBeenCalledTimes(1);
    const updates = onSave.mock.calls[0][0] as {
      providerSpecificData?: { openaiStoreEnabled?: boolean };
    };
    expect(updates.providerSpecificData?.openaiStoreEnabled).toBe(true);
  });

  it("persists the generic store opt-in for a plain openai connection", async () => {
    const onSave = renderModal({
      id: "conn-openai-store-save",
      provider: "openai",
      authType: "apikey",
      name: "OpenAI key",
      providerSpecificData: { openaiStoreEnabled: false },
    });

    const toggleSwitch = findStoreToggleSwitch();
    expect(toggleSwitch).not.toBeNull();
    await act(async () => {
      toggleSwitch!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    await clickSave();

    expect(onSave).toHaveBeenCalledTimes(1);
    const updates = onSave.mock.calls[0][0] as {
      providerSpecificData?: { openaiStoreEnabled?: boolean };
    };
    expect(updates.providerSpecificData?.openaiStoreEnabled).toBe(true);
  });
});
