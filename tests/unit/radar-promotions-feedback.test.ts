import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { SignJWT } from "jose";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import {
  clearRadarStar,
  getRadarSettings,
  setRadarOptIn,
  setRadarStarUnlocked,
} from "../../src/lib/db/radar.ts";
import { resolveReferralPresentation } from "../../src/lib/radar/promotionsCompute.ts";
import { parseRadarPromotionsFeed } from "../../src/lib/radar/promotionsSchema.ts";

const canonical = JSON.parse(
  readFileSync(new URL("../fixtures/radar-promotions-canonical.json", import.meta.url), "utf8")
);
const [promotion] = canonical.promotions;
const now = new Date("2026-12-04T00:00:00.000Z");
const feedback = { works: 0, ended: 3, since: canonical.generatedAt, reviewPending: true };
const radarBase = "https://radar.example.com/custom-prefix";
const jwtSecret = "jwt-secret-for-isolated-promotion-feedback-tests";
process.env.JWT_SECRET = jwtSecret;
process.env.INITIAL_PASSWORD = "test-bootstrap-password-for-promotion-feedback-tests";

test.after(() => {
  resetDbInstance();
  delete process.env.JWT_SECRET;
  delete process.env.INITIAL_PASSWORD;
  delete process.env.RADAR_ENABLED;
});

test("feedback missing or malformed reads as null", () => {
  for (const [value, expected] of [
    [undefined, null],
    [null, null],
    [{ ...feedback, works: -1 }, null],
    [{ ...feedback, ended: 1.5 }, null],
    [{ ...feedback, since: "yesterday" }, null],
    [{ ...feedback, reviewPending: "yes" }, null],
    [feedback, feedback],
  ]) {
    const result = parseRadarPromotionsFeed({
      ...canonical,
      promotions: [{ ...promotion, feedback: value }],
    });
    assert.equal(result?.dropped, 0);
    assert.equal(result.feed.promotions[0].id, promotion.id);
    const parsedFeedback = result.feed.promotions[0].feedback;
    assert.deepEqual(value === undefined ? (parsedFeedback ?? null) : parsedFeedback, expected);
  }
});

test("expired referral is not presented", () => {
  for (const [until, visible] of [
    ["2026-12-03T00:00:00.000Z", false],
    [now.toISOString(), false],
    ["2026-12-05T00:00:00.000Z", true],
    ["invalid", true],
  ] as const) {
    const result = parseRadarPromotionsFeed({
      ...canonical,
      promotions: [
        {
          ...promotion,
          links: { ...promotion.links, referral: { ...promotion.links.referral, until } },
        },
      ],
    });
    assert.equal(result?.dropped, 0);
    const { links } = result.feed.promotions[0];
    if (until === "invalid") assert.equal(links.referral?.until, undefined);
    const presentation = resolveReferralPresentation(links, now);
    assert.equal(presentation.officialUrl, links.official);
    assert.equal(presentation.primary, visible ? "referral" : "official");
    assert.deepEqual(presentation.referral, visible ? links.referral : null);
  }
});

