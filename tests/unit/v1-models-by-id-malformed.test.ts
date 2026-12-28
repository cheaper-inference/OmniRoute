import assert from "node:assert/strict";
import { test } from "node:test";

import { handleGetModelById } from "../../src/app/api/v1/models/modelById.ts";

const request = () => new Request("http://localhost/v1/models/example");

test("a successful catalog response with invalid JSON still yields a structured model error", async () => {
  const response = await handleGetModelById(
    request(),
    "example",
    async () => new Response('{"data":[')
  );
  assert.equal(response.status, 404);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);
  assert.deepEqual(await response.json(), {
    error: {
      message: "The model 'example' does not exist",
      type: "invalid_request_error",
      code: "model_not_found",
    },
  });
});

test("case-insensitive lookup skips malformed rows and preserves canonical metadata", async () => {
  const model = { id: "Example", object: "model", context_length: 8192 };
  const response = await handleGetModelById(request(), "example", async () =>
    Response.json({ data: [null, {}, { id: 12 }, model] })
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), model);
});
