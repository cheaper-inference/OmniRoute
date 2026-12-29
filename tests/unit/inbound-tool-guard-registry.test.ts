import assert from "node:assert/strict";
import test from "node:test";
import {
  BaseGuardrail,
  GuardrailRegistry,
  type GuardrailContext,
  type GuardrailToolCall,
} from "../../src/lib/guardrails/index.ts";

const batch: readonly GuardrailToolCall[] = [
  { protocol: "internal", name: "read", encoding: "json", input: { path: "README.md" } },
];

test("tool hooks see the same batch in priority order and stop on a denial", async () => {
  const seen: [string, readonly GuardrailToolCall[]][] = [];
  class Probe extends BaseGuardrail {
    async onToolCall(calls: readonly GuardrailToolCall[]) {
      seen.push([this.name, calls]);
      return { block: this.name === "stop", message: "policy", modifiedPayload: [] };
    }
  }
  const registry = new GuardrailRegistry();
  for (const [priority, name] of ["skip-me", "first", "stop", "last"].entries()) {
    registry.register(new Probe(name, { priority }));
  }
  registry.register(new Probe("first", { priority: 1 }));
  assert.equal(typeof registry.runToolCallHooks, "function");
  const result = await registry.runToolCallHooks(batch, {
    disabledGuardrails: ["Skip_Me"],
    log: {},
  });
  assert.equal(result.blocked, true);
  assert.equal(result.guardrail, "stop");
  assert.equal(result.message, "policy");
  assert.deepEqual(
    seen.map(([name]) => name),
    ["first", "stop"]
  );
  for (const [, calls] of seen) assert.equal(calls, batch);
  assert.deepEqual(
    result.results.map((r) => [r.stage, r.skipped, r.modified]),
    [
      ["tool", true, false],
      ["tool", false, false],
      ["tool", false, false],
    ]
  );
});

class Broken extends BaseGuardrail {
  attempts = 0;
  async preCall(): Promise<never> {
    throw new Error("private detail");
  }
  async postCall(): Promise<never> {
    return this.preCall();
  }
  async onToolCall(): Promise<never> {
    return this.preCall();
  }
  getFailureMode(): "closed" {
    this.attempts++;
    if (this.name === "broken mode") throw new Error("private mode");
    return "closed";
  }
}

test("closed and throwing failure handlers sanitize all stages even if warning fails", async () => {
  for (const name of ["closed", "broken mode"]) {
    const registry = new GuardrailRegistry();
    const guard = new Broken(name);
    registry.register(guard);
    const warnings: unknown[] = [];
    const context: GuardrailContext = {
      log: {
        warn: (...args: unknown[]) => {
          warnings.push(args);
          throw new Error("sink");
        },
      },
    };
    const payload = { unchanged: true };
    const pre = await registry.runPreCallHooks(payload, context);
    const post = await registry.runPostCallHooks(payload, context);
    assert.equal(pre.payload, payload);
    assert.equal(post.response, payload);
    const tool = await registry.runToolCallHooks(batch, context);
    for (const result of [pre, post, tool]) {
      assert.equal(result.blocked, true);
      assert.equal(result.results.length, 1);
      assert.equal(result.results[0].error, "INSPECTION_FAILURE");
      assert.doesNotMatch(JSON.stringify([warnings, result]), /private/);
    }
    assert.equal(guard.attempts, 3);
    assert.equal(warnings.length, 3);
  }
});

test("unrelated tool hook failures stay open unless the client aborted", async () => {
  const registry = new GuardrailRegistry();
  class Unrelated extends BaseGuardrail {
    async onToolCall(): Promise<never> {
      throw new Error("ordinary");
    }
  }
  registry.register(new Unrelated("inbound-tool-guard"));
  const result = await registry.runToolCallHooks(batch, { log: {} });
  assert.equal(result.blocked, false);
  assert.equal(result.results[0].error, "ordinary");
  await assert.rejects(
    registry.runToolCallHooks(batch, { signal: AbortSignal.abort() }),
    /aborted/
  );
});
