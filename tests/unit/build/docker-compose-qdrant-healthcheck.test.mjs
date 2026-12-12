import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parse } from "yaml";

const compose = parse(
  readFileSync(new URL("../../../docker-compose.yml", import.meta.url), "utf8")
);
const probe = compose.services.qdrant.healthcheck.test;

test("the Qdrant healthcheck only uses tools the Qdrant image ships", () => {
  // The image has bash but neither wget nor curl; a probe built on either never passes.
  assert.deepEqual(probe.slice(0, 3), ["CMD", "bash", "-c"]);
  const script = probe[3];
  assert.doesNotMatch(script, /\b(wget|curl|nc|python3?)\b/);
  assert.match(script, /\/dev\/tcp\/127\.0\.0\.1\/6333/);
  assert.match(script, /GET \/readyz HTTP\/1\.0/);
});

test("the probe's shell variable survives compose interpolation", () => {
  // Compose expands a single `$`; the parsed file must still carry `$$status`.
  assert.match(probe[3], /"\$\$status" == \*" 200 "\*/);
});
