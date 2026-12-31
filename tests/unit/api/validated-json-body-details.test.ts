import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";

import {
  formatValidationMessage,
  isValidationFailure,
  validateBody,
  validatedJsonBody,
} from "@/shared/validation/helpers";

test("the summary names the first invalid array field and preserves subsequent details", () => {
  const schema = z.object({
    items: z.array(z.object({ name: z.string().min(1, "Name required") })),
  });
  const result = validateBody(schema, { items: [{ name: "ok" }, { name: "" }, { name: "" }] });
  assert.ok(isValidationFailure(result));
  assert.equal(formatValidationMessage(result.error), "items.1.name: Name required");
  assert.deepEqual(result.error.details, [
    { field: "items.1.name", message: "Name required" },
    { field: "items.2.name", message: "Name required" },
  ]);
});

test("root errors omit the field prefix and empty details fall back to the summary", () => {
  const result = validateBody(z.array(z.string()).min(1, "Choose an item"), []);
  assert.ok(isValidationFailure(result));
  assert.equal(formatValidationMessage(result.error), "Choose an item");
  assert.equal(
    formatValidationMessage({ message: "Invalid selection", details: [] }),
    "Invalid selection"
  );
});

test("a strict nested object returns the rejected keys and their parent path in the 400 response", async () => {
  const schema = z.object({ options: z.object({ count: z.number() }).strict() });
  const request = new Request("https://example.test/items", {
    method: "POST",
    body: JSON.stringify({ options: { count: 1, colour: "red", size: 2 } }),
  });
  const result = await validatedJsonBody(request, schema);
  assert.equal(result.success, false);
  assert.equal(result.response.status, 400);
  const payload = z
    .object({
      error: z.object({
        details: z.array(z.object({ field: z.string(), keys: z.array(z.string()) })),
      }),
    })
    .parse(await result.response.json());
  assert.equal(payload.error.details.length, 1);
  assert.equal(payload.error.details[0].field, "options");
  assert.deepEqual(payload.error.details[0].keys, ["colour", "size"]);
});
