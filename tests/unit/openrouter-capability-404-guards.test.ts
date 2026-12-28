import assert from "node:assert/strict";
import test from "node:test";

import { getResource404Bypass } from "../../src/sse/services/requestResourceHealth.ts";

test("a missing input file skips cooldown only when the upstream returns 404", (t) => {
  const logger = { info: t.mock.fn() };
  const message = "Input file file-example not found";

  assert.equal(getResource404Bypass(503, message, "conn-example", logger), null);
  assert.equal(logger.info.mock.callCount(), 0);

  assert.deepEqual(getResource404Bypass(404, message, "conn-example", logger), {
    shouldFallback: false,
    cooldownMs: 0,
  });
  assert.equal(logger.info.mock.callCount(), 1);
});

test("model and endpoint 404s stay on the ordinary cooldown path without a resource log", (t) => {
  const logger = { info: t.mock.fn() };
  for (const message of ["Model alpha not found", "Endpoint does not exist"]) {
    assert.equal(getResource404Bypass(404, message, "conn-example", logger), null);
  }
  assert.equal(logger.info.mock.callCount(), 0);
});
