import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { parse } from "csv-parse/sync";
import { registerPricing } from "../../bin/cli/commands/pricing.mjs";

async function pricing(t: TestContext, response: object, ...args: string[]) {
  const previous = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = previous;
  });
  const program = new Command().exitOverride().option("--output <format>");
  registerPricing(program);
  const urls: URL[] = [];
  t.mock.method(globalThis, "fetch", async (url: string) => {
    urls.push(new URL(url));
    return Response.json(response);
  });
  let output = "";
  const write = t.mock.method(process.stdout, "write", (chunk: string) => {
    output += chunk;
    return true;
  });
  try {
    await program.parseAsync(["pricing", ...args], { from: "user" });
  } finally {
    write.mock.restore();
  }
  assert.equal(urls.length, 1);
  return { output, url: urls[0] };
}

test("pricing list formats CSV prices and normalizes Unix seconds and ISO timestamps", async (t) => {
  const instant = new Date("2026-03-01T10:00:00Z");
  const { output, url } = await pricing(
    t,
    {
      items: [
        {
          model: "a",
          provider: "one",
          inputPer1M: "2.5",
          outputPer1M: 0,
          cacheReadPer1M: 0.125,
          cacheWritePer1M: null,
          source: "manual",
          updatedAt: instant.getTime() / 1000,
        },
        { model: "b", updatedAt: instant.toISOString() },
        { model: "c", updatedAt: "" },
      ],
    },
    "list",
    "--output",
    "csv"
  );
  assert.equal(url.searchParams.get("limit"), "200");
  const rows = parse(output, { columns: true });
  assert.deepEqual(rows[0], {
    Model: "a",
    Provider: "one",
    "Input/$1M": "$2.50",
    "Output/$1M": "$0.00",
    "Cache R": "$0.13",
    "Cache W": "",
    Source: "manual",
    Updated: instant.toLocaleString(),
  });
  assert.equal(rows[1].Updated, rows[0].Updated);
  assert.equal(rows[2].Updated, "-");
});

test("pricing list preserves raw numeric rows and encodes model and provider filters separately", async (t) => {
  const rows = [{ model: "a/b + c", inputPer1M: 0.001, outputPer1M: 0 }];
  const { output, url } = await pricing(
    t,
    rows,
    "list",
    "--model",
    "a/b + c",
    "--provider",
    "A&B",
    "--output",
    "json"
  );
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    limit: "200",
    model: "a/b + c",
    provider: "A&B",
  });
  assert.deepEqual(JSON.parse(output), rows);
});

test("pricing diff returns an empty change list without the surrounding summary", async (t) => {
  const { output, url } = await pricing(
    t,
    { diff: [], total: 0 },
    "diff",
    "--model",
    "a/b",
    "--output",
    "json"
  );
  assert.deepEqual(Object.fromEntries(url.searchParams), { diff: "true", model: "a/b" });
  assert.deepEqual(JSON.parse(output), []);
});
