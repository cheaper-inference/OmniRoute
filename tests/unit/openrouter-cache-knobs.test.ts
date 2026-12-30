/**
 * OpenRouter cache knobs.
 *
 * - A client's own X-OpenRouter-Cache / -TTL / -Clear request headers reach OpenRouter (they were
 *   dropped: only a fixed list of client headers is forwarded).
 * - OPENROUTER_RESPONSE_CACHE_ENABLED (default off): OmniRoute itself asks for OpenRouter's response cache.
 * - OPENROUTER_QWEN_CACHE_MARKERS_ENABLED (default off): client cache_control markers survive for
 *   qwen/* models on OpenRouter, as they already do for anthropic/*.
 * - cache_anchor_items / cache_ttl / caching on a Responses request reach OpenRouter unchanged.
 */
import test, { afterEach, beforeEach, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-or-cache-knobs-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { providerHonorsOpenAIFormatCacheControl, providerSupportsCaching } =
  await import("../../open-sse/utils/cacheControlPolicy.ts");
const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");

const RESPONSE_CACHE = "OPENROUTER_RESPONSE_CACHE_ENABLED";
const QWEN_MARKERS = "OPENROUTER_QWEN_CACHE_MARKERS_ENABLED";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;
const originalFetch = globalThis.fetch;
const CLAUDE_CODE_UA = "claude-cli/2.1.137 (external, sdk-cli)";
const EPHEMERAL = { type: "ephemeral" };
type Msg = { role: string; content: unknown };

let saved: Record<string, string | undefined>;
let savedResolver: unknown;
beforeEach(() => {
  saved = {
    [RESPONSE_CACHE]: process.env[RESPONSE_CACHE],
    [QWEN_MARKERS]: process.env[QWEN_MARKERS],
  };
  savedResolver = globalStore[RESOLVER_KEY];
  delete globalStore[RESOLVER_KEY];
  delete process.env[RESPONSE_CACHE];
  delete process.env[QWEN_MARKERS];
});
afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [k, v] of Object.entries(saved)) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  if (savedResolver === undefined) delete globalStore[RESOLVER_KEY];
  else globalStore[RESOLVER_KEY] = savedResolver;
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const build = (provider: string, clientHeaders: Record<string, string> | null) =>
  new DefaultExecutor(provider).buildHeaders({ apiKey: "k" }, false, clientHeaders);
const pick = (headers: Record<string, string>, name: string) =>
  Object.entries(headers).find(([k]) => k.toLowerCase() === name)?.[1];

describe("flag definitions", () => {
  for (const key of [RESPONSE_CACHE, QWEN_MARKERS]) {
    test(`${key} is registered, boolean and off by default`, () => {
      const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === key);
      assert.ok(def, `${key} must be defined`);
      assert.equal(def.type, "boolean");
      assert.equal(def.defaultValue, "false");
    });
  }
});

describe("response-cache request headers", () => {
  test("flag off: a client's X-OpenRouter-Cache, -TTL and -Clear headers are dropped (as today)", () => {
    const headers = build("openrouter", {
      "x-openrouter-cache": "true",
      "X-OpenRouter-Cache-TTL": "600",
      "x-openrouter-cache-clear": "true",
    });
    assert.deepEqual(
      Object.keys(headers).filter((k) => /^x-openrouter-cache/i.test(k)),
      []
    );
  });

  test("flag on: a client's X-OpenRouter-Cache, -TTL and -Clear headers reach OpenRouter", () => {
    process.env[RESPONSE_CACHE] = "true";
    const headers = build("openrouter", {
      "x-openrouter-cache": "true",
      "X-OpenRouter-Cache-TTL": "600",
      "x-openrouter-cache-clear": "true",
    });
    assert.equal(pick(headers, "x-openrouter-cache"), "true");
    assert.equal(pick(headers, "x-openrouter-cache-ttl"), "600");
    assert.equal(pick(headers, "x-openrouter-cache-clear"), "true");
    assert.equal(Object.keys(headers).filter((k) => /^x-openrouter-cache$/i.test(k)).length, 1);
  });

  test("flag on: a client's false is forwarded; a bad value or a TTL out of range is not", () => {
    process.env[RESPONSE_CACHE] = "true";
    const off = build("openrouter", { "x-openrouter-cache": "false" });
    assert.equal(pick(off, "x-openrouter-cache"), "false");
    const bad = build("openrouter", {
      "x-openrouter-cache": "maybe",
      "x-openrouter-cache-ttl": "99999",
      "x-openrouter-cache-clear": "1",
    });
    assert.equal(pick(bad, "x-openrouter-cache"), "true");
    assert.equal(pick(bad, "x-openrouter-cache-ttl"), undefined);
    assert.equal(pick(bad, "x-openrouter-cache-clear"), undefined);
  });

  test("flag on: other providers never get the headers", () => {
    process.env[RESPONSE_CACHE] = "true";
    const headers = build("openai", { "x-openrouter-cache": "true" });
    assert.equal(pick(headers, "x-openrouter-cache"), undefined);
  });

  test("flag off, no client header: nothing is added (as today)", () => {
    assert.equal(pick(build("openrouter", null), "x-openrouter-cache"), undefined);
    assert.equal(pick(build("openrouter", { "x-title": "t" }), "x-openrouter-cache"), undefined);
  });

  test("flag on: OmniRoute asks for the response cache; the client's own value wins", () => {
    process.env[RESPONSE_CACHE] = "true";
    assert.equal(pick(build("openrouter", null), "x-openrouter-cache"), "true");
    assert.equal(pick(build("openai", null), "x-openrouter-cache"), undefined);
    const client = build("openrouter", { "x-openrouter-cache": "false" });
    assert.equal(pick(client, "x-openrouter-cache"), "false");
  });
});

