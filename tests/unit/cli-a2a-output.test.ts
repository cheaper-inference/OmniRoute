import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { stripVTControlCharacters } from "node:util";
import { Command } from "commander";
import {
  registerA2a,
  runA2aCardCommand,
  runA2aStatusCommand,
} from "../../bin/cli/commands/a2a.mjs";

function setup(t: TestContext, response: Response, health = 200) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const requests: string[] = [];
  const bodies: unknown[] = [];
  const output: string[] = [];
  const errors: string[] = [];
  t.mock.method(console, "log", (line: string) => output.push(stripVTControlCharacters(line)));
  t.mock.method(console, "error", (line: string) => errors.push(line));
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output.push(chunk);
    return true;
  });
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const path = new URL(url).pathname;
    requests.push(path);
    if (path === "/api/health") return new Response(null, { status: health });
    if (init.body) bodies.push(JSON.parse(String(init.body)));
    return response;
  });
  const cli = new Command().option("--output <format>", "output format", "json");
  registerA2a(cli);
  return {
    requests,
    bodies,
    errors,
    text: () => output.join("\n"),
    run: (...args: string[]) => cli.parseAsync(["a2a", ...args], { from: "user" }),
  };
}

for (const source of ["inline", "file", "empty"]) {
  test("a2a invoke serializes " + source + " input and selects the task ID", async (t) => {
    const input = source === "empty" ? {} : { text: "line one\nline two", options: { count: 0 } };
    const data =
      source === "inline"
        ? { result: { taskId: "one" }, taskId: "other", id: "rpc" }
        : source === "file"
          ? { taskId: "one", id: "rpc" }
          : { id: "one" };
    const { run, text, bodies, requests } = setup(t, Response.json(data));
    const args = ["invoke", "health-report"];
    if (source === "inline") args.push("--input", JSON.stringify(input));
    if (source === "file") {
      const dir = mkdtempSync(join(tmpdir(), "a2a-input-"));
      t.after(() => rmSync(dir, { recursive: true, force: true }));
      const file = join(dir, "input file.json");
      writeFileSync(file, JSON.stringify(input));
      args.push("--input-file", file);
    }
    await run(...args);
    assert.deepEqual(requests, ["/api/a2a/tasks"]);
    const { id, ...body } = bodies[0] as Record<string, unknown>;
    assert.equal(typeof id, "string");
    assert.deepEqual(
      [body],
      [
        {
          jsonrpc: "2.0",
          method: "tasks.create",
          params: {
            skill: "health-report",
            input,
            messages: [{ role: "user", parts: [{ kind: "data", data: input }] }],
          },
        },
      ]
    );
    assert.deepEqual(JSON.parse(text()), { taskId: "one" });
  });
}

test("a2a invoke rejects malformed JSON before sending a request", async (t) => {
  const { run, requests } = setup(t, Response.json({}));
  await assert.rejects(run("invoke", "health-report", "--input", "{"), SyntaxError);
  assert.deepEqual(requests, []);
});

test("a2a skills keeps an explicitly empty skill list", async (t) => {
  const { run, text } = setup(t, Response.json({ skills: [] }));
  await run("skills");
  assert.deepEqual(JSON.parse(text()), []);
});

for (const status of [200, 404]) {
  test("a2a skills falls back to local skills without a catalog on HTTP " + status, async (t) => {
    const { run, text } = setup(t, Response.json({}, { status }));
    await run("skills");
    const skills: { id: string }[] = JSON.parse(text());
    assert.ok(skills.some((skill) => skill.id === "health-report"));
  });
}

test("a2a status displays active tasks and missing descriptions", async (t) => {
  const { text } = setup(
    t,
    Response.json({
      running: true,
      activeTasks: 2,
      protocol: "sample",
      skills: [{ name: "one", description: "first" }, { name: "two" }],
    })
  );
  assert.equal(await runA2aStatusCommand(), 0);
  assert.match(text(), /Status:\s+running/);
  assert.match(text(), /Protocol:\s+sample/);
  assert.match(text(), /Tasks:\s+2 active/);
  assert.match(text(), /one: first/);
  assert.match(text(), /two: N\/A/);
});

test("a2a status defaults a stopped server to zero active tasks", async (t) => {
  const { text } = setup(t, Response.json({ running: false }));
  assert.equal(await runA2aStatusCommand(), 0);
  assert.match(text(), /Status:\s+stopped/);
  assert.match(text(), /Protocol:\s+JSON-RPC 2.0/);
  assert.match(text(), /Tasks:\s+0 active/);
  assert.doesNotMatch(text(), /Skills:/);
});

for (const [command, handler, path] of [
  ["card", runA2aCardCommand, "/.well-known/agent.json"],
  ["status", runA2aStatusCommand, "/api/a2a/status"],
] as const) {
  test("a2a " + command + " preserves nested JSON output", async (t) => {
    const data = { skills: [{ name: "sample" }], running: false };
    const { run, text, requests } = setup(t, Response.json(data));
    await run(command);
    assert.deepEqual(requests, ["/api/health", path]);
    assert.deepEqual(JSON.parse(text()), data);
  });
  test("a2a " + command + " stops when the server is offline", async (t) => {
    const { requests, errors } = setup(t, Response.json({}), 503);
    assert.equal(await handler(), 1);
    assert.deepEqual(requests, ["/api/health"]);
    assert.equal(errors.length, 1);
  });
  test("a2a " + command + " reports an unavailable route on a reachable server", async (t) => {
    const { text, requests } = setup(t, new Response(null, { status: 404 }));
    assert.equal(await handler(), 0);
    assert.deepEqual(requests, ["/api/health", path]);
    assert.match(text(), /not available/);
  });
  test("a2a " + command + " rejects malformed JSON responses", async (t) => {
    const { text, errors } = setup(t, new Response("{"));
    assert.equal(await handler(), 1);
    assert.equal(errors.length, 1);
    assert.equal(text(), "");
  });
}
