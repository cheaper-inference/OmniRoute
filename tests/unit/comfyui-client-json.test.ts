import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

import { pollComfyResult, submitComfyWorkflow } from "../../open-sse/utils/comfyuiClient.ts";

const baseUrl = "https://comfy.invalid";

test("workflow submission needs a nonempty prompt ID on a JSON object", async (t) => {
  let payload: unknown;
  t.mock.method(globalThis, "fetch", async () => Response.json(payload));
  for (payload of [null, 1, [{ prompt_id: "id" }], { prompt_id: "" }, { prompt_id: 3 }]) {
    await assert.rejects(submitComfyWorkflow(baseUrl, {}), /missing prompt_id/);
  }
  payload = { prompt_id: "id" };
  assert.equal(await submitComfyWorkflow(baseUrl, {}), "id");
});

test("history polling skips array responses and waits for outputs on the requested prompt", async (t) => {
  const entry = { outputs: { node: { images: [{ filename: "done.png" }] } } };
  const responses = [[{ outputs: { wrong: {} } }], { 0: null }, { 0: entry }];
  t.mock.method(globalThis, "fetch", async () => Response.json(responses.shift()));
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const result = pollComfyResult(baseUrl, "0");
  for (let i = 0; i < 3; i++) {
    t.mock.timers.tick(2000);
    await setImmediate();
  }
  assert.deepEqual(await result, entry);
});
