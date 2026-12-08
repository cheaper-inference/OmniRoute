// #22112: Claude Code sends deferred MCP tools as message `tool_addition` blocks. Anthropic
// requires `anthropic-beta: inline-tools-2026-09-15` on any request carrying those blocks, and
// rejects the request with 400 when the client did not negotiate it. The beta has to be derived
// from the body shape, like the existing mid-conversation-output-config / fast-mode flags.
import test from "node:test";
import assert from "node:assert/strict";

const { selectBetaFlags } = await import("../../open-sse/executors/claudeIdentity.ts");

function flagsFor(body: Record<string, unknown>, clientBeta?: string): string[] {
  return selectBetaFlags(body, "claude-opus-4-7", clientBeta).split(",");
}

function agentBody(extra: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    model: "claude-opus-4-7",
    system: "You are a coding agent.",
    tools: [{ name: "read_file", description: "x", input_schema: { type: "object" } }],
    messages: [{ role: "user", content: "hello" }],
    ...extra,
  };
}

test("#22112 tool_addition message blocks add the inline-tools beta", () => {
  const flags = flagsFor(
    agentBody({
      messages: [
        { role: "user", content: "hello" },
        {
          role: "assistant",
          content: [
            {
              type: "tool_addition",
              tool: { type: "tool_reference", name: "deferred_search" },
            },
          ],
        },
      ],
    }),
    "mid-conversation-tool-changes-2026-07-01"
  );

  assert.ok(
    flags.includes("inline-tools-2026-09-15"),
    "the gating beta must be emitted even when the client negotiated other betas"
  );
});

test("#22112 tool_addition system blocks add the inline-tools beta", () => {
  const flags = flagsFor(
    agentBody({
      system: [
        { type: "text", text: "You are a coding agent." },
        {
          type: "tool_addition",
          tool: { type: "tool_reference", name: "deferred_search" },
        },
      ],
    })
  );

  assert.ok(flags.includes("inline-tools-2026-09-15"));
});

test("#22112 a body without tool_addition blocks never gains the beta", () => {
  const flags = flagsFor(agentBody(), "inline-tools-2026-09-15");

  assert.equal(
    flags.includes("inline-tools-2026-09-15"),
    false,
    "shape-derived beta sets must stay byte-identical for bodies without the blocks"
  );
});

const { buildClaudeCodeCompatibleHeaders } =
  await import("../../open-sse/services/claudeCodeCompatible.ts");

test("#22112 the anthropic-compatible header path derives the beta from tool_addition blocks", () => {
  const headers = buildClaudeCodeCompatibleHeaders("sk-test", true, null, {
    body: {
      messages: [
        {
          role: "assistant",
          content: [{ type: "tool_addition", tool: { type: "tool_reference", name: "search" } }],
        },
      ],
    },
  });

  assert.ok(
    headers["anthropic-beta"].split(",").includes("inline-tools-2026-09-15"),
    "the compatible path does not run selectBetaFlags, so it must derive the beta itself"
  );
});

test("#22112 the anthropic-compatible header path is unchanged without tool_addition blocks", () => {
  const headers = buildClaudeCodeCompatibleHeaders("sk-test", true, null, {
    body: { messages: [{ role: "user", content: "hello" }] },
  });

  assert.equal(headers["anthropic-beta"].includes("inline-tools-2026-09-15"), false);
});
