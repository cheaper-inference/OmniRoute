// @vitest-environment node
import { expect, it, vi } from "vitest";
const data = vi.hoisted(() => ({
  user: "user1",
  epoch: 1,
  enabled: true,
  plan: "business",
  restrict: false,
  policy: false,
  literal: false,
  version: undefined as string | undefined,
  allowed: null as string[] | null,
  synced: new Date(Date.now() - 1000).toISOString(),
}));
vi.mock("next/headers", () => ({ cookies: () => ({ get: () => ({ value: "session" }) }) }));
vi.mock("@/shared/utils/dashboardSessionToken", () => ({
  DASHBOARD_SESSION_COOKIE: "session",
  getDashboardJwtSecret: () => "fixture",
  verifyDashboardSessionToken: () => ({ jti: data.user }),
}));
vi.mock("@/lib/db/codexConnectionFences", () => ({
  readCodexConnectionFence: () => ({ ownerEpoch: data.epoch, credentialRevision: 1 }),
}));
vi.mock("@/shared/utils/apiKeyUpstreamScope", () => ({
  resolveApiKeyUpstreamScope: () => ({ permitted: true, allowedConnections: data.allowed }),
}));
vi.mock("@/lib/db/settings", () => ({ getSettings: () => ({}) }));
vi.mock("@/lib/db/providers", () => ({
  getRawProviderConnections: () =>
    ["one", "two"].map((id) => ({
      id,
      syncedModelsAt: data.synced,
      projectId: "workspace",
      providerSpecificData: {
        blockClientTierFields: data.policy,
        planType: data.plan,
        requestDefaults: { reasoningEffort: "medium" },
      },
    })),
}));
vi.mock("@/lib/db/models/syncedCatalogFreshness", () => ({ isSyncedAtFresh: () => true }));
vi.mock("@/lib/db/models", () => ({
  getModelIsHidden: () => false,
  getSyncedAvailableModelsForConnection: (_: string, id: string) => [
    {
      id: data.literal ? "gpt-6.3-astra-high" : "gpt-6.3-astra",
      discoverySource: "live",
      minimalClientVersion: data.version,
      serviceTiers: data.enabled || id === "one" ? [{ id: "priority" }] : [],
      supportedThinkingEfforts:
        data.restrict && id === "two" ? ["low"] : ["max", "low", "persistent"],
      ...(data.restrict && id === "two" ? { availableInPlans: ["pro"] } : {}),
      contextWindow: 272000,
      maxContextWindow: 872000,
    },
  ],
}));
const { GET, OPTIONS } = await import("../../../src/app/api/playground/codex-power/route");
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

it("handles preflight privately and refuses duplicate model parameters", async () => {
  data.user = "user";
  const url = "http://localhost/api/playground/codex-power?model=cx/gpt-6.3-astra";
  const preflight = await OPTIONS();
  expect(preflight.headers.get("access-control-allow-methods")).toContain("GET");
  expect(preflight.headers.get("access-control-allow-origin")).toBeNull();
  expect((await GET(new Request(url + "&model=cx/gpt-6.2-sol"))).status).toBe(400);
  expect((await GET(new Request(url + "-persistent"))).status).toBe(400);
});

it("a pinned account gets its own effort, while rotations include only eligible accounts", async () => {
  data.user = "user1";
  data.plan = "pro";
  const read = async (pin?: string) => {
    const response = await GET(
      new Request("http://localhost/api/playground/codex-power?model=cx/gpt-6.3-astra", {
        headers: pin ? { "X-OmniRoute-Connection": pin } : {},
      })
    );
    return response.json();
  };
  data.restrict = true;
  const a = await read("one"),
    b = await read("two"),
    rotating = await read();
  expect(a.efforts).toEqual(["low", "max"]);
  expect(b.efforts).toEqual(["low"]);
  expect(rotating.efforts).toEqual(["low"]);
  expect(a.revision).not.toBe(rotating.revision);
  expect(b.revision).not.toBe(rotating.revision);
  expect((await read("unknown")).live).toBe(false);
  data.plan = "plus";
  expect((await read("two")).live).toBe(false);
  expect((await read()).efforts).toEqual(["low", "max"]);
  data.restrict = false;
});

it("checks the selected account again after a wait and rejects incompatible clients or policy changes", async () => {
  const { powerTurnCurrent } = await import("@/lib/playground/codexPowerPreview");
  data.user = "user";
  data.plan = "pro";
  data.allowed = ["one"];
  data.version = "0.177.0";
  const model = "cx/gpt-6.3-astra";
  const url = "http://localhost/api/playground/codex-power?model=" + model;
  const headers = { cookie: "session=token", version: "0.177.3", "x-omniroute-connection": "one" };
  const read = async (pin = "one", version = "0.177.3") =>
    (
      await GET(
        new Request(url, { headers: { ...headers, "x-omniroute-connection": pin, version } })
      )
    ).json();
  expect((await read("two")).live).toBe(false);
  expect((await read("one", "0.176.1")).live).toBe(false);
  const preview = await read();
  const request = new Request(url, {
    headers: { ...headers, "x-omniroute-power-revision": preview.revision },
  });
  const check = (connection = "one", tier = "priority") =>
    powerTurnCurrent(request, model, "codex", "gpt-6.3-astra", connection, { service_tier: tier });
  expect(await check()).toBe(true);
  expect(await check("two")).toBe(false);
  expect(await check("one", "ultrafast")).toBe(false);
  data.policy = true;
  expect(await check()).toBe(false);
  expect((await read()).speeds).toEqual([]);
  data.policy = false;
  data.version = undefined;
  data.allowed = null;
});

it("distinguishes literal catalog IDs from effort selectors", async () => {
  data.literal = true;
  try {
    const response = await GET(
      new Request("http://localhost/api/playground/codex-power?model=cx/gpt-6.3-astra-high")
    );
    expect(await response.json()).toMatchObject({
      literal: true,
      resolvedModel: "gpt-6.3-astra-high",
      live: true,
    });
  } finally {
    data.literal = false;
  }
});