describe("qwen/* cache markers on OpenRouter", () => {
  const QWEN = "qwen/qwen3-coder";

  test("flag off: qwen/* is stripped, anthropic/* is kept (as today)", () => {
    assert.equal(providerHonorsOpenAIFormatCacheControl("openrouter", null, QWEN), false);
    assert.equal(providerSupportsCaching("openrouter", "openai", null, QWEN), false);
    assert.equal(
      providerHonorsOpenAIFormatCacheControl("openrouter", null, "anthropic/claude-sonnet-4-6"),
      true
    );
  });

  test("flag on: qwen/* keeps client markers; other families and other providers do not", () => {
    process.env[QWEN_MARKERS] = "true";
    assert.equal(providerHonorsOpenAIFormatCacheControl("openrouter", null, QWEN), true);
    assert.equal(providerSupportsCaching("openrouter", "openai", null, QWEN), true);
    for (const model of ["openai/gpt-4o", "google/gemini-2.5-pro", "deepseek/deepseek-v4-pro"]) {
      assert.equal(providerHonorsOpenAIFormatCacheControl("openrouter", null, model), false, model);
    }
    assert.equal(providerHonorsOpenAIFormatCacheControl("groq", null, QWEN), false);
  });

  test("flag on: the per-connection override still wins", () => {
    process.env[QWEN_MARKERS] = "true";
    assert.equal(
      providerHonorsOpenAIFormatCacheControl(
        "openrouter",
        { cacheControlPassthrough: "strip" },
        QWEN
      ),
      false
    );
    assert.equal(
      providerSupportsCaching("openrouter", "openai", { supportsPromptCaching: false }, QWEN),
      false
    );
  });
});

