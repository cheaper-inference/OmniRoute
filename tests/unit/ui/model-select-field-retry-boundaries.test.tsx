import { afterEach, expect, it, vi } from "vitest";

import { fetchModelSelection } from "../../../src/shared/utils/fetchModelSelection";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each([
  { hint: null, delay: 1000 },
  { hint: "30", delay: 30000 },
])(
  "retries a bodyless catalog 503 after $delay ms with Retry-After $hint",
  async ({ hint, delay }) => {
    vi.useFakeTimers();
    const unavailable = new Response(null, {
      status: 503,
      headers: hint === null ? undefined : { "Retry-After": hint },
    });
    const recovered = Response.json({ models: [] });
    const request = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(unavailable)
      .mockResolvedValueOnce(recovered);
    vi.stubGlobal("fetch", request);
    const { signal } = new AbortController();
    const result = fetchModelSelection("catalog", signal);
    await vi.advanceTimersByTimeAsync(delay - 1);
    expect(request).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(request).toHaveBeenCalledTimes(2);
    expect(request).toHaveBeenLastCalledWith("/api/models/catalog", { signal });
    await expect(result).resolves.toBe(recovered);
  }
);

it("leaves a 31-second cooldown response readable without scheduling a retry", async () => {
  vi.useFakeTimers();
  const unavailable = new Response("busy", { status: 503, headers: { "Retry-After": "31" } });
  const request = vi.fn<typeof fetch>().mockResolvedValue(unavailable);
  vi.stubGlobal("fetch", request);
  const result = await fetchModelSelection("catalog", new AbortController().signal);
  expect(result).toBe(unavailable);
  await expect(result.text()).resolves.toBe("busy");
  expect(vi.getTimerCount()).toBe(0);
  expect(request).toHaveBeenCalledTimes(1);
});
