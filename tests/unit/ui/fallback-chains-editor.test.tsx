// @vitest-environment jsdom
import { cleanup, render, screen, fireEvent, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import FallbackChainsEditor from "@/app/(dashboard)/dashboard/settings/components/FallbackChainsEditor";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/hooks/useConfirmDialog", () => ({
  useConfirmDialog: () => ({ requestConfirm: async () => true, confirmDialog: null }),
}));
vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => ({ success: vi.fn(), error: vi.fn() }),
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const models = { "model-a": [{ provider: "first" }, { provider: "second" }] };
it.each([models, { chains: models }])("displays providers in response order", async (payload) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(payload)));
  render(<FallbackChainsEditor />);
  expect(await screen.findByText("model-a")).toBeTruthy();
  expect(screen.getByText("1. first")).toBeTruthy();
  expect(screen.getByText("2. second")).toBeTruthy();
});
it("keeps the previous models when the reload after deletion fails", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json(models))
    .mockResolvedValueOnce(Response.json({ success: true }))
    .mockResolvedValueOnce(Response.json(null));
  vi.stubGlobal("fetch", request);
  render(<FallbackChainsEditor />);
  fireEvent.click(await screen.findByLabelText("deleteChain model-a"));
  await waitFor(() => expect(request).toHaveBeenCalledTimes(3));
  expect(request).toHaveBeenNthCalledWith(
    2,
    "/api/fallback/chains",
    expect.objectContaining({ method: "DELETE", body: JSON.stringify({ model: "model-a" }) })
  );
  expect(screen.getByText("model-a")).toBeTruthy();
});
