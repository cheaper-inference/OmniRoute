// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import IntelligentComboPanel from "@/app/(dashboard)/dashboard/combos/IntelligentComboPanel";

const notify = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => notify }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

function mount(candidatePool: string[] = []) {
  const combo = {
    id: "demo",
    name: "Demo",
    config: { candidatePool, explorationRate: 0.2, modePack: "ship-fast" },
  };
  const onComboUpdated = vi.fn();
  const t = Object.assign(
    (key: string, values?: Record<string, string | number | Date>) => {
      if (key === "modePackUpdated") return `Switched to ${values?.pack}`;
      return values?.count === undefined ? key : `${key}: ${values.count}`;
    },
    { has: (key: string) => key === "modePackUpdated" }
  );
  render(
    <IntelligentComboPanel
      combo={combo}
      allCombos={[combo]}
      activeProviders={[
        { providerId: "first", displayName: "  First provider  " },
        { provider: " first " },
        { provider: "second" },
        { providerId: " " },
      ]}
      t={t}
      onComboUpdated={onComboUpdated}
    />
  );
  return { combo, onComboUpdated };
}

it("deduplicates trimmed provider IDs across both connection shapes without a pool", () => {
  mount();
  expect(screen.getByText("providersInScope: 2")).toBeTruthy();
  expect(screen.getByText("Intelligent Routing Dashboard")).toBeTruthy();
});

it("uses the configured pool and preserves its settings when changing mode", async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValue(Response.json({ id: "demo", name: "Updated" }));
  vi.stubGlobal("fetch", fetchMock);
  const { combo, onComboUpdated } = mount(["first"]);
  expect(screen.getByText("providersInScope: 1")).toBeTruthy();
  expect(screen.getByText("First provider")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /Ship Fast/ }));
  expect(fetchMock).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: /Cost Saver/ }));
  await waitFor(() => expect(notify.success).toHaveBeenCalledWith("Switched to cost-saver"));
  expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/api/combos/demo", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ config: { ...combo.config, modePack: "cost-saver" } }),
  });
  expect(onComboUpdated).toHaveBeenCalledWith({ id: "demo", name: "Updated" });
});

it.each([
  [{ message: "offline" }, "offline"],
  [null, "Failed to update mode pack."],
] as const)(
  "reports a rejected save without changing the selection for %j",
  async (reason, message) => {
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValue(reason));
    const { onComboUpdated } = mount();
    fireEvent.click(screen.getByRole("button", { name: /Cost Saver/ }));
    await waitFor(() => expect(notify.error).toHaveBeenCalledWith(message));
    expect(onComboUpdated).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /Ship Fast/ }).getAttribute("aria-pressed")).toBe(
      "true"
    );
  }
);
