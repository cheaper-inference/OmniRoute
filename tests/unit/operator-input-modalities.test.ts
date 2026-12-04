import assert from "node:assert/strict";
import test from "node:test";
const connectionId = "1706e00a-8216-46a3-a564-f679d0d18848";
const model = "operator-media-test";
process.env.OMNIROUTE_OPERATOR_INPUT_MODALITIES = JSON.stringify([
  { provider: "gemini", model, input: ["text", "image"] },
  { provider: "gemini", model, connectionId, input: ["text", "video"] },
]);
const { parseOperatorInputModalities } =
  await import("../../src/lib/db/models/operatorInputModalities");
const { getInputModalities } = await import("../../src/lib/db/models/inputModalities");

test("separates provider declarations from connection declarations", () => {
  const values = parseOperatorInputModalities(
    JSON.stringify([
      { provider: "gemini", model: "flash", input: ["text", "image"] },
      { provider: "gemini", model: "flash", connectionId, input: ["text", "video", "video"] },
    ])
  );
  assert.deepEqual(values.get(JSON.stringify(["gemini", "flash", null])), ["text", "image"]);
  assert.deepEqual(values.get(JSON.stringify(["gemini", "flash", connectionId])), [
    "text",
    "video",
  ]);
});

test("resolves operator declarations independently of a refreshed provider catalog", () => {
  const refreshed = new Map([[`gemini:${connectionId}`, new Map([[model, ["text"]]])]]);
  assert.deepEqual(getInputModalities("gemini", model, refreshed, connectionId), ["text", "video"]);
  assert.deepEqual(getInputModalities("gemini", model, refreshed, "other"), ["text", "image"]);
  assert.deepEqual(getInputModalities("gemini", model, new Map()), ["text", "image"]);
  assert.equal(getInputModalities("openai", model, refreshed, connectionId), undefined);
});

test("rejects duplicate keys and unsupported input modalities", () => {
  const row = { provider: "gemini", model: "flash", input: ["text"] };
  assert.throws(
    () => parseOperatorInputModalities(JSON.stringify([row, row])),
    /Invalid OMNIROUTE/
  );
  assert.throws(
    () => parseOperatorInputModalities(JSON.stringify([{ ...row, input: ["unknown"] }])),
    /Invalid OMNIROUTE/
  );
});
