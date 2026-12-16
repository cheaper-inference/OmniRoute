// RESPONSES_PROMPT_CACHE_KEY (opt-in, default off): a /v1/responses body bound for provider
// `openai` gets the same derived prompt_cache_key the chat lane already gets. Off: unchanged.
import { test, before, after, beforeEach, afterEach, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-responses-cache-key-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");

const FLAG = "RESPONSES_PROMPT_CACHE_KEY";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;
const KEY_SHAPE = /^omni-[0-9a-f]{32}$/;

let savedEnv: string | undefined;
let savedResolver: unknown;

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

beforeEach(() => {
  savedEnv = process.env[FLAG];
  savedResolver = globalStore[RESOLVER_KEY];
  // Read the flag from the environment only, never from a DB override another suite left behind.
  delete globalStore[RESOLVER_KEY];
  delete process.env[FLAG];
});

afterEach(() => {
  if (savedEnv === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedEnv;
  if (savedResolver === undefined) delete globalStore[RESOLVER_KEY];
  else globalStore[RESOLVER_KEY] = savedResolver;
});

type Item = Record<string, unknown>;

function responsesBody(extra: Item[] = [], more: Item = {}): Item {
  return {
    model: "gpt-5.2",
    instructions: "stable coding instructions",
    input: [{ role: "user", content: "fix this" }, ...extra],
    ...more,
  };
}

function prepare(provider: string, body: Item) {
  return prepareUpstreamBody({
    translatedBody: body,
    modelToCall: String(body.model),
    provider,
    targetFormat: "openai-responses",
    credentials: { apiKey: "test-key" },
  });
}

test("the flag is registered and defaults to off", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((f) => f.key === FLAG);
  assert.ok(def, `${FLAG} must be defined`);
  assert.equal(def.defaultValue, "false");
  assert.equal(def.type, "boolean");
});

describe("RESPONSES_PROMPT_CACHE_KEY off (default)", () => {
  test("an openai Responses body gets no prompt_cache_key", async () => {
    const out = await prepare("openai", responsesBody());
    assert.equal(out.prompt_cache_key, undefined);
  });

  test("a client-sent key is forwarded unchanged", async () => {
    const out = await prepare("openai", responsesBody([], { prompt_cache_key: "client-key" }));
    assert.equal(out.prompt_cache_key, "client-key");
  });

  test("mistral keeps its derived key", async () => {
    const out = await prepare("mistral", responsesBody());
    assert.match(String(out.prompt_cache_key), KEY_SHAPE);
  });
});

describe("RESPONSES_PROMPT_CACHE_KEY on", () => {
  beforeEach(() => {
    process.env[FLAG] = "true";
  });

  test("an openai Responses body gets a derived key", async () => {
    const out = await prepare("openai", responsesBody());
    assert.match(String(out.prompt_cache_key), KEY_SHAPE);
  });

  test("call N and call N+1 (one appended turn) carry the same key and the same prefix", async () => {
    const first = await prepare("openai", responsesBody());
    const second = await prepare(
      "openai",
      responsesBody([
        { role: "assistant", content: "ok" },
        { role: "user", content: "and then this" },
      ])
    );
    assert.match(String(first.prompt_cache_key), KEY_SHAPE);
    assert.equal(second.prompt_cache_key, first.prompt_cache_key);
    assert.equal(second.instructions, first.instructions);
    assert.deepEqual((second.input as Item[]).slice(0, 1), first.input);
  });

  test("another instructions text gives another key", async () => {
    const first = await prepare("openai", responsesBody());
    const other = await prepare("openai", responsesBody([], { instructions: "other rules" }));
    assert.notEqual(other.prompt_cache_key, first.prompt_cache_key);
  });

  test("a leading developer item is part of the prefix", async () => {
    const withDeveloper = (text: string) => ({
      model: "gpt-5.2",
      input: [
        { role: "developer", content: text },
        { role: "user", content: "fix this" },
      ],
    });
    const a = await prepare("openai", withDeveloper("rules one"));
    const b = await prepare("openai", withDeveloper("rules two"));
    assert.match(String(a.prompt_cache_key), KEY_SHAPE);
    assert.notEqual(a.prompt_cache_key, b.prompt_cache_key);
  });

  test("a client-sent key is forwarded unchanged", async () => {
    const out = await prepare("openai", responsesBody([], { prompt_cache_key: "client-key" }));
    assert.equal(out.prompt_cache_key, "client-key");
  });

  test("a body with no prompt prefix gets no key", async () => {
    const out = await prepare("openai", {
      model: "gpt-5.2",
      input: [{ role: "user", content: "fix this" }],
    });
    assert.equal(out.prompt_cache_key, undefined);
  });

  test("a connection that turns prompt caching off gets no key", async () => {
    const out = await prepareUpstreamBody({
      translatedBody: responsesBody(),
      modelToCall: "gpt-5.2",
      provider: "openai",
      targetFormat: "openai-responses",
      credentials: {
        apiKey: "test-key",
        providerSpecificData: { cache: { supportsPromptCaching: false } },
      },
    });
    assert.equal(out.prompt_cache_key, undefined);
  });

  test("other providers are unchanged: codex derives its own key, the rest get none", async () => {
    for (const provider of ["codex", "xai", "deepseek", "openai-compatible-node"]) {
      const out = await prepare(provider, responsesBody());
      assert.equal(out.prompt_cache_key, undefined, provider);
    }
  });

  test("mistral keeps the same derived key as with the flag off", async () => {
    const on = await prepare("mistral", responsesBody());
    delete process.env[FLAG];
    const off = await prepare("mistral", responsesBody());
    assert.equal(on.prompt_cache_key, off.prompt_cache_key);
  });

  test("the chat lane is unchanged by the flag", async () => {
    const chat = () =>
      prepareUpstreamBody({
        translatedBody: {
          model: "gpt-5.2",
          messages: [
            { role: "system", content: "stable coding instructions" },
            { role: "user", content: "fix this" },
          ],
        },
        modelToCall: "gpt-5.2",
        provider: "openai",
        targetFormat: "openai",
        credentials: { apiKey: "test-key" },
      });
    const on = await chat();
    delete process.env[FLAG];
    const off = await chat();
    assert.match(String(off.prompt_cache_key), KEY_SHAPE);
    assert.equal(on.prompt_cache_key, off.prompt_cache_key);
  });

  test("a DB override read through the registered resolver turns it on", async () => {
    delete process.env[FLAG];
    globalStore[RESOLVER_KEY] = (key: string) => key === FLAG;
    const out = await prepare("openai", responsesBody());
    assert.match(String(out.prompt_cache_key), KEY_SHAPE);
  });
});
