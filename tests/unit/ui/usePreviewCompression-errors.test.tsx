import { afterEach, expect, it, vi } from "vitest";

import { runPreviewBatch } from "@/hooks/usePreviewCompression";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("keeps lane failures distinct from the combined preview failure", async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockRejectedValueOnce({ message: "not an Error" })
    .mockRejectedValueOnce(new Error("second engine unavailable"))
    .mockRejectedValueOnce(null);
  vi.stubGlobal("fetch", request);

  const result = await runPreviewBatch({
    messages: [],
    laneEngines: ["first", "second"],
    activeEngines: ["first", "second"],
  });

  expect(result.lanes).toEqual([
    { engine: "first", run: null, error: "error" },
    { engine: "second", run: null, error: "second engine unavailable" },
  ]);
  expect(result.combined).toBeNull();
  expect(result.combinedError).toBe("error");
});

it("keeps the combined error message when no individual engines run", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>().mockRejectedValue(new Error("pipeline unavailable"))
  );
  const result = await runPreviewBatch({ messages: [], laneEngines: [], activeEngines: ["first"] });
  expect(result.lanes).toEqual([]);
  expect(result.combinedError).toBe("pipeline unavailable");
});
