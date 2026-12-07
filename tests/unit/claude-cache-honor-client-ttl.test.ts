/**
 * CLAUDE_CACHE_HONOR_CLIENT_TTL (opt-in, default off).
 *
 * On the native Claude path the executor runs normalizeCacheControlTtl, which gives every
 * marker without a ttl the 1h tier (2x write price) and lifts earlier markers to 1h. A client
 * that sent plain `{type:"ephemeral"}` markers asked for the 5m tier (1.25x). With the flag on,
 * markers without a ttl stay without one; a later explicit 1h still lifts the earlier markers,
 * because Anthropic needs 1h markers before 5m ones. With the flag off nothing changes.
 */
import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { normalizeCacheControlTtl } from "../../open-sse/services/claudeCodeConstraints.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import "../../open-sse/translator/bootstrap.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

type Json = Record<string, unknown>;

const FLAG = "CLAUDE_CACHE_HONOR_CLIENT_TTL";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;
const MARKER = "honor-client-ttl-probe";
const originalFetch = globalThis.fetch;

let savedEnv: string | undefined;
let savedResolver: unknown;

beforeEach(() => {
  savedEnv = process.env[FLAG];
  savedResolver = globalStore[RESOLVER_KEY];
  // The environment alone decides, so a DB override left by another suite cannot leak in.
  delete globalStore[RESOLVER_KEY];
  delete process.env[FLAG];
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (savedEnv === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedEnv;
  if (savedResolver === undefined) delete globalStore[RESOLVER_KEY];
  else globalStore[RESOLVER_KEY] = savedResolver;
});

const marks = (body: Json) => ({
  tool: ((body.tools as Json[]) ?? []).map((t) => t.cache_control),
  system: (body.system as Json[]).map((b) => b.cache_control),
  messages: (body.messages as { content: Json[] }[]).map((m) =>
    m.content.map((b) => b.cache_control)
  ),
});

describe("normalizeCacheControlTtl", () => {
  const twoMarkers = () => ({
    system: [
      { type: "text", text: "a", cache_control: { type: "ephemeral" } },
      { type: "text", text: "b", cache_control: { type: "ephemeral" } },
    ],
  });

  test("the flag is registered and off by default", () => {
    const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
    assert.ok(def, `${FLAG} must be defined`);
    assert.equal(def.category, "runtime");
    assert.equal(def.type, "boolean");
    assert.equal(def.defaultValue, "false");
    assert.equal(def.requiresRestart, false);
  });

  test("flag off: markers without a ttl become 1h", () => {
    const body = twoMarkers();
    normalizeCacheControlTtl(body);
    assert.deepEqual(
      body.system.map((b) => b.cache_control),
      [
        { type: "ephemeral", ttl: "1h" },
        { type: "ephemeral", ttl: "1h" },
      ]
    );
  });

  test("flag on: markers without a ttl stay without one", () => {
    process.env[FLAG] = "true";
    const body = twoMarkers();
    normalizeCacheControlTtl(body);
    assert.deepEqual(
      body.system.map((b) => b.cache_control),
      [{ type: "ephemeral" }, { type: "ephemeral" }]
    );
  });

  test("flag on: an explicit ttl is kept and a later 1h still lifts the earlier markers", () => {
    process.env[FLAG] = "1";
    const body = {
      tools: [{ name: "t", cache_control: { type: "ephemeral" } }],
      system: [{ type: "text", text: "s", cache_control: { type: "ephemeral", ttl: "5m" } }],
      messages: [
        {
          role: "user",
          content: [{ type: "text", text: "u", cache_control: { type: "ephemeral", ttl: "1h" } }],
        },
      ],
    };
    normalizeCacheControlTtl(body);
    // Anthropic needs 1h markers before 5m ones, so the earlier two follow the explicit 1h.
    assert.equal(body.tools[0].cache_control.ttl, "1h");
    assert.equal(body.system[0].cache_control.ttl, "1h");
    assert.equal(body.messages[0].content[0].cache_control.ttl, "1h");
  });

  test("flag on: a client 1h and a later 5m are both kept", () => {
    process.env[FLAG] = "true";
    const body = {
      system: [{ type: "text", text: "s", cache_control: { type: "ephemeral", ttl: "1h" } }],
      messages: [
        {
          role: "user",
          content: [{ type: "text", text: "u", cache_control: { type: "ephemeral" } }],
        },
      ],
    };
    normalizeCacheControlTtl(body);
    assert.equal(body.system[0].cache_control.ttl, "1h");
    assert.equal(body.messages[0].content[0].cache_control.ttl, undefined);
  });
});

/** A client body in the shape of a 5m (ttl-less) agent: system, last tool and last turn marked. */
function clientBody(turns: number): Json {
  const messages: Json[] = [];
  for (let i = 1; i <= turns; i++) {
    messages.push({ role: "user", content: [{ type: "text", text: `question ${i} ${MARKER}` }] });
    if (i < turns) messages.push({ role: "assistant", content: [{ type: "text", text: `a${i}` }] });
  }
  const last = messages[messages.length - 1] as { content: Json[] };
  last.content[0].cache_control = { type: "ephemeral" };
  return {
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    stream: false,
    system: [{ type: "text", text: "You are an agent.", cache_control: { type: "ephemeral" } }],
    tools: [
      { name: "read", description: "Read", input_schema: { type: "object" } },
      {
        name: "shell",
        description: "Run",
        input_schema: { type: "object" },
        cache_control: { type: "ephemeral" },
      },
    ],
    messages,
  };
}

async function upstreamBody(body: Json): Promise<Json> {
  let seen: Json | null = null;
  globalThis.fetch = (async (_url: string | URL | Request, init: RequestInit = {}) => {
    const text = typeof init.body === "string" ? init.body : "";
    if (text.includes(MARKER)) seen = JSON.parse(text);
    return new Response(JSON.stringify({ id: "msg_1", type: "message", content: [] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  const executor = await getExecutor("claude");
  await executor.execute({
    model: "claude-sonnet-4-6",
    body: structuredClone(body),
    stream: false,
    credentials: { apiKey: "test-key" },
    clientHeaders: { "x-app": "cli", "user-agent": "claude-cli/2.1.0 (external, cli)" },
  } as Parameters<typeof executor.execute>[0]);
  assert.ok(seen, "the upstream request was captured");
  return seen as Json;
}

describe("two calls through the Claude executor", () => {
  // The Claude Code block removes tool markers before the ttl step (a real CLI sets none), so
  // this path is checked on the system and tail markers.
  test("flag off: call N and N+1 carry 1h markers on system and tail (as today)", async () => {
    const first = marks(await upstreamBody(clientBody(2)));
    const second = marks(await upstreamBody(clientBody(3)));
    const oneHour = { type: "ephemeral", ttl: "1h" };
    assert.deepEqual(first.system.at(-1), oneHour);
    assert.equal(first.tool.at(-1), undefined, "the cloak removes tool markers");
    assert.deepEqual(first.messages.at(-1)?.at(-1), oneHour);
    assert.deepEqual(second.system.at(-1), oneHour);
    assert.deepEqual(second.messages.at(-1)?.at(-1), oneHour);
  });

  test("flag on: call N and N+1 keep the client's 5m tier and an identical prefix", async () => {
    process.env[FLAG] = "true";
    const first = await upstreamBody(clientBody(2));
    const second = await upstreamBody(clientBody(3));
    const plain = { type: "ephemeral" };
    for (const sent of [first, second]) {
      const m = marks(sent);
      assert.deepEqual(m.system.at(-1), plain, "system marker keeps the 5m tier");
      assert.deepEqual(m.messages.at(-1)?.at(-1), plain, "tail marker keeps the 5m tier");
    }
    // Call N+1 is call N plus one turn: system, tools and the shared turns stay byte-equal.
    // system[0] is the signed billing line (its cch hash covers the whole body); the blocks
    // after it are the client's system prompt and must not change.
    const clientSystem = (sent: Json) => JSON.stringify((sent.system as Json[]).slice(2));
    assert.equal(clientSystem(second), clientSystem(first));
    assert.equal(JSON.stringify(second.tools), JSON.stringify(first.tools));
    const shared = (first.messages as Json[]).length - 1;
    const strip = (rows: Json[]) =>
      JSON.stringify(rows, (key, v) => (key === "cache_control" ? undefined : v));
    assert.equal(
      strip((second.messages as Json[]).slice(0, shared)),
      strip((first.messages as Json[]).slice(0, shared))
    );
  });
});

/** An OpenAI chat body from a 5m client: a plain ephemeral marker on the system part. */
function openaiBody(turns: number, clientTtl?: string): Json {
  const marker = clientTtl ? { type: "ephemeral", ttl: clientTtl } : { type: "ephemeral" };
  const messages: Json[] = [
    { role: "system", content: [{ type: "text", text: "Be brief.", cache_control: marker }] },
  ];
  for (let i = 1; i <= turns; i++) {
    messages.push({ role: "user", content: `question ${i}` });
    if (i < turns) messages.push({ role: "assistant", content: `answer ${i}` });
  }
  return {
    model: "claude-sonnet-4-6",
    messages,
    tools: [{ type: "function", function: { name: "read", parameters: { type: "object" } } }],
  };
}

function translated(body: Json, provider = "claude"): Json {
  return translateRequest(
    FORMATS.OPENAI,
    FORMATS.CLAUDE,
    "claude-sonnet-4-6",
    structuredClone(body),
    false,
    { _provider: provider },
    provider,
    null,
    {}
  ) as Json;
}

describe("translated OpenAI to Claude request", () => {
  test("flag off: OR marks system and tools at 1h and the tail at 5m, as today", () => {
    const m = marks(translated(openaiBody(3)));
    assert.deepEqual(m.system.at(-1), { type: "ephemeral", ttl: "1h" });
    assert.deepEqual(m.tool.at(-1), { type: "ephemeral", ttl: "1h" });
  });

  test("flag on, client marker without ttl: OR system, tools and tail markers carry no ttl", () => {
    process.env[FLAG] = "true";
    const m = marks(translated(openaiBody(3)));
    assert.deepEqual(m.system.at(-1), { type: "ephemeral" });
    assert.deepEqual(m.tool.at(-1), { type: "ephemeral" });
    const tail = m.messages.flat().filter(Boolean);
    assert.ok(tail.length > 0 && tail.every((c) => (c as Json).ttl === undefined));
  });

  test("flag on, client marker with ttl 5m: same as no ttl", () => {
    process.env[FLAG] = "true";
    const m = marks(translated(openaiBody(3, "5m")));
    assert.deepEqual(m.system.at(-1), { type: "ephemeral" });
    assert.deepEqual(m.tool.at(-1), { type: "ephemeral" });
  });

  test("flag on, client marker with ttl 1h: OR keeps 1h", () => {
    process.env[FLAG] = "true";
    const m = marks(translated(openaiBody(3, "1h")));
    assert.deepEqual(m.system.at(-1), { type: "ephemeral", ttl: "1h" });
    assert.deepEqual(m.tool.at(-1), { type: "ephemeral", ttl: "1h" });
  });

  test("flag on, client sent no marker at all: OR keeps its 1h default", () => {
    process.env[FLAG] = "true";
    const body = openaiBody(3);
    (body.messages as Json[])[0] = { role: "system", content: "Be brief." };
    const m = marks(translated(body));
    assert.deepEqual(m.system.at(-1), { type: "ephemeral", ttl: "1h" });
    assert.deepEqual(m.tool.at(-1), { type: "ephemeral", ttl: "1h" });
  });

  test("flag on, Vertex (already without ttl) is unchanged", () => {
    process.env[FLAG] = "true";
    const m = marks(translated(openaiBody(3), "vertex"));
    assert.deepEqual(m.system.at(-1), { type: "ephemeral" });
  });

  test("two calls: call N and N+1 keep an identical prefix with the flag on", () => {
    process.env[FLAG] = "true";
    const first = translated(openaiBody(3));
    const second = translated(openaiBody(4));
    assert.equal(JSON.stringify(second.system), JSON.stringify(first.system));
    assert.equal(JSON.stringify(second.tools), JSON.stringify(first.tools));
    const strip = (rows: Json[]) =>
      JSON.stringify(rows, (key, v) => (key === "cache_control" ? undefined : v));
    const shared = (first.messages as Json[]).length - 1;
    assert.equal(
      strip((second.messages as Json[]).slice(0, shared)),
      strip((first.messages as Json[]).slice(0, shared))
    );
  });
});
