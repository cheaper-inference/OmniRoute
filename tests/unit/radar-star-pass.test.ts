import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";

import { encodePublicCred } from "../../open-sse/utils/publicCreds.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import {
  clearRadarStar,
  getRadarStarState,
  setRadarOptIn,
  setRadarStarGithubToken,
  setRadarStarUnlocked,
} from "../../src/lib/db/radar.ts";
import {
  ensureFreshStarPass,
  getRadarStarClientId,
  GITHUB_DEVICE_CODE_URL,
  GITHUB_DEVICE_TOKEN_URL,
  pollDeviceFlow,
  startDeviceFlow,
  verifyAndStore,
  verifyStarWithRadar,
} from "../../src/lib/radar/starPass.ts";

const clientId = "Iv1.0123456789abcdef";
const deviceCode = randomUUID();
const githubToken = randomUUID();
const verificationUri = "https://github.com/login/device";
const pass = `osp1.${randomUUID()}.test`;
const expiresAt = "2026-12-31T00:00:00.000Z";
const unlocked = { pass, login: "octo", expiresAt };
const emptyStar = { login: null, pass: null, passExpiresAt: null, githubToken: null };
const verifyUrl = "https://radar.omniroute.online/api/star/verify";

function mockFetch(status: number, body: unknown) {
  const calls: { url: string; init: RequestInit | undefined }[] = [];
  const fetchImpl: typeof fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return Response.json(body, { status });
  };
  return { calls, fetchImpl };
}

const noFetch: typeof fetch = async () => {
  assert.fail("unexpected fetch");
};

test.before(() => {
  delete process.env.RADAR_FEED_URL;
});
test.after(() => resetDbInstance());

test("the built-in OAuth app is available and accepts raw or encoded overrides", () => {
  assert.ok(getRadarStarClientId({}));
  assert.equal(getRadarStarClientId({ RADAR_STAR_GITHUB_CLIENT_ID: clientId }), clientId);
  assert.equal(
    getRadarStarClientId({ RADAR_STAR_GITHUB_CLIENT_ID: encodePublicCred(clientId) }),
    clientId
  );
});

test("starts GitHub device login without requesting scopes or a client secret", async () => {
  const mock = mockFetch(200, {
    device_code: deviceCode,
    user_code: "WDJB-MJHT",
    verification_uri: verificationUri,
    expires_in: 900,
    interval: 5,
  });
  assert.deepEqual(await startDeviceFlow({ clientId, fetchImpl: mock.fetchImpl }), {
    deviceCode,
    userCode: "WDJB-MJHT",
    verificationUri,
    expiresInSeconds: 900,
    intervalSeconds: 5,
  });
  assert.equal(mock.calls.length, 1);
  const { url, init } = mock.calls[0];
  assert.equal(url, GITHUB_DEVICE_CODE_URL);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("accept"), "application/json");
  assert.deepEqual(Object.fromEntries(new URLSearchParams(String(init?.body))), {
    client_id: clientId,
    scope: "",
  });
});

test("reports a missing OAuth client or an unavailable GitHub without leaking the response", async () => {
  const noClient = mockFetch(200, {});
  assert.deepEqual(await startDeviceFlow({ clientId: "", fetchImpl: noClient.fetchImpl }), {
    error: "not_configured",
  });
  assert.equal(noClient.calls.length, 0);
  for (const deps of [mockFetch(429, {}), mockFetch(200, { device_code: deviceCode })]) {
    assert.deepEqual(await startDeviceFlow({ clientId, fetchImpl: deps.fetchImpl }), {
      error: "github_unavailable",
    });
  }
});

test("polling translates GitHub device grant responses and sends the device grant parameters", async () => {
  const cases = [
    [{ error: "authorization_pending" }, { state: "pending" }],
    [
      { error: "slow_down", interval: 10 },
      { state: "slow_down", intervalSeconds: 10 },
    ],
    [{ error: "expired_token" }, { state: "expired" }],
    [{ error: "access_denied" }, { state: "denied" }],
    [
      { access_token: githubToken, token_type: "bearer" },
      { state: "token", githubToken },
    ],
    [{ error: "incorrect_device_code" }, { state: "github_unavailable" }],
  ];
  for (const [body, expected] of cases) {
    const mock = mockFetch(200, body);
    assert.deepEqual(
      await pollDeviceFlow(deviceCode, { clientId, fetchImpl: mock.fetchImpl }),
      expected
    );
    const { url, init } = mock.calls[0];
    assert.equal(url, GITHUB_DEVICE_TOKEN_URL);
    assert.equal(init?.method, "POST");
    assert.deepEqual(Object.fromEntries(new URLSearchParams(String(init?.body))), {
      client_id: clientId,
      device_code: deviceCode,
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
    });
  }
  assert.deepEqual(await pollDeviceFlow(deviceCode, { clientId, fetchImpl: noFetch }), {
    state: "github_unavailable",
  });
});

