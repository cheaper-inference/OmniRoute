import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import type { CodexWreqWebSocket } from "../../open-sse/executors/codex/appServerClient.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-codex-app-credits-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "test-app-server-credits-key";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { GET: readUsage } = await import("../../src/app/api/usage/[connectionId]/route.ts");
const { __setCodexWebSocketTransportForTesting } =
  await import("../../open-sse/executors/codex.ts");
const { supportsProviderQuota } = await import("../../src/shared/utils/providerQuotaVisibility.ts");
const { GET, POST } = await import("../../src/app/api/usage/codex-reset-credit/route.ts");
const { parseQuotaData } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing.ts");
const { computeCanRedeemResetCredit } =
  await import("../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/utils.tsx");

const config = {
  codexAppServerUrl: "ws://localhost:1456",
  codexAppServerToken: "fixture-app-server-capability",
};
const endpoint = "http://localhost/api/usage/codex-reset-credit";
const originals = { fetch: globalThis.fetch };
const lostReply = Symbol("response lost after provider commit");
let managementKey: string;
let inferenceKey: string;

function snapshot(accountId: string | null = "fixture-account", resetCount = 1) {
  return {
    accountId,
    ordinaryUsageAllowed: true,
    rateLimits: {
      limitId: "codex",
      planType: "plus",
      primary: { usedPercent: 36, windowDurationMins: 300, resetsAt: null },
      secondary: null,
      credits: { hasCredits: true, unlimited: false, balance: "4.5" },
    },
    rateLimitResetCredits: {
      availableCount: resetCount,
      credits:
        resetCount > 0
          ? [
              {
                id: "fixture-credit",
                resetType: "codexRateLimits",
                status: "available",
                expiresAt: null,
              },
            ]
          : [],
    },
  };
}

function mockDaemon(read: () => unknown, consume?: () => unknown) {
  const methods: string[] = [];
  const selections: unknown[] = [];
  let closed = 0;
  __setCodexWebSocketTransportForTesting(async (url, opts) => {
    assert.equal(url, config.codexAppServerUrl);
    assert.deepEqual(opts?.headers, { Authorization: `Bearer ${config.codexAppServerToken}` });
    const socket: CodexWreqWebSocket = {
      send(data) {
        const request = JSON.parse(data);
        methods.push(request.method);
        if (request.id === undefined) return;
        const response = { jsonrpc: "2.0", id: request.id };
        if (request.method === "initialize") {
          queueMicrotask(() =>
            socket.onmessage?.({ data: JSON.stringify({ ...response, result: {} }) })
          );
        } else if (request.method === "account/rateLimits/read") {
          queueMicrotask(() =>
            socket.onmessage?.({ data: JSON.stringify({ ...response, result: read() }) })
          );
        } else if (request.method === "account/rateLimitResetCredit/consume") {
          selections.push(request.params);
          const result = consume?.();
          if (result === lostReply) {
            queueMicrotask(() => socket.onerror?.({ message: "fixture connection interrupted" }));
            return;
          }
          const reply =
            result === undefined
              ? { ...response, error: { code: -32601, message: "Unknown method" } }
              : { ...response, result };
          queueMicrotask(() => socket.onmessage?.({ data: JSON.stringify(reply) }));
        } else {
          assert.fail(`Unexpected fixture RPC ${request.method}`);
        }
      },
      close() {
        closed++;
      },
      onmessage: null,
      onerror: null,
      onclose: null,
    };
    return socket;
  });
  return { methods, selections, closed: () => closed };
}

async function newConnection(legacy = false) {
  const provider = legacy ? "codex" : "codex-app-server";
  const connection = await createProviderConnection({
    name: `fixture-${provider}-${Math.random()}`,
    provider,
    authType: legacy ? "oauth" : "apikey",
    providerSpecificData: { ...config, ...(legacy ? { codexTransport: "app-server" } : {}) },
  });
  assert.equal(typeof connection.id, "string");
  return { id: String(connection.id), provider };
}

