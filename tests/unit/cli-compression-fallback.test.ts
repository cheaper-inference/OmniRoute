import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerCompression } from "../../bin/cli/commands/compression.mjs";
import { recordCliRequests } from "./helpers/cliCommandRecorder.ts";

function setup(t: TestContext, status: number, data: unknown = {}) {
  const { requests, output } = recordCliRequests(t, (path) =>
    path === "/api/mcp/stream" ? new Response(null, { status }) : Response.json(data)
  );
  const cli = new Command().option("--output <format>", "output format", "json");
  registerCompression(cli);
  return {
    requests,
    output,
    run: (...args: string[]) => cli.parseAsync(["compression", ...args], { from: "user" }),
  };
}

for (const [engine, mode] of [
  ["hybrid", "stacked"],
  ["none", "off"],
  ["caveman", "standard"],
]) {
  test(
    "compression configure maps " + engine + " to the REST mode while retaining zero values",
    async (t) => {
      const { requests, output, run } = setup(t, 501, { saved: true });
      await run(
        "configure",
        "--engine",
        engine,
        "--caveman-aggressiveness",
        "0",
        "--rtk-budget",
        "0",
        "--language-pack",
        "de"
      );
      assert.equal(requests[0].path, "/api/mcp/stream");
      assert.deepEqual(requests.slice(1), [
        {
          method: "PUT",
          path: "/api/settings/compression",
          body: {
            defaultMode: mode,
            caveman: { aggressiveness: 0 },
            rtk: { tokenBudget: 0 },
            languagePack: "de",
          },
        },
      ]);
      assert.deepEqual(JSON.parse(output.join("")), { saved: true });
    }
  );
}

test("compression configure preserves the current mode when only the budget changes", async (t) => {
  const { requests, run } = setup(t, 404);
  await run("configure", "--rtk-budget", "1200");
  assert.deepEqual(requests[1].body, { rtk: { tokenBudget: 1200 } });
});

test("compression configure propagates MCP conflicts without a second write", async (t) => {
  const { requests, output, run } = setup(t, 409);
  await assert.rejects(run("configure", "--engine", "rtk"), { status: 409 });
  assert.deepEqual(
    requests.map((r) => r.path),
    ["/api/mcp/stream"]
  );
  assert.deepEqual(output, []);
});

for (const wrapped of [true, false]) {
  test("compression combos list emits rows after MCP 404 with wrapped=" + wrapped, async (t) => {
    const rows = [{ name: "compact" }];
    const { requests, output, run } = setup(t, 404, wrapped ? { combos: rows } : rows);
    await run("combos", "list");
    assert.equal(requests[1].path, "/api/context/combos");
    assert.deepEqual(JSON.parse(output.join("")), rows);
  });
}

test("compression combo stats encodes the period as a single query value", async (t) => {
  const { requests, output, run } = setup(t, 501, { count: 3 });
  await run("combos", "stats", "--period", "7d & 30d");
  assert.equal(requests[1].path, "/api/context/analytics?since=7d%20%26%2030d");
  assert.deepEqual(JSON.parse(output.join("")), { count: 3 });
});
