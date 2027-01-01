import assert from "node:assert/strict";
import test from "node:test";

import { ChatGptWebTopicStream } from "../../open-sse/utils/chatgptWebTransport.ts";

test("topic frames distinguish invalid JSON from non-array JSON", () => {
  const stream = new ChatGptWebTopicStream("demo");
  assert.throws(() => stream.ingestFrame("{"), /not valid JSON/);
  assert.throws(() => stream.ingestFrame("{}"), /must be an array/);
});

test("mixed frames preserve lifecycle order across nested catchups", () => {
  const stream = new ChatGptWebTopicStream("demo");
  const message = (type: string) => ({ type: "message", topic_id: "demo", payload: { type } });
  const frame = [
    null,
    2,
    [],
    { type: "reply", reply: { catchups: "invalid" } },
    { type: "reply", reply: { catchups: [false, null, {}, message("first")] } },
    "unrelated",
    message("second"),
  ];
  assert.deepEqual(stream.ingestFrame(JSON.stringify(frame)), {
    encodedItems: [],
    lifecycleTypes: ["first", "second"],
    done: false,
  });
});