describe("through the real request path (handleChatCore)", () => {
  type Sent = { url: string; headers: Headers; body: Record<string, unknown> };

  async function send(opts: {
    endpoint: string;
    model: string;
    body: Record<string, unknown>;
    userAgent?: string;
    headers?: Record<string, string>;
  }): Promise<Sent> {
    let captured: Sent | null = null;
    globalThis.fetch = (async (url: unknown, init: { body?: unknown; headers?: unknown } = {}) => {
      captured = {
        url: String(url),
        headers: new Headers(init.headers as HeadersInit),
        body: JSON.parse(String(init.body)),
      };
      return new Response(
        JSON.stringify({
          id: "chatcmpl-knobs",
          object: "chat.completion",
          model: opts.model,
          choices: [
            { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }) as typeof fetch;
    const body = { ...opts.body, model: opts.model, stream: false };
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "openrouter", model: opts.model, extendedContext: false },
      credentials: { ["api" + "Key"]: "test-key", providerSpecificData: {} },
      log: { debug() {}, info() {}, warn() {}, error() {} },
      clientRawRequest: {
        endpoint: opts.endpoint,
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json", ...(opts.headers ?? {}) }),
      },
      connectionId: null,
      apiKeyInfo: null,
      userAgent: opts.userAgent ?? "test-client/1.0",
      isCombo: false,
      comboStrategy: null,
      onCredentialsRefreshed: null,
      onRequestSuccess: null,
    } as never);
    assert.equal((result as { success?: boolean }).success, true);
    assert.ok(captured, "an upstream request was sent");
    return captured as Sent;
  }

  const claudeBody = (turns: number) => {
    const messages: unknown[] = [
      { role: "user", content: [{ type: "text", text: "first turn", cache_control: EPHEMERAL }] },
    ];
    for (let i = 1; i < turns; i++) {
      messages.push({ role: "assistant", content: [{ type: "text", text: `answer ${i}` }] });
      messages.push({ role: "user", content: [{ type: "text", text: `turn ${i + 1}` }] });
    }
    return {
      max_tokens: 64,
      system: [{ type: "text", text: "You are a coding assistant. ", cache_control: EPHEMERAL }],
      messages,
    };
  };
  const markerCount = (body: unknown) =>
    (JSON.stringify(body).match(/"cache_control"/g) ?? []).length;

  test("Responses request: cache_anchor_items, cache_ttl and caching reach OpenRouter unchanged", async () => {
    const sent = await send({
      endpoint: "/v1/responses",
      model: "anthropic/claude-sonnet-4-6",
      body: { input: "hello", cache_anchor_items: 2, cache_ttl: "1h", caching: "auto" },
    });
    assert.match(sent.url, /openrouter\.ai/);
    assert.equal(sent.body.cache_anchor_items, 2);
    assert.equal(sent.body.cache_ttl, "1h");
    assert.equal(sent.body.caching, "auto");
  });

  test("flag on: client response-cache headers reach OpenRouter on a chat request", async () => {
    process.env[RESPONSE_CACHE] = "true";
    const sent = await send({
      endpoint: "/v1/chat/completions",
      model: "openai/gpt-4o",
      body: { messages: [{ role: "user", content: "hi" }] },
      headers: { "x-openrouter-cache": "true", "x-openrouter-cache-ttl": "120" },
    });
    assert.equal(sent.headers.get("x-openrouter-cache"), "true");
    assert.equal(sent.headers.get("x-openrouter-cache-ttl"), "120");
  });

  test("qwen two calls (N, N+1): flag off strips markers on both; flag on keeps an identical prefix", async () => {
    const model = "qwen/qwen3-coder";
    const call = (turns: number) =>
      send({ endpoint: "/v1/messages", model, body: claudeBody(turns), userAgent: CLAUDE_CODE_UA });

    const offFirst = await call(2);
    const offSecond = await call(3);
    assert.equal(markerCount(offFirst.body), 0);
    assert.equal(markerCount(offSecond.body), 0);
    assert.equal(offFirst.headers.get("x-openrouter-cache"), null);

    process.env[QWEN_MARKERS] = "true";
    const first = await call(2);
    const second = await call(3);
    for (const sent of [first, second]) {
      const system = (sent.body.messages as Msg[]).find((m) => m.role === "system");
      assert.deepEqual(
        (system?.content as Array<Record<string, unknown>>).at(-1)?.cache_control,
        EPHEMERAL,
        "system marker kept"
      );
    }
    // Call N+1 is call N plus one turn: every message of call N is byte-equal in call N+1.
    const firstMessages = first.body.messages as Msg[];
    const secondMessages = second.body.messages as Msg[];
    const shared = firstMessages.length - 1;
    assert.equal(
      JSON.stringify(secondMessages.slice(0, shared)),
      JSON.stringify(firstMessages.slice(0, shared))
    );
    assert.ok(markerCount(second.body) <= 4);
  });

  test("flag on: two calls carry the same response-cache header; the key part of the body is stable", async () => {
    process.env[RESPONSE_CACHE] = "true";
    const body = (n: number) => ({
      messages: [
        { role: "user", content: "hi" },
        ...(n > 1
          ? [
              { role: "assistant", content: "hello" },
              { role: "user", content: "more" },
            ]
          : []),
      ],
    });
    const a = await send({
      endpoint: "/v1/chat/completions",
      model: "openai/gpt-4o",
      body: body(1),
    });
    const b = await send({
      endpoint: "/v1/chat/completions",
      model: "openai/gpt-4o",
      body: body(2),
    });
    assert.equal(a.headers.get("x-openrouter-cache"), "true");
    assert.equal(b.headers.get("x-openrouter-cache"), "true");
    assert.equal(
      JSON.stringify((b.body.messages as Msg[])[0]),
      JSON.stringify((a.body.messages as Msg[])[0])
    );
  });
});
