import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import test from "node:test";

import { SignJWT } from "jose";

import { encodePublicCred } from "../../open-sse/utils/publicCreds.ts";

process.env.INITIAL_PASSWORD = randomUUID();
process.env.JWT_SECRET = randomUUID();
process.env.STORAGE_ENCRYPTION_KEY = randomBytes(32).toString("hex");
process.env.RADAR_STAR_GITHUB_CLIENT_ID = encodePublicCred(randomUUID());
process.env.RADAR_FEED_URL = "https://radar.example.test";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const db = await import("../../src/lib/db/radar.ts");

const deviceCode = randomUUID();
const githubToken = "gho_" + randomUUID();
const pass = "osp1." + randomUUID() + "." + randomUUID();
const expiresAt = "2099-12-31T00:00:00.000Z";
const unlocked = { state: "unlocked", login: "octo", expiresAt };
const deviceResponse = {
  device_code: deviceCode,
  user_code: "ABCD-EFGH",
  verification_uri: "https://github.com/login/device",
  expires_in: 900,
  interval: 5,
};

const cookie = await new SignJWT({ authenticated: true })
  .setProtectedHeader({ alg: "HS256" })
  .setExpirationTime("1h")
  .sign(new TextEncoder().encode(process.env.JWT_SECRET));

function request(path: string, method: string, authenticated = true, body?: unknown): Request {
  return new Request("http://localhost:20128/api/radar/" + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(authenticated ? { Cookie: "auth_token=" + cookie } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function safeJson(response: Response, status = 200) {
  assert.equal(response.status, status);
  const body = await response.text();
  assert.doesNotMatch(body, /gho_|osp1\.|deviceCode|device_code/);
  assert.equal(body.includes(deviceCode), false);
  return JSON.parse(body);
}

test.beforeEach(() => {
  process.env.RADAR_ENABLED = "true";
  db.setRadarOptIn(true);
  db.clearRadarStar();
  db.setRadarStarGateFromHealth(null);
});

test.after(() => {
  resetDbInstance();
  delete process.env.STORAGE_ENCRYPTION_KEY;
});

test("star routes apply the flag before authentication, validation and external calls", async (t) => {
  const { POST: start } = await import("../../src/app/api/radar/star/start/route.ts");
  const { POST: poll } = await import("../../src/app/api/radar/star/poll/route.ts");
  const { POST: recheck } = await import("../../src/app/api/radar/star/recheck/route.ts");
  const { DELETE: disconnect } = await import("../../src/app/api/radar/star/route.ts");
  const fetchSpy = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 500 })
  );
  for (const [handler, path, method] of [
    [start, "star/start", "POST"],
    [poll, "star/poll", "POST"],
    [recheck, "star/recheck", "POST"],
    [disconnect, "star", "DELETE"],
  ] as const) {
    process.env.RADAR_ENABLED = "false";
    await safeJson(await handler(request(path, method, false, { invalid: true })), 404);
    process.env.RADAR_ENABLED = "true";
    await safeJson(await handler(request(path, method, false, { invalid: true })), 401);
  }
  assert.equal(fetchSpy.mock.callCount(), 0);
});

test("start validates the body and returns instructions with an opaque flow ID", async (t) => {
  const { POST } = await import("../../src/app/api/radar/star/start/route.ts");
  const fetchSpy = t.mock.method(globalThis, "fetch", async () => Response.json(deviceResponse));
  await safeJson(await POST(request("star/start", "POST", true, { clientId: "ignored" })), 400);
  assert.equal(fetchSpy.mock.callCount(), 0);

  const body = await safeJson(await POST(request("star/start", "POST")));
  assert.match(body.flowId, /^[a-f\d-]{36}$/);
  assert.deepEqual(body, {
    flowId: body.flowId,
    userCode: "ABCD-EFGH",
    verificationUri: "https://github.com/login/device",
    expiresInSeconds: 900,
    intervalSeconds: 5,
  });

  const configured = process.env.RADAR_STAR_GITHUB_CLIENT_ID;
  process.env.RADAR_STAR_GITHUB_CLIENT_ID = encodePublicCred(" ");
  try {
    const unavailable = await safeJson(await POST(request("star/start", "POST")), 503);
    assert.equal(unavailable.error.code, "star_not_configured");
    assert.equal(fetchSpy.mock.callCount(), 1);
  } finally {
    process.env.RADAR_STAR_GITHUB_CLIENT_ID = configured;
  }

  fetchSpy.mock.mockImplementation(async () => new Response(null, { status: 429 }));
  await safeJson(await POST(request("star/start", "POST")), 502);
});

