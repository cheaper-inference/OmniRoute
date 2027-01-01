/**
 * A level that comes from the model id is dropped when the provider refuses it. The error text
 * decides: one that gives another cause must reach the client without a second request.
 */
import test from "node:test";
import assert from "node:assert/strict";
import type { ExecuteInput } from "../../open-sse/executors/base.ts";
import {
  canBeEffortRefusal,
  withEffortFallback,
} from "../../open-sse/handlers/chatCore/effortFallback.ts";

const ask = (error: unknown, status = 400) =>
  canBeEffortRefusal(
    new Response(typeof error === "string" ? error : JSON.stringify(error), { status }),
    "openai"
  );
const message = (text: string) => ({ error: { message: text, type: "invalid_request_error" } });

test("an error that names the level, or gives no cause, can be about the level", async () => {
  for (const error of [
    message("This model does not support the effort parameter."),
    message("Argument not supported on this model: reasoningEffort"),
    message("Unsupported value: 'low' is not supported with this model."),
    message("thinking.type: adaptive is not supported"),
    { error: { message: "Unsupported value", param: "reasoning.effort" } },
    { error: { message: "Invalid request", param: "model" } },
    { error: { message: "This model has no reasoning levels.", param: "model" } },
    { error: { message: "Invalid request", param: null } },
    message("The effort of this request exceeds the context window of the model."),
    message("output_config: Extra inputs are not permitted"),
    { detail: [{ type: "enum", loc: ["body", "reasoning", "effort"], msg: "Input is wrong" }] },
    message("invalid request"),
    message("Streaming response failed: [400] Invalid request parameters"),
    { error: {} },
    "Bad Request",
    "",
  ]) {
    assert.equal(await ask(error), true, JSON.stringify(error));
  }
  assert.equal(await ask(message("invalid request"), 422), true);
});

test("an error that gives another cause is not about the level", async () => {
  for (const text of [
    "This model's maximum context length is 32768 tokens. However, you sent 35000 tokens.",
    "prompt is too long: 250000 tokens > 200000 maximum",
    "Unsupported parameter: service_tier",
    "invalid request: too many tools, max 128",
    "The requested model is not supported.",
    "messages.1.content.0: Invalid `signature` in `thinking` block",
  ]) {
    assert.equal(await ask(message(text)), false, text);
  }
});

test("another cause is not about the level, even next to the word reasoning", async () => {
  const tooLong = "The reasoning tokens and prompt exceed the maximum context length.";
  for (const error of [
    { error: { message: tooLong, code: "context_length_exceeded" } },
    message(tooLong),
    { error: { message: "Invalid request", param: "tools", code: "invalid_value" } },
    { error: { message: "Invalid request", param: "messages[0].content" } },
    {
      error: {
        message:
          "Item 'rs_1' of type 'reasoning' was provided without its required following item.",
        param: "input",
      },
    },
    message("output_config.format: Invalid schema"),
  ]) {
    assert.equal(await ask(error), false, JSON.stringify(error));
  }
});

const BLOCKED_PROMPT =
  "Invalid prompt: your prompt was flagged as potentially violating our usage policy. Please try " +
  "again with a different prompt: https://platform.openai.com/docs/guides/reasoning#advice-on-prompting";

const SENT_ONCE: Record<string, unknown> = {
  "a blocked prompt that links to the reasoning guide": {
    error: { message: BLOCKED_PROMPT, type: "invalid_request_error", code: "invalid_prompt" },
  },
  "the same block without its code": message(BLOCKED_PROMPT),
  "a policy code next to the word reasoning": {
    error: {
      message: "The reasoning of this request was blocked.",
      code: "content_policy_violation",
    },
  },
  "another policy code": { error: { message: "Reasoning blocked.", code: "content_filter" } },
  "another cause with a link that holds the words": message(
    "Too many tools. See https://docs.example.com/guides/reasoning-effort for the limits."
  ),
  "the same link without a scheme": message("Too many tools: docs.example.com/guides/reasoning"),
  "the same link as some gateways escape it":
    '{"error":{"message":"Too many tools: https:\\/\\/docs.example.com\\/guides\\/reasoning"}}',
};

test("a blocked text, or another cause with a link, is sent once", async () => {
  for (const [name, error] of Object.entries(SENT_ONCE)) {
    const text = typeof error === "string" ? error : JSON.stringify(error);
    const bodies: unknown[] = [];
    const executor = {
      execute: async ({ body }: ExecuteInput) => {
        bodies.push(body);
        return new Response(text, { status: 400 });
      },
    };
    const wrapped = await withEffortFallback(
      async () => executor,
      () => ({ body: { level: false }, field: "reasoning.effort" })
    )("openai");
    await wrapped.execute({ model: "m", body: { level: true } } as unknown as ExecuteInput);
    assert.deepEqual(bodies, [{ level: true }], name);
  }
});

test("a link in an error about the level does not hide it", async () => {
  const text = "Unsupported value: 'low'. See https://docs.example.com/models for the levels.";
  assert.equal(await ask(message(text)), true);
  assert.equal(await ask(message("reasoning.effort is not supported: docs.example.com/m")), true);
});

test("only a 400 or a 422 counts, and its body can still be read afterwards", async () => {
  for (const status of [200, 401, 404, 429, 500]) {
    assert.equal(await ask(message("effort"), status), false, String(status));
  }
  const response = Response.json(message("prompt is too long"), { status: 400 });
  assert.equal(await canBeEffortRefusal(response, "xai"), false);
  assert.match(await response.text(), /prompt is too long/);
});
