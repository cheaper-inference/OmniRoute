import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("Messages endpoint card uses the chat model count and loading state", () => {
  const source = readFileSync(
    new URL(
      "../../../src/app/(dashboard)/dashboard/endpoint/EndpointPageClient.tsx",
      import.meta.url
    ),
    "utf8"
  );
  const card = source.match(/<EndpointCard\b[^>]*\bpath="\/v1\/messages"[^>]*\/>/);

  assert.ok(card, "Messages EndpointCard not found");
  assert.match(card[0], /\bmodels=\{endpointData\.chat\}/);
  assert.match(card[0], /\bmodelsLoading=\{modelsLoading\}/);
});
