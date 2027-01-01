// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/cli-tools/openclaw/auto-order/route";

const { combos, breakers } = vi.hoisted(() => ({ combos: vi.fn(), breakers: vi.fn() }));
vi.mock("@/lib/api/requireCliToolsAuth", () => ({ requireCliToolsAuth: async () => null }));
vi.mock("@/lib/db/combos", () => ({ getCombos: combos }));
vi.mock("@/shared/utils/circuitBreaker", () => ({ getAllCircuitBreakerStatuses: breakers }));

async function readOrder() {
  const response = await GET(new Request("http://localhost/api/cli-tools/openclaw/auto-order"));
  expect(response.status).toBe(200);
  return response.json();
}

it("counts repeated providers across combos and keeps first appearance for tied scores", async () => {
  combos.mockResolvedValueOnce([
    {
      models: ["zeta/a", { providerId: "alpha" }, null, { kind: "combo-ref", provider: "ignored" }],
    },
    { models: "ignored/model" },
    { models: [{ provider: "alpha" }, "beta/a", "beta/b"] },
  ]);
  breakers.mockReturnValueOnce([{ name: "unknown", state: "OPEN" }]);
  expect(await readOrder()).toMatchObject({
    provider: { order: ["alpha", "beta", "zeta"], allow_fallbacks: true },
    source: "omniroute-auto-combo",
  });
});

it("applies breaker weights after counting occurrences", async () => {
  combos.mockResolvedValueOnce([
    { models: ["a/x", "a/y", "b/x", "c/x", "c/y", "c/z", "d/x", "d/y"] },
  ]);
  breakers.mockReturnValueOnce([
    { name: "a", state: "OPEN" },
    { name: "c", state: "HALF_OPEN" },
  ]);
  expect((await readOrder()).provider.order).toEqual(["d", "c", "b", "a"]);
});

it("keeps the fallback order when reading combos fails", async () => {
  combos.mockRejectedValueOnce(new Error("offline"));
  expect(await readOrder()).toMatchObject({
    provider: { order: ["anthropic", "google", "openai"], allow_fallbacks: true },
    source: "omniroute-fallback",
  });
});
