import test from "node:test";
import assert from "node:assert/strict";

import {
  initPreRequestRegistry,
  resetPreRequestRegistry,
  getAllHooks,
  runHooks,
  createHookContext,
} from "../../src/lib/middleware/registry.ts";
import {
  createMiddlewareHook,
  deleteMiddlewareHook,
  getMiddlewareHook,
} from "../../src/lib/db/middleware.ts";

test("stored middleware hooks are restored on startup / initPreRequestRegistry (#21423)", async () => {
  const hookName = `startup-hook-${Date.now()}`;
  const hookConfig = {
    name: hookName,
    description: "Startup recovery test hook",
    priority: 100,
    scope: { type: "global" as const },
    enabled: true,
    code: `context.model = "rewritten-by-hook"; return context;`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    runCount: 0,
  };

  createMiddlewareHook(hookConfig);
  try {
    // Simulate server restart: in-memory state wiped and initialized=false
    resetPreRequestRegistry();

    // Verify hook is in DB
    const dbHook = getMiddlewareHook(hookName);
    assert.ok(dbHook, "hook must exist in DB");

    // Initialize registry (simulating startup)
    initPreRequestRegistry();

    const registered = getAllHooks();
    const found = registered.find((h) => h.name === hookName);
    assert.ok(found, "hook from DB must be registered in runtime registry");
    assert.equal(found.enabled, true);

    // Test that the restored hook compiles and runs
    const ctx = createHookContext({
      body: { messages: [] },
      headers: {},
      model: "original-model",
    });

    const result = await runHooks(ctx);
    assert.equal(result.context.model, "rewritten-by-hook");
  } finally {
    deleteMiddlewareHook(hookName);
    resetPreRequestRegistry();
  }
});
