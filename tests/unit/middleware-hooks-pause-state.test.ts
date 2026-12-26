import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// A paused hook is runtime state held in the registry. The hooks API is what the dashboard reads,
// and it lists the saved rows, so it has to carry the pause too.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hooks-pause-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET ?? "hooks-pause-test-secret";

const { createManagementSessionHeaders } = await import("../helpers/managementSession.ts");
const core = await import("../../src/lib/db/core.ts");
const { createMiddlewareHook } = await import("../../src/lib/db/middleware.ts");
const { registerHook, runHooks, createHookContext, clearAllHooks } =
  await import("../../src/lib/middleware/registry.ts");
const listRoute = await import("../../src/app/api/middleware/hooks/route.ts");
const oneRoute = await import("../../src/app/api/middleware/hooks/[name]/route.ts");

test.after(() => {
  clearAllHooks();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

type RouteContext = { params: Promise<{ name: string }> };

async function get(
  url: string,
  handler: (req: Request, ctx?: RouteContext) => Promise<Response>,
  ctx?: RouteContext
) {
  const headers = Object.fromEntries(await createManagementSessionHeaders());
  const response = await handler(new Request(url, { headers }), ctx);
  assert.equal(response.status, 200);
  return response.json();
}

test("the hooks API shows a paused hook with the time it comes back", async () => {
  const saved = createMiddlewareHook({
    name: "slow-filter",
    description: "",
    priority: 200,
    scope: { type: "global" },
    enabled: true,
    code: "return {};",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    runCount: 0,
  });
  registerHook(saved, async () => {
    throw Object.assign(new Error("Script execution timed out after 5000ms"), {
      code: "ERR_SCRIPT_EXECUTION_TIMEOUT",
    });
  });

  const before = await get("http://localhost/api/middleware/hooks", listRoute.GET);
  assert.equal(before.hooks[0].disabledUntil, undefined, "a healthy hook shows no pause");

  const context = () => createHookContext({ body: {}, headers: {}, model: "gpt-4o" });
  for (let i = 0; i < 5; i++) await runHooks(context());

  const list = await get("http://localhost/api/middleware/hooks", listRoute.GET);
  const row = list.hooks.find((hook: { name: string }) => hook.name === "slow-filter");
  assert.equal(row.enabled, true, "the operator's switch stays on");
  assert.ok(Date.parse(row.disabledUntil) > Date.now(), "disabledUntil is a future time");
  assert.match(row.lastError, /paused/);

  const one = await get("http://localhost/api/middleware/hooks/slow-filter", oneRoute.GET, {
    params: Promise.resolve({ name: "slow-filter" }),
  });
  assert.equal(one.hook.disabledUntil, row.disabledUntil);
});