test("start and recheck contact neither GitHub nor Radar while Radar requires no star", async (t) => {
  const { POST: start } = await import("../../src/app/api/radar/star/start/route.ts");
  const { POST: recheck } = await import("../../src/app/api/radar/star/recheck/route.ts");
  const fetchSpy = t.mock.method(globalThis, "fetch", async () => Response.json(deviceResponse));
  db.setRadarStarGateFromHealth({ mode: "off", enforceAfter: null });

  for (const [handler, path] of [
    [start, "star/start"],
    [recheck, "star/recheck"],
  ] as const) {
    const body = await safeJson(await handler(request(path, "POST")), 409);
    assert.equal(body.error.code, "star_not_required");
  }
  await safeJson(await start(request("star/start", "POST", true, { clientId: "ignored" })), 400);
  await safeJson(await start(request("star/start", "POST", false)), 401);
  assert.equal(fetchSpy.mock.callCount(), 0);

  db.setRadarStarGateFromHealth({ mode: "enforce", enforceAfter: expiresAt });
  const body = await safeJson(await start(request("star/start", "POST")));
  assert.equal(body.userCode, "ABCD-EFGH");
  assert.equal(fetchSpy.mock.callCount(), 1);
});

test("poll rejects invalid input and unknown flows and returns only the public state", async (t) => {
  const { POST: start } = await import("../../src/app/api/radar/star/start/route.ts");
  const { POST: poll } = await import("../../src/app/api/radar/star/poll/route.ts");

  const replies = [
    Response.json({ error: "authorization_pending" }),
    Response.json({ error: "slow_down", interval: 10 }),
    new Response(null, { status: 502 }),
    Response.json({ error: "access_denied" }),
    Response.json({ error: "expired_token" }),
  ];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    if (url.endsWith("/login/device/code")) return Response.json(deviceResponse);
    assert.ok(init.body instanceof URLSearchParams);
    assert.equal(init.body.get("device_code"), deviceCode);
    const response = replies.shift();
    assert.ok(response);
    return response;
  });

  const pollFlow = (flowId: string) => poll(request("star/poll", "POST", true, { flowId }));
  await safeJson(await poll(request("star/poll", "POST", true, {})), 400);
  await safeJson(await pollFlow(randomUUID()), 404);
  const { flowId } = await safeJson(await start(request("star/start", "POST")));
  for (const expected of [
    { state: "pending" },
    { state: "slow_down", intervalSeconds: 10 },
    { state: "unavailable" },
    { state: "denied" },
  ]) {
    assert.deepEqual(await safeJson(await pollFlow(flowId)), expected);
  }
  await safeJson(await pollFlow(flowId), 404);
  const next = await safeJson(await start(request("star/start", "POST")));
  assert.deepEqual(await safeJson(await pollFlow(next.flowId)), { state: "expired" });
  await safeJson(await pollFlow(next.flowId), 404);
});