test("voter id is created once and reused", async () => {
  const { clearRadarVoterId, getRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  const voterId = getRadarVoterId();
  assert.match(voterId, /^[A-Za-z0-9_-]{43}$/);
  assert.equal(getRadarVoterId(), voterId);
  resetDbInstance();
  assert.equal(getRadarVoterId(), voterId);
  clearRadarVoterId();
});

test("opt-out clears the voter id even when the remote delete fails", async (t) => {
  const { clearRadarVoterId, getRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  const voterId = getRadarVoterId();
  const { promise, reject } = Promise.withResolvers<Response>();
  const fetch = t.mock.method(globalThis, "fetch", (_url: string, _init: RequestInit) => promise);
  setRadarOptIn(true);
  setRadarOptIn(false);
  assert.equal(getRadarSettings().optIn, false);
  assert.notEqual(getRadarVoterId(), voterId);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(fetch.mock.callCount(), 1);
  const [, init] = fetch.mock.calls[0].arguments;
  assert.equal(init.method, "DELETE");
  assert.deepEqual(JSON.parse(String(init.body)), { voterId });
  reject(new Error("simulated network failure"));
  await new Promise((resolve) => setImmediate(resolve));
  clearRadarVoterId();
});

test("sendPromotionFeedback maps server statuses", async (t) => {
  const { clearRadarVoterId, getRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  const { sendPromotionFeedback } = await import("../../src/lib/radar/promotionsFeedback.ts");
  const originalUrl = process.env.RADAR_FEED_URL;
  process.env.RADAR_FEED_URL = `${radarBase}/`;
  t.after(() => {
    clearRadarVoterId();
    if (originalUrl === undefined) delete process.env.RADAR_FEED_URL;
    else process.env.RADAR_FEED_URL = originalUrl;
  });
  const voterId = getRadarVoterId();
  let httpStatus = 200;
  const fetch = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) => {
    if (!httpStatus) throw new Error("simulated network failure");
    return new Response(null, { status: httpStatus });
  });
  for (const [code, status] of [
    [200, "ok"],
    [400, "invalid"],
    [404, "not_found"],
    [413, "invalid"],
    [429, "rate_limited"],
    [503, "unavailable"],
    [0, "unavailable"],
  ] as const) {
    httpStatus = code;
    assert.deepEqual(await sendPromotionFeedback(promotion.id, "works"), { status });
  }
  const [url, init] = fetch.mock.calls[0].arguments;
  assert.equal(url, `${radarBase}/v1/promotions/feedback`);
  assert.equal(init.method, "POST");
  const headers = new Headers(init.headers);
  assert.equal(headers.get("content-type"), "application/json");
  assert.ok(headers.get("user-agent"));
  assert.equal(init.redirect, "error");
  assert.ok(init.signal instanceof AbortSignal);
  assert.deepEqual(JSON.parse(String(init.body)), {
    promotionId: promotion.id,
    kind: "works",
    voterId,
  });
});

function storeFeedbackStarPass() {
  const pass = `osp1.${randomUUID()}.test`;
  setRadarStarUnlocked({
    login: "octo",
    pass,
    passExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  });
  return pass;
}

test("feedback POST sends the star pass when one is stored", async (t) => {
  const { clearRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  const { sendPromotionFeedback } = await import("../../src/lib/radar/promotionsFeedback.ts");
  t.after(() => {
    clearRadarStar();
    clearRadarVoterId();
  });
  const pass = storeFeedbackStarPass();
  const fetch = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ ok: true })
  );

  assert.deepEqual(await sendPromotionFeedback(promotion.id, "works"), { status: "ok" });
  assert.equal(fetch.mock.callCount(), 1);
  const [, init] = fetch.mock.calls[0].arguments;
  assert.equal(init.method, "POST");
  assert.ok(new Headers(init.headers).get("authorization") === `Bearer ${pass}`);
});

test("feedback DELETE sends the star pass", async (t) => {
  const { getRadarVoterId, readRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  setRadarOptIn(true);
  const pass = storeFeedbackStarPass();
  const voterId = getRadarVoterId();
  const fetch = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ removed: 1 })
  );

  setRadarOptIn(false);
  assert.equal(readRadarVoterId(), null);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(fetch.mock.callCount(), 1);
  const [, init] = fetch.mock.calls[0].arguments;
  assert.equal(init.method, "DELETE");
  assert.ok(new Headers(init.headers).get("authorization") === `Bearer ${pass}`);
  assert.deepEqual(JSON.parse(String(init.body)), { voterId });
});

test("feedback without a star pass sends no Authorization", async (t) => {
  const { clearRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  const { sendPromotionFeedback } = await import("../../src/lib/radar/promotionsFeedback.ts");
  t.after(clearRadarVoterId);
  clearRadarStar();
  const fetch = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ ok: true })
  );

  assert.deepEqual(await sendPromotionFeedback(promotion.id, "works"), { status: "ok" });
  assert.equal(fetch.mock.callCount(), 1);
  const [, init] = fetch.mock.calls[0].arguments;
  assert.equal(new Headers(init.headers).has("authorization"), false);
});

test("a 403 from the Radar becomes unavailable", async (t) => {
  const { clearRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  const { sendPromotionFeedback } = await import("../../src/lib/radar/promotionsFeedback.ts");
  t.after(clearRadarVoterId);
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 403 }));

  assert.deepEqual(await sendPromotionFeedback(promotion.id, "works"), { status: "unavailable" });
  assert.equal(fetch.mock.callCount(), 1);
});

