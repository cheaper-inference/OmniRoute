import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { buildPostCallGuardrailContext } from "../../open-sse/handlers/chatCore/postCallGuardrailContext.ts";

import * as owner from "../../src/lib/guardrails/inboundToolGuard/mode.ts";

const other: typeof owner = await import(
  "../../src/lib/guardrails/inboundToolGuard/mode.ts?copy=" + 2
);
const flag = "INBOUND_TOOL_GUARD_MODE";
function configure(t: TestContext, value: string) {
  const previous = process.env[flag];
  t.after(() => {
    if (previous === undefined) delete process.env[flag];
    else process.env[flag] = previous;
  });
  process.env[flag] = value;
}

function rebuild(apiKeyInfo: unknown = null) {
  return buildPostCallGuardrailContext({
    apiKeyInfo,
    body: { inboundGuardPipeline: "direct", inboundGuardMode: "neutralize" },
    clientRawRequest: {
      headers: { inboundGuardMode: "monitor", inboundGuardPipeline: "direct" },
      endpoint: "/v1/chat/completions",
    },
    provider: "openai",
    model: "test",
    responsePayloadFormat: "openai",
    clientResponseFormat: "openai",
  });
}

test("native post context takes pipeline and mode from the server without a scope", (t) => {
  configure(t, "block");
  const ctx = rebuild();
  assert.equal(ctx.inboundGuardPipeline, "native");
  assert.equal(ctx.inboundGuardMode, "block");
  assert.equal(rebuild({ disabledGuardrails: ["Inbound_Tool_Guard"] }).inboundGuardMode, "off");
  process.env[flag] = "off";
  assert.equal(rebuild().inboundGuardMode, "off");
  assert.equal(ctx.inboundGuardMode, "block");
});

test("invalid runtime mode warns once with only the flag key and count", (t) => {
  configure(t, "invalid-mode-sentinel");
  const warnings: unknown[][] = [];
  t.mock.method(console, "warn", (...args: unknown[]) => warnings.push(args));
  const ctx = rebuild();
  assert.equal(ctx.inboundGuardMode, "off");
  assert.deepEqual(warnings, [[flag, { count: 1 }]]);
});

const native = { pipeline: "native", format: "chat" } as const;

test("overlapping requests keep their own mode across copies, nested dispatch and context rebuild", async (t) => {
  configure(t, "block");
  assert.equal(typeof owner.withInboundGuardScope, "function");
  assert.notEqual(owner.withInboundGuardScope, other.withInboundGuardScope);
  assert.notEqual(owner.currentInboundScope, other.currentInboundScope);
  const held = Promise.withResolvers<void>();
  const trace: string[] = [];
  const first = owner.withInboundGuardScope(native, async () => {
    const state = other.sealInboundScope([]);
    assert.ok(state);
    assert.equal(state.snapshot.mode, "block");
    assert.equal(state.snapshot.pipeline, "native");
    assert.equal(state.snapshot.format, "chat");
    assert.ok(Object.isFrozen(state.snapshot));
    assert.ok(state.policyAbort instanceof AbortController);
    trace.push("first entered");
    await held.promise;
    assert.equal(rebuild().inboundGuardMode, "block");
    return other.withInboundGuardScope({ pipeline: "direct", format: "responses" }, () => {
      const nested = owner.sealInboundScope(["inbound-tool-guard"]);
      assert.equal(nested, state);
      assert.equal(other.currentInboundScope(), state);
      assert.equal(nested.snapshot.mode, "block");
      trace.push("first resumed");
      return state;
    });
  });
  process.env[flag] = "monitor";
  const second = other.withInboundGuardScope(
    { pipeline: "direct", format: "anthropic" },
    async () => {
      const state = owner.sealInboundScope([]);
      assert.ok(state);
      assert.equal(state.snapshot.mode, "monitor");
      assert.equal(state.snapshot.pipeline, "direct");
      assert.equal(state.policyAbort, undefined);
      trace.push("second entered");
      process.env[flag] = "neutralize";
      held.resolve();
      const previous = await first;
      assert.notEqual(previous.snapshot, state.snapshot);
      assert.equal(owner.currentInboundScope(), state);
      assert.equal(rebuild().inboundGuardMode, "monitor");
      trace.push("second resumed");
    }
  );
  try {
    await Promise.all([first, second]);
  } finally {
    held.resolve();
  }
  assert.deepEqual(trace, ["first entered", "second entered", "first resumed", "second resumed"]);
  assert.equal(owner.currentInboundScope(), undefined);
  assert.equal(rebuild().inboundGuardMode, "neutralize");
});

test("off and exempt requests stay off through a flag flip without allocating enforcement state", (t) => {
  configure(t, "off");
  assert.equal(typeof owner.withInboundGuardScope, "function");
  for (const initial of ["off", "block"]) {
    process.env[flag] = initial;
    const input = new Response("unchanged");
    const result = owner.withInboundGuardScope(native, () => {
      process.env[flag] = "neutralize";
      const state = other.sealInboundScope(initial === "block" ? ["inbound-tool-guard"] : []);
      assert.equal(state, undefined);
      assert.equal(rebuild().inboundGuardMode, "off");
      return other.withInboundGuardScope(native, () => {
        assert.equal(owner.sealInboundScope([]), undefined);
        return input;
      });
    });
    assert.equal(result, input);
    assert.equal(result.bodyUsed, false);
  }
});
