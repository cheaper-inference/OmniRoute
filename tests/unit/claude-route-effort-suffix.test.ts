/**
 * `claude/claude-opus-5-5-low` is an id that /v1/models lists. The route splits it into the base
 * model and its level before the chat handler runs, so the handler found no suffix and the level was
 * lost: Anthropic ran the default effort of the model.
 */
import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";
import { applyClaudeEffortVariant } from "../../open-sse/handlers/chatCore/claudeEffortVariant.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import {
  resetPayloadRulesConfigForTests,
  setPayloadRulesConfig,
} from "../../open-sse/services/payloadRules.ts";
import { mergeModelCompatOverride } from "../../src/lib/db/models/compat.ts";

const harness = await createChatPipelineHarness("claude-route-effort-suffix");
test.after(() => harness.cleanup());

type Json = Record<string, unknown>;

const REFUSED = {
  type: "invalid_request_error",
  message: "This model does not support the effort parameter.",
};

/** Send one request and keep every body that leaves for Anthropic. */
async function exchange(t: TestContext, path: string, request: Json, refusal?: Json) {
  const sent: Json[] = [];
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: unknown, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body)) as Json;
      sent.push(body);
      if (refusal && (body.output_config as Json | undefined)?.effort) {
        return Response.json({ type: "error", error: refusal }, { status: 400 });
      }
      return Response.json({
        id: "msg_fixture",
        type: "message",
        role: "assistant",
        model: body.model,
        content: [{ type: "text", text: "ok" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 1, output_tokens: 1 },
      });
    }
  );
  const messages = [{ role: "user", content: `hello ${crypto.randomUUID()}` }];
  const response = await harness.handleChat(
    harness.buildRequest({
      url: `http://localhost${path}`,
      body: { stream: false, max_tokens: 4096, messages, ...request },
    })
  );
  const text = await response.text();
  fetchMock.mock.restore();
  const dropped = response.headers.get("X-OmniRoute-Dropped-Fields");
  return { status: response.status, text, sent, dropped };
}

/** The first request body that leaves for Anthropic. */
async function wireBody(t: TestContext, path: string, request: Json): Promise<Json> {
  const { status, text, sent } = await exchange(t, path, request);
  assert.equal(status, 200, text);
  return sent[0];
}

const CHAT = "/v1/chat/completions";
const MESSAGES = "/v1/messages";
const adaptive = { type: "adaptive" };

for (const provider of ["claude", "anthropic"]) {
  test(`${provider}: the level in the model id reaches Anthropic`, async (t) => {
    await harness.resetStorage();
    await harness.seedConnection(provider, { apiKey: `fixture-${provider}-key` });
    const model = `${provider}/claude-opus-5-5`;

    const low = await wireBody(t, CHAT, { model: `${model}-low` });
    assert.equal(low.model, "claude-opus-5-5");
    assert.deepEqual(low.output_config, { effort: "low" });
    assert.equal(low.max_tokens, 4096, "the output limit of the client stays");

    const native = await wireBody(t, MESSAGES, { model: `${model}-max`, thinking: adaptive });
    assert.deepEqual(native.output_config, { effort: "max" });

    const plain = await wireBody(t, CHAT, { model });
    assert.equal(plain.output_config, undefined);
    assert.equal(plain.thinking, undefined);
  });
}

test("the level in the request wins over the one in the model id", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "fixture-claude-key" });
  const model = "claude/claude-opus-5-5-low";

  const claudeCode = { model, thinking: adaptive, output_config: { effort: "xhigh" } };
  assert.deepEqual((await wireBody(t, MESSAGES, claudeCode)).output_config, { effort: "xhigh" });
  const field = await wireBody(t, CHAT, { model, reasoning_effort: "high" });
  assert.deepEqual(field.output_config, { effort: "high" });
  const optOut = await wireBody(t, CHAT, { model, reasoning_effort: "none" });
  assert.equal(optOut.output_config, undefined);
});

