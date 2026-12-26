import test from "node:test";
import assert from "node:assert/strict";
import type { Command, Option } from "commander";
import { createProgram } from "../../bin/cli/program.mjs";

/** Every option of the CLI that parses its value and has a number as default. */
function numberOptions(command: Command, path: string[] = []): Array<[string, Option]> {
  const own = command.options
    .filter((option) => option.parseArg && typeof option.defaultValue === "number")
    // The global --timeout takes the value first, so a subcommand's own parser never runs.
    .filter((option) => option.long !== "--timeout")
    .map((option): [string, Option] => [[...path, option.long].join(" "), option]);
  return own.concat(command.commands.flatMap((sub) => numberOptions(sub, [...path, sub.name()])));
}

// Commander calls the parser with (value, previous), and previous is the default at first.
test("an option with a number as default reads the number that was typed", () => {
  const options = numberOptions(createProgram());
  const names = options.map(([name]) => name);
  for (const name of ["cost --limit", "serve --max-restarts", "eval run --concurrency"]) {
    assert.ok(names.includes(name), `${name} not found`);
  }
  const wrong = options.flatMap(([name, option]) =>
    ["1", "7", "10", "250"]
      .map((typed) => [typed, option.parseArg?.(typed, option.defaultValue as never)])
      .filter(([typed, read]) => read !== Number(typed))
      .map(([typed, read]) => `${name} ${typed} reads ${read}`)
  );
  assert.deepEqual(wrong, []);
});

test("usage logs --limit sends the typed limit to the server", async (t) => {
  const urls: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    urls.push(String(input));
    return Response.json({ logs: [] });
  });
  t.mock.method(process.stdout, "write", () => true);

  const args = ["--base-url", "http://localhost", "usage", "logs", "--limit", "20"];
  await createProgram().parseAsync(args, { from: "user" });

  assert.deepEqual(
    urls.map((url) => new URL(url).search),
    ["?limit=20"]
  );
});
