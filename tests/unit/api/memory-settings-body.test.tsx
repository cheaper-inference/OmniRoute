// @vitest-environment node
import { NextRequest } from "next/server";
import { expect, it, vi } from "vitest";
import { PUT as memory } from "@/app/api/settings/memory/route";
import { PUT as qdrant } from "@/app/api/settings/qdrant/route";
import { POST as search } from "@/app/api/settings/qdrant/search/route";
import { searchSemanticMemory } from "@/lib/memory/qdrant";

vi.mock("@/shared/utils/apiAuth", () => ({ isAuthenticated: () => true }));
vi.mock("@/lib/db/settings", () => ({ updateSettings: vi.fn(), getSettings: vi.fn() }));
vi.mock("@/lib/memory/settings", () => ({
  invalidateMemorySettingsCache: vi.fn(),
  normalizeMemorySettings: vi.fn(),
  toMemorySettingsUpdates: vi.fn(),
}));
vi.mock("@/lib/memory/qdrant", () => ({
  getQdrantConfig: vi.fn(),
  normalizeQdrantConfig: vi.fn(),
  searchSemanticMemory: vi.fn(),
}));

for (const [name, handler] of [
  ["memory", memory],
  ["qdrant", qdrant],
  ["search", search],
] as const) {
  const request = (body: string) =>
    new NextRequest("http://localhost/api/settings/" + name, {
      method: name === "search" ? "POST" : "PUT",
      body,
    });
  it(name + " wraps malformed JSON in the legacy error envelope", async () => {
    const response = await handler(request("{"));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: { message: "Invalid JSON body", details: [] } });
  });
  it(name + " keeps schema validation details at the top level", async () => {
    const response = await handler(request("null"));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      message: "Invalid request",
      details: [{ field: "", message: expect.any(String) }],
    });
  });
}

it("passes the schema default for topK to semantic search", async () => {
  vi.mocked(searchSemanticMemory).mockResolvedValueOnce({ ok: true, latencyMs: 1, results: [] });
  const response = await search(
    new NextRequest("http://localhost/api/settings/qdrant/search", {
      method: "POST",
      body: JSON.stringify({ query: "example" }),
    })
  );
  expect(response.status).toBe(200);
  expect(searchSemanticMemory).toHaveBeenCalledWith("example", 5, { allowDisabled: true });
});
