import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useMediaExample } from "@/app/(dashboard)/dashboard/media-providers/components/useMediaExample";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/app/(dashboard)/dashboard/providers/hooks/useApiKey", () => ({
  useApiKey: () => ({ apiKey: "masked", keys: [{ id: "selected", key: "masked" }] }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const renderExample = () =>
  renderHook(() => useMediaExample("/example", "provider", () => ({ query: "hello" })));

it("posts the displayed body using the selected key id and resets the result after an error", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ items: [] }))
    .mockResolvedValueOnce(Response.json({ error: { message: "failed" } }));
  vi.stubGlobal("fetch", request);
  const { result } = renderExample();
  expect(result.current.curlSnippet).toContain("hello");
  expect(result.current.curlSnippet).not.toContain("masked");
  await act(result.current.handleRun);
  expect(request).toHaveBeenCalledWith("/example", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "x-connection-id": "provider",
      "x-omniroute-playground-key-id": "selected",
    },
    body: JSON.stringify({ query: "hello" }),
  });
  expect(result.current.result?.data).toEqual({ items: [] });
  await act(result.current.handleRun);
  expect(result.current.result).toBeUndefined();
  expect(result.current.error).toBe("failed");
  expect(result.current.running).toBe(false);
});

it("clears loading on HTTP and network failures", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({}, { status: 503 }))
    .mockRejectedValueOnce(new Error("offline"));
  vi.stubGlobal("fetch", request);
  const { result } = renderExample();
  for (const message of ["HTTP 503", "offline"]) {
    await act(result.current.handleRun);
    expect(result.current.error).toBe(message);
    expect(result.current.running).toBe(false);
  }
});
