import assert from "node:assert/strict";
import test from "node:test";

import {
  getDisabledMediaKinds,
  isMediaServiceEnabled,
  omitMediaServiceSettings,
} from "../../src/shared/constants/serviceKinds.ts";

test("only connection-scoped media kinds can appear in the disabled list", () => {
  const settings = {
    disabledKinds: ["tts", "llm", false, "imageToText", null, "video", "unknown"],
  };
  assert.deepEqual(getDisabledMediaKinds(settings), ["tts", "video"]);
  assert.equal(isMediaServiceEnabled(settings, "video"), false);
  assert.equal(isMediaServiceEnabled(settings, "image"), true);
  assert.equal(isMediaServiceEnabled(settings, undefined), true);
});

test("missing and malformed settings leave media enabled", () => {
  for (const settings of [null, "tts", {}, { disabledKinds: "tts" }]) {
    assert.deepEqual(getDisabledMediaKinds(settings), []);
    assert.equal(isMediaServiceEnabled(settings, "tts"), true);
  }
});

test("a provider form can omit stale media switches without mutating its snapshot", () => {
  const snapshot = { disabledKinds: ["stt"], tag: "studio", options: { quality: "high" } };
  assert.deepEqual(omitMediaServiceSettings(snapshot), {
    tag: "studio",
    options: { quality: "high" },
  });
  assert.deepEqual(snapshot.disabledKinds, ["stt"]);
});
