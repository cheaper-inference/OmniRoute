import assert from "node:assert/strict";
import test from "node:test";

import { extractTransportCauseCode } from "../../open-sse/utils/proxyFetchRedaction.ts";

test("transport diagnostics use only the immediate cause code", () => {
  const cause = { code: "UND_ERR_CONNECT_TIMEOUT", cause: { code: "DEEPER" } };
  assert.equal(extractTransportCauseCode(new Error("outer", { cause })), cause.code);
  for (const error of [
    null,
    1,
    {},
    { code: "OUTER" },
    { cause: null },
    { cause: "EPIPE" },
    { cause: { cause } },
  ]) {
    assert.equal(extractTransportCauseCode(error), undefined);
  }
});

test("transport codes must be bounded strings from the allowlist", () => {
  for (const code of ["E", "NET:FAIL-2", "A".repeat(64)]) {
    assert.equal(extractTransportCauseCode({ cause: { code } }), code);
  }
  for (const code of [42, ["EPIPE"], "", "A".repeat(65), "E FAIL", "https://proxy.invalid"]) {
    assert.equal(extractTransportCauseCode({ cause: { code } }), undefined);
  }
});
