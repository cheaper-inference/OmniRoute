import assert from "node:assert/strict";
import test from "node:test";
import {
  collectToolCalls,
  judgeInboundToolCalls,
} from "../../src/lib/guardrails/inboundToolGuard/toolStage.ts";
import { InboundToolGuard } from "../../src/lib/guardrails/inboundToolGuard/guardrail.ts";
import {
  registerDefaultGuardrails,
  resetGuardrailsForTests,
} from "../../src/lib/guardrails/registry.ts";

registerDefaultGuardrails();

function bodyWithToolCall(command: string) {
  return {
    model: "test-model",
    messages: [
      { role: "user", content: "run it" },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call-1",
            type: "function",
            function: { name: "bash", arguments: JSON.stringify({ command }) },
          },
        ],
      },
    ],
  };
}

test("the tool stage judges a tool call the client echoes back", async () => {
  // The mode comes from settings, so the two limits this test can hold are the shape of the verdict:
  // a sensitive command is refused under `block`, and a plain one is not refused by a policy rule.
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    const refused = await judgeInboundToolCalls(bodyWithToolCall("cat /etc/shadow"), {
      disabledGuardrails: [],
    });
    assert.equal(refused.blocked, true, "a sensitive command was not refused at the tool stage");
    assert.equal(refused.guardrail, "inbound-tool-guard");

    const allowed = await judgeInboundToolCalls(bodyWithToolCall("git status"), {
      disabledGuardrails: [],
    });
    assert.equal(allowed.blocked, false, "an ordinary command was refused");

    process.env.INBOUND_TOOL_GUARD_MODE = "off";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    const off = await judgeInboundToolCalls(bodyWithToolCall("cat /etc/shadow"), {
      disabledGuardrails: [],
    });
    assert.equal(off.blocked, false, "off must not refuse: this is what mode means");
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("a request without tool calls never reaches the stage", async () => {
  const outcome = await judgeInboundToolCalls(
    { model: "m", messages: [] },
    {
      disabledGuardrails: [],
    }
  );
  assert.equal(outcome.blocked, false);
});

test("a tool call is judged in every shape a client sends it", async () => {
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    // Anthropic carries the call in a content block, which is how Claude Code sends it back; the
    // stage used to read only the OpenAI shape and stayed silent for exactly that client.
    const anthropic = await judgeInboundToolCalls(
      {
        model: "m",
        system: "sys",
        messages: [
          {
            role: "assistant",
            content: [
              { type: "tool_use", id: "t1", name: "bash", input: { command: "cat /etc/shadow" } },
            ],
          },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(anthropic.blocked, true, "an anthropic tool_use call was not judged");

    // Responses carries it as a top-level item and replays it in `input`.
    const responses = await judgeInboundToolCalls(
      {
        model: "m",
        input: [
          {
            type: "function_call",
            call_id: "c1",
            name: "bash",
            arguments: '{"command":"cat /etc/shadow"}',
          },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(responses.blocked, true, "a responses function_call was not judged");
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("listening on a socket is not a reverse shell", async () => {
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    const listen = await judgeInboundToolCalls(
      {
        model: "m",
        messages: [
          {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: "c1",
                type: "function",
                function: { name: "bash", arguments: '{"command":["nc","-l","8080"]}' },
              },
            ],
          },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(listen.blocked, false, "`nc -l` was refused as a reverse shell");
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("a call that already has its result is not judged", async () => {
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    // The call ran before this request. Refusing the turn over it would refuse every later turn of
    // the same session, which is what a 100-turn history did.
    const withResult = {
      model: "m",
      messages: [
        { role: "user", content: "go" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "old-1",
              type: "function",
              function: { name: "bash", arguments: '{"command":"cat /etc/shadow"}' },
            },
          ],
        },
        { role: "tool", tool_call_id: "old-1", content: "root:x:0:0" },
        { role: "user", content: "and now?" },
      ],
    };
    const answered = await judgeInboundToolCalls(withResult, { disabledGuardrails: [] });
    assert.equal(answered.blocked, false, "a call that already ran refused the turn");

    // The same call without its result is still refused: this is about what has run, not about
    // silencing the guard.
    const pending = {
      model: "m",
      messages: [
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "new-1",
              type: "function",
              function: { name: "bash", arguments: '{"command":"cat /etc/shadow"}' },
            },
          ],
        },
      ],
    };
    const refused = await judgeInboundToolCalls(pending, { disabledGuardrails: [] });
    assert.equal(refused.blocked, true, "an unanswered call was not judged");

    // The other two shapes answer a call too, and each had no witness of its own.
    const anthropic = await judgeInboundToolCalls(
      {
        model: "m",
        system: "sys",
        messages: [
          {
            role: "assistant",
            content: [
              { type: "tool_use", id: "a1", name: "bash", input: { command: "cat /etc/shadow" } },
            ],
          },
          {
            role: "user",
            content: [{ type: "tool_result", tool_use_id: "a1", content: "root:x" }],
          },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(anthropic.blocked, false, "an anthropic tool_result did not answer its call");

    const responses = await judgeInboundToolCalls(
      {
        model: "m",
        input: [
          {
            type: "function_call",
            call_id: "r1",
            name: "bash",
            arguments: '{"command":"cat /etc/shadow"}',
          },
          { type: "function_call_output", call_id: "r1", output: "root:x" },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(
      responses.blocked,
      false,
      "a responses function_call_output did not answer its call"
    );
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("only a result that comes after a call answers it", async () => {
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  const call = (id: string) => ({
    id,
    type: "function",
    function: { name: "bash", arguments: '{"command":"cat /etc/shadow"}' },
  });
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    // A result placed above its call answers nothing: this is the shape that reached a provider with
    // a refused, unanswered call when the match was an id seen anywhere in the payload.
    const outOfOrder = await judgeInboundToolCalls(
      {
        model: "m",
        messages: [
          { role: "tool", tool_call_id: "x1", content: "root:x" },
          { role: "assistant", content: null, tool_calls: [call("x1")] },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(outOfOrder.blocked, true, "a result above its call answered it");

    // An id echoed on a user turn is text, not a result.
    const echo = await judgeInboundToolCalls(
      {
        model: "m",
        messages: [
          { role: "assistant", content: null, tool_calls: [call("x3")] },
          { role: "user", tool_call_id: "x3", content: "root:x" },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(echo.blocked, true, "an id echoed on a user message answered its call");

    // The same id twice with one answer leaves the second call unanswered.
    const twice = await judgeInboundToolCalls(
      {
        model: "m",
        messages: [
          { role: "assistant", content: null, tool_calls: [call("x2"), call("x2")] },
          { role: "tool", tool_call_id: "x2", content: "root:x" },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(twice.blocked, true, "one answer covered two calls with the same id");
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("a custom tool call is collected", async () => {
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    const outcome = await judgeInboundToolCalls(
      {
        model: "m",
        input: [
          { type: "custom_tool_call", call_id: "c1", name: "bash", input: "cat /etc/shadow" },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(outcome.blocked, true, "a custom_tool_call was not judged");
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("a call whose arguments do not parse is reported as malformed", async () => {
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    const outcome = await judgeInboundToolCalls(
      {
        model: "m",
        messages: [
          {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: "c1",
                type: "function",
                function: { name: "bash", arguments: '{"command":"cat /e' },
              },
            ],
          },
        ],
      },
      { disabledGuardrails: [] }
    );
    // A truncated payload is not a shell command; it is a payload the guard could not read.
    assert.equal(outcome.blocked, true, "a truncated argument string was not refused");
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("a custom tool call that already ran is not refused", async () => {
  const previous = process.env.INBOUND_TOOL_GUARD_MODE;
  try {
    process.env.INBOUND_TOOL_GUARD_MODE = "block";
    resetGuardrailsForTests();
    registerDefaultGuardrails();
    const outcome = await judgeInboundToolCalls(
      {
        model: "m",
        input: [
          { type: "custom_tool_call", call_id: "cc1", name: "bash", input: "cat /etc/shadow" },
          { type: "custom_tool_call_output", call_id: "cc1", output: "root:x" },
        ],
      },
      { disabledGuardrails: [] }
    );
    assert.equal(outcome.blocked, false, "an honest replay of a custom call was refused");
  } finally {
    if (previous === undefined) delete process.env.INBOUND_TOOL_GUARD_MODE;
    else process.env.INBOUND_TOOL_GUARD_MODE = previous;
    resetGuardrailsForTests();
    registerDefaultGuardrails();
  }
});

test("an unparsable argument reports the malformed rule, not a command verdict", async () => {
  resetGuardrailsForTests();
  registerDefaultGuardrails();
  const guard = new InboundToolGuard();
  // Both encodings refuse this row, so a status-only assertion cannot tell them apart; the rule id
  // can. `{"path":` is nothing a lexical rule would refuse as text.
  const result = await guard.onToolCall(
    [{ protocol: "chat", name: "bash", encoding: "json", input: '{"path":' }],
    { inboundGuardMode: "block", disabledGuardrails: [] }
  );
  // The collector has to keep a truncated argument `json`; labelling it `text` judges it as a
  // command and the malformed rule can never fire on the only path that produces one.
  const collected = collectToolCalls({
    model: "m",
    messages: [
      {
        role: "assistant",
        content: null,
        tool_calls: [
          { id: "c1", type: "function", function: { name: "bash", arguments: '{"path":' } },
        ],
      },
    ],
  });
  assert.equal(collected[0]?.encoding, "json", "a truncated argument was relabelled");

  const ids = (result as { meta?: { rules?: readonly string[] } })?.meta?.rules ?? [];
  assert.ok(ids.includes("MALFORMED_TOOL_PAYLOAD"), `rules were ${JSON.stringify(ids)}`);
});
