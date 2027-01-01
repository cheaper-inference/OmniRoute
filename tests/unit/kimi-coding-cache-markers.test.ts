/**
 * Prompt-cache markers on the Kimi Coding Anthropic transport (KIMI_CODING_PROMPT_CACHE_MARKERS,
 * opt-in).
 *
 * prepareClaudeRequest strips every cache_control marker and re-adds OmniRoute's own only for
 * providers in acceptsClaudeCacheBreakpoints. kimi-coding and kimi-coding-apikey are not in that
 * list, so their Claude Messages requests carry no marker. Kimi Code's own Anthropic path puts a
 * plain `{ type: "ephemeral" }` marker on the system block, the last tool and the last message
 * block. With the flag on, those two providers get the same three markers; with it off nothing
 * changes.
 */
import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { prepareClaudeRequest } from "../../open-sse/translator/helpers/claudeHelper.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

const FLAG = "KIMI_CODING_PROMPT_CACHE_MARKERS";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;
const KIMI_PROVIDERS = ["kimi-coding", "kimi-coding-apikey"];

let savedEnv: string | undefined;
let savedResolver: unknown;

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

type Block = Record<string, unknown>;

function claudeBody(): Record<string, unknown> {
  return {
    model: "kimi-for-coding",
    system: [
      { type: "text", text: "Static rules.", cache_control: { type: "ephemeral", ttl: "1h" } },
      { type: "text", text: "Dynamic notes." },
    ],
    tools: [
      { name: "lookup", description: "d", input_schema: { type: "object", properties: {} } },
      { name: "write", description: "d", input_schema: { type: "object", properties: {} } },
    ],
    messages: [
      { role: "user", content: [{ type: "text", text: "First question" }] },
      { role: "assistant", content: [{ type: "text", text: "First answer" }] },
      { role: "user", content: [{ type: "text", text: "Second question" }] },
    ],
    max_tokens: 128,
  };
}

function markers(body: Record<string, unknown>): Block[] {
  const blocks: Block[] = [];
  const push = (b: unknown) => {
    const block = b as Block;
    if (block && typeof block === "object" && block.cache_control) blocks.push(block);
  };
  (body.system as Block[] | undefined)?.forEach(push);
  (body.tools as Block[] | undefined)?.forEach(push);
  for (const m of (body.messages as Array<{ content: Block[] }>) ?? []) m.content.forEach(push);
  return blocks;
}

function withoutMarkers(value: unknown): unknown {
  return JSON.parse(JSON.stringify(value), (key, v) => (key === "cache_control" ? undefined : v));
}

describe("kimi cache markers: flag off (default)", () => {
  test("the flag is registered and defaults to off", () => {
    const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
    assert.ok(def, `${FLAG} must be defined`);
    assert.equal(def.category, "runtime");
    assert.equal(def.type, "boolean");
    assert.equal(def.defaultValue, "false");
    assert.equal(def.requiresRestart, false);
  });

  test("prepareClaudeRequest strips every marker for both kimi providers, as before", () => {
    for (const provider of KIMI_PROVIDERS) {
      const out = prepareClaudeRequest(claudeBody(), provider, false, "kimi-for-coding");
      assert.equal(markers(out).length, 0, provider);
    }
  });
});

