// The quota of a personal Token Plan needs a console login. It is saved on the connection, renews
// itself, and every request goes to the fixed hosts of Alibaba.
import test from "node:test";
import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-quota-login-"));
process.env.DATA_DIR = DATA_DIR;
process.env.API_KEY_SECRET = "quota-login-test-secret";
process.env.STORAGE_ENCRYPTION_KEY = "quota-login-test-encryption-key-0123456789";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.QWEN_CLOUD_COOKIE;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById, mergeConnectionProviderSpecificData } =
  await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/providers/[id]/quota-login/route.ts");
const { fetchQwenTokenPlanQuota, invalidateQwenTokenPlanQuotaCache } =
  await import("../../open-sse/services/qwenTokenPlanQuotaFetcher.ts");
const { sanitizeProviderSpecificDataForResponse } =
  await import("../../src/lib/providers/requestDefaults.ts");

const PLAN = "qwen-cloud-token-plan";
const originalFetch = globalThis.fetch;

type Sent = { url: URL; headers: Headers; form: URLSearchParams };

const fresh = () => ({
  sent: [] as Sent[],
  issued: 0,
  validConsoleToken: "",
  refusesRenewal: false,
  hasPlan: true,
  /** The access token that the account ended early. */
  refusesAccessToken: "",
  /** Seconds. A short one makes the access token need a renewal right away. */
  lifetime: 1800,
  /** Paths that answer 503. */
  down: new Set<string>(),
  /** Paths that answer HTTP 400 with the rate limit code of Alibaba Cloud. */
  throttled: new Set<string>(),
  /** Runs before the answer of a request, so that a test can act while it is under way. */
  before: (_path: string): Promise<void> | void => {},
});

/** Alibaba, as far as the login needs it. A test can end tokens or refuse a renewal. */
const upstream = {
  ...fresh(),
  reset() {
    Object.assign(this, fresh());
  },
  to(pathname: string) {
    return this.sent.filter(({ url }) => url.pathname === pathname);
  },
  revoked() {
    return this.to("/v1/revoke").map(({ form }) => form.get("token"));
  },
};

/** Holds the next request to a path until the test lets it go, after `skip` others. */
function hold(path: string, skip = 0) {
  let release = () => {};
  const released = new Promise<void>((resolve) => (release = resolve));
  const reached = new Promise<void>((resolve) => {
    upstream.before = (sent) => {
      if (sent !== path || skip-- > 0) return;
      upstream.before = () => {};
      resolve();
      return released;
    };
  });
  return { reached, release };
}

const consoleAnswer = (data: unknown) =>
  Response.json({
    code: "200",
    data: { success: true, DataV2: { data: { code: "SUCCESS", success: true, data } } },
  });

function answer(request: Sent): Response {
  const { url, headers, form } = request;
  switch (url.pathname) {
    case "/v1/token": {
      const isRenewal = form.get("grant_type") === "refresh_token";
      if (isRenewal && upstream.refusesRenewal) {
        return Response.json({ error: "invalid_grant" }, { status: 400 });
      }
      const number = upstream.to("/v1/token").length;
      return Response.json({
        access_token: `access-${number}`,
        refresh_token: `refresh-${number}`,
        expires_in: upstream.lifetime,
        token_type: "Bearer",
      });
    }
    case "/v1/exchange":
      if (headers.get("authorization") === `Bearer ${upstream.refusesAccessToken}`) {
        return Response.json({ error: "invalid_grant" }, { status: 400 });
      }
      return Response.json({
        accessKeyId: "signing-id",
        accessKeySecret: "signing-secret",
        securityToken: "signing-token",
        expiration: "2099-01-01T00:00:00Z",
      });
    case "/modelstudio/cli/generateAccessToken":
      upstream.issued += 1;
      upstream.validConsoleToken = `console-${upstream.issued}`;
      return Response.json({ cliAccessToken: upstream.validConsoleToken });
    case "/cli/api.json": {
      if (headers.get("authorization") !== `Bearer ${upstream.validConsoleToken}`) {
        const errorCode = "BailianGateway.Login.NotLogined";
        return Response.json({ code: "200", data: { success: false, errorCode } });
      }
      const api = url.searchParams.get("api") ?? "";
      if (!upstream.hasPlan) return consoleAnswer(null);
      if (api.endsWith("/usage")) {
        return consoleAnswer({ per1MonthPercentage: 0.25, per1MonthResetTime: 1800000000000 });
      }
      if (api.endsWith("/subscription")) return consoleAnswer({ specCode: "pro" });
      return consoleAnswer({ pro: { monthly: 200000 } });
    }
    case "/v1/revoke":
      return Response.json({});
    // The gateway of a pasted cookie, here of another account with a smaller plan.
    case "/data/api.json": {
      const api = url.searchParams.get("api") ?? "";
      if (api.endsWith("/usage")) {
        return consoleAnswer({ per1MonthPercentage: 0.5, per1MonthResetTime: 1800000000000 });
      }
      if (api.endsWith("/subscription")) return consoleAnswer({ specCode: "lite" });
      return consoleAnswer({ lite: { monthly: 20000 } });
    }
    default:
      throw new Error(`Unexpected request: ${url.href}`);
  }
}

