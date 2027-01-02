// @vitest-environment node
import { afterAll, afterEach, expect, it, vi } from "vitest";

import { GET, POST } from "@/app/api/provider-nodes/route";
import { resetDbInstance } from "@/lib/db/core";
import { ProviderNodeIdConflictError } from "@/lib/db/providers/nodes";
import { createProviderNode, getProviderNodes } from "@/models";

vi.mock("@/models", () => ({ getProviderNodes: vi.fn(), createProviderNode: vi.fn() }));
vi.mock(import("@/lib/db/providers/nodes"), async (original) => ({
  ...(await original()),
  getProviderNodesCount: () => 0,
}));

afterAll(() => {
  resetDbInstance();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/provider-nodes", {
      method: "POST",
      body: JSON.stringify(body),
    })
  );
}

const node = { name: "Example", prefix: "example", apiType: "chat", providerIdSuffix: "example" };

it("rejects a JSON array before attempting to create a node", async () => {
  const response = await post([node]);
  expect(response.status).toBe(400);
  expect(createProviderNode).not.toHaveBeenCalled();
});

it("keeps duplicate node IDs distinct from unexpected failures", async () => {
  const conflict = new ProviderNodeIdConflictError("example");
  vi.mocked(createProviderNode).mockRejectedValueOnce(conflict);
  const response = await post(node);
  expect(response.status).toBe(409);
  expect(await response.json()).toMatchObject({
    error: { type: "conflict", message: conflict.message },
  });
});

it("keeps a non-Error rejection out of the creation response", async () => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.mocked(createProviderNode).mockRejectedValueOnce("internal failure");
  const response = await post(node);
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Failed to create provider node" });
});

it("keeps database details out of the list response", async () => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.mocked(getProviderNodes).mockRejectedValueOnce(new Error("internal failure"));
  const response = await GET();
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Failed to fetch provider nodes" });
});
