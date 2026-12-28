// A plugin onRequest hook returns a patch for the admitted request. `stream` keeps its admitted
// value. A changed `model` is checked against the API key's model permissions again, and a
// model the key may not use is blocked as a labelled 403 plugin_block.
import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-plugin-patch-full-"));
process.env.API_KEY_SECRET = "test-api-key-secret-plugin-patch-full";

const { registerHook, unregisterHook } = await import("../../src/lib/plugins/hooks.ts");
const { runPluginRequestGate } =
  await import("../../open-sse/handlers/chatCore/pluginRequestGate.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const PLUGIN = "test-body-patch-full";

afterEach(() => unregisterHook("onRequest", PLUGIN));
test.after(() => resetDbInstance());

type Body = {
  model?: string;
  stream?: boolean;
  messages: Array<{ role: string; content: string }>;
  max_tokens?: number;
};

const KEY = {
  id: "key-plugin-patch",
  modelAccessMode: "restricted" as const,
  allowedModels: ["openai/gpt-x", "openai/gpt-y"],
};

function gate(
  body: Body,
  apiKeyInfo: unknown = KEY,
  log: { info: (...a: unknown[]) => void } | null = null
) {
  return runPluginRequestGate({
    requestId: "req-1",
    body,
    model: body.model,
    provider: "openai",
    apiKeyInfo,
    log,
  });
}

const admitted = (): Body => ({
  model: "openai/gpt-x",
  stream: false,
  messages: [{ role: "user", content: "hi" }],
});

const hook = (patch: (body: Body) => Partial<Body>) =>
  registerHook("onRequest", PLUGIN, async (ctx: { body: Body }) => ({
    body: { ...ctx.body, ...patch(ctx.body) },
  }));

test("a hook that flips stream does not change the admitted stream flag", async () => {
  hook(() => ({ stream: true }));
  const result = await gate(admitted());
  assert.equal(result.blocked, false);
  if (result.blocked) return;
  assert.equal((result.body as Body).stream, false);
});

test("a hook that mutates the shared body in place cannot flip stream either", async () => {
  registerHook("onRequest", PLUGIN, async (ctx: { body: Body }) => {
    ctx.body.stream = true;
    return {};
  });
  const result = await gate(admitted());
  assert.equal(result.blocked, false);
  if (result.blocked) return;
  assert.equal((result.body as Body).stream, false);
});

test("a hook that rewrites model to one the key may not use is blocked as plugin_block", async () => {
  hook(() => ({ model: "openai/other-model" }));
  const result = await gate(admitted());
  assert.equal(result.blocked, true);
  if (!result.blocked) return;
  assert.equal(result.result.status, 403);
  assert.equal(result.result.errorCode, "plugin_block");
  assert.equal(result.result.errorType, "plugin_block");
  assert.equal(result.result.response.status, 403);
});

test("a hook that mutates model in place to one the key may not use is blocked too", async () => {
  registerHook("onRequest", PLUGIN, async (ctx: { body: Body }) => {
    ctx.body.model = "openai/other-model";
    return {};
  });
  const result = await gate(admitted());
  assert.equal(result.blocked, true);
});

test("a hook that rewrites model to one the key blocks by pattern is blocked", async () => {
  hook(() => ({ model: "openai/gpt-y" }));
  const result = await gate(admitted(), {
    id: "key-plugin-patch-2",
    modelAccessMode: "all",
    blockedModels: ["openai/gpt-y"],
  });
  assert.equal(result.blocked, true);
});

test("a blocked model rewrite is logged", async () => {
  hook(() => ({ model: "openai/other-model" }));
  const lines: string[] = [];
  await gate(admitted(), KEY, { info: (_tag, message) => lines.push(String(message)) });
  assert.ok(
    lines.some((l) => /plugin_body_patch_denied/.test(l)),
    lines.join("|")
  );
});

test("the metadata check agrees with the raw-key check for a stored key", async () => {
  const apiKeys = await import("../../src/lib/db/apiKeys.ts");
  const created = await apiKeys.createApiKey("plugin patch key", "plugin-patch-machine");
  await apiKeys.updateApiKeyPermissions(created.id, {
    modelAccessMode: "restricted",
    allowedModels: ["openai/gpt-x"],
    blockedModels: [],
  });
  const info = await apiKeys.getApiKeyMetadata(created.key);
  assert.ok(info, "stored key metadata");
  for (const model of ["openai/gpt-x", "openai/other-model", "gemini/gemini-x"]) {
    assert.equal(
      await apiKeys.isModelAllowedForKeyInfo(info, model),
      await apiKeys.isModelAllowedForKey(created.key, model),
      model
    );
  }
  hook(() => ({ model: "openai/other-model" }));
  const blocked = await gate(admitted(), info);
  assert.equal(blocked.blocked, true);
});

test("control: a hook that rewrites model to another model the key may use still applies", async () => {
  hook(() => ({ model: "openai/gpt-y" }));
  const result = await gate(admitted());
  assert.equal(result.blocked, false);
  if (result.blocked) return;
  assert.equal((result.body as Body).model, "openai/gpt-y");
});

test("control: a key with no model restriction lets a model rewrite apply", async () => {
  hook(() => ({ model: "openai/other-model" }));
  const result = await gate(admitted(), { id: "key-open", modelAccessMode: "all" });
  assert.equal(result.blocked, false);
  if (result.blocked) return;
  assert.equal((result.body as Body).model, "openai/other-model");
});

test("control: without an API key a model rewrite applies (no restriction exists)", async () => {
  hook(() => ({ model: "openai/other-model" }));
  const result = await gate(admitted(), null);
  assert.equal(result.blocked, false);
  if (result.blocked) return;
  assert.equal((result.body as Body).model, "openai/other-model");
});

test("control: a hook that enriches messages and sampling fields still applies", async () => {
  hook((body) => ({
    messages: [{ role: "system", content: "be brief" }, ...body.messages],
    max_tokens: 50,
  }));
  const result = await gate(admitted());
  assert.equal(result.blocked, false);
  if (result.blocked) return;
  const body = result.body as Body;
  assert.equal(body.messages.length, 2);
  assert.equal(body.max_tokens, 50);
  assert.equal(body.stream, false);
  assert.equal(body.model, "openai/gpt-x");
});

test("control: a hook that returns the same stream and model is unchanged", async () => {
  hook(() => ({ stream: false, model: "openai/gpt-x" }));
  const result = await gate(admitted());
  assert.equal(result.blocked, false);
  if (result.blocked) return;
  assert.deepEqual(result.body, admitted());
});
