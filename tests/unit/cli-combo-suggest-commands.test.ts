import test from "node:test";
import assert from "node:assert/strict";
import { Command } from "commander";
import {
  bestComboForTaskInput,
  bestComboForTaskOutput,
} from "../../open-sse/mcp-server/schemas/tools.ts";
import { makeMcpStreamFetch, type McpFetchCall } from "./helpers/mcpStreamMock.ts";

const SUGGESTION = bestComboForTaskOutput.parse({
  recommendedCombo: { id: "c1", name: "fast-combo", reason: "Best match for coding" },
  alternatives: [
    { id: "c2", name: "cheap-combo", tradeoff: "cheaper but slower" },
    { id: "c3", name: "free-combo", tradeoff: "free but may have limits" },
  ],
  freeAlternative: { id: "c3", name: "free-combo" },
});

async function suggest(...args: string[]) {
  const { registerCombo } = await import("../../bin/cli/commands/combo.mjs");
  const program = new Command().exitOverride().option("--output <format>").option("--quiet");
  registerCombo(program);

  const calls: McpFetchCall[] = [];
  const patched: unknown[] = [];
  let stdout = "";
  let stderr = "";
  const { fetch } = globalThis;
  const { write: writeOut } = process.stdout;
  const { write: writeErr } = process.stderr;
  const mcpFetch = makeMcpStreamFetch({ toolJson: SUGGESTION, calls });
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    if (init?.method !== "PATCH") return mcpFetch(url, init);
    assert.equal(new URL(url).pathname, "/api/settings");
    patched.push(JSON.parse(String(init.body)));
    return Response.json({});
  }) as typeof fetch;
  process.stdout.write = ((chunk: string) => ((stdout += chunk), true)) as typeof writeOut;
  process.stderr.write = ((chunk: string) => ((stderr += chunk), true)) as typeof writeErr;
  try {
    await program.parseAsync(["--output", "json", "combo", "suggest", ...args], { from: "user" });
  } finally {
    globalThis.fetch = fetch;
    process.stdout.write = writeOut;
    process.stderr.write = writeErr;
  }
  const sent = calls.find((call) => call.body?.method === "tools/call")?.body?.params;
  return { rows: JSON.parse(stdout), stderr, sent, patched };
}

test("combo suggest sends what the MCP tool takes", async () => {
  const { sent } = await suggest("--task", "coding");
  assert.equal(sent?.name, "omniroute_best_combo_for_task");
  assert.deepEqual(bestComboForTaskInput.strict().parse(sent?.arguments), {
    taskType: "coding",
  });
});

test("combo suggest takes no limit that the tool ignores", async () => {
  for (const flag of ["--max-cost", "--max-latency-ms"]) {
    await assert.rejects(suggest("--task", "coding", flag, "1"), {
      code: "commander.unknownOption",
    });
  }
});

test("combo suggest lists the recommended combo first, then the alternatives", async () => {
  const { rows } = await suggest("--task", "coding");
  assert.deepEqual(rows, [
    { rank: 1, id: "c1", name: "fast-combo", rationale: "Best match for coding" },
    { rank: 2, id: "c2", name: "cheap-combo", rationale: "cheaper but slower" },
    { rank: 3, id: "c3", name: "free-combo", rationale: "free but may have limits" },
  ]);
});

test("combo suggest --top limits the list", async () => {
  assert.equal((await suggest("--task", "coding", "--top", "2")).rows.length, 2);
  assert.equal((await suggest("--task", "coding", "--top", "7")).rows.length, 3);
});

test("combo suggest --explain prints why the first combo is recommended", async () => {
  assert.equal((await suggest("--task", "coding")).stderr, "");
  const { stderr } = await suggest("--task", "coding", "--explain");
  assert.equal(stderr, "\nRationale:\nBest match for coding\n");
});
test("combo suggest --switch activates the recommended combo", async () => {
  const { patched, stderr } = await suggest("--task", "coding", "--switch");
  assert.deepEqual(patched, [{ activeCombo: "fast-combo" }]);
  assert.match(stderr, /Switched to: fast-combo/);
});

test("combo.mjs exporta extendComboSuggest e registerCombo", async () => {
  const mod = await import("../../bin/cli/commands/combo.mjs");
  assert.equal(typeof mod.registerCombo, "function");
  assert.equal(typeof mod.extendComboSuggest, "function");
});

test("combo suggest works against a sessionless MCP stream", async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = makeMcpStreamFetch({
    toolResult: {
      candidates: [{ name: "stateless-combo", score: 0.5 }],
      rationale: "sessionless",
    },
    sessionMode: "stateless",
  });
  try {
    const { mcpCallTool } = await import("../../bin/cli/mcpClient.mjs");
    const result = await mcpCallTool("omniroute_best_combo_for_task", { task: "x", top: 1 });
    assert.equal(
      (result as { candidates: { name: string }[] }).candidates[0].name,
      "stateless-combo"
    );
  } finally {
    globalThis.fetch = origFetch;
  }
});
