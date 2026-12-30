// @vitest-environment node
import { NextRequest } from "next/server";
import { beforeEach, expect, it, vi } from "vitest";

import { DELETE, GET, POST } from "@/app/api/settings/notion/route";
import { clearNotionToken, getNotionConfig } from "@/lib/db/notion";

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

it("clears the pending setting when Notion returns an error object", async () => {
  search.mockResolvedValueOnce({ object: "error", message: "internal detail" });
  const response = await submit();
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({
    connected: false,
    error: "Token validation failed: invalid token",
  });
  expect(clearNotionToken).toHaveBeenCalledOnce();
});

it("keeps the setting when Notion returns a list", async () => {
  search.mockResolvedValueOnce({ object: "list", results: [] });
  const response = await submit();
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({ connected: true });
  expect(clearNotionToken).not.toHaveBeenCalled();
});

it("clears the pending setting on a string rejection", async () => {
  search.mockRejectedValueOnce("Service unavailable");
  const response = await submit();
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ connected: false, error: "Service unavailable" });
  expect(clearNotionToken).toHaveBeenCalledOnce();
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
