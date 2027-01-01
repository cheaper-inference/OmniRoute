import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerOneProxy } from "../../bin/cli/commands/oneproxy.mjs";

function setup(t: TestContext, data: unknown, format = "json", status = 200) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const requests: string[] = [];
  const output: string[] = [];
  t.mock.method(process.stdout, "write", (chunk: string) => {
    output.push(chunk);
    return true;
  });
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const { pathname, search } = new URL(url);
    requests.push((init.method ?? "GET") + " " + pathname + search);
    return Response.json(data, { status });
  });
  const cli = new Command().option("--output <format>", "output format", format);
  registerOneProxy(cli);
  return {
    requests,
    text: () => output.join(""),
    run: (...args: string[]) => cli.parseAsync(["oneproxy", ...args], { from: "user" }),
  };
}

test("oneproxy pool formats latency and rounded rates and escapes CSV regions", async (t) => {
  const { run, text, requests } = setup(
    t,
    {
      pool: [
        {
          host: "sample.invalid",
          type: "http",
          region: "North, East",
          latencyMs: 32,
          successRate: 0.876,
          lastUsed: "",
          state: "ready",
        },
      ],
    },
    "csv"
  );
  await run("pool");
  assert.deepEqual(requests, ["GET /api/settings/oneproxy?include=pool"]);
  assert.deepEqual(text().trim().split(/\r?\n/), [
    "Host,Type,Region,Latency,Success%,Last Used,State",
    'sample.invalid,http,"North, East",32ms,88%,-,ready',
  ]);
});

test("oneproxy pool renders equivalent Unix seconds and ISO timestamps identically", async (t) => {
  const iso = "2025-01-02T03:04:05Z";
  const date = new Date(iso);
  const { run, text } = setup(t, [{ lastUsed: date.getTime() / 1000 }, { lastUsed: iso }], "csv");
  await run("pool");
  const [, first, second] = text().trimEnd().split(/\r?\n/);
  assert.equal(first, second);
  assert.ok(first.includes(date.toLocaleString()));
});

for (const wrapped of [true, false]) {
  test(
    "oneproxy pool keeps zero values and nested data in JSON with wrapped=" + wrapped,
    async (t) => {
      const rows = [
        { host: "sample.invalid", latencyMs: 0, successRate: 0, details: { count: 0 } },
      ];
      const { run, text } = setup(t, wrapped ? { pool: rows, total: 1 } : rows);
      await run("pool");
      assert.deepEqual(JSON.parse(text()), rows);
    }
  );
}

test("oneproxy pool keeps an explicitly empty collection separate from metadata", async (t) => {
  const { run, text } = setup(t, { pool: [], total: 0 });
  await run("pool");
  assert.deepEqual(JSON.parse(text()), []);
});

test("oneproxy config show preserves false and zero in the settings response", async (t) => {
  const settings = { enabled: false, poolSize: 0 };
  const { run, text, requests } = setup(t, settings);
  await run("config", "show");
  assert.deepEqual(requests, ["GET /api/settings/oneproxy"]);
  assert.deepEqual(JSON.parse(text()), settings);
});

for (const args of [["pool"], ["config", "show"]]) {
  test(
    "oneproxy " + args.join(" ") + " reports HTTP errors without printing the response body",
    async (t) => {
      const { run, text, requests } = setup(t, { message: "sample error" }, "json", 404);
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
      await assert.rejects(run(...args), (err) => err === stopped);
      assert.equal(requests.length, 1);
      assert.equal(errors.join("").trim(), "Error: 404");
      assert.equal(text(), "");
    }
  );
}

test("oneproxy uses display placeholders for zero latency and success rate in CSV", async (t) => {
  const { run, text } = setup(
    t,
    [
      {
        host: "idle.invalid",
        type: "http",
        region: "East",
        latencyMs: 0,
        successRate: 0,
        state: "idle",
      },
    ],
    "csv"
  );
  await run("pool");
  assert.equal(text().trim().split(/\r?\n/)[1], "idle.invalid,http,East,-,-,,idle");
});
