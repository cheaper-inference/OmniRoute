import assert from "node:assert/strict";
import test from "node:test";
import type { GuardrailContext, GuardrailToolCall } from "../../src/lib/guardrails/base.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("inbound-scope");
const { BaseGuardrail, guardrailRegistry } = await import("../../src/lib/guardrails/index.ts");
const { currentInboundScope, scopedInboundMode } =
  await import("../../src/lib/guardrails/inboundToolGuard/mode.ts");
const flag = "INBOUND_TOOL_GUARD_MODE";
const original = process.env[flag];
const defaults = guardrailRegistry.list();
const observed: unknown[] = [];

// Stop before any provider work, but after the actual admission and key policy.
class Observe extends BaseGuardrail {
  async preCall(_body: unknown, ctx: GuardrailContext) {
    const scope = currentInboundScope();
    process.env[flag] = "neutralize";
    await Promise.resolve();
    observed.push([
      ctx.inboundGuardPipeline,
      ctx.inboundGuardMode,
      scopedInboundMode(),
      scope?.snapshot.format,
      scope?.snapshot.workspaceRoot,
      scope?.snapshot.rootSource,
      Boolean(scope?.policyAbort),
    ]);
    return { block: true, message: "reached scope observer" };
  }
}

test.before(async () => {
  await harness.resetStorage();
});
test.after(async () => {
  if (original === undefined) delete process.env[flag];
  else process.env[flag] = original;
  guardrailRegistry.clear();
  for (const guard of defaults) guardrailRegistry.register(guard);
  await harness.cleanup();
});

const message = { role: "user", content: "<cwd>/work/original</cwd>" };
async function dispatch(path: string, mode: string, headers: Record<string, string> = {}) {
  // Read before writing: saving after this line would capture the value we are about to set.
  const savedFlag = process.env[flag];
  process.env[flag] = mode;
  // Registered per dispatch, not from a file-level hook: this observer blocks every pre-call it sees,
  // so leaving it in the shared registry would block other files when the runner shares a process.
  const saved = guardrailRegistry.list();
  guardrailRegistry.register(new Observe("scope-observer", { priority: 0 }));
  try {
    const body = {
      model: "openai/gpt-4.1",
      stream: false,
      max_tokens: 24,
      inboundGuardMode: "off",
      inboundGuardPipeline: "direct",
      ...(path === "responses" ? { input: [message] } : { messages: [message] }),
    };
    const request = harness.buildRequest({ url: `http://localhost/v1/${path}`, body, headers });
    observed.length = 0;
    const response = await harness.handleChat(request);
    assert.equal(response.status, 400);
    assert.match(await response.text(), /reached scope observer/);
    assert.equal(currentInboundScope(), undefined);
    assert.equal(scopedInboundMode(), undefined);
    assert.equal(observed.length, 1);
    return observed[0];
  } finally {
    guardrailRegistry.clear();
    for (const guard of saved) guardrailRegistry.register(guard);
    if (savedFlag === undefined) delete process.env[flag];
    else process.env[flag] = savedFlag;
  }
}

test("native chat seals original user workspace and mode before any pre-call hook", async () => {
  assert.deepEqual(await dispatch("chat/completions", "block"), [
    "native",
    "block",
    "block",
    "chat",
    "/work/original",
    "payload",
    true,
  ]);
});

test("native responses and messages keep their own formats and header precedence", async () => {
  for (const [path, format] of [
    ["responses", "responses"],
    ["messages", "anthropic"],
  ]) {
    assert.deepEqual(
      await dispatch(path, "monitor", { "x-omniroute-workspace-root": "/work/request" }),
      ["native", "monitor", "monitor", format, "/work/request", "header", false]
    );
  }
});

test("the guard flag comes back as it went in, not as the dispatch set it", async () => {
  const before = process.env[flag];
  process.env[flag] = "off";
  try {
    await dispatch("chat/completions", "block");
    assert.equal(process.env[flag], "off");
  } finally {
    if (before === undefined) delete process.env[flag];
    else process.env[flag] = before;
  }
});

test("the blocking observer does not outlive the dispatch that needed it", async () => {
  await dispatch("chat/completions", "off");
  const names = guardrailRegistry.list().map((guard) => guard.name);
  assert.ok(!names.includes("scope-observer"), `registry still holds ${names.join(",")}`);
});

test("native disabled and off requests remain off after a flag flip", async () => {
  const expected = ["direct", "off", "off", undefined, undefined, undefined, false];
  assert.deepEqual(await dispatch("chat/completions", "off"), expected);
  assert.deepEqual(
    await dispatch("responses", "block", {
      "x-omniroute-disabled-guardrails": "Inbound_Tool_Guard",
    }),
    expected
  );
});

test("the tool stage sees original arguments before pre-call rewriting", async () => {
  const previous = guardrailRegistry.list();
  const seen: string[] = [];
  class Recorder extends BaseGuardrail {
    async onToolCall(calls: readonly GuardrailToolCall[]) {
      seen.push("tool:" + JSON.stringify(calls[0].input));
      return { block: false };
    }
    async preCall() {
      seen.push("pre");
      return { block: true, message: "stop after inspection" };
    }
  }
  guardrailRegistry.register(new Recorder("tool-order", { priority: 0 }));
  try {
    const body = {
      model: "openai/gpt-4.1",
      stream: false,
      messages: [
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "order-1",
              type: "function",
              function: {
                name: "lookup",
                arguments: JSON.stringify({ query: "original" }),
              },
            },
          ],
        },
      ],
    };
    const response = await harness.handleChat(
      harness.buildRequest({ url: "http://localhost/v1/chat/completions", body })
    );
    assert.equal(response.status, 400);
    assert.match(await response.text(), /stop after inspection/);
    assert.deepEqual(seen, ['tool:{"query":"original"}', "pre"]);
  } finally {
    guardrailRegistry.clear();
    for (const guard of previous) guardrailRegistry.register(guard);
  }
});

test("a request whose tool call is refused stops before any provider", async () => {
  const savedFlag = process.env[flag];
  process.env[flag] = "block";
  try {
    const body = {
      model: "openai/gpt-4.1",
      stream: false,
      max_tokens: 24,
      inboundGuardMode: "off",
      inboundGuardPipeline: "direct",
      messages: [
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "call-1",
              type: "function",
              function: { name: "bash", arguments: '{"command":"cat /etc/shadow"}' },
            },
          ],
        },
      ],
    };
    const request = harness.buildRequest({ url: "http://localhost/v1/chat/completions", body });
    const response = await harness.handleChat(request);
    // This is the only row that reaches the tool stage end to end: removing the call site in the
    // handler turns it into a 200 and the suite stays green without it.
    assert.equal(response.status, 400);
    assert.match(await response.text(), /Tool call rejected by policy/);
  } finally {
    if (savedFlag === undefined) delete process.env[flag];
    else process.env[flag] = savedFlag;
  }
});
