// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { GenericMemoryBackend } from "@/lib/memory/genericBackend";
import { SQLiteBackend } from "@/lib/memory/sqliteBackend";
import { getMemory } from "@/lib/memory/store";

vi.mock("@/lib/memory/store", () => ({ getMemory: vi.fn() }));
vi.mock("@/lib/memory/retrieval", () => ({ retrieveMemories: vi.fn() }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("SQLite health treats a missing record as success and reports lookup errors", async () => {
  const backend = new SQLiteBackend();
  vi.mocked(getMemory).mockResolvedValueOnce(null).mockRejectedValueOnce(new Error("offline"));
  vi.spyOn(Date, "now")
    .mockReturnValueOnce(100)
    .mockReturnValueOnce(108)
    .mockReturnValueOnce(110)
    .mockReturnValueOnce(112);
  expect(await backend.health()).toEqual({ ok: true, latencyMs: 8 });
  expect(getMemory).toHaveBeenCalledWith("health-check-never-exists");
  expect(await backend.health()).toEqual({ ok: false, latencyMs: 2, error: "Error: offline" });
});

it("HTTP health probes the configured endpoint and includes the response error", async () => {
  const backend = new GenericMemoryBackend("test", "Test", {
    baseUrl: "https://memory.example",
    endpoints: { health: "/ready" },
  });
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ status: "ok" }))
    .mockResolvedValueOnce(new Response("offline", { status: 503 }));
  vi.stubGlobal("fetch", request);
  expect(await backend.health()).toEqual({ ok: true, latencyMs: expect.any(Number) });
  expect(request).toHaveBeenCalledWith(
    "https://memory.example/ready",
    expect.objectContaining({ method: "GET" })
  );
  expect(await backend.health()).toEqual({
    ok: false,
    latencyMs: expect.any(Number),
    error: "Error: HTTP 503: offline",
  });
});
