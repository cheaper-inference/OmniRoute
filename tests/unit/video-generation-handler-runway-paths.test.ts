import assert from "node:assert/strict";
import test from "node:test";

import { buildRunwayApiUrl, normalizeRunwayBaseUrl } from "../../open-sse/config/runway.ts";

const gateway = "https://gateway.example/team/runway";

test("Runway replaces a configured operation with the requested task path", () => {
  for (const suffix of ["organization", "tasks/old-id", "image_to_video", "text_to_video"]) {
    const configured = ` ${gateway}/v1/${suffix}/ `;
    assert.equal(buildRunwayApiUrl("tasks/new-id", configured), `${gateway}/v1/tasks/new-id`);
  }
});

test("Runway preserves a gateway prefix and adds the API version only once", () => {
  for (const base of [gateway, gateway + "/v1/"]) {
    assert.equal(buildRunwayApiUrl("/image_to_video", base), gateway + "/v1/image_to_video");
  }
  assert.equal(
    normalizeRunwayBaseUrl(gateway + "/tasks/archive/team"),
    gateway + "/tasks/archive/team/v1"
  );
});

test("Runway falls back to the default endpoint for absent or blank base URLs", () => {
  for (const base of [null, undefined, "   "]) {
    assert.equal(
      buildRunwayApiUrl("text_to_video", base),
      "https://api.dev.runwayml.com/v1/text_to_video"
    );
  }
});
