import test from "node:test";
import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";

import { deriveMessageHash } from "../../open-sse/services/combo/sessionStickiness.ts";
import { flattenNamespaceToolName } from "../../open-sse/translator/request/openai-responses/namespaceFlatten.ts";
import { isBadKey400 } from "../../open-sse/services/accountFallback/badKey400.ts";
import { opaqueTokenFingerprint } from "../../open-sse/utils/opaqueTokenFingerprint.ts";

// Values computed with the inline digests these call sites used before they moved to
// opaqueTokenFingerprint(): the same input must keep producing the same key.
const sha256Hex = (value: string) => createHash("sha256").update(value).digest("hex");

test("the session-stickiness key keeps the value of the inline sha256", () => {
  assert.equal(
    deriveMessageHash([{ role: "user", content: "first question" }]),
    sha256Hex("first question").slice(0, 16)
  );
  assert.equal(
    deriveMessageHash([
      { role: "system", content: "rules" },
      {
        role: "user",
        content: [
          { type: "text", text: "part a " },
          { type: "text", text: "b" },
        ],
      },
    ]),
    sha256Hex("part a b").slice(0, 16)
  );
});

test("the combo-scoped stickiness key keeps the value of the chained inline sha256", () => {
  const chained = createHash("sha256")
    .update("combo-a")
    .update("\0")
    .update("0123456789abcdef")
    .digest("hex")
    .slice(0, 16);
  assert.equal(opaqueTokenFingerprint("combo-a\u00000123456789abcdef", { length: 16 }), chained);
});

test("a shortened namespaced tool name keeps the value of the inline sha256 suffix", () => {
  const namespace = "mcp__" + "n".repeat(40);
  const leaf = "l".repeat(40);
  const qualified = namespace + "__" + leaf;
  const flattened = flattenNamespaceToolName(namespace, leaf);
  assert.equal(flattened, qualified.slice(0, 56) + "_" + sha256Hex(qualified).slice(0, 7));
  assert.equal(flattened.length, 64);
});

test("the keyed Responses WebSocket digests keep the value of the inline HMAC", () => {
  const secret = ["bridge", "fixture", "value"].join("-");
  const payload = JSON.stringify(["pii-ws-v1", "api_key", "key-id-1"]);
  assert.equal(
    opaqueTokenFingerprint(payload, { key: secret }),
    createHmac("sha256", secret).update(payload).digest("hex")
  );
  assert.deepEqual(
    Buffer.from(opaqueTokenFingerprint("received-value"), "hex"),
    createHash("sha256").update("received-value").digest()
  );
});

test("a bad-key 400 is only recognized for the three listed providers", () => {
  const geminiBody = { error: { details: [{ reason: "API_KEY_INVALID" }] } };
  const xaiBody = { error: "Incorrect API key provided: xai-****" };
  assert.equal(isBadKey400("gemini", 400, geminiBody), true);
  assert.equal(isBadKey400("xai", 400, xaiBody), true);
  assert.equal(isBadKey400("xai-oauth", 400, xaiBody), true);
  for (const provider of ["openai", "constructor", "toString", "__proto__", "hasOwnProperty"]) {
    assert.equal(isBadKey400(provider, 400, geminiBody), false, provider);
    assert.equal(isBadKey400(provider, 400, xaiBody), false, provider);
  }
});
