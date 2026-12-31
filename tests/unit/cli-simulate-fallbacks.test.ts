import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerSimulate } from "../../bin/cli/commands/simulate.mjs";

function omit(row: Record<string, unknown>, ...keys: string[]) {
  return Object.fromEntries(Object.entries(row).filter(([key]) => !keys.includes(key)));
}

async function simulate(
  t: TestContext,
  combos: object,
  args: string[],
  health?: object,
  quota?: object
) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const program = new Command().exitOverride().option("--output <format>");
  registerSimulate(program);
  const responses: Record<string, object | undefined> = {
    "/api/combos": combos,
    "/api/monitoring/health": health,
    "/api/usage/quota": quota,
  };
  const requests = new Set<string>();
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const path = new URL(url).pathname;
    requests.add(path);
    const data = responses[path];
    return data ? Response.json(data) : new Response("invalid JSON");
  });
  let output = "";
  t.mock.method(process.stdout, "write", (text: string) => {
    output += text;
    return true;
  });
  await program.parseAsync(["simulate", "--output", "json", ...args], { from: "user" });
  assert.deepEqual(requests, new Set(Object.keys(responses)));
  return JSON.parse(output);
}

test("simulate skips disabled combos and splits the fallback probability across legacy targets", async (t) => {
  const rows = await simulate(
    t,
    {
      data: [
        { isActive: false, steps: [{ provider: "disabled" }] },
        {
          targets: [
            { providerId: "a", modelId: "first", costPer1MInput: 100 },
            { provider: "b", model: "second" },
            { provider: "c" },
          ],
        },
      ],
    },
    ["hello", "--model", "backup"],
    { breakers: [{ provider: "b", state: "OPEN" }] },
    { data: [{ provider: "a", percentRemaining: 0 }] }
  );
  const [first, ...others]: Record<string, unknown>[] = rows;
  // Only target a has quota data, so the others are compared without that value.
  assert.deepEqual(
    [first, ...others.map((row) => omit(row, "quotaAvailable"))],
    [
      {
        order: 1,
        provider: "a",
        model: "first",
        probability: 0.85,
        estimatedCost: 0.0002,
        healthStatus: "CLOSED",
        quotaAvailable: 0,
      },
      {
        order: 2,
        provider: "b",
        model: "second",
        probability: 0.075,
        estimatedCost: 0,
        healthStatus: "OPEN",
      },
      {
        order: 3,
        provider: "c",
        model: "backup",
        probability: 0.075,
        estimatedCost: 0,
        healthStatus: "CLOSED",
      },
    ]
  );
});

test("simulate retains the selected combo when prompt JSON and optional telemetry are malformed", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "simulate-input-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "prompt.json");
  writeFileSync(file, "{");
  const rows = await simulate(
    t,
    [
      { id: "first", models: [] },
      { id: "chosen", models: [{ provider: "example", inputCostPer1M: 5 }] },
    ],
    ["--combo", "chosen", "--file", file]
  );
  const known = rows.map((row: Record<string, unknown>) =>
    omit(row, "healthStatus", "quotaAvailable")
  );
  // Health and quota could not be read, so neither value is compared.
  assert.deepEqual(known, [
    {
      order: 1,
      provider: "example",
      model: "auto",
      probability: 0.85,
      estimatedCost: 0.0005,
    },
  ]);
});
