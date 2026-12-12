// @vitest-environment node
import { expect, it, vi } from "vitest";
const data = vi.hoisted(() => ({ user: "user1", epoch: 1, enabled: true, plan: "business" }));
vi.mock("next/headers", () => ({ cookies: () => ({ get: () => ({ value: "session" }) }) }));
vi.mock("@/shared/utils/dashboardSessionToken", () => ({
  DASHBOARD_SESSION_COOKIE: "session",
  getDashboardJwtSecret: () => "fixture",
  verifyDashboardSessionToken: () => ({ jti: data.user }),
}));
vi.mock("@/lib/db/codexConnectionFences", () => ({
  readCodexQuotaOwner: () => ({ epoch: data.epoch }),
}));
vi.mock("@/lib/db/settings", () => ({ getSettings: () => ({}) }));
vi.mock("@/lib/db/providers", () => ({
  getRawProviderConnections: () =>
    ["one", "two"].map((id) => ({
      id,
      syncedModelsAt: "2026-12-12T00:00:00Z",
      projectId: "workspace",
      providerSpecificData: { planType: data.plan, requestDefaults: { reasoningEffort: "medium" } },
    })),
}));
vi.mock("@/lib/db/models/syncedCatalogFreshness", () => ({ isSyncedAtFresh: () => true }));
vi.mock("@/lib/db/models", () => ({
  getSyncedAvailableModelsForConnection: (_: string, id: string) => [
    {
      id: "gpt-6.3-astra",
      discoverySource: "live",
      serviceTiers: data.enabled || id === "one" ? [{ id: "priority" }] : [],
      supportedThinkingEfforts: ["max", "low", "persistent"],
      contextWindow: 272000,
      maxContextWindow: 872000,
    },
  ],
}));
const { GET } = await import("../../../src/app/api/playground/codex-power/route");
it("checks all accounts and invalidates the revision on owner, epoch or capability change", async () => {
  const read = () =>
    GET(new Request("http://localhost/api/playground/codex-power?model=cx/gpt-6.3-astra"));
  const res = await read();
  expect(res.headers.get("cache-control")).toBe("private, no-store");
  const first = await res.json();
  expect(first.speeds).toEqual(["default", "priority"]);
  expect(first.efforts).toEqual(["low", "max"]);
  expect(JSON.stringify(first)).not.toContain("workspace");
  data.user = "user2";
  const second = await (await read()).json();
  expect(second.revision).not.toBe(first.revision);
  data.epoch++;
  expect((await (await read()).json()).revision).not.toBe(second.revision);
  data.enabled = false;
  expect((await (await read()).json()).speeds).toEqual(["default"]);
  data.user = "";
  expect((await read()).status).toBe(401);
});
