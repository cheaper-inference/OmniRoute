import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerCost } from "../../bin/cli/commands/cost.mjs";

async function costs(t: TestContext, data: object, ...args: string[]) {
  // Avoid first-run CLI initialization while capturing the command output.
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const program = new Command().exitOverride().option("--output <format>");
  registerCost(program);
  t.mock.method(globalThis, "fetch", async () => Response.json(data));
  let output = "";
  t.mock.method(process.stdout, "write", (text: string) => {
    output += text;
    return true;
  });
  await program.parseAsync(["cost", "--output", "json", ...args], { from: "user" });
  return JSON.parse(output);
}

test("cost ranks combos numerically and computes shares across the full result", async (t) => {
  const rows = await costs(
    t,
    {
      combos: [
        { combo: "small", cost: "4" },
        { name: "large", costUsd: "12", count: "7", promptTokens: "200", completionTokens: "40" },
      ],
    },
    "--group-by",
    "combo"
  );
  assert.deepEqual(rows, [
    { group: "large", requests: 7, tokensIn: 200, tokensOut: 40, costUsd: 12, costPct: 75 },
    { group: "small", requests: 0, tokensIn: 0, tokensOut: 0, costUsd: 4, costPct: 25 },
  ]);
});

test("cost preserves explicit zeros over legacy counters and avoids undefined shares", async (t) => {
  const rows = await costs(t, {
    providers: [
      {
        providerId: "first",
        totalCost: 0,
        cost: 8,
        totalRequests: 0,
        requests: 12,
        totalTokensIn: 0,
        tokensIn: 100,
        totalTokensOut: 0,
        tokensOut: 50,
      },
      { group: 42, cost: "Infinity", requests: "invalid", tokensIn: null, tokensOut: false },
    ],
  });
  assert.deepEqual(
    rows,
    ["first", "42"].map((group) => ({
      group,
      requests: 0,
      tokensIn: 0,
      tokensOut: 0,
      costUsd: 0,
      costPct: 0,
    }))
  );
});

test("cost reads daily trend rows when newer daily summaries are absent", async (t) => {
  const rows = await costs(
    t,
    { trend: [{ day: "2026-03-01", cost: "0.25", requests: "2", tokensIn: "15", tokensOut: "8" }] },
    "--group-by",
    "day"
  );
  assert.deepEqual(rows, [
    { group: "2026-03-01", requests: 2, tokensIn: 15, tokensOut: 8, costUsd: 0.25, costPct: 100 },
  ]);
});

test("cost treats a malformed model summary as empty without substituting provider data", async (t) => {
  assert.deepEqual(
    await costs(
      t,
      { byModel: {}, byProvider: [{ provider: "other", cost: 9 }] },
      "--group-by",
      "model"
    ),
    []
  );
});
