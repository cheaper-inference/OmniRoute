import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { resolveExecutionCredentials } from "../../open-sse/handlers/chatCore/executionCredentials.ts";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";

test.after(resetDbInstance);

const messages = [{ role: "user", content: "List the files." }];
const model = "gpt-5.2";

async function translateAndPrepare(
  sourceFormat: string,
  targetFormat: string,
  controls: Record<string, unknown>
) {
  const body = { model, messages, ...controls };
  const provider = "openai";
  const translatedBody = translateRequest(
    sourceFormat,
    targetFormat,
    model,
    body,
    false,
    null,
    provider
  );
  return prepareUpstreamBody({
    translatedBody,
    modelToCall: model,
    provider,
    targetFormat,
    rawBody: body,
    credentials: null,
  });
}

test("OpenAI Chat sends a concrete top-level effort for an explicit auto", async () => {
  const out = await translateAndPrepare(FORMATS.OPENAI, FORMATS.OPENAI, {
    reasoning_effort: "auto",
  });
  assert.equal(out.reasoning_effort, "low");
  assert.equal(out.reasoning, undefined);
});

test("OpenAI Chat resolves auto in a nested reasoning object before folding it", async () => {
  const out = await translateAndPrepare(FORMATS.OPENAI, FORMATS.OPENAI, {
    reasoning: { effort: "auto" },
  });
  assert.equal(out.reasoning_effort, "low");
  assert.equal(out.reasoning, undefined);
});

test("OpenAI Chat keeps a concrete nested effort alongside a top-level auto", async () => {
  const out = await translateAndPrepare(FORMATS.OPENAI, FORMATS.OPENAI, {
    reasoning_effort: "auto",
    reasoning: { effort: "high" },
  });
  assert.equal(out.reasoning_effort, "high");
  assert.equal(out.reasoning, undefined);
});

test("Chat to Responses sends the resolved effort in the nested field", async () => {
  const out = await translateAndPrepare(FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, {
    reasoning_effort: "auto",
  });
  assert.equal((out.reasoning as { effort?: string }).effort, "low");
  assert.equal(out.reasoning_effort, undefined);
});

test("Responses resolves explicit auto from input while retaining summary auto", async () => {
  const out = await translateAndPrepare(FORMATS.OPENAI_RESPONSES, FORMATS.OPENAI_RESPONSES, {
    messages: undefined,
    input: "x".repeat(5000),
    reasoning: { effort: "auto", summary: "auto" },
  });
  assert.deepEqual(out.reasoning, { effort: "high", summary: "auto" });
  assert.equal(out.reasoning_effort, undefined);
});

for (const controls of [
  { thinking: { type: "adaptive" } },
  { output_config: { effort: "auto" } },
]) {
  test(`Claude ${Object.keys(controls)[0]} maps to a concrete effort on Chat and Responses`, async () => {
    const chat = await translateAndPrepare(FORMATS.CLAUDE, FORMATS.OPENAI, controls);
    const responses = await translateAndPrepare(FORMATS.CLAUDE, FORMATS.OPENAI_RESPONSES, controls);
    assert.deepEqual(
      [chat.reasoning_effort, (responses.reasoning as { effort?: string } | undefined)?.effort],
      ["low", "low"]
    );
    assert.equal(responses.reasoning_effort, undefined);
  });
}

test("native Claude keeps its adaptive thinking block", async () => {
  const thinking = { type: "adaptive" };
  const out = await prepareUpstreamBody({
    translatedBody: { messages, thinking },
    provider: "anthropic",
    targetFormat: FORMATS.CLAUDE,
    modelToCall: "claude-opus-4.7",
    credentials: null,
  });
  assert.deepEqual(out.thinking, thinking);
  assert.equal(out.reasoning_effort, undefined);
  assert.equal(out.reasoning, undefined);
});

async function codexWireEffort(supportedThinkingEfforts: string[]) {
  const model = "gpt-5.6-sol";
  const provider = "codex";
  const targetFormat = FORMATS.OPENAI_RESPONSES;
  const rawBody = { model, messages, reasoning_effort: "auto" };
  const credentials = resolveExecutionCredentials({
    credentials: {},
    provider,
    targetFormat,
    endpointPath: "/v1/chat/completions",
    nativeCodexPassthrough: false,
    ccSessionId: null,
    modelInfo: { model, supportedThinkingEfforts },
    requestBody: rawBody,
  });
  const translatedBody = translateRequest(
    FORMATS.OPENAI,
    targetFormat,
    model,
    rawBody,
    false,
    credentials,
    provider
  );
  const body = await prepareUpstreamBody({
    translatedBody,
    modelToCall: model,
    provider,
    targetFormat,
    credentials,
    rawBody,
  });
  const wire = await new CodexExecutor().transformRequest(model, body, true, credentials);
  return (wire as { reasoning?: { effort?: unknown } }).reasoning?.effort;
}

test("Codex does not restore the raw auto after resolving a concrete effort", async () => {
  assert.equal(await codexWireEffort(["low", "medium", "high"]), "low");
});

test("Codex keeps a literal auto advertised in the upstream model catalog", async () => {
  assert.equal(await codexWireEffort(["low", "medium", "high", "auto"]), "auto");
});

test("Codex resolves auto to an effort accepted by the discovered model", async () => {
  assert.equal(await codexWireEffort(["medium", "high"]), "medium");
});
