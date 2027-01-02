import test from "node:test";
import assert from "node:assert/strict";
import { CliRunner } from "../helpers/cliRunner.ts";

const cli = new CliRunner();
const { createProgram } = await import("../../bin/cli/program.mjs");

test.after(() => cli.close());

for (const agent of ["devin", "jules"]) {
  test(`cloud ${agent} auth names the command that adds the API key`, async () => {
    const run = await cli.run(createProgram(), ["cloud", agent, "auth"]);

    assert.equal(
      run.stderr,
      `${agent} signs in with an API key, not with OAuth. ` +
        `To add the key, run: omniroute providers add ${agent}\n`
    );
    assert.equal(run.exitCode, 2);
    assert.deepEqual(run.requests, []);
  });
}

test("the help of cloud <agent> shows what auth does for that agent", async () => {
  const shown: Record<string, string> = {};
  for (const agent of ["codex", "devin", "jules"]) {
    const cloud = createProgram().commands.find((command) => command.name() === "cloud");
    const help = cloud?.commands.find((command) => command.name() === agent)?.helpInformation();
    shown[agent] = /^ +auth .*?\] +(.+)$/m.exec(help ?? "")?.[1] ?? "";
  }
  assert.deepEqual(shown, {
    codex: "Authorize codex via OAuth",
    devin: "Show how to add the devin API key",
    jules: "Show how to add the jules API key",
  });
});
