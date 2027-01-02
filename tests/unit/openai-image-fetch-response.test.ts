import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { fetchImageEndpoint } from "../../open-sse/handlers/imageGeneration/openAiImageFetch.ts";

function fetchPayload(t: TestContext, payload: unknown, requestedOutputFormat?: string) {
  t.mock.method(globalThis, "fetch", async () => Response.json(payload));
  return fetchImageEndpoint("https://images.example.test/generations", {}, "{}", "openai", null, {
    timeoutMs: 1000,
    requestedOutputFormat,
  });
}

for (const payload of [
  null,
  [],
  { data: "invalid" },
  { data: [null, { url: 42 }, { b64_json: "" }] },
]) {
  test("returns 502 for unusable image response " + JSON.stringify(payload), async (t) => {
    const result = await fetchPayload(t, payload);
    assert.equal(result.success, false);
    assert.equal(result.status, 502);
  });
}

test("preserves mixed image rows and keeps usage outside the public payload", async (t) => {
  const data = [null, { url: "https://images.example.test/1.png" }];
  const usage = { total_tokens: 12 };
  const result = await fetchPayload(t, { created: 42, data, usage });
  assert.equal(result.success, true);
  assert.deepEqual(result.data, { created: 42, data });
  assert.deepEqual(result.usage, usage);
});

test("accepts base64 rows when an output format is requested", async (t) => {
  const result = await fetchPayload(
    t,
    { created: 42, data: [{ b64_json: "iVBORw0KGgo=" }] },
    "png"
  );
  assert.equal(result.success, true);
  assert.equal(result.data.data.length, 1);
});
