// @vitest-environment node
import { NextRequest } from "next/server";
import { beforeEach, expect, it, vi } from "vitest";

import { DELETE, GET, POST } from "@/app/api/settings/notion/route";
import { clearNotionToken, getNotionConfig, setNotionToken } from "@/lib/db/notion";

const search = vi.hoisted(() => vi.fn<() => Promise<unknown>>());
vi.mock("@/shared/utils/apiAuth", () => ({ isAuthenticated: async () => true }));
vi.mock("@/lib/db/notion", () => ({
  getNotionConfig: vi.fn(),
  setNotionToken: vi.fn(),
  clearNotionToken: vi.fn(),
}));
vi.mock("@/lib/notion/api", () => ({
  createNotionClient: () => ({ searchPagesAndDatabases: search }),
}));

const url = "http://localhost/api/settings/notion";
function submit() {
  return POST(new NextRequest(url, { method: "POST", body: JSON.stringify({ token: "fixture" }) }));
}

beforeEach(() => {
  vi.clearAllMocks();
});

it("leaves the saved setting in place when Notion returns an error object", async () => {
  vi.mocked(getNotionConfig).mockReturnValueOnce({ connected: true, token: "saved" });
  search.mockResolvedValueOnce({ object: "error", message: "internal detail" });
  const response = await submit();
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({
    connected: true,
    error: "Token validation failed: invalid token",
  });
  expect(setNotionToken).not.toHaveBeenCalled();
  expect(clearNotionToken).not.toHaveBeenCalled();
});

it("saves the setting when Notion returns a list", async () => {
  search.mockResolvedValueOnce({ object: "list", results: [] });
  const response = await submit();
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({ connected: true });
  expect(setNotionToken).toHaveBeenCalledExactlyOnceWith("fixture");
  expect(clearNotionToken).not.toHaveBeenCalled();
});

it("leaves the saved setting in place on a string rejection", async () => {
  vi.mocked(getNotionConfig).mockReturnValueOnce({ connected: true, token: "saved" });
  search.mockRejectedValueOnce("Service unavailable");
  const response = await submit();
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ connected: true, error: "Service unavailable" });
  expect(setNotionToken).not.toHaveBeenCalled();
  expect(clearNotionToken).not.toHaveBeenCalled();
});

it("sanitizes failures reading and clearing settings", async () => {
  function fail(): never {
    throw new Error("Storage failed at /home/example/private/store.ts:10:2");
  }
  vi.mocked(getNotionConfig).mockImplementationOnce(fail);
  vi.mocked(clearNotionToken).mockImplementationOnce(fail);
  for (const handler of [GET, DELETE]) {
    const response = await handler(
      new NextRequest(url, { method: handler === GET ? "GET" : "DELETE" })
    );
    expect(response.status).toBe(500);
    const body: unknown = await response.json();
    expect(body).toHaveProperty("error", expect.stringContaining("Storage failed"));
    expect(JSON.stringify(body)).not.toContain("/home/example");
  }
});
