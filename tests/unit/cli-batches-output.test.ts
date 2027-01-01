import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Command } from "commander";

test("batches output saves the downloaded JSONL without reformatting it", async (t) => {
  const { registerBatches } = await import("../../bin/cli/commands/batches.mjs");
  const dir = mkdtempSync(join(tmpdir(), "batch-output-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "results.jsonl");
  const env = process.env;
  process.env = { ...env, DATA_DIR: dir, OMNIROUTE_BASE_URL: "https://batch.invalid" };
  t.after(() => {
    process.env = env;
  });
  const content = '{"custom_id":"ação"}\n{"custom_id":"two"}\n';
  const paths: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const path = new URL(url).pathname;
    paths.push(path);
    return path === "/v1/batches/example"
      ? Response.json({ output_file_id: "result" })
      : new Response(content);
  });
  const program = new Command();
  registerBatches(program);
  const output = t.mock.method(process.stdout, "write", () => true);
  await program.parseAsync(["batches", "output", "example", "--out", file], { from: "user" });
  assert.deepEqual(paths, ["/v1/batches/example", "/v1/files/result/content"]);
  assert.equal(readFileSync(file, "utf8"), content);
  assert.equal(output.mock.calls[0].arguments[0], `Saved to ${file}\n`);
});
