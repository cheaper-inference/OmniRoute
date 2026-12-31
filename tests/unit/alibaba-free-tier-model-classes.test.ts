import assert from "node:assert/strict";
import test from "node:test";

import {
  isAlibabaFreeTierAudioComboName,
  isAlibabaFreeTierMultimodalComboName,
  isAlibabaFreeTierTextComboName,
  isAlibabaFreeTierVisionComboName,
  isDashscopeAudioModelId,
  isDashscopeMultimodalModelId,
  isDashscopeTextModelId,
  isDashscopeVisionModelId,
} from "../../open-sse/services/dashscopeTextModels.ts";

test("DashScope classifiers reject missing and blank model IDs", () => {
  for (const classify of [
    isDashscopeTextModelId,
    isDashscopeAudioModelId,
    isDashscopeVisionModelId,
    isDashscopeMultimodalModelId,
  ]) {
    assert.equal(classify(null), false, classify.name);
    assert.equal(classify("  "), false, classify.name);
  }
});

test("DashScope recognizes modality tokens only at model name boundaries", () => {
  assert.equal(isDashscopeTextModelId("  QWEN-omnibus  "), true);
  assert.equal(isDashscopeTextModelId("qwen.embedding_v2"), false);
  assert.equal(isDashscopeMultimodalModelId("qwen-omnibus"), false);
  assert.equal(isDashscopeMultimodalModelId(" Qwen/OMNI.v2 "), true);
  assert.equal(isDashscopeVisionModelId("studio/i2v-fast"), true);
  assert.equal(isDashscopeAudioModelId("studio_speech.v2"), true);
});

test("audio and vision markers take precedence over omni in mixed model IDs", () => {
  assert.equal(isDashscopeAudioModelId("qwen-omni-tts"), true);
  assert.equal(isDashscopeMultimodalModelId("qwen-omni-tts"), false);
  assert.equal(isDashscopeVisionModelId("wan-omni"), true);
  assert.equal(isDashscopeMultimodalModelId("wan-omni"), false);
});

test("Alibaba free tier combo suffixes select a single modality after normalization", () => {
  const matchers = {
    text: isAlibabaFreeTierTextComboName,
    vision: isAlibabaFreeTierVisionComboName,
    audio: isAlibabaFreeTierAudioComboName,
    multimodal: isAlibabaFreeTierMultimodalComboName,
  };
  function matches(name: string | null) {
    return Object.entries(matchers)
      .filter(([, match]) => match(name))
      .map(([key]) => key);
  }
  for (const kind of Object.keys(matchers)) {
    const suffix = kind === "text" ? "free" : "free" + kind;
    assert.deepEqual(matches("alibaba" + suffix), [kind]);
    assert.deepEqual(matches(" Team-Alibaba" + suffix.toUpperCase() + " "), [kind]);
    assert.deepEqual(matches("alibaba" + suffix + "-backup"), []);
  }
  assert.deepEqual(matches(null), []);
  assert.deepEqual(matches("free"), []);
});