test("Radar sends the token to the verification endpoint and validates status and body together", async () => {
  const cases = [
    [200, unlocked, { state: "unlocked", ...unlocked }],
    [403, { error: "not_starred" }, { state: "not_starred" }],
    [401, { error: "github_token_invalid" }, { state: "token_invalid" }],
    [
      429,
      { error: "rate_limited", retryAfterSeconds: 17 },
      { state: "rate_limited", retryAfterSeconds: 17 },
    ],
    [502, {}, { state: "unavailable" }],
    [503, { error: "star_gate_not_configured" }, { state: "unavailable" }],
    [200, { ...unlocked, expiresAt: "sometime" }, { state: "unavailable" }],
    [401, { error: "different_error" }, { state: "unavailable" }],
    [404, null, { state: "unavailable" }],
  ] as const;
  for (const [status, body, expected] of cases) {
    const mock = mockFetch(status, body);
    assert.deepEqual(await verifyStarWithRadar(githubToken, mock), expected);
    const { url, init } = mock.calls[0];
    assert.equal(url, verifyUrl);
    assert.equal(init?.method, "POST");
    assert.equal(init?.redirect, "error");
    assert.equal(init?.body, JSON.stringify({ githubToken }));
  }
  assert.deepEqual(await verifyStarWithRadar(githubToken, { fetchImpl: noFetch }), {
    state: "unavailable",
  });
});

test("verification uses the configured Radar base URL", async (t) => {
  process.env.RADAR_FEED_URL = "https://radar-preview.example///";
  t.after(() => delete process.env.RADAR_FEED_URL);
  const mock = mockFetch(200, unlocked);
  await verifyStarWithRadar(githubToken, mock);
  assert.equal(mock.calls[0]?.url, "https://radar-preview.example/api/star/verify");
});

test("verification stores a pass, retains the token without a star, and forgets a revoked token", async () => {
  clearRadarStar();
  assert.equal((await verifyAndStore(githubToken, mockFetch(200, unlocked))).state, "unlocked");
  assert.deepEqual(getRadarStarState(), {
    login: "octo",
    pass,
    passExpiresAt: expiresAt,
    githubToken,
  });

  await verifyAndStore(githubToken, mockFetch(403, { error: "not_starred" }));
  assert.deepEqual(getRadarStarState(), { ...emptyStar, githubToken });

  await verifyAndStore(githubToken, mockFetch(401, { error: "github_token_invalid" }));
  assert.deepEqual(getRadarStarState(), emptyStar);
});

test("a verification already in flight cannot restore credentials after disconnect or opt-out", async () => {
  for (const disconnect of [clearRadarStar, () => setRadarOptIn(false)]) {
    setRadarOptIn(true);
    const { promise, resolve } = Promise.withResolvers<Response>();
    const attempt = verifyAndStore(githubToken, { fetchImpl: () => promise });
    disconnect();
    resolve(Response.json(unlocked));
    assert.deepEqual(await attempt, { state: "unavailable" });
    assert.deepEqual(getRadarStarState(), emptyStar);
  }
});

test("renews only inside the seven-day window and preserves the pass during temporary failures", async () => {
  const now = () => new Date("2026-12-26T00:00:00Z");
  const unused = mockFetch(502, {});
  clearRadarStar();
  setRadarStarGithubToken(githubToken);
  assert.equal(await ensureFreshStarPass({ ...unused, now }), "none");

  setRadarStarUnlocked({ login: "octo", pass, passExpiresAt: expiresAt });
  assert.equal(
    await ensureFreshStarPass({ ...unused, now: () => new Date("2026-12-24T00:00:00Z") }),
    "fresh"
  );
  assert.equal(unused.calls.length, 0);

  const renewal = {
    ...unlocked,
    pass: `osp1.${randomUUID()}.renewed`,
    expiresAt: "2027-01-25T00:00:00Z",
  };
  const successful = mockFetch(200, renewal);
  assert.equal(await ensureFreshStarPass({ ...successful, now }), "renewed");
  assert.equal(successful.calls.length, 1);
  assert.equal(getRadarStarState().pass, renewal.pass);

  const afterRenewal = () => new Date("2027-01-26T00:00:00Z");
  assert.equal(
    await ensureFreshStarPass({ ...mockFetch(502, {}), now: afterRenewal }),
    "unavailable"
  );
  assert.equal(getRadarStarState().pass, renewal.pass);
  assert.equal(
    await ensureFreshStarPass({ ...mockFetch(403, { error: "not_starred" }), now: afterRenewal }),
    "locked"
  );
  assert.deepEqual(getRadarStarState(), { ...emptyStar, githubToken });
});
