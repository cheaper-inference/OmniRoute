import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// ONNX IR v8, opset 13: Identity(input_ids: int64[1]) -> logits: int64[1].
const identityModel = Buffer.from(
  "CAg6WAodCglpbnB1dF9pZHMSBmxvZ2l0cyIISWRlbnRpdHkSCGlkZW50aXR5WhcKCWlucHV0X2lkcxIKCggIBxIECgIIAWIUCgZsb2dpdHMSCgoICAcSBAoCCAFCAhAN",
  "base64"
);

test("the LLMLingua Node CPU backend runs a local ONNX model without loading WASM", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-onnx-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "onnx"));
  fs.writeFileSync(path.join(root, "config.json"), JSON.stringify({ model_type: "bert" }));
  fs.writeFileSync(path.join(root, "onnx", "model.onnx"), identityModel);

  const fetch = t.mock.method(globalThis, "fetch", () => {
    throw new Error("The ONNX fixture must run offline");
  });
  const readSync = t.mock.method(fs, "readFileSync");
  const readAsync = t.mock.method(fs.promises, "readFile");
  const dlopen = t.mock.method(process, "dlopen");
  const instantiate = t.mock.method(WebAssembly, "instantiate");
  const instantiateStreaming = t.mock.method(WebAssembly, "instantiateStreaming");

  // Same Node ESM entry and CPU provider as onnxWorker.ts.
  const { AutoModelForTokenClassification, Tensor } = await import("@huggingface/transformers");
  const model = await AutoModelForTokenClassification.from_pretrained(root, {
    device: "cpu",
    dtype: "fp32",
    local_files_only: true,
  });
  try {
    const { logits } = await model({ input_ids: new Tensor("int64", BigInt64Array.of(42n), [1]) });
    assert.deepEqual(Array.from(logits.data), [42n]);
  } finally {
    await model.dispose();
  }

  assert.ok(
    dlopen.mock.calls.some(
      ({ arguments: [, file] }) => path.basename(String(file)) === "onnxruntime_binding.node"
    )
  );
  const wasmReads = [...readSync.mock.calls, ...readAsync.mock.calls]
    .map(({ arguments: [file] }) => String(file))
    .filter((file) => /\.wasm$/i.test(file));
  assert.deepEqual(wasmReads, []);
  assert.equal(instantiate.mock.callCount(), 0);
  assert.equal(instantiateStreaming.mock.callCount(), 0);
  assert.equal(fetch.mock.callCount(), 0);
  t.diagnostic("Loaded onnxruntime_binding.node. WASM reads: []; fetch calls: 0.");
});
