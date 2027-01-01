import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-daily-check-in-"));
process.env.DATA_DIR = dataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const beforeReset = Date.parse("2026-11-29T15:59:59Z");
const checkInPath = "/v2/billing/meter/daily-checkin";
const campaignsPath = "/sash/api/v1/me/campaigns";

const codeBuddy = async (name: string, isActive = true) =>
  createProviderConnection({
    provider: "codebuddy-cn",
    authType: "oauth",
    email: `${name}@example.test`,
    accessToken: `test-${name}`,
    isActive,
  });

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("daily check-in is opt-in and at most once per active account across the UTC+8 reset", async (t) => {
  const { runDailyCheckIn } = await import("../../src/lib/services/dailyCheckIn.ts");
  const { setDailyCheckInEnabled, readDailyCheckInStatus } =
    await import("../../src/lib/db/dailyCheckIn.ts");
  const { acquireExclusiveConnectionLease } =
    await import("../../src/lib/db/exclusiveConnectionLeases.ts");
  await codeBuddy("first");
  await codeBuddy("second");
  await codeBuddy("inactive", false);
  const leased = await codeBuddy("leased");
  assert.ok(typeof leased.id === "string");
  t.mock.timers.enable({ apis: ["Date"], now: beforeReset });
  assert.equal(
    acquireExclusiveConnectionLease({
      leaseOwnerId: `vlo_${"L".repeat(43)}`,
      apiKeyId: "daily-credit-test-lease-key",
      provider: "codebuddy-cn",
      connectionId: leased.id,
    }).kind,
    "ACQUIRED"
  );

  const tokens: string[] = [];
  const fetchMock = t.mock.method(globalThis, "fetch", async (input, init) => {
    assert.equal(new URL(String(input)).origin, "https://copilot.tencent.com");
    assert.equal(new URL(String(input)).pathname, checkInPath);
    assert.equal(init?.method, "POST");
    assert.equal(init?.redirect, "error");
    const token = new Headers(init?.headers).get("authorization")!;
    tokens.push(token);
    return token === "Bearer test-first"
      ? Response.json({ code: 10001, data: null }, { status: 400 })
      : Response.json({ code: 0, data: { credit: 100 } });
  });

  await runDailyCheckIn();
  assert.equal(fetchMock.mock.callCount(), 0);
  setDailyCheckInEnabled("codebuddy-cn", true);
  await Promise.all([runDailyCheckIn(), runDailyCheckIn()]);
  await runDailyCheckIn();
  resetDbInstance();
  await runDailyCheckIn();
  assert.deepEqual(tokens.toSorted(), ["Bearer test-first", "Bearer test-second"]);
  assert.deepEqual(readDailyCheckInStatus()["codebuddy-cn"].outcomes, {
    "already-claimed": 1,
    claimed: 1,
  });

  t.mock.timers.setTime(beforeReset + 1000);
  await runDailyCheckIn();
  assert.equal(fetchMock.mock.callCount(), 4);
  setDailyCheckInEnabled("codebuddy-cn", false);
  t.mock.timers.setTime(beforeReset + 86_401_000);
  await runDailyCheckIn();
  assert.equal(fetchMock.mock.callCount(), 4);
});

