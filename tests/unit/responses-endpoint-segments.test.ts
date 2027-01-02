import assert from "node:assert/strict";
import { test } from "node:test";

import { isResponsesEndpointPath } from "../../open-sse/utils/responsesEndpoint";

test("isResponsesEndpointPath rejects missing and empty paths", () => {
  assert.equal(isResponsesEndpointPath(), false);
  assert.equal(isResponsesEndpointPath(null), false);
  assert.equal(isResponsesEndpointPath(""), false);
  assert.equal(isResponsesEndpointPath("///"), false);
});

test("isResponsesEndpointPath requires a complete segment even on nested routes", () => {
  assert.equal(isResponsesEndpointPath("/v1/responses/resp_123/input_items///"), true);
  assert.equal(isResponsesEndpointPath("/v1/responses-preview/resp_123"), false);
  assert.equal(isResponsesEndpointPath("/v1/legacy-responses/"), false);
});
