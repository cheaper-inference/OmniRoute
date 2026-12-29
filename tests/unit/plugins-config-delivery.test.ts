// A plugin's saved config must reach its hooks, and onResponse / onError must arrive
// at a disk-installed plugin in the documented shape. Everything goes through the real
// path: child-process loader → hook registry → run* wrappers used by chatCore.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { loadPlugin, type LoadedPlugin } from "../../src/lib/plugins/loader.ts";
import {
  registerHook,
  resetHooks,
  runOnRequest,
  runOnResponse,
  type HookHandler,
} from "../../src/lib/plugins/hooks.ts";
import type { PluginManifestWithDefaults } from "../../src/lib/plugins/manifest.ts";

// Echoes what each hook received back to the parent.
const ECHO_PLUGIN = `
const seen = (ctx, second) => ({
  config: ctx.config ?? null,
  requestId: ctx.requestId ?? null,
  ctxResponse: ctx.response ?? null,
  ctxError: ctx.error ?? null,
  second: second ?? null,
});
export const onRequest = async (ctx) => ({ metadata: { [ctx.model]: seen(ctx) } });
export const onResponse = async (ctx, response) => ({ response: seen(ctx, response) });
export const onError = async (ctx, error) => seen(ctx, error);
export const onActivate = async (ctx) => seen(ctx);
`;

function manifest(name: string): PluginManifestWithDefaults {
  return {
    name,
    version: "1.0.0",
    license: "MIT",
    main: "index.mjs",
    source: "local",
    tags: [],
    requires: { permissions: [] },
    hooks: { onRequest: true, onResponse: true, onError: true, onActivate: true },
    skills: [],
    enabledByDefault: false,
    configSchema: {},
  } as unknown as PluginManifestWithDefaults;
}

async function load(
  t: test.TestContext,
  name: string,
  getConfig?: () => Record<string, unknown>
): Promise<LoadedPlugin> {
  const dir = await mkdtemp(join(tmpdir(), "omniroute-plugin-config-"));
  const entry = join(dir, "index.mjs");
  await writeFile(entry, ECHO_PLUGIN, "utf-8");
  const loaded = await loadPlugin(entry, manifest(name), { getConfig });
  t.after(async () => {
    loaded.cleanup();
    resetHooks();
    await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  });
  return loaded;
}

const baseCtx = () => ({
  requestId: "req-1",
  body: { messages: [] },
  model: "m",
  provider: "p",
  metadata: {},
});

test("onRequest receives the plugin config, read at call time", async (t) => {
  let config: Record<string, unknown> = { publicKey: "first" };
  const loaded = await load(t, "cfg-request", () => config);
  registerHook("onRequest", "cfg-request", loaded.plugin.onRequest as HookHandler);

  const before = await runOnRequest(baseCtx());
  config = { publicKey: "second" };
  const after = await runOnRequest(baseCtx());

  const read = (r: typeof before) => (r.metadata?.m as { config: unknown }).config;
  assert.deepEqual(read(before), { publicKey: "first" });
  assert.deepEqual(read(after), { publicKey: "second" });
});

test("a plugin never sees another plugin's config", async (t) => {
  const a = await load(t, "cfg-a", () => ({ secretKey: "a-only" }));
  const b = await load(t, "cfg-b", () => ({}));
  registerHook("onRequest", "cfg-a", a.plugin.onRequest as HookHandler, 1);
  let seenByB: unknown;
  registerHook(
    "onRequest",
    "cfg-b",
    async (payload) => {
      const result = await (b.plugin.onRequest as HookHandler)(payload);
      seenByB = (result as { metadata: Record<string, { config: unknown }> }).metadata.m.config;
    },
    2
  );
  const ctx = baseCtx();

  await runOnRequest(ctx);

  assert.deepEqual(seenByB, {});
  assert.equal("config" in ctx, false, "the caller's context must not be mutated");
});

test("onResponse gets a flat context plus the response as second argument", async (t) => {
  const loaded = await load(t, "cfg-response", () => ({ k: 1 }));
  registerHook("onResponse", "cfg-response", loaded.plugin.onResponse as HookHandler);
  const response = { status: 200, data: { choices: [] } };

  const seen = await runOnResponse(baseCtx(), response);

  assert.deepEqual(seen, {
    config: { k: 1 },
    requestId: "req-1",
    ctxResponse: response,
    ctxError: null,
    second: response,
  });
});

test("onError reaches the plugin with the error message", async (t) => {
  const loaded = await load(t, "cfg-error", () => ({ k: 2 }));
  let seen: unknown;
  // The registry hands the wrapper a single payload, error included (runOnError).
  registerHook("onError", "cfg-error", async (payload) => {
    seen = await (loaded.plugin.onError as unknown as (p: unknown) => Promise<unknown>)(payload);
  });
  const { runOnError } = await import("../../src/lib/plugins/hooks.ts");

  await runOnError(baseCtx(), new TypeError("boom"));

  const error = { name: "TypeError", message: "boom" };
  assert.deepEqual(seen, {
    config: { k: 2 },
    requestId: "req-1",
    ctxResponse: null,
    ctxError: error,
    second: error,
  });
});

test("pluginManager passes saved config over configSchema defaults", async (t) => {
  const { pluginManager } = await import("../../src/lib/plugins/manager.ts");
  const db = await import("../../src/lib/db/plugins.ts");
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  const name = "cfg-manager-delivery-test";
  const root = await mkdtemp(join(tmpdir(), "omniroute-plugin-config-mgr-"));
  const source = join(root, name);
  await mkdir(source);
  await writeFile(join(source, "index.mjs"), ECHO_PLUGIN, "utf-8");
  await writeFile(
    join(source, "plugin.json"),
    JSON.stringify({
      name,
      version: "1.0.0",
      main: "index.mjs",
      hooks: { onRequest: true },
      configSchema: {
        host: { type: "string", default: "https://default.example" },
        publicKey: { type: "string", default: "" },
      },
    }),
    "utf-8"
  );
  t.after(async () => {
    await pluginManager.uninstall(name).catch(() => {});
    resetHooks();
    resetDbInstance();
    await rm(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  });

  await pluginManager.uninstall(name).catch(() => {});
  await pluginManager.install(source);
  await pluginManager.activate(name);
  db.updatePluginConfig(name, { publicKey: "saved" });

  const result = await runOnRequest(baseCtx());

  assert.deepEqual((result.metadata?.m as { config: unknown }).config, {
    host: "https://default.example",
    publicKey: "saved",
  });
});
