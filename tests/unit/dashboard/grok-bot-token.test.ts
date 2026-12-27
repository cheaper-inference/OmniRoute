import assert from "node:assert/strict";
import { test } from "node:test";
import {
  needsRefresh,
  REFRESH_SKEW_MS,
} from "../../../src/app/(dashboard)/dashboard/grok-bot/token";
import { refreshGrokBotToken } from "../../../open-sse/services/tokenRefresh/providers/grok-bot.ts";

function refresh(body: unknown) {
  return refreshGrokBotToken("previous", undefined, null, {
    fetchImpl: async () => Response.json(body),
    attempts: 1,
  });
}

test("a token expiry takes precedence over a reported lifetime", async () => {
  const exp = Math.floor(Date.now() / 1000) + 1200;
  const value = "fixture." + Buffer.from(JSON.stringify({ exp })).toString("base64url") + ".only";
  const tokens = await refresh({ access_token: value, expires_in: 3600 });
  assert.equal(tokens.expiresAt, new Date(exp * 1000).toISOString());
  assert.equal(tokens.refreshToken, "previous");
});

test("the shared exchange keeps a rotated grant and rejects a logout", async () => {
  assert.equal(
    (await refresh({ access_token: "opaque", refresh_token: "new" })).refreshToken,
    "new"
  );
  const logout = await refresh({ access_token: "opaque", shouldLogout: true });
  assert.equal(logout.code, "account_should_logout");
  assert.equal(logout.accessToken, undefined);
});

for (const input of [null, "nonsense", {}, { access_token: "" }]) {
  test("the exchange rejects a malformed response: " + JSON.stringify(input), async () => {
    const result = await refresh(input);
    assert.equal(result.error, "refresh_malformed_response");
    assert.equal(result.accessToken, undefined);
  });
}

test("an opaque access token uses expires_in or a finite fallback", async () => {
  const start = Date.now();
  const explicit = await refresh({ access_token: "opaque", expires_in: 1200 });
  const deadline = Date.parse(explicit.expiresAt ?? "");
  assert.ok(deadline >= start + 1200000 && deadline <= Date.now() + 1200000);
  const fallback = await refresh({ access_token: "opaque" });
  assert.ok(Date.parse(fallback.expiresAt ?? "") > start);
});

test("a missing access token always needs a refresh", () => {
  assert.equal(needsRefresh({ accessToken: "" }, 1_000), true);
  assert.equal(needsRefresh({}, 1_000), true);
});

test("without a refresh token there is nothing to do", () => {
  assert.equal(
    needsRefresh({ accessToken: "a", expiresAt: "2020-01-01T00:00:00.000Z" }, 1_000),
    false
  );
});

test("a spent access token needs a refresh a minute early", () => {
  const expiry = Date.parse("2026-06-01T00:00:00.000Z");
  const connection = {
    accessToken: "a",
    refreshToken: "r",
    expiresAt: new Date(expiry).toISOString(),
  };
  assert.equal(needsRefresh(connection, expiry - REFRESH_SKEW_MS - 1), false);
  assert.equal(needsRefresh(connection, expiry - REFRESH_SKEW_MS), true);
  assert.equal(needsRefresh(connection, expiry + 1), true);
});

test("an unset expiry leaves the token alone", () => {
  assert.equal(needsRefresh({ accessToken: "a", refreshToken: "r" }, Date.now()), false);
});

test("the expiry column refreshed most recently wins", () => {
  const later = new Date(Date.now() + 3_600_000).toISOString();
  const earlier = new Date(Date.now() - 3_600_000).toISOString();
  assert.equal(
    needsRefresh(
      { accessToken: "a", refreshToken: "r", expiresAt: earlier, tokenExpiresAt: later },
      Date.now()
    ),
    false
  );
  assert.equal(
    needsRefresh(
      { accessToken: "a", refreshToken: "r", expiresAt: later, tokenExpiresAt: earlier },
      Date.now()
    ),
    true
  );
});
