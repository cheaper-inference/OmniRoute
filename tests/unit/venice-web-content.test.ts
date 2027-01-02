import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dir = mkdtempSync(join(tmpdir(), "venice-content-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  rmSync(dir, { recursive: true, force: true });
});
const { buildVeniceBody, parseVeniceLine, collectContent } =
  await import("../../open-sse/executors/venice-web.ts");

test("Venice joins only text parts in order and preserves scalar conversion", () => {
  const content = [
    null,
    "ignored",
    { type: "text", text: "A" },
    { type: "image", text: "skip" },
    { type: "text" },
    { type: "text", text: 0 },
  ];
  const body = buildVeniceBody(
    {
      messages: [
        { role: "user", content },
        { role: "assistant", content: false },
      ],
    },
    "fixture",
    "user"
  );
  assert.deepEqual(body.prompt, [
    { role: "user", content: "A0" },
    { role: "assistant", content: "false" },
  ]);
});

test("Venice skips empty, malformed and scalar event lines", () => {
  for (const line of [" ", "{", "true", "null", "42", '"content"'])
    assert.equal(parseVeniceLine(line), null);
});

test("collects content around malformed lines without including reasoning or metadata", async () => {
  const lines = [
    JSON.stringify({ kind: "content", content: "first" }),
    "{",
    JSON.stringify({ kind: "content", reasoning_content: "hidden" }),
    JSON.stringify({ kind: "metadata", content: "ignored" }),
    JSON.stringify({ kind: "content", content: " last" }),
  ];
  assert.equal(await collectContent(new Response(lines.join("\r\n"))), "first last");
});
