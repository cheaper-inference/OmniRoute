/**
 * Prompt-cache markers on the `glm` Anthropic transport (ZCODE_PROMPT_CACHE_MARKERS, opt-in).
 *
 * prepareClaudeRequest strips every cache_control marker and re-adds OmniRoute's own only for
 * providers in acceptsClaudeCacheBreakpoints. `glm` is not in that list, so its Z.ai Anthropic
 * requests carry no marker at all. ZCode itself sends `{ type: "ephemeral" }` (no ttl) markers to
 * the same endpoint. With the flag on, `glm` takes those markers; with it off nothing changes.
 */
import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  createDefaultClaudeCacheControl,
  prepareClaudeRequest,
} from "../../open-sse/translator/helpers/claudeHelper.ts";
import { GlmExecutor } from "../../open-sse/executors/glm.ts";
import "../../open-sse/translator/bootstrap.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

const FLAG = "ZCODE_PROMPT_CACHE_MARKERS";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;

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
    model: "glm-5.1",
    system: [
      { type: "text", text: "Static rules.", cache_control: { type: "ephemeral" } },
      { type: "text", text: "Dynamic notes.", cache_control: { type: "ephemeral" } },
    ],
    tools: [{ name: "lookup", description: "d", input_schema: { type: "object", properties: {} } }],
    messages: [
      { role: "user", content: [{ type: "text", text: "First question" }] },
      { role: "assistant", content: [{ type: "text", text: "First answer" }] },
      {
        role: "user",
        content: [{ type: "text", text: "Second question", cache_control: { type: "ephemeral" } }],
      },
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

describe("glm cache markers: flag off (default)", () => {
  test("the flag is registered and defaults to off", () => {
    const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
    assert.ok(def, `${FLAG} must be defined`);
    assert.equal(def.category, "runtime");
    assert.equal(def.type, "boolean");
    assert.equal(def.defaultValue, "false");
    assert.equal(def.requiresRestart, false);
  });

  test("prepareClaudeRequest strips every marker for glm, as before", () => {
    assert.equal(markers(prepareClaudeRequest(claudeBody(), "glm", false, "glm-5.1")).length, 0);
  });

  test("the glm Anthropic transport body carries no marker", () => {
    const body = new GlmExecutor("glm").transformForTransport(
      "glm-5.1",
      {
        messages: [
          { role: "system", content: "Be brief." },
          { role: "user", content: "hi" },
        ],
      },
      false,
      { apiKey: "k" },
      "anthropic"
    ) as Record<string, unknown>;
    assert.equal(markers(body).length, 0);
  });
});

describe("glm cache markers: flag on", () => {
  test("prepareClaudeRequest re-adds the markers for glm, without a ttl", () => {
    process.env[FLAG] = "true";
    const out = prepareClaudeRequest(claudeBody(), "glm", false, "glm-5.1");
    const found = markers(out);
    assert.ok(found.length >= 3 && found.length <= 4, `got ${found.length} markers`);
    for (const block of found) assert.deepEqual(block.cache_control, { type: "ephemeral" });
    assert.deepEqual((out.system as Block[]).at(-1)?.cache_control, { type: "ephemeral" });
    assert.deepEqual((out.tools as Block[]).at(-1)?.cache_control, { type: "ephemeral" });
  });

  test("the glm Anthropic transport body carries markers", () => {
    process.env[FLAG] = "1";
    const body = new GlmExecutor("glm").transformForTransport(
      "glm-5.1",
      {
        messages: [
          { role: "system", content: "Be brief." },
          { role: "user", content: "hi" },
        ],
      },
      false,
      { apiKey: "k" },
      "anthropic"
    ) as Record<string, unknown>;
    assert.deepEqual((body.system as Block[]).at(-1)?.cache_control, { type: "ephemeral" });
  });

  test("a DB override read through the registered resolver turns it on", () => {
    globalStore[RESOLVER_KEY] = (key: string) => key === FLAG;
    assert.ok(markers(prepareClaudeRequest(claudeBody(), "glm", false, "glm-5.1")).length > 0);
  });

  test("glm keeps plain thinking replay: only the markers differ from flag off", () => {
    const replay = () => ({
      model: "glm-5.1",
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
    const off = prepareClaudeRequest(replay(), "glm", false, "glm-5.1");
    process.env[FLAG] = "true";
    const on = prepareClaudeRequest(replay(), "glm", false, "glm-5.1");
    assert.doesNotMatch(JSON.stringify(on), /redacted_thinking/);
    assert.deepEqual(withoutMarkers(on), withoutMarkers(off));
  });

  test("other GLM-family ids and unrelated providers are unchanged", () => {
    process.env[FLAG] = "true";
    for (const provider of ["glm-cn", "glmt", "zai", "kimi-coding", "openai"]) {
      assert.equal(
        markers(prepareClaudeRequest(claudeBody(), provider, false, "glm-5.1")).length,
        0,
        provider
      );
    }
    assert.deepEqual(createDefaultClaudeCacheControl("claude"), { type: "ephemeral", ttl: "1h" });
  });
});
