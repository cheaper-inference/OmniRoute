import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useNewsFeed } from "@/shared/hooks/useNewsFeed";
import { NEWS_JSON_URL } from "@/shared/utils/releaseNotes";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("still loads the legacy feed when the settings response cannot be parsed", async () => {
  const payload = { active: true, title: "News", message: "Ready" };
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response("not JSON"))
    .mockResolvedValueOnce(Response.json(payload));
  vi.stubGlobal("fetch", fetchMock);

  const { result } = renderHook(useNewsFeed);
  expect(result.current.status).toBe("loading");
  await waitFor(() => expect(result.current.status).toBe("ready"));
  expect(result.current.severityEnabled).toBe(false);
  expect(result.current.payload).toEqual(payload);
  expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
    "/api/settings/feature-flags",
    NEWS_JSON_URL,
  ]);
});

it("reports an unavailable feed after an unsuccessful settings response", async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockRejectedValueOnce(new Error("offline"));
  vi.stubGlobal("fetch", fetchMock);

  const { result } = renderHook(useNewsFeed);
  await waitFor(() => expect(result.current.status).toBe("error"));
  expect(result.current).toMatchObject({ payload: null, severityEnabled: false });
  expect(fetchMock.mock.calls[1][0]).toBe(NEWS_JSON_URL);
});

it("propagates unmount to the pending settings read and any subsequent feed fetch", async () => {
  let finish!: (response: Response) => void;
  const settings = new Promise<Response>((resolve) => {
    finish = resolve;
  });
  const feedSignals: (boolean | undefined)[] = [];
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockReturnValueOnce(settings)
    .mockImplementation(async (_url, init) => {
      feedSignals.push(init?.signal?.aborted);
      throw new DOMException("Aborted", "AbortError");
    });
  vi.stubGlobal("fetch", fetchMock);
  const { unmount } = renderHook(useNewsFeed);
  const signal = fetchMock.mock.calls[0][1]?.signal;
  expect(signal?.aborted).toBe(false);
  unmount();
  expect(signal?.aborted).toBe(true);
  await act(async () => {
    finish(Response.json({ flags: [] }));
  });
  expect(feedSignals).not.toContain(false);
  expect(feedSignals).not.toContain(undefined);
});
