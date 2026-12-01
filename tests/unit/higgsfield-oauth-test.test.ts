import test from "node:test";
import assert from "node:assert/strict";
import { testHiggsfieldOauthConnection } from "../../src/app/api/providers/[id]/test/higgsfieldOauthTest.ts";

test("higgsfield-oauth retest fails closed when OAuth token missing", async () => {
  const result = await testHiggsfieldOauthConnection({ accessToken: "" });
  assert.equal(result.valid, false);
  assert.match(String(result.error), /token missing/i);
  assert.equal(result.diagnosis?.code, "missing_access_token");
});

test("higgsfield-oauth retest is routed (not Provider test not supported)", async () => {
  const { testOAuthConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
  const result = await testOAuthConnection({
    provider: "higgsfield-oauth",
    accessToken: "",
  });
  assert.notEqual(result.error, "Provider test not supported");
  assert.notEqual(result.diagnosis?.type, "unsupported");
  assert.equal(result.valid, false);
});
