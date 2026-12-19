import assert from "node:assert/strict";
import { test } from "node:test";
import { benchmarkCheaperInference } from "../../src/lib/usage/cheaperInferenceBenchmark.ts";

const key = "fixture-key";
const chatModel = "deepseek-v4-flash";

function chat(answer: string) {
  return {
    model: chatModel,
    choices: [{ finish_reason: "stop", message: { role: "assistant", content: answer } }],
    usage: { cost: 0.000012 },
  };
}

function challenge(body: BodyInit | null | undefined) {
  const request = JSON.parse(String(body));
  return String(request.input ?? request.messages[0].content).split(": ")[1];
}

test("benchmarks only a fresh synthetic challenge, with a single bounded request per model", async () => {
  const answers: string[] = [];
  for (const model of [chatModel, chatModel]) {
    const result = await benchmarkCheaperInference(model, key, undefined, async (url, options) => {
      assert.equal(url, "https://api.cheaperinference.com/v1/chat/completions");
      assert.equal(options.method, "POST");
      assert.equal(options.redirect, "error");
      assert.ok(options.signal);
      assert.equal(new Headers(options.headers).get("authorization"), `Bearer ${key}`);
      const answer = challenge(options.body);
      answers.push(answer);
      assert.match(answer, /^OK[0-9a-f]{8}$/);
      assert.deepEqual(JSON.parse(String(options.body)), {
        model,
        stream: false,
        messages: [{ role: "user", content: `Reply with exactly: ${answer}` }],
        max_tokens: 128,
      });
      return Response.json(chat(answer));
    });
    assert.equal(result.passed, true);
    assert.equal(result.cost, 0.000012);
    assert.ok(result.latencyMs >= 0);
    assert.ok(!JSON.stringify(result).includes(key));
  }
  assert.equal(new Set(answers).size, 2);
});

test("verifies native Responses text and reports the settled USD charge", async () => {
  const model = "gpt-5.5";
  const result = await benchmarkCheaperInference(model, key, undefined, async (url, options) => {
    assert.equal(url, "https://api.cheaperinference.com/v1/responses");
    const request = JSON.parse(String(options.body));
    assert.equal(request.store, false);
    assert.equal(request.max_output_tokens, 128);
    assert.equal(request.messages, undefined);
    return Response.json({
      model,
      status: "completed",
      error: null,
      output: [
        { type: "message", content: [{ type: "output_text", text: challenge(options.body) }] },
      ],
      billing: { currency: "USD", status: "settled", billed_cost_usd: "0.000099" },
    });
  });
  assert.equal(result.passed, true);
  assert.equal(result.cost, 0.000099);
});

test("verifies native Claude Messages and preserves unknown charges", async () => {
  const model = "claude-sonnet-4.6";
  const result = await benchmarkCheaperInference(model, key, undefined, async (url, options) => {
    assert.equal(url, "https://api.cheaperinference.com/v1/messages");
    assert.equal(new Headers(options.headers).get("anthropic-version"), "2023-06-01");
    return Response.json({
      model,
      stop_reason: "end_turn",
      content: [{ type: "text", text: challenge(options.body) }],
      usage: { cost: 1 },
      billing: { currency: "USD", status: "pending", billed_cost_usd: null },
    });
  });
  assert.equal(result.passed, true);
  assert.equal(result.cost, null);
});

test("rejects substituted models, refusals, truncated completions, and in-band failures", async () => {
  for (const patch of [
    { model: "different-model" },
    { error: { message: key } },
    { billing: { status: "failed" } },
    { choices: [] },
    { choices: [{ finish_reason: "stop", message: { content: "No" } }] },
    { choices: [{ finish_reason: "length", message: { content: "" } }] },
  ]) {
    const result = await benchmarkCheaperInference(chatModel, key, undefined, async (_, options) =>
      Response.json({ ...chat(challenge(options.body)), ...patch })
    );
    assert.equal(result.passed, false);
    assert.equal(result.cost, "billing" in patch ? null : 0.000012);
    assert.ok(!JSON.stringify(result).includes(key));
  }
});

test("no retries, redirects or credential disclosure on failures", async () => {
  for (const response of [
    new Response(key, { status: 401 }),
    new Response(key, { status: 307 }),
    new Response(key, { status: 429 }),
    new Response(key),
    null,
  ]) {
    let calls = 0;
    const result = await benchmarkCheaperInference(chatModel, key, undefined, async () => {
      calls++;
      if (!response) throw new Error(key);
      return response;
    });
    assert.equal(calls, 1);
    assert.equal(result.passed, false);
    assert.equal(result.cost, null);
    assert.ok(!JSON.stringify(result).includes(key));
  }
});

test("missing credentials cannot initiate a probe", async () => {
  let called = false;
  const result = await benchmarkCheaperInference(chatModel, " ", undefined, async () => {
    called = true;
    return Response.json({});
  });
  assert.equal(result.passed, false);
  assert.equal(called, false);
});

test("the executor honors a saved target format without inheriting a URL, extra keys, or headers", async () => {
  const model = "gpt-5.5";
  const result = await benchmarkCheaperInference(
    model,
    key,
    {
      targetFormat: "openai",
      baseUrl: "https://injected.invalid",
      extraApiKeys: ["unapproved"],
      customHeaders: { "X-Private": "sensitive" },
    },
    async (url, options) => {
      assert.equal(url, "https://api.cheaperinference.com/v1/chat/completions");
      const headers = new Headers(options.headers);
      assert.equal(headers.get("authorization"), `Bearer ${key}`);
      assert.equal(headers.has("x-private"), false);
      assert.equal(JSON.parse(String(options.body)).model, model);
      return Response.json({ ...chat(challenge(options.body)), model });
    }
  );
  assert.equal(result.passed, true);
});
