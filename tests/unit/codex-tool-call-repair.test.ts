import assert from "node:assert/strict";
import test from "node:test";

import { repairMissingCodexToolCallOutputs } from "../../open-sse/executors/codex/toolCallRepair.ts";

const strictKey = "OMNIROUTE_RESPONSES_STRICT_TOOL_HISTORY";
const original = process.env[strictKey];
test.afterEach(() => {
  if (original === undefined) delete process.env[strictKey];
  else process.env[strictKey] = original;
});

test("Codex pairs by output type and trimmed ID, inserting a missing output only once", () => {
  process.env[strictKey] = "false";
  const call = { type: "function_call", call_id: " shared " };
  const custom = { type: "custom_tool_call", call_id: "shared" };
  const output = { type: "function_call_output", call_id: "shared", output: "done" };
  const body = { input: [null, call, custom, custom, output] };
  repairMissingCodexToolCallOutputs(body);
  assert.deepEqual(body.input, [
    null,
    call,
    custom,
    { type: "custom_tool_call_output", call_id: "shared", output: "" },
    custom,
    output,
  ]);
  const repaired = body.input;
  repairMissingCodexToolCallOutputs(body);
  assert.equal(body.input, repaired);
});

test("Codex leaves the input reference untouched in strict mode", () => {
  process.env[strictKey] = "true";
  const input = [{ type: "function_call", call_id: "missing" }];
  const body = { input };
  repairMissingCodexToolCallOutputs(body);
  assert.equal(body.input, input);
  assert.equal(input.length, 1);
});
