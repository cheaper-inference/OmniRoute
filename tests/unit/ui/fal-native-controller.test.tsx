import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useFalNativeController } from "@/app/(dashboard)/dashboard/providers/[id]/components/useFalNativeController";

vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) => namespace + "." + key,
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("ignores a late failure after the user selects another job", async () => {
  const pending = Promise.withResolvers<Response>();
  const request = vi.fn<typeof fetch>().mockReturnValueOnce(pending.promise);
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(() => useFalNativeController("connection"));
  act(() => result.current.setJobId("first"));
  const current = result.current;
  await act(async () => {
    const work = current.action(() => current.retrieve());
    current.setJobId("second");
    pending.reject(new Error("first failed"));
    await work;
  });
  expect(request).toHaveBeenCalledWith("/api/v1/fal/jobs/first?result=true", { method: "GET" });
  expect(result.current.currentJobId).toBe("second");
  expect(result.current.visibleError).toBe("");
  expect(result.current.busy).toBe(false);
});

it("releases the action lock after a non-Error failure on the selected job", async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockRejectedValueOnce("offline")
    .mockResolvedValueOnce(Response.json({ status: "READY" }));
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(() => useFalNativeController("connection"));
  act(() => result.current.setJobId("current"));
  const retrieve = () => result.current.action(() => result.current.retrieve());
  await act(retrieve);
  expect(result.current.visibleError).toBe("common.error");
  await act(retrieve);
  expect(result.current.visibleError).toBe("");
  expect(result.current.result).toEqual({ status: "READY" });
});

it.each([
  ["busy", "busy"],
  [42, "HTTP 503"],
])("handles response message %s", async (message, expected) => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>().mockResolvedValue(Response.json({ error: { message } }, { status: 503 }))
  );
  const { result } = renderHook(() => useFalNativeController("connection"));
  await act(() => result.current.action(() => result.current.search()));
  expect(result.current.visibleError).toBe(expected);
});
