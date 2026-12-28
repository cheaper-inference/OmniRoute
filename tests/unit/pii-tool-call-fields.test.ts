// With PII_REDACTION_ENABLED on, the request masker only read `content` and `text`: the Responses
// API `instructions`, tool-call arguments in all three request formats and Responses API tool
// outputs reached the provider unmasked.
import test from "node:test";
import assert from "node:assert/strict";

process.env.PII_REDACTION_ENABLED = "true";

import { PIIMaskerGuardrail } from "../../src/lib/guardrails/piiMasker";
import type { GuardrailContext } from "../../src/lib/guardrails/base";

const SSN = "123-45-6789";
const MASKED = "[SSN_REDACTED]";
const CONTEXT = {} as GuardrailContext;

const guardrail = new PIIMaskerGuardrail();

async function mask(payload: unknown) {
  const result = await guardrail.preCall(payload, CONTEXT);
  const out = (result as { modifiedPayload?: unknown }).modifiedPayload ?? payload;
  return { out, serialised: JSON.stringify(out) };
}

/** Read a value at a path of keys and indexes in the masked body. */
function at(value: unknown, ...path: Array<string | number>): unknown {
  return path.reduce<unknown>(
    (node, key) => (node as Record<string | number, unknown> | null | undefined)?.[key],
    value
  );
}

test("the Responses API instructions are masked", async () => {
  const { out } = await mask({ instructions: `The account owner is ${SSN}.`, input: "hello" });
  assert.equal(at(out, "instructions"), `The account owner is ${MASKED}.`);
});

test("function_call arguments are masked as JSON values, keeping keys and layout", async () => {
  const args = `{"ssn": "${SSN}",  "count": 12345678901234567890, "note":"${SSN}"}`;
  const { out } = await mask({
    input: [{ type: "function_call", call_id: "c1", name: "lookup", arguments: args }],
  });
  const masked = at(out, "input", 0, "arguments") as string;
  assert.equal(masked, `{"ssn": "${MASKED}",  "count": 12345678901234567890, "note":"${MASKED}"}`);
  assert.doesNotThrow(() => JSON.parse(masked));
});

test("a key that looks like PII is left alone, and arguments that are not JSON are masked as text", async () => {
  const { out } = await mask({
    input: [
      { type: "function_call", call_id: "c1", name: "a", arguments: `{"${SSN}": 1}` },
      { type: "function_call", call_id: "c2", name: "b", arguments: `ssn ${SSN} (partial` },
    ],
  });
  assert.equal(at(out, "input", 0, "arguments"), `{"${SSN}": 1}`);
  assert.equal(at(out, "input", 1, "arguments"), `ssn ${MASKED} (partial`);
});

test("function_call_output and custom tool items are masked", async () => {
  const { out, serialised } = await mask({
    input: [
      { type: "function_call_output", call_id: "c1", output: `row: ${SSN}` },
      {
        type: "function_call_output",
        call_id: "c2",
        output: [{ type: "input_text", text: `part ${SSN}` }],
      },
      { type: "custom_tool_call", call_id: "c3", name: "shell", input: `grep ${SSN} users.csv` },
      { type: "custom_tool_call_output", call_id: "c3", output: `match ${SSN}` },
    ],
  });
  assert.ok(!serialised.includes(SSN), `SSN survived: ${serialised}`);
  assert.equal(at(out, "input", 0, "output"), `row: ${MASKED}`);
  assert.equal(at(out, "input", 1, "output", 0, "text"), `part ${MASKED}`);
  assert.equal(at(out, "input", 2, "input"), `grep ${MASKED} users.csv`);
  assert.equal(at(out, "input", 3, "output"), `match ${MASKED}`);
});

test("Chat Completions tool_calls and the legacy function_call are masked", async () => {
  const { out, serialised } = await mask({
    messages: [
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call_1",
            type: "function",
            function: { name: "lookup", arguments: `{"ssn":"${SSN}"}` },
          },
        ],
      },
      { role: "tool", tool_call_id: "call_1", content: `found ${SSN}` },
      {
        role: "assistant",
        content: null,
        function_call: { name: "f", arguments: `{"x":"${SSN}"}` },
      },
    ],
  });
  assert.ok(!serialised.includes(SSN), `SSN survived: ${serialised}`);
  assert.equal(
    at(out, "messages", 0, "tool_calls", 0, "function", "arguments"),
    `{"ssn":"${MASKED}"}`
  );
  assert.equal(at(out, "messages", 0, "tool_calls", 0, "function", "name"), "lookup");
  assert.equal(at(out, "messages", 2, "function_call", "arguments"), `{"x":"${MASKED}"}`);
});

test("an Anthropic tool_use input is masked at every depth, keys untouched", async () => {
  const { out } = await mask({
    messages: [
      {
        role: "assistant",
        content: [
          {
            type: "tool_use",
            id: "toolu_1",
            name: "lookup",
            input: { ssn: SSN, nested: { list: [`a ${SSN}`, 7] }, [SSN]: true },
          },
        ],
      },
    ],
  });
  assert.deepEqual(at(out, "messages", 0, "content", 0, "input"), {
    ssn: MASKED,
    nested: { list: [`a ${MASKED}`, 7] },
    [SSN]: true,
  });
});

test("the caller's body is not mutated", async () => {
  const body = {
    messages: [
      {
        role: "assistant",
        tool_calls: [
          { id: "c", type: "function", function: { name: "f", arguments: `{"s":"${SSN}"}` } },
        ],
      },
    ],
    input: [{ type: "function_call_output", call_id: "c", output: SSN }],
    instructions: SSN,
  };
  const before = JSON.stringify(body);
  const { serialised } = await mask(body);
  assert.ok(!serialised.includes(SSN));
  assert.equal(JSON.stringify(body), before);
});
