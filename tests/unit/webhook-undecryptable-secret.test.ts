/**
 * A webhook whose stored signing secret cannot be decrypted (the storage key changed or the
 * value is damaged) must not be delivered unsigned: a receiver that checks the signature
 * would reject it, and one that does not would accept a payload the owner meant to be signed.
 * The delivery is skipped and logged; webhooks with a readable secret, or no secret, are
 * untouched.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { SignJWT } from "jose";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-webhook-bad-secret-"));
const sessionSecret = "test-webhook-bad-secret-session-secret";
process.env.DATA_DIR = dataDir;
process.env.NODE_ENV = "test";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.JWT_SECRET = sessionSecret;
process.env.API_KEY_SECRET = "test-secret";
process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
// Synthetic key: must be set before the encryption module derives its key.
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-undecryptable-webhook-key-0001";

const core = await import("../../src/lib/db/core.ts");
const { createWebhook, getWebhook, deleteWebhook } = await import("../../src/lib/db/webhooks.ts");
const { getDeliveries } = await import("../../src/lib/db/webhookDeliveries.ts");
const { dispatchEvent } = await import("../../src/lib/webhookDispatcher.ts");
const { DASHBOARD_SESSION_COOKIE } =
  await import("../../src/shared/utils/dashboardSessionToken.ts");
const { POST: sendTest } = await import("../../src/app/api/webhooks/[id]/test/route.ts");

const session = await new SignJWT({ authenticated: true })
  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("1h")
  .sign(new TextEncoder().encode(sessionSecret));

const received: { signature: string | string[] | undefined; body: string }[] = [];
const server = http.createServer((request, response) => {
  let body = "";
  request.setEncoding("utf8");
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    received.push({ signature: request.headers["x-webhook-signature"], body });
    response.writeHead(200).end();
  });
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

test.beforeEach(() => {
  received.length = 0;
});

test.after(async () => {
  const { stopWebhookDeliveryWorker } = await import("../../src/lib/webhooks/webhookQueue.ts");
  await stopWebhookDeliveryWorker();
  server.closeAllConnections();
  await new Promise<void>((resolve) => server.close(() => resolve()));
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

// A well-formed envelope that the storage key cannot open.
const UNREADABLE = `enc:v1:${"aa".repeat(16)}:${"bb".repeat(8)}:${"cc".repeat(16)}`;

function breakSecret(id: string) {
  core.getDbInstance().prepare("UPDATE webhooks SET secret = ? WHERE id = ?").run(UNREADABLE, id);
}

function testPing(id: string) {
  return sendTest(
    new Request(`http://localhost/api/webhooks/${id}/test`, {
      method: "POST",
      headers: { cookie: `${DASHBOARD_SESSION_COOKIE}=${session}` },
    }),
    { params: Promise.resolve({ id }) }
  );
}

test("an event is not delivered unsigned when the stored secret cannot be decrypted", async (t) => {
  t.mock.method(console, "error", () => {});
  const warnings: string[] = [];
  t.mock.method(console, "warn", (...args: unknown[]) => warnings.push(args.join(" ")));
  const hook = createWebhook({ url, events: ["request.failed"], secret: "whsec_readable_1" });
  breakSecret(hook.id);
  try {
    await dispatchEvent("request.failed", { model: "test-model" });

    assert.equal(received.length, 0, "nothing reaches the receiver");
    const [delivery] = getDeliveries(hook.id, 10);
    assert.equal(delivery.status, "failed");
    assert.match(String(delivery.error), /secret cannot be decrypted/i);
    const logged = warnings.filter((line) => line.includes(hook.id));
    assert.equal(logged.length, 1, "the skip is logged once, with the webhook id");
    assert.ok(!logged[0].includes(UNREADABLE), "the log does not repeat the stored value");
  } finally {
    deleteWebhook(hook.id);
  }
});

test("the manual test ping is not sent unsigned when the stored secret cannot be decrypted", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(console, "warn", () => {});
  const hook = createWebhook({ url, events: ["request.failed"], secret: "whsec_readable_2" });
  breakSecret(hook.id);
  try {
    const response = await testPing(hook.id);
    assert.equal(response.status, 422);
    assert.equal(received.length, 0, "nothing reaches the receiver");
  } finally {
    deleteWebhook(hook.id);
  }
});

test("a webhook with a readable secret is still delivered signed", async () => {
  const hook = createWebhook({ url, events: ["request.failed"], secret: "whsec_readable_3" });
  try {
    assert.equal(getWebhook(hook.id)?.secret, "whsec_readable_3");
    await dispatchEvent("request.failed", { model: "test-model" });
    assert.equal(received.length, 1);
    assert.match(String(received[0].signature), /^sha256=[0-9a-f]{64}$/);
  } finally {
    deleteWebhook(hook.id);
  }
});

test("a webhook stored without a secret is still delivered, unsigned", async () => {
  const hook = createWebhook({ url, events: ["request.failed"] });
  core.getDbInstance().prepare("UPDATE webhooks SET secret = NULL WHERE id = ?").run(hook.id);
  try {
    await dispatchEvent("request.failed", { model: "test-model" });
    assert.equal(received.length, 1);
    assert.equal(received[0].signature, undefined);
  } finally {
    deleteWebhook(hook.id);
  }
});
