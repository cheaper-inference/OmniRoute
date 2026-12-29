/**
 * Proxy passwords and webhook signing secrets are encrypted when they are saved with
 * STORAGE_ENCRYPTION_KEY set. Rows saved earlier are not rewritten at startup, so the
 * database guide must say which columns are covered and that old rows stay plaintext
 * until they are edited.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const guide = readFileSync(new URL("../../docs/ops/DATABASE_GUIDE.md", import.meta.url), "utf8");

test("database guide lists the proxy password and webhook secret columns as encrypted", () => {
  assert.match(guide, /`proxy_registry\.password`/);
  assert.match(guide, /`webhooks\.secret`/);
  assert.doesNotMatch(guide, /`proxy_registry\.auth`/, "the proxy table has no auth column");
});

test("database guide says rows saved before the key was set stay plaintext until edited", () => {
  assert.match(guide, /not rewritten at startup/i);
  assert.match(guide, /stay(s)? plaintext until (they are|the row is) (edited|saved again)/i);
});
