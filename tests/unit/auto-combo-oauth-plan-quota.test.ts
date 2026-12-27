/**
 * #23976: `auto/subscription` needs the quota of the plan, and the quota is read with the
 * account's OAuth token. An expired token is renewed for that reading, as it is for any request,
 * and a plan that is used up says when it comes back.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("auto-oauth-plan");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { __testing: quota } = await import("../../open-sse/services/autoCombo/freeAccessQuota.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");

const TOKEN_URL = "https://api.anthropic.com/v1/oauth/token";
const USAGE_URL = "https://api.anthropic.com/api/oauth/usage";
const HOUR = 3_600;

type PostHandler = (request: Request, context?: unknown) => Promise<Response>;

const after = (seconds: number) => new Date(Date.now() + seconds * 1_000).toISOString();

let openaiId = "";
let renewals = 0;

/** Anthropic's token and usage endpoints. Every model call stays in `h.calls`. */
function serveAnthropic({
  name,
  used = [10, 20],
  renew = () =>
    Response.json({ access_token: `new-${name}`, refresh_token: "next", expires_in: HOUR }),
}: {
  name: string;
  /** Percentage used of the 5-hour window and of the 7-day window. */
  used?: [number, number];
  renew?: () => Response;
}) {
  renewals = 0;
  h.installRecordingFetch();
  const dispatch = globalThis.fetch;
  globalThis.fetch = (async (url: RequestInfo | URL, init?: RequestInit) => {
    const target = String(url);
    if (target === TOKEN_URL) {
      renewals += 1;
      return renew();
    }
    if (target === USAGE_URL) {
      const valid = h.toPlainHeaders(init?.headers).authorization === `Bearer new-${name}`;
      if (!valid) return new Response(null, { status: 401 });
      return Response.json({
        five_hour: { utilization: used[0], resets_at: after(2 * HOUR) },
        seven_day: { utilization: used[1], resets_at: after(48 * HOUR) },
      });
    }
    if (!target.includes("/v1/messages")) return new Response(null, { status: 404 });
    return dispatch(url, init);
  }) as typeof fetch;
}

/** Tokens are unique per test, because the usage reader keeps its answers by token. */
const addPlan = (name: string, accessToken: string, tokenExpiresAt: string) =>
  createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    accessToken,
    refreshToken: `refresh-${name}`,
    tokenExpiresAt,
    isActive: true,
    testStatus: "active",
  });

async function ask(content = "hi", authKey?: string) {
  const response = await (chatRoute.POST as PostHandler)(
    h.buildRequest({
      url: "http://localhost/api/v1/chat/completions",
      authKey,
      body: { model: "auto/subscription", messages: [{ role: "user", content }] },
    })
  );
  return { status: response.status, headers: response.headers, text: await response.text() };
}

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  quota.cache.clear();
  // Keyless providers join these routes on their own; keep the pool to the accounts below.
  await h.settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  openaiId = String((await h.seedConnection("openai")).id);
});

test.after(() => h.cleanup());

test("a plan whose token expired is renewed, read and served", async () => {
  await addPlan("idle", "old-idle", after(-60));
  serveAnthropic({ name: "idle" });
  const { status, text } = await ask();
  assert.equal(status, 200, text);
  assert.deepEqual(h.authKeysSeen(), ["Bearer new-idle"]);
  assert.equal(renewals, 1);
});

test("two simultaneous requests renew the token once", async () => {
  await addPlan("pair", "old-pair", after(-60));
  serveAnthropic({ name: "pair" });
  const answers = await Promise.all([ask("one"), ask("two")]);
  assert.deepEqual(
    answers.map((answer) => answer.status),
    [200, 200]
  );
  assert.equal(renewals, 1);
});

test("a key neither renews nor waits for a plan it cannot use", async () => {
  await addPlan("other", "old-other", after(-60));
  serveAnthropic({ name: "other" });
  const key = await h.seedApiKey({ allowedConnections: [openaiId] });
  const { status, headers, text } = await ask("hi", key.key);
  assert.equal(renewals, 0);
  assert.equal(status, 503, text);
  assert.match(JSON.parse(text).error.message, /^No connected provider can serve/);
  assert.equal(headers.get("Retry-After"), null);
});

test("a token that cannot be renewed refuses the route until the next sign-in", async () => {
  const { id } = await addPlan("revoked", "old-revoked", after(-60));
  serveAnthropic({
    name: "revoked",
    renew: () => Response.json({ error: "invalid_grant" }, { status: 400 }),
  });
  const { status, text } = await ask();
  assert.deepEqual(h.calls, [], "no model may be called");
  assert.equal(status, 503, text);
  assert.ok(renewals > 0, "the renewal must have been tried");

  const tried = renewals;
  assert.equal((await ask("again")).status, 503);
  assert.equal(renewals, tried, "a renewal that just failed is not repeated on every request");

  const signedIn = { accessToken: "new-revoked", tokenExpiresAt: after(HOUR) };
  await updateProviderConnection(String(id), signedIn);
  const served = await ask("signed in");
  assert.equal(served.status, 200, served.text);
});

for (const [label, used, hours, exitCutoffPercent] of [
  ["one window used up", [100, 40], 2, undefined],
  ["both windows used up", [100, 100], 48, undefined],
  ["one window under the configured cutoff", [92, 40], 2, 10],
  ["one used up, the other under the configured cutoff", [100, 92], 48, 10],
] as const) {
  test(`a used-up plan says when it comes back: ${label}`, async () => {
    const name = `spent-${hours}-${exitCutoffPercent}`;
    await h.settingsDb.updateSettings({ subscriptionLadder: { exitCutoffPercent } });
    await addPlan(name, `new-${name}`, after(HOUR));
    serveAnthropic({ name, used: [...used] });
    const { status, headers, text } = await ask();
    assert.deepEqual(h.calls, [], "no model may be called");
    assert.equal(status, 503, text);
    assert.match(JSON.parse(text).error.message, /have no quota left/);
    const wait = Number(headers.get("Retry-After"));
    assert.ok(wait > hours * HOUR - 60 && wait <= hours * HOUR, `${wait}`);
  });
}
