import test from "node:test";
import assert from "node:assert/strict";

const { selectBetaFlags } = await import("../../open-sse/executors/claudeIdentity.ts");

const CONTEXT_1M = "context-1m-2025-08-07";

function fullAgentBody(model: string) {
  return {
    model,
    system: "You are a coding agent.",
    tools: [{ name: "read_file", description: "x", input_schema: { type: "object" } }],
  };
}

test("selectBetaFlags omits context-1m for claude-opus-4-6 when clientBeta did not request it", () => {
  const clientBeta =
    "claude-code-20250219,oauth-2025-04-20,interleaved-thinking-2025-05-14,effort-2025-11-24";
  const flags = selectBetaFlags(fullAgentBody("claude-opus-4-6"), null, clientBeta);
  assert.ok(
    !flags.split(",").includes(CONTEXT_1M),
    "must NOT force context-1m when real Claude Code client did not negotiate it"
  );
  assert.ok(flags.split(",").includes("oauth-2025-04-20"));
  assert.ok(flags.split(",").includes("mid-conversation-system-2026-04-07"));
});

test("selectBetaFlags keeps context-1m for claude-opus-4-6 when clientBeta explicitly requested it", () => {
  const clientBeta = `claude-code-20250219,oauth-2025-04-20,${CONTEXT_1M}`;
  const flags = selectBetaFlags(fullAgentBody("claude-opus-4-6"), null, clientBeta);
  assert.ok(
    flags.split(",").includes(CONTEXT_1M),
    "must preserve context-1m when client explicitly negotiated it"
  );
});

test("selectBetaFlags preserves opaque-client behavior when clientBeta is absent", () => {
  const flags = selectBetaFlags(fullAgentBody("claude-opus-4-6"));
  assert.ok(flags.split(",").includes(CONTEXT_1M));
});
