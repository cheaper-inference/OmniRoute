import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-webhook-outbox-"));
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createWebhook, deleteWebhook, updateWebhook } =
  await import("../../src/lib/db/webhooks.ts");
const { claimWebhookDelivery, getDeliveries } =
  await import("../../src/lib/db/webhookDeliveries.ts");
const { dispatchEvent } = await import("../../src/lib/webhookDispatcher.ts");
const { getAccessToken } = await import("../../open-sse/services/tokenRefresh.ts");

const received: { path: string | undefined; id: string | string[] | undefined; body: string }[] =
  [];
let webhookStatus = 200;
const server = http.createServer((request, response) => {
  let body = "";
  request.setEncoding("utf8");
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    received.push({ path: request.url, id: request.headers["x-webhook-id"], body });
    response.writeHead(webhookStatus).end();
  });
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

test.beforeEach(() => {
  received.length = 0;
  webhookStatus = 200;
});

test.after(async () => {
  const { stopWebhookDeliveryWorker } = await import("../../src/lib/webhooks/webhookQueue.ts");
  await stopWebhookDeliveryWorker();
  server.closeAllConnections();
  await new Promise<void>((resolve) => server.close(() => resolve()));
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("event deliveries carry a stable identity for receiver deduplication", async () => {
  const hook = createWebhook({ url, events: ["request.failed"] });
  try {
    await dispatchEvent("request.failed", { model: "test-model" });
    assert.equal(received.length, 1);
    assert.match(String(received[0].id), /^[0-9a-f-]{36}$/);
  } finally {
    deleteWebhook(hook.id);
  }
});

test("a queued retry survives reopening SQLite and exhausts four attempts with the same ID", async (t) => {
  const { enqueueWebhookEvent, runWebhookDeliveryTick } =
    await import("../../src/lib/webhooks/webhookQueue.ts");
  const clock = t.mock.method(Date, "now", () => 1_800_000_000_000);
  webhookStatus = 503;
  const hook = createWebhook({ url, events: ["request.failed"] });
  try {
    const [id] = enqueueWebhookEvent("request.failed", { model: "test-model" });
    resetDbInstance();
    await Promise.all([runWebhookDeliveryTick(), runWebhookDeliveryTick()]);
    assert.equal(received.length, 1);
    assert.equal(getDeliveries(hook.id, 10).length, 0);
    await runWebhookDeliveryTick();
    assert.equal(received.length, 1, "the persisted backoff prevents an immediate retry");

    for (let attempt = 2; attempt <= 5; attempt++) {
      resetDbInstance();
      clock.mock.mockImplementation(() => 1_800_000_000_000 + attempt * 60_000);
      await runWebhookDeliveryTick();
    }
    assert.equal(received.length, 4);
    assert.deepEqual(
      received.map((hit) => hit.id),
      [id, id, id, id]
    );
    assert.equal(new Set(received.map((hit) => hit.body)).size, 1);
    assert.deepEqual(
      getDeliveries(hook.id, 10).map((row) => [row.status, row.http_status]),
      [["failed", 503]]
    );
  } finally {
    deleteWebhook(hook.id);
  }
});

test("connection.auth_failed reaches explicit subscribers only, never the wildcard", async () => {
  const subscribed = createWebhook({
    url: `${url}/auth-opt-in`,
    events: ["connection.auth_failed"],
  });
  const wildcard = createWebhook({ url: `${url}/auth-wildcard`, events: ["*"] });
  try {
    await dispatchEvent("connection.auth_failed", {
      provider: "codex",
      connectionId: "conn-auth",
      needsReauth: true,
    });
    assert.deepEqual(received.map((hit) => hit.path).sort(), ["/auth-opt-in"]);
  } finally {
    deleteWebhook(subscribed.id);
    deleteWebhook(wildcard.id);
  }
});

test("a failed OAuth refresh emits only safe fields to explicit subscribers", async (t) => {
  const subscribed = createWebhook({ url: `${url}/opt-in`, events: ["token.refresh_failed"] });
  const wildcard = createWebhook({ url: `${url}/wildcard`, events: ["*"] });
  const refreshToken = "synthetic-sensitive-refresh-token";
  let refreshCalls = 0;
  t.mock.method(globalThis, "fetch", async () => {
    refreshCalls++;
    return Response.json(
      { error: "invalid_grant", error_description: refreshToken },
      { status: 400 }
    );
  });

  try {
    const result = await getAccessToken(
      "claude",
      { connectionId: "conn-alert", refreshToken },
      null
    );
    assert.equal(result?.code, "invalid_grant");
    assert.equal(refreshCalls, 1);
    for (let attempt = 0; attempt < 40 && received.length === 0; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    assert.deepEqual(
      received.map((hit) => hit.path),
      ["/opt-in"]
    );
    assert.deepEqual(JSON.parse(received[0].body).data, {
      provider: "claude",
      connectionId: "conn-alert",
      errorClass: "refresh_failed",
    });
  } finally {
    const { stopWebhookDeliveryWorker } = await import("../../src/lib/webhooks/webhookQueue.ts");
    await stopWebhookDeliveryWorker();
    deleteWebhook(subscribed.id);
    deleteWebhook(wildcard.id);
  }
});

test("a crashed consumer holds its lease until expiry and spends the last reserved attempt", async (t) => {
  const { enqueueWebhookEvent, runWebhookDeliveryTick } =
    await import("../../src/lib/webhooks/webhookQueue.ts");
  const start = 1_800_000_000_000;
  const clock = t.mock.method(Date, "now", () => start);
  const hook = createWebhook({ url, events: ["request.failed"] });
  try {
    const [id] = enqueueWebhookEvent("request.failed", {});
    for (let attempt = 1; attempt <= 4; attempt++) {
      const now = start + (attempt - 1) * 60_000;
      assert.equal(claimWebhookDelivery(id, now)?.attempts, attempt);
      resetDbInstance();
      clock.mock.mockImplementation(() => now + 59_999);
      await runWebhookDeliveryTick();
      assert.equal(received.length, 0);
      assert.equal(getDeliveries(hook.id, 10).length, 0);
    }

    clock.mock.mockImplementation(() => start + 240_000);
    await runWebhookDeliveryTick();
    assert.equal(received.length, 0, "a lost final attempt cannot cause a fifth send");
    assert.deepEqual(
      getDeliveries(hook.id, 10).map((row) => row.status),
      ["failed"]
    );
  } finally {
    deleteWebhook(hook.id);
  }
});

test("an edited destination cannot receive earlier queued payloads", async () => {
  const { enqueueWebhookEvent, runWebhookDeliveryTick } =
    await import("../../src/lib/webhooks/webhookQueue.ts");
  const hook = createWebhook({ url: `${url}/old`, events: ["request.failed"] });
  try {
    const [id] = enqueueWebhookEvent("request.failed", { model: "old-event" });
    assert.ok(id);
    updateWebhook(hook.id, { url: `${url}/new` });
    await runWebhookDeliveryTick();
    assert.deepEqual(received, []);
    assert.deepEqual(getDeliveries(hook.id, 10), []);

    await dispatchEvent("request.failed", { model: "new-event" });
    assert.deepEqual(
      received.map((hit) => hit.path),
      ["/new"]
    );
  } finally {
    deleteWebhook(hook.id);
  }
});
