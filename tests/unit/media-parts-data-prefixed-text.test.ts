import test from "node:test";
import assert from "node:assert/strict";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { CloudflarePlaygroundExecutor } from "../../open-sse/executors/cloudflare-playground.ts";
import { handleComboChat } from "../../open-sse/services/combo.ts";
import {
  containsMediaKind,
  detectMediaParts,
  type MediaKind,
} from "../../open-sse/utils/mediaParts.ts";

test.after(() => resetDbInstance());

/** Ordinary text that begins with "data:" and carries no attachment. */
const TEXTS = {
  "a date in Portuguese": "Data: 31/12/2026, reunião com o time às 15h",
  "a date without a space": "Data:31/12, reunião com o time",
  "a sentence": "Data: the numbers below are from last week; please check them.",
  "a stream end marker": "data: [DONE]",
  "a captured stream": 'data: {"id":"abc","choices":[]}\n\ndata: [DONE]',
  "a YAML key": "data:\n  name: example\n  tags: a, b",
  "a sentence about a MIME type": "data:image/png is the prefix of an inline image, right?",
};

const URIS = {
  image: "data:image/png;base64,QUJD",
  "image of unknown type": "data:image/*;base64,QUJD",
  audio: "DATA:audio/x-m4a;base64,QUJD",
  video: "data:video/mp4;codecs=avc1;base64,QUJD",
  document: "data:application/pdf;base64,JVBERg==",
  file: "data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,UEs=",
  "file with a hyphenated type": "data:x-conference/x-cooltalk;base64,QUJD",
};
const kindOf = (name: string) => name.split(" ")[0] as MediaKind;

const log = { info() {}, warn() {}, error() {}, debug() {} };

async function dispatch(messages: unknown[]) {
  const sent: string[] = [];
  const response = await handleComboChat({
    body: { messages },
    combo: { name: "text-only", strategy: "priority", models: ["cinf/gpt-6.2-sol"] },
    handleSingleModel: async (_body, model) => {
      sent.push(model);
      return Response.json({ choices: [{ message: { content: "ok" } }] });
    },
    log,
    settings: {},
    allCombos: [],
  });
  return { status: response.status, sent };
}

for (const [name, text] of Object.entries(TEXTS)) {
  test(`${name} is text, not an attachment`, async () => {
    assert.deepEqual(detectMediaParts([{ role: "user", content: [{ type: "text", text }] }]), []);

    const shapes = {
      "string content": [{ role: "user", content: text }],
      "text part": [{ role: "user", content: [{ type: "text", text }] }],
      "tool result": [
        { role: "user", content: "read the file" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "call_1", type: "function", function: { name: "read", arguments: "{}" } },
          ],
        },
        { role: "tool", tool_call_id: "call_1", content: text },
      ],
    };
    for (const [shape, messages] of Object.entries(shapes)) {
      const result = await dispatch(messages);
      assert.equal(result.status, 200, `${shape}: the combo refused the request`);
      assert.deepEqual(result.sent, ["cinf/gpt-6.2-sol"], shape);
    }
  });
}

test("Cloudflare Playground does not refuse a text that begins with Data:", async () => {
  const executor = new CloudflarePlaygroundExecutor(() => {
    throw new Error("reached the browser");
  });
  const ask = (text: string) => {
    const messages = [{ role: "user", content: [{ type: "text", text }] }];
    return executor.execute({ body: { messages }, stream: false } as never);
  };
  assert.equal((await ask(URIS.document)).response.status, 400);
  await assert.rejects(ask(TEXTS["a date in Portuguese"]), /reached the browser/);
});

test("real data URIs keep their kind", () => {
  for (const [name, uri] of Object.entries(URIS)) {
    const kind = kindOf(name);
    const messages = [{ role: "user", content: [{ type: "text", text: uri }] }];
    assert.deepEqual(
      detectMediaParts(messages).map((part) => [part.kind, part.ref, part.shape]),
      [[kind, uri, "data_uri_string"]]
    );
    assert.equal(containsMediaKind(messages, kind), true);
  }
});

test("a combo of text-only models still refuses a real PDF", async () => {
  const result = await dispatch([
    { role: "user", content: [{ type: "text", text: URIS.document }] },
  ]);
  assert.equal(result.status, 400);
  assert.deepEqual(result.sent, []);
});
