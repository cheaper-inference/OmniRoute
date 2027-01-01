/**
 * Codex Desktop and cloud senders deliver some prompts as a `function_call_output` with a name and no
 * `call_id`. On a Chat target the prompt must reach a user message, and must not take a pending call.
 */
import test from "node:test";
import assert from "node:assert/strict";

await import("../../open-sse/translator/bootstrap.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type Message = { role: string; content?: unknown; tool_call_id?: string };

function translate(input: Array<Record<string, unknown>>): Message[] {
  const body = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI,
    "some-model",
    { model: "some-model", input },
    false
  ) as { messages: Message[] };
  return body.messages;
}

const PROMPTS = [
  ["codex_app", "automation_update", "<heartbeat>Reply RED.</heartbeat>"],
  ["codex_app", "handoff_thread", "<codex_delegation>Reply RED.</codex_delegation>"],
  ["cloud_threads", "send_message", "<codex_delegation>Reply RED.</codex_delegation>"],
] as const;

for (const [namespace, name, output] of PROMPTS) {
  test(`${namespace}.${name} without a call_id reaches the model as user text`, () => {
    const messages = translate([
      { type: "message", role: "user", content: "go" },
      { type: "function_call", call_id: "c1", name: "lookup", arguments: "{}" },
      { type: "function_call_output", namespace, name, output },
      { type: "function_call_output", call_id: "c1", output: "real result" },
    ]);

    assert.deepEqual(
      messages.filter((m) => m.role === "tool"),
      [{ role: "tool", tool_call_id: "c1", content: "real result" }]
    );
    assert.ok(
      messages.some(
        (m) => m.role === "user" && m.content === `[Cross-thread handoff (${name})]\n${output}`
      )
    );
  });

  test(`a ${namespace}.${name} result with a call_id still pairs with its call`, () => {
    const messages = translate([
      { type: "function_call", call_id: "c1", name, arguments: "{}" },
      { type: "function_call_output", namespace, name, call_id: "c1", output },
    ]);

    assert.deepEqual(messages.at(-1), { role: "tool", tool_call_id: "c1", content: output });
  });
}

test("a plain result of these tools without a call_id still pairs with the pending call", () => {
  for (const [namespace, name] of PROMPTS) {
    const messages = translate([
      { type: "function_call", call_id: "c1", name, arguments: "{}" },
      { type: "function_call_output", namespace, name, output: '{"ok":true}' },
    ]);

    assert.deepEqual(messages.at(-1), { role: "tool", tool_call_id: "c1", content: '{"ok":true}' });
  }
});

test("the delivered prompt also reaches Claude and Gemini targets", () => {
  for (const target of [FORMATS.CLAUDE, FORMATS.GEMINI]) {
    const [namespace, name, output] = PROMPTS[0];
    const input = [
      { type: "message", role: "user", content: "go" },
      { type: "function_call_output", namespace, name, output },
    ];
    const body = translateRequest(
      FORMATS.OPENAI_RESPONSES,
      target,
      "some-model",
      { model: "some-model", input },
      false
    );

    assert.match(JSON.stringify(body), /Cross-thread handoff \(automation_update\)/);
  }
});
