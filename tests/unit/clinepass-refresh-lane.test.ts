/**
 * ClinePass refreshes with the Cline WorkOS flow (`refreshClineToken`), and that flow returns a new
 * refresh token on every call. Two ClinePass connections, or a ClinePass and a Cline connection,
 * must not refresh at the same time: the second one would present a token that the first one
 * already used. So ClinePass shares the Cline refresh lane.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  serializeRefresh,
  rotationGroupFor,
  __resetRefreshSerializerForTest,
} from "../../open-sse/services/refreshSerializer.ts";
import { clearsRefreshTokenOnUnrecoverable } from "../../open-sse/services/refreshTokenPreservation.ts";

process.env.CODEX_REFRESH_SPACING_MS = "0";

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

test("clinepass shares the cline rotation lane", () => {
  assert.notEqual(rotationGroupFor("clinepass"), null);
  assert.equal(rotationGroupFor("clinepass"), rotationGroupFor("cline"));
});

test("clinepass has its own lane apart from other providers", () => {
  assert.notEqual(rotationGroupFor("clinepass"), rotationGroupFor("kiro"));
  assert.notEqual(rotationGroupFor("clinepass"), rotationGroupFor("codex"));
});

test("a clinepass and a cline refresh never overlap", async () => {
  __resetRefreshSerializerForTest();
  let active = 0;
  let maxActive = 0;
  const refresh = (provider: string) =>
    serializeRefresh(provider, async () => {
      active++;
      maxActive = Math.max(maxActive, active);
      await delay(20);
      active--;
    });
  await Promise.all([refresh("clinepass"), refresh("cline"), refresh("clinepass")]);
  assert.equal(maxActive, 1, "refreshes in the cline lane must serialize");
});

test("clinepass is kept out of the lanes of other rotating providers", async () => {
  __resetRefreshSerializerForTest();
  let active = 0;
  let maxActive = 0;
  const refresh = (provider: string) =>
    serializeRefresh(provider, async () => {
      active++;
      maxActive = Math.max(maxActive, active);
      await delay(20);
      active--;
    });
  await Promise.all([refresh("clinepass"), refresh("kiro")]);
  assert.equal(maxActive, 2, "clinepass and kiro are independent lanes");
});

test("a failed clinepass refresh clears the used refresh token, as cline does", () => {
  assert.equal(
    clearsRefreshTokenOnUnrecoverable("clinepass"),
    clearsRefreshTokenOnUnrecoverable("cline")
  );
  assert.equal(clearsRefreshTokenOnUnrecoverable("clinepass"), true);
});