describe("kimi cache markers: flag on", () => {
  test("system tail, last tool and last message block get a plain ephemeral marker", () => {
    process.env[FLAG] = "true";
    for (const provider of KIMI_PROVIDERS) {
      const out = prepareClaudeRequest(claudeBody(), provider, false, "kimi-for-coding");
      const found = markers(out);
      assert.equal(found.length, 3, `${provider}: ${found.length} markers`);
      for (const block of found) assert.deepEqual(block.cache_control, { type: "ephemeral" });
      assert.deepEqual((out.system as Block[]).at(-1)?.cache_control, { type: "ephemeral" });
      assert.equal((out.system as Block[])[0].cache_control, undefined);
      assert.deepEqual((out.tools as Block[]).at(-1)?.cache_control, { type: "ephemeral" });
      assert.equal((out.tools as Block[])[0].cache_control, undefined);
      const messages = out.messages as Array<{ content: Block[] }>;
      assert.deepEqual(messages.at(-1)?.content.at(-1)?.cache_control, { type: "ephemeral" });
      assert.equal(messages[0].content[0].cache_control, undefined);
      assert.equal(messages[1].content[0].cache_control, undefined);
    }
  });

  test("a tool_result tail gets the marker on the tool_result block itself", () => {
    process.env[FLAG] = "1";
    const body = claudeBody();
    (body.messages as Block[]).push(
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "toolu_1", name: "lookup", input: {} }],
      },
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "toolu_1", content: [{ type: "text", text: "ok" }] },
        ],
      }
    );
    const out = prepareClaudeRequest(body, "kimi-coding", false, "kimi-for-coding");
    const last = (out.messages as Array<{ content: Block[] }>).at(-1)!.content[0];
    assert.deepEqual(last.cache_control, { type: "ephemeral" });
    assert.equal((last.content as Block[])[0].cache_control, undefined, "never inside tool_result");
    assert.equal(markers(out).length, 3);
  });

  test("a thinking block is never marked: the marker walks back to the last cacheable block", () => {
    process.env[FLAG] = "true";
    const body = claudeBody();
    (body.messages as Array<{ content: Block[] }>).at(-1)!.content.push({
      type: "thinking",
      thinking: "hmm",
      signature: "c2ln",
    });
    const out = prepareClaudeRequest(body, "kimi-coding", false, "kimi-for-coding");
    const tail = (out.messages as Array<{ content: Block[] }>).at(-1)!.content;
    assert.equal(tail.at(-1)?.cache_control, undefined);
    assert.deepEqual(tail[0].cache_control, { type: "ephemeral" });
  });

  test("a deferred tool is skipped for the tool marker", () => {
    process.env[FLAG] = "true";
    const body = claudeBody();
    (body.tools as Block[])[1].defer_loading = true;
    const out = prepareClaudeRequest(body, "kimi-coding", false, "kimi-for-coding");
    assert.equal((out.tools as Block[])[1].cache_control, undefined);
    assert.deepEqual((out.tools as Block[])[0].cache_control, { type: "ephemeral" });
  });

  test("client markers in passthrough mode are left exactly as sent", () => {
    process.env[FLAG] = "true";
    const body = claudeBody();
    (body.messages as Array<{ content: Block[] }>)[0].content[0].cache_control = {
      type: "ephemeral",
      ttl: "1h",
    };
    const before = structuredClone(body);
    const out = prepareClaudeRequest(body, "kimi-coding", true, "kimi-for-coding");
    assert.deepEqual(out.messages, before.messages);
    assert.deepEqual(out.system, before.system);
  });

  test("a DB override read through the registered resolver turns it on", () => {
    globalStore[RESOLVER_KEY] = (key: string) => key === FLAG;
    assert.equal(
      markers(prepareClaudeRequest(claudeBody(), "kimi-coding", false, "kimi-for-coding")).length,
      3
    );
  });

  test("kimi keeps plain thinking replay: only the markers differ from flag off", () => {
    const replay = () => ({
      model: "kimi-for-coding",
      thinking: { type: "enabled", budget_tokens: 1024 },
      messages: [
        { role: "user", content: [{ type: "text", text: "Read it" }] },
        {
          role: "assistant",
          content: [
            { type: "thinking", thinking: "prior thought", signature: "c2lnbmVk" },
            { type: "tool_use", id: "toolu_1", name: "lookup", input: {} },
          ],
        },
        { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_1", content: "ok" }] },
      ],
    });
    const off = prepareClaudeRequest(replay(), "kimi-coding", false, "kimi-for-coding");
    process.env[FLAG] = "true";
    const on = prepareClaudeRequest(replay(), "kimi-coding", false, "kimi-for-coding");
    assert.doesNotMatch(JSON.stringify(on), /redacted_thinking/);
    assert.deepEqual(withoutMarkers(on), withoutMarkers(off));
  });

  test("other Claude-shape providers are unchanged", () => {
    process.env[FLAG] = "true";
    for (const provider of ["glm", "glmt", "zai", "openai"]) {
      assert.equal(
        markers(prepareClaudeRequest(claudeBody(), provider, false, "kimi-for-coding")).length,
        0,
        provider
      );
    }
  });
});