globalThis.fetch = (async (input: string | URL | Request, init: RequestInit = {}) => {
  const request = {
    url: new URL(String(input)),
    headers: new Headers(init.headers),
    form: new URLSearchParams(String(init.body ?? "")),
  };
  upstream.sent.push(request);
  await upstream.before(request.url.pathname);
  if (upstream.down.has(request.url.pathname)) return new Response("", { status: 503 });
  if (upstream.throttled.has(request.url.pathname)) {
    return Response.json({ Code: "Throttling.User", Message: "Slow down" }, { status: 400 });
  }
  return answer(request);
}) as typeof fetch;

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(DATA_DIR, { recursive: true });
  upstream.reset();
});
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function connect(provider = PLAN, settings: object = { region: "global-sg" }) {
  const { id } = await createProviderConnection({
    provider,
    authType: "apikey",
    name: "plan",
    apiKey: "plan-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: settings,
  });
  return String(id);
}

async function call(id: string, method: "GET" | "POST" | "DELETE", body?: object) {
  const request = await makeManagementSessionRequest(
    `http://localhost/api/providers/${id}/quota-login`,
    { method, ...(body ? { body } : {}) }
  );
  const response = await route[method](request, { params: Promise.resolve({ id }) });
  return { status: response.status, data: await response.json() };
}

/** Opens the address in "the browser" and answers what the listener of OmniRoute says. */
const open = (url: string) =>
  new Promise<number>((resolve, reject) => {
    http
      .get(url, (response) => {
        response.resume();
        response.on("end", () => resolve(response.statusCode ?? 0));
      })
      .on("error", reject);
  });

async function finished(id: string) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const { data } = await call(id, "GET");
    if (data.status !== "waiting" && data.status !== "working") return data;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error("The login did not finish");
}

/** Starts a login and lets "the browser" come back from it. */
async function comeBack(id: string) {
  const { data } = await call(id, "POST", {});
  const auth = new URL(data.authUrl);
  const callback = `${auth.searchParams.get("redirect_uri")}?code=the-code&state=${auth.searchParams.get("state")}`;
  assert.equal(await open(callback), 200);
  return auth;
}

async function logIn(id: string) {
  const auth = await comeBack(id);
  return { auth, result: await finished(id) };
}

const settingsOf = async (id: string) =>
  (await getProviderConnectionById(id))?.providerSpecificData as Record<string, unknown>;

async function quotaOf(id: string, settings?: Record<string, unknown>) {
  invalidateQwenTokenPlanQuotaCache(id);
  return fetchQwenTokenPlanQuota(id, {
    provider: PLAN,
    providerSpecificData: settings ?? (await settingsOf(id)),
  });
}

