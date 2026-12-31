import { act, renderHook, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  fetchProviderContextOverrides,
  useProviderContextOverrides,
} from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderContextOverrides";

const notifyError = vi.hoisted(() => vi.fn());
vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => ({ error: notifyError }),
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  notifyError.mockClear();
});

it("keeps numeric overrides and ignores invalid rows", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(
      Response.json({
        modelContextOverrides: [
          null,
          3,
          {},
          { modelId: "a", contextWindowOverride: 0 },
          { modelId: "b", contextWindowOverride: "12" },
          { modelId: 3, contextWindowOverride: 6 },
        ],
      })
    )
  );
  expect(await fetchProviderContextOverrides("example")).toEqual({ a: 0 });
});
it.each([new Error("offline"), "offline"])("handles rejected saves for %s", async (reason) => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(reason));
  const { result } = renderHook(() =>
    useProviderContextOverrides("example", () => "fallback", { enabled: false })
  );
  await act(async () => {
    await result.current.saveContextWindowOverride("a", 12);
  });
  expect(notifyError).toHaveBeenCalledWith(
    reason instanceof Error ? "offline" : "Failed to save model endpoint settings"
  );
  expect(result.current.savingContextModelId).toBeNull();
});