test("Qoder uses device-bound OAuth and treats a replay as already collected", async (t) => {
  const { runDailyCheckIn } = await import("../../src/lib/services/dailyCheckIn.ts");
  const { setDailyCheckInEnabled, readDailyCheckInStatus } =
    await import("../../src/lib/db/dailyCheckIn.ts");
  await createProviderConnection({
    provider: "qoder",
    authType: "oauth",
    email: "device@example.test",
    accessToken: "test-device-token",
    providerSpecificData: { machineId: "test-device" },
  });
  await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "test-pat",
    apiKey: "pt-synthetic",
  });
  await createProviderConnection({
    provider: "qoder",
    authType: "oauth",
    email: "browser@example.test",
    accessToken: "test-browser-token",
  });
  t.mock.timers.enable({ apis: ["Date"], now: beforeReset });
  const calls: [string | undefined, string][] = [];
  let revokeDuringDiscovery = false;
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const url = new URL(String(input));
    const headers = new Headers(init?.headers);
    assert.equal(url.origin, "https://openapi.qoder.sh");
    assert.equal(headers.get("authorization"), "Bearer test-device-token");
    assert.equal(headers.get("cosy-machinetoken"), "test-device");
    assert.equal(headers.get("cosy-machinetype"), "5");
    calls.push([init?.method, url.pathname]);
    if (revokeDuringDiscovery) setDailyCheckInEnabled("qoder", false);
    return url.pathname === campaignsPath
      ? Response.json({
          campaigns: [
            { campaignId: "details", actionType: "VIEW_DETAILS", claimStatus: "CLAIMABLE" },
            { campaignId: "reward", actionType: "CLAIM_BENEFIT", claimStatus: "CLAIMABLE" },
            { campaignId: "another", actionType: "CLAIM_BENEFIT", claimStatus: "CLAIMABLE" },
          ],
        })
      : Response.json({ replayed: true, data: null });
  });

  await runDailyCheckIn();
  assert.deepEqual(calls, []);
  setDailyCheckInEnabled("qoder", true);
  await runDailyCheckIn();
  await runDailyCheckIn();
  assert.deepEqual(calls, [
    ["GET", campaignsPath],
    ["POST", `${campaignsPath}/reward/claim`],
  ]);
  assert.deepEqual(readDailyCheckInStatus().qoder.outcomes, { "already-claimed": 1 });

  revokeDuringDiscovery = true;
  t.mock.timers.setTime(beforeReset + 1000);
  await runDailyCheckIn();
  assert.deepEqual(calls.slice(2), [["GET", campaignsPath]]);
  assert.deepEqual(readDailyCheckInStatus().qoder, { enabled: false, outcomes: { skipped: 1 } });
});

test("daily check-in settings require management credentials even in open mode", async () => {
  const { GET, PATCH } = await import("../../src/app/api/settings/checkin/route.ts");
  const { isAlwaysProtectedPath } = await import("../../src/server/authz/routeGuard.ts");
  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  await updateSettings({ requireLogin: false });
  assert.equal(isAlwaysProtectedPath("/api/settings/checkin"), true);
  const url = "http://localhost/api/settings/checkin";
  assert.equal((await GET(new Request(url))).status, 401);
  assert.equal(
    (
      await PATCH(
        new Request(url, {
          method: "PATCH",
          body: JSON.stringify({ provider: "codebuddy-cn", enabled: true }),
        })
      )
    ).status,
    401
  );
});

