/**
 * A passing (or unverifiable/skipped) connection test is the activation signal
 * for a connection that was never switched on (#11446: POST /api/providers
 * creates connections isActive:false). It must NOT turn back on a connection an
 * operator switched off on purpose: retesting a disabled connection (single test
 * or "retest selected") used to re-enable it, including pay-per-token ones.
 *
 * The management toggles (PUT /api/providers/[id] and the bulk PATCH
 * /api/providers) record the operator's intent in providerSpecificData, and
 * testSingleConnection() leaves such a connection off until an operator turns
 * it back on explicitly.
 *
 * All outbound provider validation traffic is stubbed (no real network), same
 * pattern as tests/unit/verified-connection-activation-11446.test.ts.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";
import { waitForConnectionFollowUps } from "../../src/lib/providers/connectionFollowUps.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-operator-disable-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "operator-disable-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const VALIDATION_BASE_URL = "https://proxy.operator-disable.example.com/v1";
// Initialize the production wrapper before installing the probe stub. Otherwise
// its first import replaces the stub and sends fake provider URLs to the proxy.
await import("../../open-sse/utils/proxyFetch.ts");
const originalFetch = globalThis.fetch;
// When set, every validation probe waits on this promise before answering, so a
// test can hold a connection test mid-probe while the operator acts.
let probeGate: Promise<void> | null = null;
let probesStarted = 0;
const probeFetch = (async (input: string | URL | Request) => {
  const url =
    typeof input === "string" ? input : input instanceof Request ? input.url : input.toString();
  if (url === `${VALIDATION_BASE_URL}/models`) {
    probesStarted++;
    if (probeGate) await probeGate;
    return new Response(JSON.stringify({ data: [] }), { status: 200 });
  }
  return new Response("not found", { status: 404 });
}) as typeof fetch;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const providerNodesRoute = await import("../../src/app/api/provider-nodes/route.ts");
const providersRoute = await import("../../src/app/api/providers/route.ts");
const providerByIdRoute = await import("../../src/app/api/providers/[id]/route.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const { OPERATOR_DISABLED_AT_KEY, isOperatorDisabled } =
  await import("../../src/lib/providers/operatorDisable.ts");

async function readJsonObject(response: Response): Promise<Record<string, unknown>> {
  const text = await response.text();
  try {
    const parsed = JSON.parse(text) as unknown;
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

async function createCompatibleNode(prefix: string): Promise<string> {
  const response = await providerNodesRoute.POST(
    await makeManagementSessionRequest("http://localhost/api/provider-nodes", {
      method: "POST",
      body: {
        type: "openai-compatible",
        name: `Operator Disable Node ${prefix}`,
        prefix,
        apiType: "chat",
        baseUrl: VALIDATION_BASE_URL,
      },
    })
  );
  const body = await readJsonObject(response);
  assert.equal(response.status, 201, `create provider-node failed: ${JSON.stringify(body)}`);
  return (body.node as { id: string }).id;
}

async function createConnection(nodeId: string, name: string): Promise<string> {
  const response = await providersRoute.POST(
    await makeManagementSessionRequest("http://localhost/api/providers", {
      method: "POST",
      body: { provider: nodeId, apiKey: "sk-operator-disable-test", name },
    })
  );
  const body = await readJsonObject(response);
  assert.equal(response.status, 201, `create connection failed: ${JSON.stringify(body)}`);
  return (body.connection as { id: string }).id;
}

async function setActive(connectionId: string, isActive: boolean): Promise<void> {
  const response = await providerByIdRoute.PUT(
    await makeManagementSessionRequest(`http://localhost/api/providers/${connectionId}`, {
      method: "PUT",
      body: { isActive },
    }),
    { params: Promise.resolve({ id: connectionId }) }
  );
  assert.equal(response.status, 200, `PUT isActive failed: ${await response.text()}`);
}

function readRow(connectionId: string): {
  isActive: number;
  psd: Record<string, unknown>;
  lastTested: string | null;
} {
  const row = core
    .getDbInstance()
    .prepare(
      "SELECT is_active, provider_specific_data, last_tested FROM provider_connections WHERE id = ?"
    )
    .get(connectionId) as {
    is_active: number;
    provider_specific_data: string | null;
    last_tested: string | null;
  };
  return {
    isActive: row.is_active,
    psd: row.provider_specific_data ? JSON.parse(row.provider_specific_data) : {},
    lastTested: row.last_tested,
  };
}

// Importing the routes installs the patched fetch. Put the probe in its place afterwards, so a
// test reaches it directly and does not depend on the real lookup of a fake host failing first.
globalThis.fetch = probeFetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("operator-disable intent remains authoritative if isActive is true", () => {
  assert.equal(
    isOperatorDisabled({
      isActive: true,
      providerSpecificData: { [OPERATOR_DISABLED_AT_KEY]: new Date().toISOString() },
    }),
    true
  );
});

test("a passing test does not re-enable a connection the operator switched off", async () => {
  const nodeId = await createCompatibleNode("opdisable-single");
  // Seed without the create route's background probe; this test owns the first verdict.
  const connection = await createProviderConnection({
    provider: nodeId,
    authType: "apikey",
    apiKey: "sk-operator-disable-test",
    name: "Operator Disable Single",
    isActive: false,
    testStatus: "unknown",
    providerSpecificData: { baseUrl: VALIDATION_BASE_URL },
  });
  assert.ok(connection);
  const connectionId = connection.id;

  // Never activated: the first passing test still activates it (#11446).
  const first = await testSingleConnection(connectionId);
  assert.equal(first.valid, true, `expected a passing test, got ${JSON.stringify(first)}`);
  assert.equal(readRow(connectionId).isActive, 1, "first passing test must activate");

  // Operator switches it off on purpose.
  await setActive(connectionId, false);
  assert.equal(readRow(connectionId).isActive, 0);
  assert.equal(typeof readRow(connectionId).psd[OPERATOR_DISABLED_AT_KEY], "string");

  // Re-testing must not turn it back on.
  const second = await testSingleConnection(connectionId);
  assert.equal(second.valid, true, `expected a passing test, got ${JSON.stringify(second)}`);
  assert.equal(
    readRow(connectionId).isActive,
    0,
    "a passing test must leave an operator-disabled connection disabled"
  );

  // Explicit operator re-enable clears the marker.
  await setActive(connectionId, true);
  const reenabled = readRow(connectionId);
  assert.equal(reenabled.isActive, 1);
  assert.equal(OPERATOR_DISABLED_AT_KEY in reenabled.psd, false);
});

test("bulk deactivation is also respected by a later passing test", async () => {
  const nodeId = await createCompatibleNode("opdisable-bulk");
  const connectionId = await createConnection(nodeId, "Operator Disable Bulk");
  assert.equal(await waitForConnectionFollowUps(10_000), true);
  assert.equal(readRow(connectionId).isActive, 1);

  const response = await providersRoute.PATCH(
    await makeManagementSessionRequest("http://localhost/api/providers", {
      method: "PATCH",
      body: { ids: [connectionId], isActive: false },
    })
  );
  assert.equal(response.status, 200, `bulk PATCH failed: ${await response.text()}`);
  assert.equal(readRow(connectionId).isActive, 0);

  const result = await testSingleConnection(connectionId);
  assert.equal(result.valid, true);
  assert.equal(
    readRow(connectionId).isActive,
    0,
    "a passing test must leave a bulk-disabled connection disabled"
  );
});

test("a skipped (unverifiable) test does not re-enable an operator-disabled connection", async () => {
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO provider_connections
     (id, provider, auth_type, name, api_key, is_active, test_status,
      provider_specific_data, created_at, updated_at)
     VALUES (?, ?, 'apikey', ?, ?, 0, 'active', ?, ?, ?)`
  ).run(
    "operator-disabled-skip-connection",
    "totally-unregistered-test-provider-opdisable",
    "Operator Disable Skip",
    "sk-operator-disable-skip",
    JSON.stringify({ [OPERATOR_DISABLED_AT_KEY]: now }),
    now,
    now
  );

  const result = await testSingleConnection("operator-disabled-skip-connection");
  assert.equal(result.skipped, true, `expected a skipped test, got ${JSON.stringify(result)}`);
  assert.equal(
    readRow("operator-disabled-skip-connection").isActive,
    0,
    "an unverifiable test must leave an operator-disabled connection disabled"
  );
});

test("an explicit test waits for the auto-test of the same connection", async () => {
  // POST /api/providers starts an auto-test as a follow-up and the onboarding wizard asks for the
  // explicit test right after it answers. Probing twice at once makes the second probe snapshot
  // health the first has not persisted, so its guarded write is deferred and a working key is
  // reported as failed. Holding the first probe shows whether the second waits or races it.
  let releaseProbe: () => void = () => {};
  probeGate = new Promise<void>((resolve) => {
    releaseProbe = resolve;
  });
  try {
    const nodeId = await createCompatibleNode("probe-wait");
    const connectionId = await createConnection(nodeId, "Probe Wait");

    const explicit = testSingleConnection(connectionId);
    // Let the explicit test reach its wait while the auto-test probe is still held.
    await new Promise((resolve) => setTimeout(resolve, 50));
    releaseProbe();
    const result = await explicit;
    assert.equal(await waitForConnectionFollowUps(10_000), true, "the auto-test settles");

    assert.notEqual(result.skipped, true, `expected a real probe, got ${JSON.stringify(result)}`);
    assert.equal(result.valid, true, `expected the key to pass, got ${JSON.stringify(result)}`);
    assert.ok(result.testedAt, "the explicit test reports its own timestamp");
    assert.equal(typeof readRow(connectionId).lastTested, "string");
  } finally {
    releaseProbe();
    probeGate = null;
  }
});

test("two explicit tests behind the auto-test run one after the other", async () => {
  let releaseProbe: () => void = () => {};
  probeGate = new Promise<void>((resolve) => {
    releaseProbe = resolve;
  });
  try {
    const nodeId = await createCompatibleNode("probe-queue");
    const connectionId = await createConnection(nodeId, "Probe Queue");

    const explicit = [testSingleConnection(connectionId), testSingleConnection(connectionId)];
    // Let both reach their wait while the auto-test probe is still held.
    await new Promise((resolve) => setTimeout(resolve, 50));
    releaseProbe();
    const results = await Promise.all(explicit);
    assert.equal(await waitForConnectionFollowUps(10_000), true, "the auto-test settles");

    for (const result of results) {
      assert.notEqual(result.skipped, true, `expected a real probe, got ${JSON.stringify(result)}`);
      assert.equal(result.valid, true, `expected the key to pass, got ${JSON.stringify(result)}`);
    }
    assert.equal(readRow(connectionId).lastTested, results[1].testedAt, "the last in line wins");
  } finally {
    releaseProbe();
    probeGate = null;
  }
});

// Takes about 10 s: it goes through the real wait limit. The 60 s below only ends a broken run.
test("a stuck probe holds back later tests only up to the wait limit", async () => {
  let releaseProbe: () => void = () => {};
  let limit: ReturnType<typeof setTimeout> | undefined;
  let explicit: ReturnType<typeof testSingleConnection>[] = [];
  probeGate = new Promise<void>((resolve) => {
    releaseProbe = resolve;
  });
  try {
    const nodeId = await createCompatibleNode("probe-stuck");
    const startedBefore = probesStarted;
    const connectionId = await createConnection(nodeId, "Probe Stuck");
    for (let i = 0; i < 1200 && probesStarted === startedBefore; i++) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    assert.equal(probesStarted, startedBefore + 1, "the auto-test probe is held");
    probeGate = null; // only the auto-test stays held

    explicit = [testSingleConnection(connectionId), testSingleConnection(connectionId)];
    const results = await Promise.race([
      Promise.all(explicit),
      new Promise<null>((resolve) => {
        limit = setTimeout(() => resolve(null), 60_000);
      }),
    ]);
    assert.ok(results, "later tests must not wait for the stuck probe forever");
    for (const result of results) {
      assert.notEqual(result.skipped, true, `expected a real probe, got ${JSON.stringify(result)}`);
      assert.equal(result.valid, true, `expected the key to pass, got ${JSON.stringify(result)}`);
    }

    releaseProbe();
    assert.equal(await waitForConnectionFollowUps(10_000), true, "the auto-test settles");
    assert.equal(
      readRow(connectionId).lastTested,
      results[1].testedAt,
      "the stuck probe must not overwrite the newer verdict"
    );
  } finally {
    clearTimeout(limit);
    releaseProbe();
    probeGate = null;
    await Promise.allSettled(explicit);
  }
});

test("an operator disable during an in-flight probe is not undone when the probe passes", async () => {
  // The probe of a connection test can take seconds, and POST /api/providers
  // fires one in the background on create. When the operator switched the
  // connection off while such a probe was still in flight, the test decided on
  // the snapshot it read before the probe and turned the connection back on
  // (this race made the two tests above flaky in CI).
  let releaseProbe: () => void = () => {};
  probeGate = new Promise<void>((resolve) => {
    releaseProbe = resolve;
  });
  try {
    const nodeId = await createCompatibleNode("opdisable-inflight");
    const connectionId = await createConnection(nodeId, "Operator Disable In-Flight");
    assert.equal(readRow(connectionId).isActive, 0, "a new connection starts inactive");

    const inFlight = testSingleConnection(connectionId);
    // Let the test read its snapshot and reach the gated probe.
    await new Promise((resolve) => setTimeout(resolve, 50));

    await setActive(connectionId, false);
    assert.equal(typeof readRow(connectionId).psd[OPERATOR_DISABLED_AT_KEY], "string");

    releaseProbe();
    const result = await inFlight;
    assert.equal(result.valid, true, `expected a passing test, got ${JSON.stringify(result)}`);
    // The probe that was held is the creation auto-test; this explicit call waited for it and
    // then ran on its own, so it reports its own timestamp. What must not change is the row:
    // the held probe's write was suppressed, and the operator disable still stands.
    assert.equal(typeof result.testedAt, "string");
    // The create route's background auto-test was held by the same gate.
    assert.equal(await waitForConnectionFollowUps(10_000), true);

    const row = readRow(connectionId);
    assert.equal(row.isActive, 0, "an in-flight passing probe must not undo an operator disable");
    assert.equal(typeof row.psd[OPERATOR_DISABLED_AT_KEY], "string");
  } finally {
    releaseProbe();
    probeGate = null;
  }
});

test("a probe overtaken by an operator disable returns its verdict without a test date", async () => {
  const nodeId = await createCompatibleNode("opdisable-verdict");
  // Seeded directly, so the held probe is the explicit test's own and not a creation auto-test.
  const connection = await createProviderConnection({
    provider: nodeId,
    authType: "apikey",
    apiKey: "sk-operator-disable-verdict",
    name: "Operator Disable Verdict",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: VALIDATION_BASE_URL },
  });
  assert.ok(connection);
  const connectionId = connection.id;
  assert.equal(readRow(connectionId).lastTested, null);

  let releaseProbe: () => void = () => {};
  probeGate = new Promise<void>((resolve) => {
    releaseProbe = resolve;
  });
  let inFlight: ReturnType<typeof testSingleConnection> | undefined;
  try {
    const startedBefore = probesStarted;
    inFlight = testSingleConnection(connectionId);
    for (let i = 0; i < 1200 && probesStarted === startedBefore; i++) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
    assert.equal(probesStarted, startedBefore + 1, "the explicit test's own probe is held");

    await setActive(connectionId, false);
    releaseProbe();
    const result = await inFlight;

    assert.equal(result.valid, true, `expected a passing test, got ${JSON.stringify(result)}`);
    assert.equal(result.testedAt, null, "nothing was saved, so there is no test date to report");
    const row = readRow(connectionId);
    assert.equal(row.lastTested, null, "the overtaken probe must not write its result");
    assert.equal(row.isActive, 0);
    assert.equal(typeof row.psd[OPERATOR_DISABLED_AT_KEY], "string");
  } finally {
    releaseProbe();
    probeGate = null;
    await Promise.allSettled([inFlight]);
  }
});
