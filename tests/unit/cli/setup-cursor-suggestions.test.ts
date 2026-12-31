import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { runSetupCursorCommand } from "../../../bin/cli/commands/setup-cursor.mjs";

async function suggestions(t: TestContext, response: Response, only?: string) {
  const lines: string[] = [];
  t.mock.method(console, "log", (message: string) => lines.push(message));
  const request = t.mock.method(globalThis, "fetch", async () => response);
  const code = await runSetupCursorCommand({
    remote: "https://gateway.test/v1/",
    apiKey: "fixture",
    only,
  });
  assert.equal(code, 0);
  assert.equal(request.mock.callCount(), 1);
  assert.equal(request.mock.calls[0].arguments[0], "https://gateway.test/v1/models");
  const sample = lines.join("\n").match(/^ +e\.g\. (.+)$/m);
  assert.ok(sample);
  return sample[1].split(", ");
}

test("Cursor filters before limiting suggestions and keeps catalog order across patterns", async (t) => {
  const matches = Array.from({ length: 9 }, (_, i) => "local/chat-" + i);
  const data = ["other/model", null, {}, { id: "remote/fast" }, ...matches];
  assert.deepEqual(await suggestions(t, Response.json({ data }), " chat, ,fast "), [
    "remote/fast",
    ...matches.slice(0, 7),
  ]);
});

test("Cursor reads mixed string and object ids from the models field", async (t) => {
  const models = [{ id: "local/one" }, "", "local/two"];
  assert.deepEqual(await suggestions(t, Response.json({ models })), ["local/one", "local/two"]);
});

test("Cursor accepts a bare array of models", async (t) => {
  assert.deepEqual(await suggestions(t, Response.json(["local/only"])), ["local/only"]);
});

for (const [name, response] of [
  ["HTTP failure", Response.json(["ignored"], { status: 503 })],
  ["malformed JSON", new Response("{")],
  ["missing model list", Response.json({})],
] as const) {
  test("Cursor still shows example models after " + name, async (t) => {
    assert.deepEqual(await suggestions(t, response), ["glm/glm-5.2", "kmc/kimi-k2.7"]);
  });
}