async function list(connectionId: string, authorization: string | null = managementKey) {
  return GET(
    new Request(`${endpoint}?connectionId=${encodeURIComponent(connectionId)}`, {
      headers: authorization ? { authorization: `Bearer ${authorization}` } : undefined,
    })
  );
}

async function redeem(
  connectionId: string,
  creditId: string,
  authorization: string | null = managementKey
) {
  const headers = new Headers({ "content-type": "application/json" });
  if (authorization) headers.set("authorization", `Bearer ${authorization}`);
  return POST(
    new Request(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ connectionId, idempotencyKey: "fixture-attempt-id", creditId }),
    })
  );
}

test.before(async () => {
  await updateSettings({ requireLogin: false });
  managementKey = (await createApiKey("fixture manage", "codex-app-quota-fixture", ["manage"])).key;
  inferenceKey = (await createApiKey("fixture inference", "codex-app-quota-fixture")).key;
  globalThis.fetch = async () => {
    assert.fail("App Server usage must not fall through to direct HTTP");
  };
});

test.afterEach(() => {
  __setCodexWebSocketTransportForTesting(undefined);
});

test.after(() => {
  globalThis.fetch = originals.fetch;
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("the quota dashboard supports native and legacy App Server usage through the same daemon", async () => {
  const daemon = mockDaemon(() => snapshot());
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    const response = await readUsage(new Request(`http://localhost/api/usage/${connection.id}`), {
      params: Promise.resolve({ connectionId: connection.id }),
    });
    assert.equal(response.status, 200);
    const usage = await response.json();
    assert.equal(usage.bankedResetCredits, 1);
    assert.deepEqual(usage.paidCredits, {
      hasCredits: true,
      unlimited: false,
      overageLimitReached: false,
      balance: 4.5,
    });
    assert.equal(supportsProviderQuota(connection.provider, connection), true);
    const rows = parseQuotaData(connection.provider, usage);
    assert.equal(computeCanRedeemResetCredit(connection.provider, rows, { raw: usage }), true);
    assert.equal(rows.find((row: { name: string }) => row.name === "session")?.used, 36);
    assert.equal(
      rows.find((row: { name: string }) => row.name === "banked_reset_credits")?.creditCount,
      1
    );
  }
  assert.equal(daemon.closed(), 2);
  assert.equal(daemon.methods.filter((method) => method === "account/rateLimits/read").length, 2);
  assert.deepEqual(daemon.selections, []);
});

test("banked credit actions require a management credential even when dashboard login is optional", async () => {
  const daemon = mockDaemon(() => snapshot());
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    const listAnonymous = await list(connection.id, null);
    assert.equal(listAnonymous.status, 401);
    const redeemAnonymous = await redeem(connection.id, "unbound-selection", null);
    assert.equal(redeemAnonymous.status, 401);
    assert.equal((await list(connection.id, inferenceKey)).status, 403);
    assert.equal((await redeem(connection.id, "unbound-selection", inferenceKey)).status, 403);
  }
  assert.deepEqual(daemon.methods, []);
});

test("the authorized reset route consumes a specifically selected banked credit and returns fresh usage", async () => {
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    let remaining = 1;
    const daemon = mockDaemon(
      () => snapshot("fixture-account", remaining),
      () => {
        remaining = 0;
        return { outcome: "reset" };
      }
    );
    const listed = await list(connection.id);
    assert.equal(listed.status, 200);
    const detail = await listed.json();
    assert.equal(detail.availableCount, 1);
    const token = detail.credits[0].selectionToken;
    assert.equal(typeof token, "string");
    assert.notEqual(token, "fixture-credit");
    assert.equal(JSON.stringify(detail).includes("fixture-account"), false);
    const response = await redeem(connection.id, token);
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.outcome, "reset");
    assert.equal(result.usage.bankedResetCredits, 0);
    assert.deepEqual(daemon.selections, [
      { creditId: "fixture-credit", idempotencyKey: "fixture-attempt-id" },
    ]);
    assert.equal(daemon.closed(), 2);
  }
});

