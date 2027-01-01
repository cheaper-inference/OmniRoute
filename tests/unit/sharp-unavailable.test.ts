import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

import { normalizeImageBuffer } from "../../open-sse/utils/imageNormalize.ts";
import { normalizeVisionImageBuffer } from "../../open-sse/utils/visionImageNormalization.ts";

test("each normalizer caches its own missing sharp import and only vision warns once", async (t) => {
  let attempts = 0;
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (specifier === "sharp") {
        attempts++;
        throw new Error("Optional sharp unavailable");
      }
      return next(specifier, context);
    },
  });
  t.after(() => hooks.deregister());
  const warn = t.mock.method(console, "warn", () => {});
  const input = Buffer.from("original bytes");

  for (const result of await Promise.all([
    normalizeImageBuffer(input),
    normalizeImageBuffer(input),
  ])) {
    assert.equal(result.buffer, input);
    assert.equal(result.mime, null);
    assert.equal(result.resized, false);
  }
  assert.equal(attempts, 1);
  assert.equal(warn.mock.callCount(), 0);

  const vision = () => normalizeVisionImageBuffer(input);
  for (const result of await Promise.all([vision(), vision()])) {
    assert.equal(result.buffer, input);
    assert.equal(result.mime, null);
    assert.equal(result.changed, false);
  }
  await vision();
  assert.equal(attempts, 2);
  assert.equal(warn.mock.callCount(), 1);
  assert.match(warn.mock.calls[0].arguments[0], /visionImageNormalization.*sharp unavailable/);
});
