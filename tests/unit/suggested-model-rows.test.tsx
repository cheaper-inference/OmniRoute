// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/v1/providers/suggested-models/route";

vi.mock("@/shared/utils/apiAuth", () => ({ isAuthenticated: async () => true }));
const request = () =>
  GET(new Request("http://localhost/api/v1/providers/suggested-models?limit=2"));
afterEach(() => {
  vi.unstubAllGlobals();
});

it("filters invalid ids before ranking and returns only numeric counts", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        Response.json([
          null,
          42,
          {},
          { id: 123, downloads: 100 },
          { id: " ", downloads: 200 },
          { id: "low", downloads: 1 },
          { id: "medium", downloads: 5, likes: false },
          { id: "high", downloads: "9", likes: 2 },
        ])
      )
  );
  const response = await request();
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    data: [
      { id: "high", downloads: 0, likes: 2 },
      { id: "medium", downloads: 5, likes: 0 },
    ],
  });
});

it("returns an empty list for a non-array response", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ models: [] }))
  );
  expect(await (await request()).json()).toMatchObject({ data: [] });
});

it.each([new Error("offline"), "offline"])(
  "handles rejected catalog requests for %s",
  async (reason) => {
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValueOnce(reason));
    const response = await request();
    expect(response.status).toBe(502);
    expect(await response.json()).toMatchObject({ error: { message: "offline" } });
  }
);
