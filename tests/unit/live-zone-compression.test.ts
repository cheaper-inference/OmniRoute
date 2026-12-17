import assert from "node:assert/strict";
import test from "node:test";
import {
  mustKeepAutomaticPrefixHistoryVerbatim,
  resolveLiveZonePolicy,
} from "../../open-sse/services/compression/cachingAware.ts";
import {
  applyLiveZoneCompression,
  resetLiveZoneCache,
} from "../../open-sse/services/compression/liveZone.ts";
import { hoistToolAdditions } from "../../open-sse/translator/helpers/claudeDeferredTools.ts";

const result = (id: string, content: string) => ({ type: "tool_result", tool_use_id: id, content });
const userText = { type: "text", text: "keep the user instruction" };
const prefix = [
  { role: "user", content: "initial" },
  { role: "assistant", content: [{ type: "tool_use", id: "a", name: "inspect", input: {} }] },
];
const options = {
  principalId: "test",
  sessionId: "test",
  variant: {},
  preserveRawPrefixOnMiss: true,
};
test.beforeEach(resetLiveZoneCache);

test("Hermes protects opted-in Gemini history even without standalone LiveZone", () => {
  for (const provider of ["google-ai-ultra-hermes", "gau"]) {
    const context = {
      provider,
      model: "gemini-4-neon",
      geminiPromptCacheMode: "implicit",
    } as const;
    assert.deepEqual(resolveLiveZonePolicy({}, context, false), {
      useLiveZone: true,
      preserveRawPrefixOnMiss: true,
    });
    for (const override of [
      { geminiPromptCacheMode: "off" as const },
      { connectionCacheOverride: { supportsPromptCaching: false } },
      { model: "other" },
    ]) {
      assert.equal(
        resolveLiveZonePolicy({}, { ...context, ...override }, false).useLiveZone,
        false
      );
    }
    assert.equal(
      resolveLiveZonePolicy({}, { ...context, provider: "gemini" }, false).useLiveZone,
      false
    );
    assert.equal(
      resolveLiveZonePolicy({}, { ...context, geminiPromptCacheMode: "off" }, true).useLiveZone,
      true
    );
  }
});

for (const provider of ["google-ai-ultra-hermes", "agy-acp"]) {
  test(`${provider} keeps the cold prefix and only compresses appended Claude results`, async () => {
    const preserveRawPrefixOnMiss = mustKeepAutomaticPrefixHistoryVerbatim(
      {},
      {
        provider,
        model: "gemini-4-neon",
        geminiPromptCacheMode: "implicit",
      }
    );
    assert.equal(preserveRawPrefixOnMiss, true);
    const opts = { ...options, preserveRawPrefixOnMiss };
    const unchanged = async () => assert.fail("do not recompress frozen history");
    await applyLiveZoneCompression({ messages: prefix }, opts, unchanged);
    const input = {
      messages: [...prefix, { role: "user", content: [result("a", "long text"), userText] }],
    };
    const actual = await applyLiveZoneCompression(input, opts, async (body) => {
      const messages = body.messages as typeof input.messages;
      messages.at(-1)!.content = [result("a", "short"), userText];
      return { body, compressed: true, stats: null };
    });
    assert.deepEqual(actual.body.messages, [
      ...prefix,
      { role: "user", content: [result("a", "short"), userText] },
    ]);
    assert.deepEqual(input.messages.at(-1)?.content, [result("a", "long text"), userText]);
    const next = await applyLiveZoneCompression(
      { messages: [...input.messages, { role: "user", content: "next" }] },
      opts,
      unchanged
    );
    assert.deepEqual((next.body.messages as unknown[]).slice(0, -1), actual.body.messages);
    const changed = { messages: [{ role: "user", content: "different" }] };
    assert.deepEqual((await applyLiveZoneCompression(changed, opts, unchanged)).body, changed);
  });
}

test("nested result reordering, ambiguous links and changed user text fail open to the raw turn", async () => {
  for (const [original, blocks] of [
    ["b", [result("b", "new"), result("a", "new"), userText]],
    ["b", [result("a", "new"), result("b", "new"), { ...userText, text: "changed" }]],
    ["a", [result("a", "new"), result("a", "new"), userText]],
  ] as const) {
    resetLiveZoneCache();
    await applyLiveZoneCompression({ messages: prefix }, options, async () => assert.fail());
    const input = {
      messages: [
        ...prefix,
        { role: "user", content: [result("a", "old"), result(original, "old"), userText] },
      ],
    };
    const actual = await applyLiveZoneCompression(input, options, async (body) => {
      (body.messages as Array<{ content: unknown }>).at(-1)!.content = blocks;
      return { body, compressed: true, stats: null };
    });
    assert.deepEqual(actual.body.messages, input.messages);
  }
});

test("deferred tools append in encounter order without replacing either kind of prefix declaration", () => {
  const addition = (name: string) => ({ type: "tool_addition", tool: { definition: { name } } });
  const tools = Object.freeze([{ name: "z" }, { type: "function", function: { name: "a" } }]);
  const body = {
    tools,
    system: [addition("d")],
    messages: [
      { role: "user", content: [addition("a"), addition("c"), addition("z"), userText] },
      { role: "user", content: [addition("d"), addition("b")] },
    ],
  };
  const expected = [...tools, { name: "d" }, { name: "c" }, { name: "b" }];
  const first = hoistToolAdditions(body);
  assert.deepEqual(first.tools, expected);
  assert.deepEqual(hoistToolAdditions(body).tools, expected);
  assert.equal(hoistToolAdditions(first), first);
  assert.deepEqual(body.messages[0].content[0], addition("a"));
});

test("Claude translation retains a previously normalized tool when a deferred declaration repeats it", async () => {
  const { claudeToOpenAIRequest } =
    await import("../../open-sse/translator/request/claude-to-openai.ts");
  const parameters = { type: "object", properties: { path: { type: "string" } } };
  const body = hoistToolAdditions({
    tools: [{ type: "function", function: { name: "inspect", parameters, strict: true } }],
    messages: [
      {
        role: "user",
        content: [{ type: "tool_addition", tool: { definition: { name: "inspect" } } }, userText],
      },
    ],
  });
  const out = claudeToOpenAIRequest("gemini-4-hydrogen", body, true, { _provider: "agy-acp" });
  assert.deepEqual(out.tools, [
    { type: "function", function: { name: "inspect", parameters, strict: true, description: "" } },
  ]);
});
