import assert from "node:assert/strict";
import test from "node:test";
import type { Command } from "commander";
import { CliRunner } from "../helpers/cliRunner.ts";

// Commander gives an option that both the program and a command have to the program, wherever it
// was typed. --base-url, --context and --api-key are in cli-connection-options.test.ts.

const cli = new CliRunner();
const { createProgram } = await import("../../bin/cli/program.mjs");

test.beforeEach(() => cli.saveContexts());
test.after(() => cli.close());

const omniroute = (args: string[]) => cli.run(createProgram(), args);

type Named = { name: string; command: Command };

/** Every command with its full name. */
function commandsOf(parent: Command, path: string[] = []): Named[] {
  return parent.commands.flatMap((command) => {
    const words = [...path, command.name()];
    return [{ name: words.join(" "), command }, ...commandsOf(command, words)];
  });
}

const commandNamed = (program: Command, wanted: string) =>
  commandsOf(program).find(({ name }) => name === wanted)!.command;

test("a command repeats only the options that the program hands back to it", () => {
  const program = createProgram();
  const handedBack = ["--timeout", "--base-url", "--context", "--api-key"];
  // It means the same in both, and the command reads the program's too.
  const harmless = ["completion refresh: --quiet"];
  const repeated = commandsOf(program).flatMap(({ name, command }) =>
    command.options
      .filter((own) => !handedBack.includes(String(own.long)))
      .filter((own) => program.options.some((o) => [own.long, own.short].some((f) => f && o.is(f))))
      .map((own) => `${name}: ${own.flags}`)
  );
  assert.deepEqual(repeated, harmless, "use another name: the program takes it first");
});

test("--timeout typed after the command is the command's", async () => {
  const names = commandsOf(createProgram())
    .filter(({ command }) => command.options.some((option) => option.long === "--timeout"))
    .map(({ name }) => name);
  assert.ok(names.includes("batches wait"));
  for (const name of names) {
    for (const [typed, expected] of [
      [["--timeout", "1500"], 1500],
      [["--timeout=1500"], 1500],
      [[], null],
    ] as const) {
      const program = createProgram();
      const command = commandNamed(program, name);
      const byDefault = Number(command.getOptionValue("timeout"));
      let received = NaN;
      command.action((...args: unknown[]) => {
        received = Number((args.at(-1) as Command).opts().timeout);
      });
      const values = command.registeredArguments.map(() => "x");
      const mandatory = command.options.flatMap((o) => (o.mandatory ? [String(o.long), "x"] : []));
      const run = await cli.run(program, [...name.split(" "), ...values, ...mandatory, ...typed]);
      assert.equal(run.error, "", name);
      assert.equal(received, expected ?? byDefault, `${name} ${typed}`);
    }
  }
});

test("--timeout typed before the command stays with the program", async () => {
  const program = createProgram();
  let received = 0;
  commandNamed(program, "batches wait").action((_id: string, opts: { timeout: number }) => {
    received = opts.timeout;
  });
  await cli.run(program, ["--timeout", "1500", "batches", "wait", "b1"]);
  assert.equal(received, 3600000);
});

test("--timeout that is not a number stops the command before any request", async () => {
  for (const command of [
    ["batches", "wait", "b1"],
    ["a2a", "invoke", "smart-routing", "--wait"],
    ["skills", "execute", "s1"],
    ["oauth", "start", "--provider", "claude-code"],
    ["cloud", "devin", "auth"],
    ["providers", "auth", "openai"],
    ["login", "antigravity"],
    ["logs"],
  ]) {
    for (const value of ["soon", "0", "-5"]) {
      const run = await omniroute([...command, "--timeout", value]);
      assert.deepEqual(run.requests, [], command.join(" "));
      const error = `error: option '--timeout <ms>' argument '${value}' is invalid. It must be a positive integer.`;
      assert.equal(run.error, error, command.join(" "));
    }
  }
});

test("batches wait stops at its --timeout, before the next question", async () => {
  const args = ["batches", "wait", "b1", "--timeout", "40"];
  const respond = () => ({ status: "in_progress" });
  const run = await cli.run(createProgram(), args, { respond });
  assert.deepEqual([run.exitCode, run.error], [124, ""]);
});

test("a --timeout longer than setTimeout() accepts does not end the command at once", async () => {
  const respond = async () => {
    await new Promise((resolve) => setTimeout(resolve, 30));
    return new Response("a line of the log\n");
  };
  const args = ["logs", "--timeout", "3000000000"];
  const { stdout } = await cli.run(createProgram(), args, { respond });
  assert.equal(stdout, "a line of the log\n");
});

test("--q and --verbose work without a short flag", async () => {
  const found = await omniroute(["providers", "available", "--q", "openrouter"]);
  assert.match(found.stdout, /openrouter/i);
  assert.equal(
    found.stdout,
    (await omniroute(["providers", "available", "--search", "openrouter"])).stdout
  );
  assert.notEqual(found.stdout, (await omniroute(["providers", "available"])).stdout);

  for (const name of ["status", "health"]) {
    const program = createProgram();
    let verbose = false;
    commandNamed(program, name).action((opts: { verbose: boolean }) => {
      verbose = opts.verbose;
    });
    await cli.run(program, [name, "--verbose"]);
    assert.equal(verbose, true, name);
  }
});

test("pricing and marketplace options that the program took have names of their own", async () => {
  const price = ["pricing", "defaults", "set", "--input", "1.5", "--output-price", "3"];
  const [set] = (await omniroute(price)).requests;
  assert.deepEqual(set.body, { inputPer1M: 1.5, outputPer1M: 3 });

  const install = ["skills", "marketplace", "install", "p1", "--yes"];
  const [chosen] = (await omniroute([...install, "--package-version", "1.2.0"])).requests;
  assert.deepEqual(chosen.body, { packageId: "p1", version: "1.2.0", enable: false });
  const [latest] = (await omniroute(install)).requests;
  assert.deepEqual(latest.body, { packageId: "p1", version: "latest", enable: false });
});
