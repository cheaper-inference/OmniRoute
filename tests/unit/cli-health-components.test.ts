import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { stripVTControlCharacters } from "node:util";
import { Command } from "commander";
import {
  registerHealth,
  runHealthCommand,
  runHealthComponentsCommand,
} from "../../bin/cli/commands/health.mjs";

function setup(t: TestContext, response: Response) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const requests: string[] = [];
  const output: string[] = [];
  const errors: string[] = [];
  t.mock.method(console, "log", (line: string) =>
    output.push(stripVTControlCharacters(line).trim())
  );
  t.mock.method(console, "error", (line: string) => errors.push(line));
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const path = new URL(url).pathname;
    requests.push(path);
    if (path === "/api/health") return Response.json({});
    assert.equal(path, "/api/monitoring/health");
    return response;
  });
  return { requests, output, errors };
}

test("health components filters healthy states while keeping unknown and conflicting states", async (t) => {
  const { output, requests } = setup(
    t,
    Response.json({
      components: {
        db: "healthy",
        router: { state: "closed" },
        worker: { status: "ok" },
        cache: { state: "open", status: "ok" },
        queue: {},
        index: { status: "degraded" },
      },
      circuitBreakers: { ignored: "open" },
    })
  );
  assert.equal(await runHealthComponentsCommand({ alertsOnly: true }), 0);
  assert.deepEqual(requests, ["/api/monitoring/health"]);
  assert.deepEqual(
    output.map((line) => line.split(/\s+/)),
    [
      ["⚠", "cache", "open"],
      ["⚠", "queue", "unknown"],
      ["⚠", "index", "degraded"],
    ]
  );
});

test("health components falls back to named breaker states when components are absent", async (t) => {
  const { output } = setup(
    t,
    Response.json({ circuitBreakers: { primary: { state: "closed" }, secondary: "half-open" } })
  );
  assert.equal(await runHealthComponentsCommand(), 0);
  assert.deepEqual(
    output.map((line) => line.split(/\s+/)),
    [
      ["✓", "primary", "closed"],
      ["⚠", "secondary", "half-open"],
    ]
  );
});

test("health components emits no invented entries for an empty response", async (t) => {
  const { output, errors } = setup(t, Response.json({}));
  assert.equal(await runHealthComponentsCommand(), 0);
  assert.deepEqual(output, []);
  assert.deepEqual(errors, []);
});

test("health verbose renders distinct circuit breaker counts and memory fields", async (t) => {
  const { output } = setup(
    t,
    Response.json({
      version: "sample",
      uptime: 42,
      activeConnections: 0,
      circuitBreakers: { open: 2, halfOpen: 3, closed: 7 },
      memoryUsage: { rss: 4096, heapUsed: 1024 },
    })
  );
  const cli = new Command();
  registerHealth(cli);
  await cli.parseAsync(["health", "--verbose"], { from: "user" });
  const text = output.join("\n");
  assert.match(text, /Version: sample/);
  assert.match(text, /● closed\s+7\s+○ half-open\s+3\s+○ open\s+2/);
  assert.match(text, /RSS:\s+4096\s+Heap used:\s+1024/);
});

test("health verbose defaults missing counts and marks unavailable memory fields", async (t) => {
  const { output } = setup(t, Response.json({ circuitBreakers: {}, memoryUsage: {} }));
  assert.equal(await runHealthCommand({ verbose: true }), 0);
  const text = output.join("\n");
  assert.match(text, /● closed\s+0\s+○ half-open\s+0\s+○ open\s+0/);
  assert.match(text, /RSS:\s+N\/A\s+Heap used:\s+N\/A/);
});

test("health global JSON output preserves the full monitoring payload", async (t) => {
  const data = {
    status: "healthy",
    activeConnections: 0,
    circuitBreakers: { degraded: 1, total: 1 },
  };
  const { output } = setup(t, Response.json(data));
  const cli = new Command().option("--output <format>");
  registerHealth(cli);
  await cli.parseAsync(["--output", "json", "health"], { from: "user" });
  assert.deepEqual(JSON.parse(output.join("")), data);
});

for (const components of [true, false]) {
  const name = components ? "components" : "summary";
  test("health " + name + " exits once on HTTP failure without printing success", async (t) => {
    const { requests, errors, output } = setup(t, new Response(null, { status: 503 }));
    const cli = new Command();
    registerHealth(cli);
    const stopped = new Error("exit");
    t.mock.method(process, "exit", (code: number) => {
      assert.equal(code, 1);
      throw stopped;
    });
    const args = components ? ["health", "components"] : ["health"];
    await assert.rejects(cli.parseAsync(args, { from: "user" }), (err) => err === stopped);
    assert.match(errors.join(""), /HTTP 503/);
    assert.deepEqual(output, []);
    assert.deepEqual(
      requests,
      components ? ["/api/monitoring/health"] : ["/api/health", "/api/monitoring/health"]
    );
  });
  test("health " + name + " rejects malformed JSON before printing any status", async (t) => {
    const { errors, output } = setup(t, new Response("{"));
    const code = components ? await runHealthComponentsCommand() : await runHealthCommand();
    assert.equal(code, 1);
    assert.equal(errors.length, 1);
    assert.deepEqual(output, []);
  });
}
