import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { loadProviderCredentials } from "../../open-sse/config/credentialLoader.ts";

test("configuration read failures keep defaults and report only the reason", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "loader-errors-"));
  const previous = process.env.DATA_DIR;
  t.after(() => {
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    rmSync(dir, { recursive: true, force: true });
  });
  process.env.DATA_DIR = dir;
  const path = join(dir, "provider-credentials.json");
  const messages: string[] = [];
  t.mock.method(console, "log", (message: string) => messages.push(message));
  let now = 0;
  t.mock.method(Date, "now", () => now);
  function check(reason: string) {
    now += 61_000;
    const defaults = { demo: {} };
    assert.equal(loadProviderCredentials(defaults), defaults);
    assert.equal(
      messages.pop(),
      `[CREDENTIALS] Error reading credentials file (${reason}). Using defaults.`
    );
  }
  writeFileSync(path, "{invalid");
  check("Invalid JSON format");
  writeFileSync(path, "null");
  check("read error");
  rmSync(path);
  mkdirSync(path);
  check("EISDIR");
});
