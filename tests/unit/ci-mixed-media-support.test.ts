import assert from "node:assert/strict";
import test from "node:test";

import { ciTransportSupportsInput } from "../../open-sse/utils/ciTransportInput.ts";

for (const provider of ["cinf", "cheaperinference"]) {
  test(`${provider} distinguishes audio support from PDF and video support`, () => {
    for (const kind of ["audio", "pdf", "video"]) {
      assert.equal(ciTransportSupportsInput(provider, "gemini-4-argon", kind), true, kind);
      assert.equal(
        ciTransportSupportsInput(provider, "gemini-3.7-flash", kind),
        kind === "audio",
        kind
      );
      assert.equal(ciTransportSupportsInput(provider, "gpt-4o", kind), false, kind);
    }
    assert.equal(ciTransportSupportsInput(provider, "gpt-4o", "image"), true);
  });
}

test("other providers keep their own media capability decisions", () => {
  for (const kind of ["audio", "pdf", "video"]) {
    assert.equal(ciTransportSupportsInput("openai", "gpt-4o", kind), true, kind);
  }
});
