// Bulk add is the path where an operator pastes many keys at once. The route
// keeps only `valid` from the probe, so the plan warning the single-key dialog
// shows would vanish here. It has to come back per entry.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-bulk-vibe-plan-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const bulkRoute = await import("../../src/app/api/providers/bulk/route.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { hashManagementPassword } = await import("../../src/lib/auth/managementPassword.ts");
const { clearVibeWhoamiCache } =
  await import("../../open-sse/executors/mistral-vibe/httpTransport.ts");

/** The dashboard password is refused as a provider credential, which is a creation failure. */
const MANAGEMENT_PASSWORD = "bulk-plan-warning-dashboard-password";

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(() => {
  clearVibeWhoamiCache();
  resetStorage();
});

test.after(() => {
  clearVibeWhoamiCache();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("bulk add returns the plan warning for the entry that carries it", async (t) => {
  const plans: Record<string, string> = { "mstrl-chat-key": "chat", "mstrl-api-key": "api" };
  t.mock.method(globalThis, "fetch", async (input: unknown, init?: RequestInit) => {
    const url = String(input);
    if (!url.includes("/api/vibe/whoami")) {
      return Response.json({ object: "list", data: [{ id: "mistral-large-latest" }] });
    }
    const headers = new Headers(init?.headers as HeadersInit | undefined);
    const key = (headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
    return Response.json({ plan_type: plans[key] ?? "unknown" });
  });

  const request = new Request("http://localhost/api/providers/bulk", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      provider: "mistral",
      entries: [
        { name: "Vibe chat", apiKey: "mstrl-chat-key" },
        { name: "Studio api", apiKey: "mstrl-api-key" },
      ],
      validateKeys: true,
    }),
  });

  const response = await bulkRoute.POST(request);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.success, 2);
  assert.equal(body.warnings.length, 1);
  assert.equal(body.warnings[0].name, "Vibe chat");
  assert.match(body.warnings[0].message, /Mistral Vibe plan key/);
});

test("a failed creation does not carry a plan warning into the result", async (t) => {
  await settingsDb.updateSettings({
    password: await hashManagementPassword(MANAGEMENT_PASSWORD),
    requireLogin: false,
  } as never);

  t.mock.method(globalThis, "fetch", async (input: unknown) => {
    const url = String(input);
    if (url.includes("/api/vibe/whoami")) return Response.json({ plan_type: "chat" });
    return Response.json({ object: "list", data: [{ id: "mistral-large-latest" }] });
  });

  const request = new Request("http://localhost/api/providers/bulk", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      provider: "mistral",
      entries: [
        { name: "fine", apiKey: "mstrl-fine-key" },
        { name: "refused", apiKey: MANAGEMENT_PASSWORD },
      ],
      validateKeys: true,
    }),
  });

  const body = await (await bulkRoute.POST(request)).json();

  assert.equal(body.created.length, 1);
  assert.equal(body.errors.length, 1);
  assert.equal(body.warnings.length, 1);
  assert.equal(body.warnings[0].name, "fine");
});

test("a provider outside the actionable set keeps its warning off the response", async (t) => {
  // A 429 on the probe is a passing key with a warning for most providers.
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ error: { message: "slow down" } }, { status: 429 })
  );

  const request = new Request("http://localhost/api/providers/bulk", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      provider: "openai",
      entries: [{ name: "OpenAI key", apiKey: "sk-openai-key" }],
      validateKeys: true,
    }),
  });

  const body = await (await bulkRoute.POST(request)).json();

  assert.equal(body.success, 1);
  assert.equal(body.warnings.length, 0);
});

test("warnings keep the order and index of the entries that produced them", async (t) => {
  const plans: Record<string, string> = {
    "mstrl-first": "chat",
    "mstrl-middle": "api",
    "mstrl-last": "chat",
  };
  t.mock.method(globalThis, "fetch", async (input: unknown, init?: RequestInit) => {
    const url = String(input);
    if (!url.includes("/api/vibe/whoami")) {
      return Response.json({ object: "list", data: [{ id: "mistral-large-latest" }] });
    }
    const headers = new Headers(init?.headers as HeadersInit | undefined);
    const key = (headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
    return Response.json({ plan_type: plans[key] ?? "unknown" });
  });

  const request = new Request("http://localhost/api/providers/bulk", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      provider: "mistral",
      entries: [
        { name: "first", apiKey: "mstrl-first" },
        { name: "middle", apiKey: "mstrl-middle" },
        { name: "last", apiKey: "mstrl-last" },
      ],
      validateKeys: true,
    }),
  });

  const body = await (await bulkRoute.POST(request)).json();

  assert.deepEqual(
    body.warnings.map((warning: { index: number; name: string }) => [warning.index, warning.name]),
    [
      [0, "first"],
      [2, "last"],
    ]
  );
});
