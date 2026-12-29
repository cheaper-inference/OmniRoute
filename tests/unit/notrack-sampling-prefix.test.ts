import assert from "node:assert/strict";
import test from "node:test";

import { buildSamplingPrefix } from "../../open-sse/executors/notrack-web/sampling.ts";

test("stop arrays retain numbers and strings in order and skip other values", () => {
  assert.equal(
    buildSamplingPrefix({ stop: [false, "END", 0, {}, null, ["nested"], "END"] }),
    "(stop: end your response before any of these sequences: END / 0 / END)\n\n"
  );
  assert.equal(buildSamplingPrefix({ stop: [false, null, {}] }), "");
  assert.equal(buildSamplingPrefix({ stop: "END" }), "(stop: end your response before: END)\n\n");
});

test("schema hints precede stop hints and require a nested schema", () => {
  const format = { type: "json_schema", json_schema: { schema: { type: "string" } } };
  const prefix = buildSamplingPrefix({ response_format: format, stop: "END" });
  assert.ok(prefix.endsWith('{"type":"string"} (stop: end your response before: END)\n\n'));
  for (const json_schema of [null, 1, "string", {}]) {
    assert.equal(
      buildSamplingPrefix({ response_format: { type: "json_schema", json_schema } }),
      ""
    );
  }
});
