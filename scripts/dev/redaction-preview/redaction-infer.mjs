/**
 * Run the local INT8 model on token rows from stdin.
 *
 * Argv: model dir. Stdin is JSON with `text` and `rows`. Prints one span
 * per line as `type utf16Start utf16End`. A line with no span prints
 * `spans: 0`. The matched text is not printed.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import ort from "onnxruntime-node";
import { codePointToUtf16, decodeOffsetConsistent } from "./redaction-decode.mjs";

const modelDir = process.argv[2];
const envelope = JSON.parse(readFileSync(0, "utf8"));
const text = envelope.text;
const rows = envelope.rows;
const labels = JSON.parse(readFileSync(join(modelDir, "labels.json"), "utf8")).id2label;
const maxLen = 128;
const ids = rows.map((row) => row.id);
const offsets = rows.map((row) => [row.start, row.end]);
while (ids.length < maxLen) {
  ids.push(0);
  offsets.push([0, 0]);
}
const mask = rows.map(() => 1);
while (mask.length < maxLen) mask.push(0);
const tensor = (data) => new ort.Tensor("int64", BigInt64Array.from(data.map(BigInt)), [1, maxLen]);
const session = await ort.InferenceSession.create(join(modelDir, "model_int8.onnx"), {
  executionProviders: ["cpu"],
});
const out = await session.run({
  input_ids: tensor(ids),
  attention_mask: tensor(mask),
  token_type_ids: tensor(ids.map(() => 0)),
});
const logits = [...out[session.outputNames[0]].data].slice(0, rows.length * 21);
const spans = decodeOffsetConsistent(logits, offsets).filter((span) => span.end > span.start);
if (!spans.length) {
  process.stdout.write("spans: 0\n");
} else {
  for (const span of spans) {
    process.stdout.write(
      `${span.type} ${codePointToUtf16(text, span.start)} ${codePointToUtf16(text, span.end)} ${span.score.toFixed(4)}\n`
    );
  }
}