test("opt-out deletes remote feedback after an in-flight vote settles", async (t) => {
  const { readRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  const { sendPromotionFeedback } = await import("../../src/lib/radar/promotionsFeedback.ts");
  const vote = Promise.withResolvers<Response>();
  const fetch = t.mock.method(globalThis, "fetch", (_url: string, init: RequestInit) => {
    if (init.method === "POST") return vote.promise;
    return Promise.resolve(Response.json({ removed: 1 }));
  });
  setRadarOptIn(true);
  const pass = storeFeedbackStarPass();
  const submission = sendPromotionFeedback(promotion.id, "works");
  const voterId = readRadarVoterId();
  assert.ok(voterId);
  setRadarOptIn(false);
  assert.equal(readRadarVoterId(), null);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(fetch.mock.callCount(), 1);
  vote.resolve(Response.json({ ok: true }));
  await submission;
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(fetch.mock.callCount(), 2);
  const [, init] = fetch.mock.calls[1].arguments;
  assert.equal(init.method, "DELETE");
  assert.ok(new Headers(init.headers).get("authorization") === `Bearer ${pass}`);
  assert.deepEqual(JSON.parse(String(init.body)), { voterId });
});

async function feedbackRequest(auth: boolean, body = '{"kind":"works"}') {
  const headers = new Headers({ "content-type": "application/json" });
  if (auth) {
    const token = await new SignJWT({ authenticated: true })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode(jwtSecret));
    headers.set("cookie", `auth_token=${token}`);
  }
  return new Request(`http://localhost:20128/api/radar/promotions/${promotion.id}/feedback`, {
    method: "POST",
    headers,
    body,
  });
}

test("route is 404 with radar off, 401 without auth, 409 without opt-in, 200 forwards the vote", async (t) => {
  const { POST } = await import("../../src/app/api/radar/promotions/[id]/feedback/route.ts");
  const { clearRadarVoterId, readRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  t.after(() => {
    clearRadarVoterId();
    setRadarOptIn(false);
  });
  const fetch = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ ok: true })
  );
  const context = { params: Promise.resolve({ id: promotion.id }) };
  process.env.RADAR_ENABLED = "false";
  assert.equal((await POST(await feedbackRequest(false), context)).status, 404);
  process.env.RADAR_ENABLED = "true";
  assert.equal((await POST(await feedbackRequest(false), context)).status, 401);
  setRadarOptIn(false);
  const optOut = await POST(await feedbackRequest(true), context);
  assert.equal(optOut.status, 409);
  assert.equal((await optOut.json()).error.code, "radar_sync_opt_in_required");
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(readRadarVoterId(), null);

  setRadarOptIn(true);
  const response = await POST(await feedbackRequest(true), context);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, kind: "works" });
  assert.equal(fetch.mock.callCount(), 1);
  const [, init] = fetch.mock.calls[0].arguments;
  assert.deepEqual(JSON.parse(String(init.body)), {
    promotionId: promotion.id,
    kind: "works",
    voterId: readRadarVoterId(),
  });
});

test("route errors never echo internals", async (t) => {
  const { POST } = await import("../../src/app/api/radar/promotions/[id]/feedback/route.ts");
  const { clearRadarVoterId } = await import("../../src/lib/db/radarVoterId.ts");
  t.after(() => {
    clearRadarVoterId();
    setRadarOptIn(false);
  });
  process.env.RADAR_ENABLED = "true";
  setRadarOptIn(true);
  const internal = "sensitive-test-value in /private/feedback.ts";
  let upstreamStatus = 404;
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    if (!upstreamStatus) throw new Error(internal);
    return Response.json({ error: { message: internal } }, { status: upstreamStatus });
  });
  const context = { params: Promise.resolve({ id: promotion.id }) };
  for (const [id, body] of [
    ["invalid/id", '{"kind":"works"}'],
    [promotion.id, "{"],
    [promotion.id, '{"kind":"unknown"}'],
    [promotion.id, JSON.stringify({ kind: "works", voterId: internal })],
  ]) {
    const invalid = await POST(await feedbackRequest(true, body), {
      params: Promise.resolve({ id }),
    });
    assert.equal(invalid.status, 400);
    assert.doesNotMatch(await invalid.text(), /sensitive-test-value|private\/feedback/);
  }
  assert.equal(fetch.mock.callCount(), 0);
  for (const [upstream, local] of [
    [404, 404],
    [429, 429],
    [413, 400],
    [503, 503],
    [0, 503],
  ]) {
    upstreamStatus = upstream;
    const response = await POST(await feedbackRequest(true), context);
    assert.equal(response.status, local);
    assert.doesNotMatch(await response.text(), /sensitive-test-value|private\/feedback/);
  }
});
