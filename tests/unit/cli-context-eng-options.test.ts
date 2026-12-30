import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerContextEng } from "../../bin/cli/commands/context-eng.mjs";
import { recordCliRequests } from "./helpers/cliCommandRecorder.ts";

function setup(t: TestContext, status = 200) {
  const { requests, output } = recordCliRequests(t, () =>
    Response.json({ items: ["sample"] }, { status })
  );
  const cli = new Command().option("--output <format>", "output format", "json");
  registerContextEng(cli);
  return {
    requests,
    output,
    run: (...args: string[]) => cli.parseAsync(["ctx", ...args], { from: "user" }),
  };
}

const queries = [
  ["analytics", "analytics?period=7d"],
  ["analytics --period 30d", "analytics?period=30d"],
  ["caveman config show", "caveman/config"],
  ["rtk config show", "rtk/config"],
  ["rtk filters list", "rtk/filters"],
  ["rtk raw-output r1", "rtk/raw-output/r1"],
  ["combos list", "combos"],
  ["combos get c1", "combos/c1"],
  ["combos assignments c1", "combos/c1/assignments"],
];
for (const [command, path] of queries) {
  test("ctx routes " + command + " and preserves JSON output", async (t) => {
    const { requests, output, run } = setup(t);
    await run(...command.split(" "));
    assert.deepEqual(requests, [{ path: "/api/context/" + path, method: "GET", body: null }]);
    assert.deepEqual(JSON.parse(output.join("")), { items: ["sample"] });
  });
}

function fixture(t: TestContext, contents: string) {
  const dir = mkdtempSync(join(tmpdir(), "ctx-input-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "input file.json");
  writeFileSync(file, contents);
  return file;
}

test("ctx rtk test sends parsed JSON including nested configuration", async (t) => {
  const body = { text: "first\nsecond", config: { maxLinesPerResult: 2 } };
  const { requests, run, output } = setup(t);
  await run("rtk", "test", "--file", fixture(t, JSON.stringify(body)));
  assert.deepEqual(requests, [{ path: "/api/context/rtk/test", method: "POST", body }]);
  assert.deepEqual(JSON.parse(output.join("")), { items: ["sample"] });
});

test("ctx rtk test rejects incomplete JSON before making a request", async (t) => {
  const { requests, run } = setup(t);
  await assert.rejects(run("rtk", "test", "--file", fixture(t, '{"text":')), SyntaxError);
  assert.deepEqual(requests, []);
});

test("ctx cancels filter removal on an empty answer", async (t) => {
  const { requests, run, output } = setup(t);
  t.mock.getter(process, "stdin", () => Readable.from(["\n"]));
  await run("rtk", "filters", "remove", "f1");
  assert.match(output.join(""), /Remove filter f1/);
  assert.deepEqual(requests, []);
});

const failures: [string, number][] = [
  ...queries.slice(1).map(([command]): [string, number] => [command, 404]),
  ["rtk filters add --pattern debug", 405],
  ["rtk filters remove f1 --yes", 404],
  ["rtk config set --token-budget 500 --reserve-pct 10", 400],
  ["caveman config set --aggressiveness 0 --max-shrink-pct 25 --preserve-tags a,b", 400],
  ["rtk test", 400],
];
for (const [command, status] of failures) {
  test("ctx reports HTTP " + status + " without success output for " + command, async (t) => {
    const { requests, run, output } = setup(t, status);
    const errors: string[] = [];
    t.mock.method(process.stderr, "write", (chunk: string) => {
      errors.push(chunk);
      return true;
    });
    const stopped = new Error("exit");
    t.mock.method(process, "exit", (code: number) => {
      assert.equal(code, 1);
      throw stopped;
    });
    const args = command.split(" ");
    if (command === "rtk test") args.push("--file", fixture(t, "{}"));
    await assert.rejects(run(...args), (err) => err === stopped);
    assert.equal(requests.length, 1);
    assert.match(errors.join(""), new RegExp("Error: " + status));
    assert.deepEqual(output, []);
  });
}

for (const engine of ["rtk", "caveman"]) {
  test("ctx " + engine + " config set does not invent defaults for omitted options", async (t) => {
    const { requests, run } = setup(t);
    await run(engine, "config", "set");
    assert.deepEqual(requests, [
      { path: "/api/context/" + engine + "/config", method: "PUT", body: {} },
    ]);
  });
}

test("ctx sends one deletion after an affirmative filter prompt and reports a missing filter", async (t) => {
  const { requests, run, output } = setup(t, 404);
  t.mock.getter(process, "stdin", () => Readable.from([" Y \n"]));
  const errors: string[] = [];
  t.mock.method(process.stderr, "write", (chunk: string) => {
    errors.push(chunk);
    return true;
  });
  const stopped = new Error("exit");
  t.mock.method(process, "exit", (code: number) => {
    assert.equal(code, 1);
    throw stopped;
  });
  await assert.rejects(run("rtk", "filters", "remove", "f1"), (err) => err === stopped);
  assert.deepEqual(requests, [
    { method: "DELETE", path: "/api/context/rtk/filters/f1", body: null },
  ]);
  assert.match(errors.join(""), /Error: 404/);
  assert.doesNotMatch(output.join(""), /Removed/);
});
