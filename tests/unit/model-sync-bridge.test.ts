import test from "node:test";
import assert from "node:assert/strict";

const bridge = await import("../../src/shared/services/modelSyncBridge.ts");

test("notifyCodexCatalogRevalidationAfterInit reports whether a handler was registered", () => {
  // Nothing has registered the codex revalidation bridge in this isolated process yet:
  // the notify must report "not dispatched" so the caller can load the module fallback.
  assert.equal(bridge.notifyCodexCatalogRevalidationAfterInit(), false);

  const calls: string[] = [];
  bridge.registerModelSyncBridge({
    scheduleCodexCatalogRevalidationAfterInit: () => {
      calls.push("init");
    },
  });

  // Once registered, the notify dispatches synchronously and reports success so the
  // caller does not load/schedule a duplicate fallback.
  assert.equal(bridge.notifyCodexCatalogRevalidationAfterInit(), true);
  assert.deepEqual(calls, ["init"]);
});
