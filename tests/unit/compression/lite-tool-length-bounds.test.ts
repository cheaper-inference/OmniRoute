import assert from "node:assert/strict";
import { test } from "node:test";

import {
  compressToolResults,
  resolveLiteMaxToolLength,
} from "../../../open-sse/services/compression/lite.ts";

test("Lite floors valid caps and falls back from invalid options to the environment, then the default", (t) => {
  const key = "OMNIROUTE_LITE_MAX_TOOL_LENGTH";
  const previous = process.env[key];
  t.after(() => {
    if (previous === undefined) delete process.env[key];
    else process.env[key] = previous;
  });

  process.env[key] = "512.75";
  assert.equal(resolveLiteMaxToolLength(256.5), 256);
  assert.equal(resolveLiteMaxToolLength(1_000_000), 1_000_000);
  for (const invalid of [255.99, 1_000_001, NaN, Infinity]) {
    assert.equal(resolveLiteMaxToolLength(invalid), 512);
  }
  for (const invalid of ["", "255", "1000001", "invalid", "Infinity"]) {
    process.env[key] = invalid;
    assert.equal(resolveLiteMaxToolLength(), 2000);
  }
});

test("Lite applies the cap independently to old tool blocks without changing the current turn", () => {
  const exact = "a".repeat(256);
  const over = exact + "b";
  const truncated = exact + "\n...[truncated]";
  const text = { type: "text", text: exact };
  const long = { type: "text", text: over };
  const tool = (content: unknown) => ({ type: "tool_result", content });
  const user = {
    role: "user",
    content: [long, tool(exact), tool(over), tool([text]), tool([text, long])],
  };
  const assistant = { role: "assistant", content: "next" };
  const result = compressToolResults({ messages: [user, assistant, user] }, { maxToolLength: 256 });
  assert.equal(result.applied, true);
  assert.deepEqual(result.body.messages, [
    {
      role: "user",
      content: [
        long,
        tool(exact),
        tool(truncated),
        tool([text]),
        tool([text, { type: "text", text: truncated }]),
      ],
    },
    assistant,
    user,
  ]);
  assert.equal(long.text, over);
});

test("tool blocks at the cap do not report compression", () => {
  const exact = "a".repeat(256);
  const message = {
    role: "user",
    content: [
      { type: "tool_result", content: exact },
      { type: "tool_result", content: [{ type: "text", text: exact }] },
    ],
  };
  const body = { messages: [message, { role: "assistant", content: "done" }] };
  const result = compressToolResults(body, { maxToolLength: 256 });
  assert.equal(result.applied, false);
  assert.deepEqual(result.body, body);
});
