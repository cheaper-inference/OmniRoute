import assert from "node:assert/strict";
import test from "node:test";
import {
  expandVscodeServiceTierModels,
  rewriteVscodeServiceTierRequest,
} from "../../src/lib/vscode/serviceTierVariants.ts";

function post(body: string) {
  return new Request("https://example.test/chat", {
    method: "POST",
    body,
    headers: { "content-length": String(body.length) },
  });
}

test("unusable tier payloads leave the original request readable", async () => {
  for (const body of ["{", "null", "false", "[]", '{"model":42}']) {
    const request = post(body);
    assert.equal(await rewriteVscodeServiceTierRequest(request), request);
    assert.equal(await request.text(), body);
  }
});

test("rewriting strips the tier suffix and respects explicit service tiers", async () => {
  const model = "cx/gpt-6.1-sol";
  for (const explicit of [undefined, "flex"]) {
    const request = post(
      JSON.stringify({ model: model + "__tier_priority", service_tier: explicit, stream: true })
    );
    const rewritten = await rewriteVscodeServiceTierRequest(request);
    assert.deepEqual(await rewritten.json(), {
      model,
      service_tier: explicit ?? "priority",
      stream: true,
    });
    assert.equal(rewritten.headers.has("content-length"), false);
  }
});

test("variant expansion preserves additional model metadata", () => {
  const id = "cx/gpt-6.1-sol";
  const models = expandVscodeServiceTierModels([{ id: id + "__tier_flex", contextWindow: 8192 }]);
  assert.deepEqual(
    models,
    ["", "__tier_priority", "__tier_flex"].map((suffix) => ({
      id: id + suffix,
      contextWindow: 8192,
    }))
  );
});
