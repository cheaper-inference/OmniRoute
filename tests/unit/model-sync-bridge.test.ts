import test from "node:test";
import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");

test("notifyCodexCatalogRevalidationAfterInit reports whether a handler was registered", async () => {
  // Load a fresh module instance so other tests that import
  // codexCatalogRevalidation (which registers the handler) cannot leak state
  // into this false-then-true sequence, and so registering here stays local.
  const freshBridgeUrl = pathToFileURL(join(ROOT, "src/shared/services/modelSyncBridge.ts"));
  const bridge = await import(`${freshBridgeUrl.href}?isolated=${Date.now()}-${Math.random()}`);

  assert.equal(bridge.notifyCodexCatalogRevalidationAfterInit(), false);

  const calls: string[] = [];
  bridge.registerModelSyncBridge({
    scheduleCodexCatalogRevalidationAfterInit: () => {
      calls.push("init");
    },
  });

  assert.equal(bridge.notifyCodexCatalogRevalidationAfterInit(), true);
  assert.deepEqual(calls, ["init"]);
});
