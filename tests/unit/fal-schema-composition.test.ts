import assert from "node:assert/strict";
import test from "node:test";

import {
  falCompatibilityInput,
  falRecord,
  type FalDefinition,
} from "../../open-sse/handlers/fal/schema.ts";

const schema = {
  type: "object",
  allOf: [
    { $ref: "#/components/schemas/Media" },
    { anyOf: [{ properties: { num_images: { type: "integer" } } }] },
  ],
};
const definition: FalDefinition = {
  endpoint_id: "fal-ai/example",
  openapi: {
    openapi: "3.0.0",
    paths: {
      "/fal-ai/example": { post: { requestBody: { content: { "application/json": { schema } } } } },
    },
    components: {
      schemas: { Media: { oneOf: [{ properties: { image_url: { type: "string" } } }] } },
    },
  },
};

test("composed schemas map a single media reference without mutating the request", () => {
  const request = { image_urls: ["image"], n: 2 };
  assert.deepEqual(falCompatibilityInput(request, definition), {
    image_url: "image",
    num_images: 2,
  });
  assert.deepEqual(request, { image_urls: ["image"], n: 2 });
});

test("singular media properties require exactly one reference of the declared type", () => {
  for (const image_urls of ["image", [], ["one", "two"]]) {
    assert.throws(
      () => falCompatibilityInput({ image_urls }, definition),
      /exactly one image reference/
    );
  }
  assert.throws(() => falCompatibilityInput({ image_urls: [42] }, definition), /Invalid fal input/);
});

test("schema records preserve objects and discard non-record values", () => {
  assert.equal(falRecord(schema), schema);
  for (const value of [null, false, "text", []]) assert.deepEqual(falRecord(value), {});
});