test("a browser login reads the quota and is kept encrypted", async () => {
  const id = await connect();
  const { auth, result } = await logIn(id);
  assert.deepEqual(result, { status: "done", loggedIn: true });

  assert.equal(auth.origin, "https://signin.alibabacloud.com");
  assert.match(
    auth.searchParams.get("redirect_uri")!,
    /^http:\/\/127\.0\.0\.1:\d+\/oauth\/callback$/
  );
  const { form, url } = upstream.to("/v1/token")[0];
  assert.equal(url.origin, "https://oauth.alibabacloud.com");
  assert.equal(form.get("code"), "the-code");
  assert.equal(form.get("redirect_uri"), auth.searchParams.get("redirect_uri"));
  assert.equal(
    createHash("sha256").update(form.get("code_verifier")!).digest("base64url"),
    auth.searchParams.get("code_challenge")
  );

  const quota = await quotaOf(id);
  assert.equal(quota?.percentUsed, 0.25);
  assert.equal(quota?.total, 200000);
  assert.equal(quota?.resetAt, new Date(1800000000000).toISOString());
  const usage = upstream.to("/cli/api.json").at(-1)!;
  assert.equal(usage.url.origin, "https://bailian-singapore-cs.alibabacloud.com");
  assert.equal(usage.form.get("region"), "ap-southeast-1");
  for (const { url: sent } of upstream.to("/cli/api.json")) {
    assert.match(sent.searchParams.get("api")!, /\/(?:usage|quota-config|subscription)$/);
  }

  const row = core
    .getDbInstance()
    .prepare("SELECT provider_specific_data AS data FROM provider_connections WHERE id = ?")
    .get(id) as { data: string };
  for (const secret of ["refresh-1", "access-1", "console-1"]) {
    assert.ok(!row.data.includes(secret), `${secret} is readable in the database`);
  }
  const shown = JSON.stringify(sanitizeProviderSpecificDataForResponse(await settingsOf(id)));
  assert.equal(shown, JSON.stringify({ region: "global-sg" }));
});

test("the signed request follows the rules of Alibaba Cloud", async () => {
  await logIn(await connect());
  const { url, headers } = upstream.to("/modelstudio/cli/generateAccessToken")[0];
  const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");
  const [, credential, names, signature] =
    /^ACS3-HMAC-SHA256 Credential=([^,]+),SignedHeaders=([^,]+),Signature=(\w+)$/.exec(
      headers.get("authorization")!
    )!;
  assert.equal(credential, "signing-id");
  const valueOf = (name: string) => (name === "host" ? url.host : headers.get(name));
  const canonical = [
    "POST",
    url.pathname,
    "",
    ...names.split(";").map((name) => `${name}:${valueOf(name)}`),
    "",
    names,
    sha256(""),
  ].join("\n");
  assert.equal(
    signature,
    createHmac("sha256", "signing-secret")
      .update(`ACS3-HMAC-SHA256\n${sha256(canonical)}`)
      .digest("hex")
  );
  assert.equal(headers.get("x-acs-security-token"), "signing-token");
  assert.equal(url.host, "modelstudio.ap-southeast-1.aliyuncs.com");
});

