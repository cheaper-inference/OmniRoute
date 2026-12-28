import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { Command } from "commander";
import { registerModels } from "../../bin/cli/commands/models.mjs";

async function list(t: TestContext, models: object[], args: string[]) {
  const program = new Command().exitOverride().option("--output <format>");
  registerModels(program);
  const output: string[] = [];
  const notices: string[] = [];
  t.mock.method(globalThis, "fetch", async () => Response.json({ data: models }));
  t.mock.method(process.stdout, "write", (text: string) => {
    output.push(text);
    return true;
  });
  t.mock.method(console, "log", (text: string) => notices.push(text));
  const previous = process.exitCode;
  try {
    await program.parseAsync(["models", ...args], { from: "user" });
    assert.equal(process.exitCode, 0);
    return { text: output.join(""), notices };
  } finally {
    process.exitCode = previous;
  }
}

test("models intersects provider or ID prefix matches with case-insensitive metadata search", async (t) => {
  const { text } = await list(
    t,
    [
      { id: "one", provider: "Acme Labs", name: "Fast" },
      { id: "acme/two", provider: "Partner", description: "A FAST model" },
      { id: "fast-three", provider: "Acme" },
      { id: "four", provider: "Fast Acme" },
      { id: "five", provider: "Acme" },
      { id: "other/acme", provider: "Partner", name: "Fast" },
    ],
    ["ACME", "--search", "fAsT", "--json"]
  );
  const rows: { id: string }[] = JSON.parse(text);
  assert.deepEqual(
    rows.map((row) => row.id),
    ["one", "acme/two", "fast-three", "four"]
  );
});

for (const count of [50, 52]) {
  test(`models applies the table limit after filtering ${count} matches`, async (t) => {
    const rows = Array.from({ length: count }, (_, i) => ({
      id: `item-${i}`,
      provider: "Example",
      description: "match",
    }));
    const { text, notices } = await list(
      t,
      [{ id: "unrelated" }, ...rows],
      ["--output", "table", "--search", "match"]
    );
    assert.deepEqual(
      text.match(/item-\d+/g),
      rows.slice(0, 50).map((row) => row.id)
    );
    assert.deepEqual(
      notices,
      count === 50 ? [] : ["... and 2 more. Use --output json for the full list."]
    );
  });
}
