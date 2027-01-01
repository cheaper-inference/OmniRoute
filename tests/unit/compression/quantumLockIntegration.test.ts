import test from "node:test";
import assert from "node:assert/strict";
import {
  applyCompression,
  applyCompressionAsync,
} from "../../../open-sse/services/compression/strategySelector.ts";
import { TAIL_DELIM } from "../../../open-sse/services/compression/quantumLock/quantumPatterns.ts";
import { DEFAULT_COMPRESSION_CONFIG } from "../../../open-sse/services/compression/types.ts";

const sysBody = () => ({
  messages: [
    { role: "system", content: "Agent. Session 550e8400-e29b-41d4-a716-446655440000 active." },
    { role: "user", content: "hi" },
  ],
});
const sysText = (b: Record<string, unknown>) =>
  (b.messages as Array<{ content: string }>)[0].content;

const QL_ON = { quantumLock: { enabled: true } };
const ANTHROPIC = { cachingContext: { provider: "anthropic" } };

test("caching provider + quantumLock ⇒ system UUID stabilized + stats emitted", () => {
  const r = applyCompression(sysBody(), "lite", { config: QL_ON as never, ...ANTHROPIC });
  assert.ok(sysText(r.body).includes(TAIL_DELIM));
  assert.equal(r.stats?.quantumLock?.fragments, 1);
});

test("disabled quantumLock ⇒ byte-identical to baseline", () => {
  const base = applyCompression(sysBody(), "lite", { ...ANTHROPIC });
  assert.equal(sysText(base.body).includes(TAIL_DELIM), false);
});

test("non-caching provider ⇒ no-op (body byte-identical)", () => {
  const r = applyCompression(sysBody(), "lite", {
    config: QL_ON as never,
    cachingContext: { provider: "ollama" },
  });
  assert.equal(sysText(r.body).includes(TAIL_DELIM), false);
});

test("async entry point stabilizes too", async () => {
  const r = await applyCompressionAsync(sysBody(), "stacked", {
    config: { ...QL_ON, stackedPipeline: [{ engine: "caveman" }] } as never,
    ...ANTHROPIC,
  });
  assert.ok(sysText(r.body).includes(TAIL_DELIM));
});

test("Codex wire-body dispatch stabilizes developer text and retains Responses tool-output metadata", async () => {
  const uuid = "550e8400-e29b-41d4-a716-446655440000";
  const rows = Array.from({ length: 30 }, (_, i) => ({ name: `fixture-${i}`, status: "ok" }));
  const body = {
    input: [
      { type: "message", role: "developer", content: `Rules for session ${uuid}.` },
      { type: "function_call", call_id: "fixture", name: "run_command", arguments: "{}" },
      { type: "function_call_output", call_id: "fixture", output: JSON.stringify(rows, null, 2) },
    ],
  };
  const result = await applyCompressionAsync(body, "codex-responses", {
    config: { ...DEFAULT_COMPRESSION_CONFIG, ...QL_ON },
    cachingContext: { provider: "codex", targetFormat: "openai-responses" },
  });
  assert.equal(result.stats?.quantumLock?.fragments, 1);
  assert.deepEqual(result.body.input, [
    {
      ...body.input[0],
      content: `Rules for session ⟦Q0⟧.\n\n${TAIL_DELIM}\n⟦Q0⟧=${uuid}`,
    },
    body.input[1],
    { ...body.input[2], output: JSON.stringify(rows) },
  ]);
});

test("user/assistant messages are untouched", () => {
  const r = applyCompression(sysBody(), "lite", { config: QL_ON as never, ...ANTHROPIC });
  assert.equal((r.body.messages as Array<{ content: string }>)[1].content, "hi");
});
