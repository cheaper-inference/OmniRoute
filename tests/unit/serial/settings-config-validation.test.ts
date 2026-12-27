import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { NextRequest } from "next/server";

const dir = mkdtempSync(join(tmpdir(), "settings-config-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const compression = await import("../../../src/app/api/settings/compression/route.ts");
const accessibility =
  await import("../../../src/app/api/settings/compression/mcp-accessibility/route.ts");
const cache = await import("../../../src/app/api/settings/cache-config/route.ts");
const embedding =
  await import("../../../src/app/api/settings/cache-config/test-embedding/route.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true });
});

for (const [path, method, handler] of [
  ["compression", "PUT", compression.PUT],
  ["compression/mcp-accessibility", "PUT", accessibility.PUT],
  ["cache-config", "PUT", cache.PUT],
  ["cache-config/test-embedding", "POST", embedding.POST],
] as const) {
  test(`${method} ${path} preserves separate JSON and schema errors`, async () => {
    const send = (body: string) =>
      handler(
        new NextRequest(`http://localhost/api/settings/${path}`, {
          method,
          body,
          headers: { "Content-Type": "application/json" },
        })
      );
    const malformed = await send("{");
    assert.equal(malformed.status, 400);
    assert.deepEqual(await malformed.json(), { error: "Invalid JSON body" });
    const invalid = await send("null");
    assert.equal(invalid.status, 400);
    const { error } = await invalid.json();
    assert.equal(error.message, "Invalid request");
    assert.ok(error.details.length);
  });
}