test("the authenticated route validates and persists opt-in without contacting a provider", async (t) => {
  process.env.JWT_SECRET = "synthetic-daily-credit-check-in-test-key";
  const { GET, PATCH } = await import("../../src/app/api/settings/checkin/route.ts");
  const { mintDashboardSessionToken } =
    await import("../../src/shared/utils/dashboardSessionToken.ts");
  const token = await mintDashboardSessionToken(new TextEncoder().encode(process.env.JWT_SECRET));
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.error());
  const url = "http://localhost/api/settings/checkin";
  const headers = { cookie: `auth_token=${token}`, "content-type": "application/json" };
  const patch = (body: unknown) =>
    PATCH(new Request(url, { method: "PATCH", headers, body: JSON.stringify(body) }));

  assert.equal((await patch({ provider: "codebuddy-cn", enabled: "true" })).status, 400);
  assert.equal((await patch({ provider: "codebuddy-intl", enabled: true })).status, 400);
  assert.equal((await patch({ provider: "codebuddy-cn", enabled: true })).status, 200);
  const response = await GET(new Request(url, { headers }));
  assert.equal(response.status, 200);
  assert.equal((await response.json())["codebuddy-cn"].enabled, true);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("daily check-in skips a banned account that stays switched on (#21725)", async (t) => {
  const { runDailyCheckIn } = await import("../../src/lib/services/dailyCheckIn.ts");
  const { setDailyCheckInEnabled } = await import("../../src/lib/db/dailyCheckIn.ts");
  const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
  const banned = await codeBuddy("banned");
  await codeBuddy("allowed");
  await updateProviderConnection(String(banned.id), { testStatus: "banned" });
  t.mock.timers.enable({ apis: ["Date"], now: beforeReset + 10 * 86_400_000 });
  const tokens: string[] = [];
  t.mock.method(globalThis, "fetch", async (_input, init) => {
    tokens.push(String(new Headers(init?.headers).get("authorization")));
    return Response.json({ code: 0, data: { credit: 100 } });
  });

  setDailyCheckInEnabled("codebuddy-cn", true);
  await runDailyCheckIn();
  setDailyCheckInEnabled("codebuddy-cn", false);

  assert.ok(tokens.includes("Bearer test-allowed"));
  assert.ok(!tokens.includes("Bearer test-banned"));
});

test("WorkBuddy claims the Growth Buddy reward instead of the CN daily check-in", async (t) => {
  const { runDailyCheckIn } = await import("../../src/lib/services/dailyCheckIn.ts");
  const { setDailyCheckInEnabled, readDailyCheckInStatus } =
    await import("../../src/lib/db/dailyCheckIn.ts");
  const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
  const connection = await createProviderConnection({
    provider: "workbuddy",
    authType: "oauth",
    email: "workbuddy@example.test",
    accessToken: "test-workbuddy-token",
  });
  t.mock.timers.enable({ apis: ["Date"], now: beforeReset });

  const infoPath = "/v2/activity/growth/buddy/info";
  const claimPath = "/v2/activity/growth/buddy/travel/claim";
  const calls: Array<{
    method: string | undefined;
    path: string;
    product: string | null;
    productCode: string | null;
    body: string | undefined;
  }> = [];
  let buddyPending = true;
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const url = new URL(String(input));
    const headers = new Headers(init?.headers);
    assert.equal(url.origin, "https://www.workbuddy.ai");
    assert.equal(headers.get("x-product"), "WorkBuddy");
    assert.equal(headers.get("x-product-code"), "workbuddy");
    assert.equal(headers.get("authorization"), "Bearer test-workbuddy-token");
    calls.push({
      method: init?.method,
      path: url.pathname,
      product: headers.get("x-product"),
      productCode: headers.get("x-product-code"),
      body: init?.body === undefined ? undefined : String(init.body),
    });
    if (url.pathname === infoPath) {
      return Response.json({
        code: 0,
        data: buddyPending ? { buddy: { state: "arrived", record_id: 7 } } : {},
      });
    }
    assert.equal(url.pathname, claimPath);
    return Response.json({ code: 0, data: { reward_credit: 30 } });
  });

  setDailyCheckInEnabled("workbuddy", true);
  await runDailyCheckIn();
  assert.deepEqual(
    calls.map((c) => [c.method, c.path]),
    [
      ["GET", infoPath],
      ["POST", claimPath],
    ]
  );
  assert.equal(calls[0].product, "WorkBuddy");
  assert.equal(calls[0].productCode, "workbuddy");
  assert.equal(calls[1].product, "WorkBuddy");
  assert.equal(calls[1].productCode, "workbuddy");
  assert.ok(calls[1].body?.includes("record_id"));
  assert.deepEqual(readDailyCheckInStatus().workbuddy.outcomes, { claimed: 1 });

  // Second day: no pending buddy -> the info poll runs, no claim POST is sent.
  buddyPending = false;
  t.mock.timers.setTime(beforeReset + 86_401_000);
  calls.length = 0;
  await runDailyCheckIn();
  assert.deepEqual(
    calls.map((c) => [c.method, c.path]),
    [["GET", infoPath]]
  );
  assert.deepEqual(readDailyCheckInStatus().workbuddy.outcomes, { ineligible: 1 });

  setDailyCheckInEnabled("workbuddy", false);
  await updateProviderConnection(String(connection.id), { isActive: false });
});