test("verification stores credentials, supports recheck, and disconnect removes them", async (t) => {
  const { POST: start } = await import("../../src/app/api/radar/star/start/route.ts");
  const { POST: poll } = await import("../../src/app/api/radar/star/poll/route.ts");
  const { POST: recheck } = await import("../../src/app/api/radar/star/recheck/route.ts");
  const { DELETE: disconnect } = await import("../../src/app/api/radar/star/route.ts");

  const verification = [
    Response.json({ error: "github_token_invalid" }, { status: 401 }),
    Response.json({ error: "rate_limited", retryAfterSeconds: 17 }, { status: 429 }),
    Response.json({ error: "github_unavailable" }, { status: 502 }),
    Response.json({ error: "not_starred" }, { status: 403 }),
    Response.json({ login: "octo", expiresAt, pass }),
    Response.json({ login: "octo", expiresAt, pass }),
  ];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    if (url.endsWith("/login/device/code")) return Response.json(deviceResponse);
    if (url.endsWith("/login/oauth/access_token")) {
      return Response.json({ access_token: githubToken, token_type: "bearer" });
    }
    assert.equal(url, "https://radar.example.test/api/star/verify");
    assert.deepEqual(JSON.parse(String(init.body)), { githubToken });
    const result = verification.shift();
    assert.ok(result);
    return result;
  });

  const recheckRequest = () => request("star/recheck", "POST");
  assert.equal(
    (await safeJson(await recheck(recheckRequest()), 409)).error.code,
    "star_login_required"
  );
  for (const expected of [
    { state: "token_invalid" },
    { state: "rate_limited", retryAfterSeconds: 17 },
    { state: "unavailable" },
    { state: "not_starred" },
  ]) {
    const { flowId } = await safeJson(await start(request("star/start", "POST")));
    const result = await poll(request("star/poll", "POST", true, { flowId }));
    assert.deepEqual(await safeJson(result), expected);
  }
  assert.deepEqual(await safeJson(await recheck(recheckRequest())), unlocked);
  const authorized = await safeJson(await start(request("star/start", "POST")));
  assert.deepEqual(
    await safeJson(await poll(request("star/poll", "POST", true, { flowId: authorized.flowId }))),
    unlocked
  );
  assert.equal(db.getRadarStarState().pass === pass, true);
  assert.equal(db.getRadarStarState().githubToken === githubToken, true);

  const pending = await safeJson(await start(request("star/start", "POST")));
  assert.deepEqual(await safeJson(await disconnect(request("star", "DELETE"))), { ok: true });
  await safeJson(await poll(request("star/poll", "POST", true, { flowId: pending.flowId })), 404);
  assert.deepEqual(db.getRadarStarState(), {
    login: null,
    pass: null,
    passExpiresAt: null,
    githubToken: null,
  });
});

test("device flows expire at their own deadline and retain at most sixteen codes", async () => {
  const { clearStarFlows, createFlow, deleteFlow, getFlow } =
    await import("../../src/lib/radar/starFlows.ts");
  clearStarFlows();

  const now = new Date("2026-12-01T00:00:00Z");
  const start = {
    deviceCode,
    userCode: deviceResponse.user_code,
    verificationUri: deviceResponse.verification_uri,
    expiresInSeconds: 60,
    intervalSeconds: 5,
  };
  const expired = createFlow({ ...start, expiresInSeconds: 1 }, now);
  const oneSecondLater = new Date(now.getTime() + 1000);
  assert.equal(getFlow(expired, oneSecondLater), null);

  const ids = Array.from({ length: 17 }, () => createFlow(start, now));
  assert.equal(new Set(ids).size, 17);
  assert.equal(ids.filter((id) => getFlow(id, oneSecondLater)).length, 16);
  const latest = ids[16];
  assert.equal(getFlow(latest, oneSecondLater)?.deviceCode === deviceCode, true);
  deleteFlow(latest);
  assert.equal(getFlow(latest, now), null);
  clearStarFlows();
});

test("status reports the persisted gate state and only displays identity with a current pass", async () => {
  const { GET } = await import("../../src/app/api/radar/status/route.ts");
  const read = async () => (await safeJson(await GET(request("status", "GET")))).star;
  const empty = { login: null, expiresAt: null, enforceAfter: null };
  assert.deepEqual(await read(), { ...empty, state: "not_required" });

  db.setRadarStarGateFromHealth({ mode: "enforce", enforceAfter: expiresAt });
  assert.deepEqual(await read(), { ...empty, state: "announced", enforceAfter: expiresAt });

  db.setRadarStarGateFromHealth({ mode: "enforce", enforceAfter: null });
  assert.deepEqual(await read(), { ...empty, state: "locked" });
  db.setRadarStarUnlocked({ login: "octo", pass, passExpiresAt: "2000-01-01T00:00:00.000Z" });
  assert.deepEqual(await read(), { ...empty, state: "locked" });
  db.setRadarStarUnlocked({ login: "octo", pass, passExpiresAt: expiresAt });
  assert.deepEqual(await read(), { ...unlocked, enforceAfter: null });

  db.clearRadarStar();
  db.setRadarStarGateFromHealth(null);
  db.setRadarStarLastGateResult("star_required");
  assert.deepEqual(await read(), { ...empty, state: "locked" });
  db.setRadarStarGateFromHealth({ mode: "off", enforceAfter: null });
  assert.deepEqual(await read(), { ...empty, state: "not_required" });
});