test("account changes, unbound selections and older daemon capabilities do not misreport a reset", async () => {
  const connection = await newConnection();
  let account = "fixture-account";
  const daemon = mockDaemon(() => snapshot(account));
  const listed = await list(connection.id);
  assert.equal(listed.status, 200);
  const currentToken = (await listed.json()).credits[0].selectionToken;
  account = "different-account";
  const mismatch = await redeem(connection.id, currentToken);
  assert.equal(mismatch.status, 409);
  assert.deepEqual(daemon.selections, []);

  account = "fixture-account";
  const response = await redeem(connection.id, currentToken);
  assert.equal(response.status, 501);
  assert.equal((await response.json()).code, "codex_app_server_method_unavailable");
  assert.equal(daemon.selections.length, 1);
});

test("a known balance with an unidentified account has no selectable reset credit", async () => {
  const connection = await newConnection();
  const daemon = mockDaemon(() => snapshot(null));
  const listed = await list(connection.id);
  assert.equal(listed.status, 200);
  const result = await listed.json();
  assert.equal(result.availableCount, 1);
  assert.deepEqual(result.credits, []);
  const response = await redeem(connection.id, "unbound-selection");
  assert.equal(response.status, 409);
  assert.deepEqual(daemon.selections, []);
});

test("a count without credit details or a bound account keeps the banked count read-only", async () => {
  for (const legacy of [false, true]) {
    const connection = await newConnection(legacy);
    const currentSnapshot = snapshot(legacy ? "fixture-account" : null);
    const daemon = mockDaemon(() => ({
      ...currentSnapshot,
      rateLimitResetCredits: { availableCount: 1, credits: null },
    }));
    const response = await readUsage(new Request(`http://localhost/api/usage/${connection.id}`), {
      params: Promise.resolve({ connectionId: connection.id }),
    });
    assert.equal(response.status, 200);
    const raw = await response.json();
    assert.equal(raw.bankedResetCredits, 1);
    const rows = parseQuotaData(connection.provider, raw);
    assert.equal(
      computeCanRedeemResetCredit(connection.provider, rows, {
        raw,
        codexTransport: legacy ? "app-server" : undefined,
      }),
      false
    );
    assert.deepEqual(daemon.selections, []);
  }
});

test("an ambiguous consume refreshes usage and refuses to spend a different credit on retry", async () => {
  const connection = await newConnection();
  let remaining = 1;
  const daemon = mockDaemon(
    () => snapshot("fixture-account", remaining),
    () => {
      remaining = 0;
      return lostReply;
    }
  );
  const detail = await (await list(connection.id)).json();
  const token = detail.credits[0].selectionToken;
  const first = await redeem(connection.id, token);
  assert.equal(first.status, 502);
  const unconfirmed = await first.json();
  assert.equal(unconfirmed.code, "codex_app_server_reset_unconfirmed");
  assert.equal(unconfirmed.usage.bankedResetCredits, 0);
  const retry = await redeem(connection.id, token);
  assert.equal(retry.status, 409);
  assert.equal((await retry.json()).usage.bankedResetCredits, 0);
  assert.deepEqual(daemon.selections, [
    { creditId: "fixture-credit", idempotencyKey: "fixture-attempt-id" },
  ]);
});

test("a committed reset with a changed account during refresh reports pending usage", async () => {
  const connection = await newConnection();
  let accountId = "fixture-account";
  const daemon = mockDaemon(
    () => snapshot(accountId),
    () => {
      accountId = "another-account";
      return { outcome: "reset" };
    }
  );
  const detail = await (await list(connection.id)).json();
  const response = await redeem(connection.id, detail.credits[0].selectionToken);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, outcome: "reset", refreshPending: true });
  assert.equal(daemon.selections.length, 1);
});