test("an ended login renews itself once, also for a caller with older settings", async () => {
  const id = await connect();
  upstream.lifetime = 1;
  await logIn(id);
  const before = await settingsOf(id);
  upstream.lifetime = 1800;
  upstream.validConsoleToken = "ended";

  const renewal = hold("/v1/token");
  const asked = upstream.to("/cli/api.json").length;
  const reading = Promise.all([quotaOf(id, before), quotaOf(id, before)]);
  await renewal.reached;
  // The second reader has to find the renewal of the first one under way.
  while (upstream.to("/cli/api.json").length < asked + 2) {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  await new Promise((resolve) => setTimeout(resolve, 20));
  renewal.release();
  const quotas = await reading;
  assert.deepEqual(
    quotas.map((quota) => quota?.percentUsed),
    [0.25, 0.25]
  );
  assert.equal(upstream.to("/v1/token").length, 2, "one renewal for both readers");
  assert.equal(upstream.to("/v1/token")[1].form.get("refresh_token"), "refresh-1");
  const after = await settingsOf(id);
  assert.equal(after.qwenConsoleRefreshToken, "refresh-2");
  assert.equal(after.qwenConsoleToken, upstream.validConsoleToken);

  // The renewal used refresh-1 up, and this caller still holds it.
  assert.equal((await quotaOf(id, before))?.percentUsed, 0.25);
  assert.equal(upstream.to("/v1/token").length, 2);
});

test("a login that another process renewed replaces the one in memory", async () => {
  const id = await connect();
  await logIn(id);
  upstream.validConsoleToken = "from-the-other-process";
  await mergeConnectionProviderSpecificData(id, {
    qwenConsoleToken: "from-the-other-process",
    qwenConsoleAccessTokenExpiresAt: Date.now() + 7200_000,
  });
  const issued = upstream.issued;
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
  assert.equal(upstream.issued, issued);
});

test("an access token that Alibaba still accepts only needs a new console token", async () => {
  const id = await connect();
  await logIn(id);
  upstream.validConsoleToken = "ended";
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
  assert.equal(upstream.to("/v1/token").length, 1);
  assert.equal(upstream.issued, 2);
});

test("a refused login is not sent again, and a new login replaces it", async () => {
  const id = await connect();
  upstream.lifetime = 1;
  await logIn(id);
  upstream.lifetime = 1800;
  upstream.validConsoleToken = "ended";
  upstream.refusesRenewal = true;
  assert.equal(await quotaOf(id), null);
  const sent = upstream.sent.length;
  assert.equal(await quotaOf(id), null);
  assert.equal(upstream.sent.length, sent);
  assert.equal((await call(id, "GET")).data.loggedIn, false, "the settings offer a new login");

  upstream.refusesRenewal = false;
  assert.equal((await logIn(id)).result.status, "done");
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
});

test("a rate limit does not end the login", async (t) => {
  const id = await connect();
  await logIn(id);
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  upstream.validConsoleToken = "ended";
  upstream.throttled.add("/modelstudio/cli/generateAccessToken");
  assert.equal(await quotaOf(id), null);
  assert.equal((await call(id, "GET")).data.loggedIn, true);
  upstream.throttled.clear();
  t.mock.timers.tick(31_000);
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
});

test("a console that does not answer is asked once, not by every reader", async (t) => {
  const id = await connect();
  await logIn(id);
  const connection = { provider: PLAN, providerSpecificData: await settingsOf(id) };
  const read = () => fetchQwenTokenPlanQuota(id, connection);
  const calls = () => upstream.to("/cli/api.json").length;
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  upstream.down.add("/cli/api.json");
  const before = calls();
  assert.deepEqual(await Promise.all([read(), read(), read()]), [null, null, null]);
  assert.equal(await read(), null);
  assert.equal(calls(), before + 1);

  upstream.down.clear();
  t.mock.timers.tick(31_000);
  assert.equal((await read())?.percentUsed, 0.25);
});

test("the proxy probe cannot discard the answer of a token request", async () => {
  const { connectionProxyTestOverride } =
    await import("../../open-sse/services/connectionProxyFetch.ts");
  // Nothing listens on this port, so the probe reports the proxy as down at once.
  const proxy = { type: "http", host: "127.0.0.1", port: 9 };
  connectionProxyTestOverride.resolveProxyForConnection = async () => ({ proxy });
  try {
    const id = await connect();
    const token = hold("/v1/token");
    await comeBack(id);
    await token.reached;
    await new Promise((resolve) => setTimeout(resolve, 300));
    token.release();
    await finished(id);
    // The next step needs the tokens of the answer.
    assert.equal(upstream.to("/v1/exchange").length, 1);
  } finally {
    connectionProxyTestOverride.resolveProxyForConnection = null;
  }
});

test("a console token that is refused right away is asked for again after an hour", async (t) => {
  const id = await connect();
  await logIn(id);
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  upstream.before = (path) => {
    if (path === "/cli/api.json") upstream.validConsoleToken = "never";
  };
  assert.equal(await quotaOf(id), null);
  const sent = upstream.sent.length;
  assert.equal(await quotaOf(id), null);
  assert.equal(upstream.sent.length, sent);

  upstream.before = () => {};
  t.mock.timers.tick(61 * 60_000);
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
});

test("a late refusal of an older token does not stop the newer one", async () => {
  const id = await connect();
  await logIn(id);
  upstream.validConsoleToken = "ended";
  // The first call is refused, and the one with the renewed token takes long.
  const slow = hold("/cli/api.json", 1);
  const late = quotaOf(id);
  await slow.reached;
  upstream.validConsoleToken = "ended again";
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
  slow.release();
  assert.equal(await late, null);
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
});

test("the address after the login can be pasted, and only the one of this login", async () => {
  const id = await connect();
  const { data } = await call(id, "POST", {});
  const auth = new URL(data.authUrl);
  const redirect = auth.searchParams.get("redirect_uri")!;
  const state = auth.searchParams.get("state")!;
  // Another page cannot complete a login that it did not start.
  assert.equal(await open(`${redirect}?code=foreign&state=foreign`), 200);
  for (const callbackUrl of ["nonsense", `${redirect}?code=x&state=foreign`]) {
    assert.equal((await call(id, "POST", { callbackUrl })).status, 400);
  }
  assert.equal((await call(id, "GET")).data.status, "waiting");

  const callbackUrl = `${redirect}?code=the-code&state=${state}`;
  const completed = await call(id, "POST", { callbackUrl });
  assert.deepEqual(completed.data, { status: "done", loggedIn: true });
  assert.equal((await call(id, "POST", { callbackUrl })).status, 409, "a login counts once");
  assert.equal(upstream.to("/v1/token").length, 1);
});

test("a login without a personal plan is not saved", async () => {
  const id = await connect();
  upstream.hasPlan = false;
  const { result } = await logIn(id);
  assert.equal(result.status, "failed");
  assert.match(result.error, /no personal Token Plan/);
  assert.equal(result.loggedIn, false);
  assert.deepEqual(upstream.revoked(), ["refresh-1"], "nobody keeps this login");
});

test("a console that does not answer is not an account without a plan", async () => {
  const id = await connect();
  upstream.down.add("/cli/api.json");
  const { result } = await logIn(id);
  assert.equal(result.status, "failed");
  assert.match(result.error, /did not return the quota/);
  assert.equal(result.loggedIn, false);
});

test("a login that is still under way cannot undo a logout", async () => {
  const id = await connect();
  const exchange = hold("/v1/exchange");
  await comeBack(id);
  await exchange.reached;
  assert.deepEqual((await call(id, "DELETE")).data, { status: "none", loggedIn: false });
  exchange.release();
  while (upstream.revoked().length === 0) await new Promise((resolve) => setTimeout(resolve, 10));
  assert.deepEqual(upstream.revoked(), ["refresh-1"]);
  assert.deepEqual(await settingsOf(id), { region: "global-sg" });
});

test("the login that was started last is the one that is kept", async () => {
  const id = await connect();
  const exchange = hold("/v1/exchange");
  await comeBack(id);
  await exchange.reached;
  assert.equal((await logIn(id)).result.status, "done");
  exchange.release();
  while (upstream.revoked().length === 0) await new Promise((resolve) => setTimeout(resolve, 10));
  assert.deepEqual(upstream.revoked(), ["refresh-1"]);
  assert.equal((await settingsOf(id)).qwenConsoleRefreshToken, "refresh-2");
});

test("logging out ends the login at Alibaba and removes it", async () => {
  const id = await connect();
  await logIn(id);
  assert.deepEqual((await call(id, "DELETE")).data, { status: "none", loggedIn: false });
  assert.deepEqual(upstream.revoked(), ["refresh-1"]);
  assert.deepEqual(await settingsOf(id), { region: "global-sg" });
  assert.equal(await quotaOf(id), null);
});

test("a renewed refresh token is saved before the next step can fail", async () => {
  const id = await connect();
  upstream.lifetime = 1;
  await logIn(id);
  upstream.validConsoleToken = "ended";
  upstream.down.add("/v1/exchange");
  assert.equal(await quotaOf(id), null);
  assert.equal((await settingsOf(id)).qwenConsoleRefreshToken, "refresh-2");
});

test("logging out during a renewal ends the renewed login and keeps nothing", async () => {
  const id = await connect();
  upstream.lifetime = 1;
  await logIn(id);
  upstream.validConsoleToken = "ended";
  const renewal = hold("/v1/token");
  const reading = quotaOf(id);
  await renewal.reached;
  const loggingOut = call(id, "DELETE");
  while ((await settingsOf(id)).qwenConsoleRefreshToken) {
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  renewal.release();
  await Promise.all([reading, loggingOut]);
  assert.deepEqual(upstream.revoked(), ["refresh-2"]);
  assert.deepEqual(await settingsOf(id), { region: "global-sg" });
});

test("a new login ends the one that it replaces", async () => {
  const id = await connect();
  await logIn(id);
  assert.equal((await logIn(id)).result.status, "done");
  while (upstream.revoked().length === 0) await new Promise((resolve) => setTimeout(resolve, 10));
  assert.deepEqual(upstream.revoked(), ["refresh-1"]);
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
});

test("a caller with settings from before a logout does not use its login", async () => {
  const id = await connect();
  await logIn(id);
  const before = await settingsOf(id);
  await call(id, "DELETE");
  const sent = upstream.sent.length;
  assert.equal(await quotaOf(id, before), null);
  assert.equal(upstream.sent.length, sent);
});

test("a reader does not wait for a slow renewal, and its answer is still kept", async (t) => {
  const id = await connect();
  upstream.lifetime = 1;
  await logIn(id);
  upstream.validConsoleToken = "ended";
  let release = () => {};
  const renewing = new Promise<void>((resolve) => {
    upstream.before = (path) => {
      // From here on only the wait for the renewal sets a timer.
      if (path === "/cli/api.json") t.mock.timers.enable({ apis: ["setTimeout"] });
      if (path !== "/v1/token") return;
      upstream.before = () => {};
      resolve();
      return new Promise<void>((done) => (release = done));
    };
  });
  const reading = quotaOf(id);
  await renewing;
  t.mock.timers.tick(11_000);
  assert.equal(await reading, null);
  t.mock.timers.reset();
  release();
  while ((await settingsOf(id)).qwenConsoleRefreshToken !== "refresh-2") {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
});

test("a token exchange that is refused asks for a new access token", async () => {
  const id = await connect();
  await logIn(id);
  upstream.validConsoleToken = "ended";
  upstream.refusesAccessToken = "access-1";
  assert.equal((await quotaOf(id))?.percentUsed, 0.25);
  assert.equal(upstream.to("/v1/token").length, 2);
});

test("a read from before a logout does not fill the cache after it", async () => {
  const id = await connect();
  await logIn(id);
  const usage = hold("/cli/api.json");
  const reading = quotaOf(id);
  await usage.reached;
  await call(id, "DELETE");
  usage.release();
  await reading;
  const connection = { provider: PLAN, providerSpecificData: await settingsOf(id) };
  assert.equal(await fetchQwenTokenPlanQuota(id, connection), null);
});

test("the cookie of another account does not get the limits of the login", async (t) => {
  const id = await connect();
  await logIn(id);
  const providerSpecificData = {
    ...(await settingsOf(id)),
    qwenCloudCookie: "login_qwencloud_ticket=other",
    qwenCloudSecToken: "sec",
  };
  const read = () => fetchQwenTokenPlanQuota(id, { provider: PLAN, providerSpecificData });
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  assert.equal((await read())?.total, 200000);
  upstream.down.add("/cli/api.json");
  t.mock.timers.tick(61_000);
  const quota = await read();
  assert.deepEqual([quota?.used, quota?.total], [10000, 20000]);
});

test("a plan of the China site logs in there, and the login does not serve another region", async () => {
  const id = await connect(PLAN, { region: "china-beijing" });
  const { auth } = await logIn(id);
  assert.equal(auth.origin, "https://signin.aliyun.com");
  assert.deepEqual([...new Set(upstream.sent.map(({ url }) => url.host))].sort(), [
    "bailian-cs.console.aliyun.com",
    "modelstudio.cn-beijing.aliyuncs.com",
    "oauth.aliyun.com",
  ]);
  const sent = upstream.sent.length;
  await mergeConnectionProviderSpecificData(id, { region: "global-sg" });
  assert.equal(await quotaOf(id), null);
  assert.equal((await call(id, "GET")).data.loggedIn, false);
  assert.equal(upstream.sent.length, sent);
});

test("only a Token Plan connection and an operator can start a login", async () => {
  assert.equal((await call(await connect("openai", {}), "POST", {})).status, 400);
  assert.equal((await call("missing", "POST", {})).status, 404);
  assert.equal((await call(await connect(), "POST", { other: true })).status, 400);
});
