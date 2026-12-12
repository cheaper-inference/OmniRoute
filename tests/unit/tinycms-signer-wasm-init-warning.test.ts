import test from "node:test";
import assert from "node:assert/strict";

const warnings: string[] = [];
const originalWarn = console.warn;
console.warn = (...args: unknown[]) => {
  warnings.push(args.map(String).join(" "));
};

const { initTinyCmsWasm, generateSecurePayload } =
  await import("../../open-sse/executors/tinycmsSigner.ts");

test.after(() => {
  console.warn = originalWarn;
});

test("cold-start initTinyCmsWasm does not trigger the wasm-bindgen deprecated-parameters warning", async () => {
  await initTinyCmsWasm();
  const deprecated = warnings.filter((line) => /deprecated parameters/.test(line));
  assert.deepEqual(deprecated, []);
});

test("the WASM module still initializes: it signs a payload after init", async () => {
  await initTinyCmsWasm();
  const payload = generateSecurePayload("user", "1700000000", "nonce", "challenge", "127.0.0.1", 1);
  assert.equal(typeof payload.signature, "string");
  assert.ok(payload.signature.length > 0);
});