test("the level in the model id wins over the default saved for that model, as on Chat providers", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "fixture-claude-key" });
  const model = "claude/claude-opus-5-5";
  mergeModelCompatOverride("claude", "claude-opus-5-5", { requestDefaults: { thinking: "deep" } });
  const named = await wireBody(t, CHAT, { model: `${model}-low` });
  assert.deepEqual(named.output_config, { effort: "low" });
  const plain = await wireBody(t, CHAT, { model });
  assert.deepEqual(plain.output_config, { effort: "high" }, "without a level the default stays");
  mergeModelCompatOverride("claude", "claude-opus-5-5", { requestDefaults: null });
});

test("the level in the model id wins over a default payload rule, not over an override", async (t) => {
  t.after(resetPayloadRulesConfigForTests);
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "fixture-claude-key" });
  const model = "claude/claude-opus-5-5";
  const rule = {
    models: [{ name: "claude-opus-5-5" }],
    params: { "output_config.effort": "xhigh" },
  };
  const level = async (id: string) => (await wireBody(t, CHAT, { model: id })).output_config;
  setPayloadRulesConfig({ default: [rule] });
  assert.deepEqual(await level(`${model}-low`), { effort: "low" });
  assert.deepEqual(await level(model), { effort: "xhigh" });
  setPayloadRulesConfig({ override: [rule] });
  assert.deepEqual(await level(`${model}-low`), { effort: "xhigh" });
});

test("a model that takes a thinking budget keeps its default and the output limit", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "fixture-claude-key" });
  const body = await wireBody(t, CHAT, { model: "claude/claude-opus-4-6-high" });
  assert.equal(body.max_tokens, 4096);
  assert.equal(body.thinking, undefined);
});

test("only the providers that document the levels take the one the route split off", () => {
  for (const provider of ["github", "poe", "command-code", "cursor", "devin-cli"]) {
    const body: Json = { model: "claude-opus-5-5", messages: [] };
    const result = applyClaudeEffortVariant({
      provider,
      effectiveModel: "claude-opus-5-5",
      body,
      sourceFormat: FORMATS.OPENAI,
      resolvedThinkingEffort: "low",
    });
    assert.deepEqual(result, { effectiveModel: "claude-opus-5-5", log: null }, provider);
    assert.equal(body.reasoning_effort, undefined, provider);
  }
});

test("a level that Anthropic refuses is dropped, and the request is the one sent without it", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "fixture-claude-key" });
  const model = "claude/claude-opus-5-5";
  const format = { type: "json_schema", schema: { type: "object", additionalProperties: false } };
  const cases: [path: string, request: Json][] = [
    [CHAT, {}],
    [MESSAGES, { thinking: adaptive }],
    [MESSAGES, { thinking: adaptive, output_config: { format } }],
  ];
  for (const [path, request] of cases) {
    const messages = [{ role: "user", content: `hello ${crypto.randomUUID()}` }];
    const named = { ...request, messages, model: `${model}-low` };
    const { status, text, sent, dropped } = await exchange(t, path, named, REFUSED);
    assert.equal(status, 200, text);
    assert.equal(dropped, "output_config.effort", "the client can see that the level is gone");
    assert.equal(sent.length, 2);
    assert.equal((sent[0].output_config as Json).effort, "low");
    const plain = await wireBody(t, path, { ...request, messages, model });
    for (const field of ["model", "messages", "max_tokens", "thinking", "output_config"]) {
      assert.deepEqual(sent[1][field], plain[field], `${path} ${field}`);
    }
  }
});

test("a level that the client set in the request is not dropped when it is refused", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "fixture-claude-key" });
  const request = { model: "claude/claude-opus-5-5-low", reasoning_effort: "high" };
  const { status, sent } = await exchange(t, CHAT, request, REFUSED);
  assert.equal(status, 400);
  assert.deepEqual(
    sent.map((body) => body.output_config),
    [{ effort: "high" }]
  );
});

test("a request that Anthropic refuses for another reason is not sent again", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("claude", { apiKey: "fixture-claude-key" });
  const tooLong = { ...REFUSED, message: "prompt is too long: 250000 tokens > 200000 maximum" };
  const request = { model: "claude/claude-opus-5-5-low" };
  const { status, text, sent } = await exchange(t, CHAT, request, tooLong);
  assert.equal(status, 400);
  assert.match(text, /prompt is too long/);
  assert.equal(sent.length, 1);
});
