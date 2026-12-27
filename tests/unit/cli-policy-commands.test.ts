/** `omniroute policy` offers only what the server answers. The lists themselves are checked against
 * the real route in cli-list-tables-api-shape.test.ts. */
import test from "node:test";
import assert from "node:assert/strict";
import { CommanderError, type Command } from "commander";
import { createProgram } from "../../bin/cli/program.mjs";

/** Make a refused command throw instead of ending the test run. */
function throwOnExit(command: Command): Command {
  command.exitOverride().configureOutput({ writeErr: () => {} });
  command.commands.forEach(throwOnExit);
  return command;
}

test("policy has only the subcommands and options that the server answers", () => {
  const policy = createProgram().commands.find((command: Command) => command.name() === "policy");
  assert.deepEqual(
    policy?.commands.map((command: Command) => [command.name(), command.options.length]),
    [
      ["list", 0],
      ["export", 0],
    ]
  );
});

for (const args of [
  ["get", "pol-001"],
  ["create", "--file", "package.json"],
  ["update", "pol-001", "--file", "package.json"],
  ["delete", "pol-001", "--yes"],
  ["evaluate", "--api-key", "sk-test", "--action", "chat"],
  ["import", "package.json"],
  ["list", "--kind", "deny"],
  ["list", "--scope", "global"],
]) {
  test(`policy ${args.slice(0, 2).join(" ")} is refused without a request to the server`, async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", async () => new Response(null));
    t.mock.method(process, "exit", () => {
      throw new Error("the command ran");
    });
    await assert.rejects(
      throwOnExit(createProgram()).parseAsync(["policy", ...args], { from: "user" }),
      (error: unknown) => error instanceof CommanderError && error.exitCode === 1
    );
    assert.equal(fetchMock.mock.callCount(), 0);
  });
}