test("WorkBuddy maps an already-claimed Growth Buddy response to already-claimed", async (t) => {
  const { runDailyCheckIn } = await import("../../src/lib/services/dailyCheckIn.ts");
  const { setDailyCheckInEnabled, readDailyCheckInStatus } =
    await import("../../src/lib/db/dailyCheckIn.ts");
  const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
  const connection = await createProviderConnection({
    provider: "workbuddy",
    authType: "oauth",
    email: "workbuddy-claimed@example.test",
    accessToken: "test-workbuddy-claimed-token",
  });
  t.mock.timers.enable({ apis: ["Date"], now: beforeReset + 2 * 86_401_000 });
  t.mock.method(globalThis, "fetch", async (input) => {
    const url = new URL(String(input));
    if (url.pathname === "/v2/activity/growth/buddy/info") {
      return Response.json({ code: 0, data: { buddy: { state: "idle" } } });
    }
    return Response.json({ code: 10001, msg: "already claimed", data: null });
  });

  setDailyCheckInEnabled("workbuddy", true);
  await runDailyCheckIn();
  assert.deepEqual(readDailyCheckInStatus().workbuddy.outcomes, { "already-claimed": 1 });
  setDailyCheckInEnabled("workbuddy", false);
  await updateProviderConnection(String(connection.id), { isActive: false });
});

test("WorkBuddy does not claim when the info payload has an unparseable buddy", async (t) => {
  const { runDailyCheckIn } = await import("../../src/lib/services/dailyCheckIn.ts");
  const { setDailyCheckInEnabled, readDailyCheckInStatus } =
    await import("../../src/lib/db/dailyCheckIn.ts");
  const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
  const connection = await createProviderConnection({
    provider: "workbuddy",
    authType: "oauth",
    email: "workbuddy-malformed@example.test",
    accessToken: "test-workbuddy-malformed-token",
  });
  t.mock.timers.enable({ apis: ["Date"], now: beforeReset + 4 * 86_401_000 });
  const paths: string[] = [];
  t.mock.method(globalThis, "fetch", async (input) => {
    paths.push(new URL(String(input)).pathname);
    return Response.json({ code: 0, data: { buddy: "not-an-object" } });
  });

  setDailyCheckInEnabled("workbuddy", true);
  await runDailyCheckIn();
  assert.deepEqual(paths, ["/v2/activity/growth/buddy/info"]);
  assert.deepEqual(readDailyCheckInStatus().workbuddy.outcomes, { failed: 1 });
  setDailyCheckInEnabled("workbuddy", false);
  await updateProviderConnection(String(connection.id), { isActive: false });
});

test("WorkBuddy skips the claim when eligibility is revoked during the info poll", async (t) => {
  const { runDailyCheckIn } = await import("../../src/lib/services/dailyCheckIn.ts");
  const { setDailyCheckInEnabled, readDailyCheckInStatus } =
    await import("../../src/lib/db/dailyCheckIn.ts");
  const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
  const connection = await createProviderConnection({
    provider: "workbuddy",
    authType: "oauth",
    email: "workbuddy-revoked@example.test",
    accessToken: "test-workbuddy-revoked-token",
  });
  t.mock.timers.enable({ apis: ["Date"], now: beforeReset + 3 * 86_401_000 });
  const paths: string[] = [];
  t.mock.method(globalThis, "fetch", async (input) => {
    const url = new URL(String(input));
    paths.push(url.pathname);
    // Revoke consent while the info request is in flight: the claim must re-check.
    setDailyCheckInEnabled("workbuddy", false);
    return Response.json({ code: 0, data: { buddy: { state: "arrived", record_id: 9 } } });
  });

  setDailyCheckInEnabled("workbuddy", true);
  await runDailyCheckIn();
  assert.deepEqual(paths, ["/v2/activity/growth/buddy/info"]);
  assert.deepEqual(readDailyCheckInStatus().workbuddy.outcomes, { skipped: 1 });
  setDailyCheckInEnabled("workbuddy", false);
  await updateProviderConnection(String(connection.id), { isActive: false });
});
