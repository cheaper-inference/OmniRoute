/**
 * Bundled asset resolution for the agy bridge shim.
 *
 * The server bundle hands `import.meta.url` a webpack public-path shim whose
 * protocol is empty; feeding it straight to `fileURLToPath` threw
 * `ERR_INVALID_ARG_TYPE` on every ACP turn. This pins the disk resolution.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { mcpServerPath, resolveBundledAsset } from "../../open-sse/services/agyCliProtocol.ts";

/** The runtime shim: `URL.prototype` with web-path fields and no internal slots. */
function publicPathShim(value: string) {
  const shim = Object.create(URL.prototype);
  for (const [key, field] of Object.entries({
    href: value,
    pathname: value,
    protocol: "",
  })) {
    Object.defineProperty(shim, key, { enumerable: true, configurable: true, value: field });
  }
  return shim as { protocol: string; pathname: string };
}

test("a public-path shim resolves beside the server chunks", () => {
  const chunkDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-chunks-"));
  const asset = path.join(chunkDir, "static", "media", "agy-mcp-server.test.mjs");
  fs.mkdirSync(path.dirname(asset), { recursive: true });
  fs.writeFileSync(asset, "");
  try {
    const resolved = resolveBundledAsset(
      publicPathShim("/_next/static/media/agy-mcp-server.test.mjs"),
      chunkDir
    );
    assert.equal(resolved, asset);
    assert.ok(fs.existsSync(resolved));
  } finally {
    fs.rmSync(chunkDir, { recursive: true, force: true });
  }
});

test("a real file url keeps the plain resolution", () => {
  assert.ok(fs.existsSync(mcpServerPath()));
});
