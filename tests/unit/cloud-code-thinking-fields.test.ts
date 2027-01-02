import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  shouldStripCloudCodeThinking,
  stripCloudCodeThinkingConfig,
} from "../../open-sse/services/cloudCodeThinking.ts";

describe("cloudCodeThinking", () => {
  it("removes reasoning options from both envelopes without mutating the original request", () => {
    const reasoning = {
      reasoning_effort: "high",
      reasoning: { enabled: true },
      thinking: { budget: 128 },
    };
    const body = {
      ...reasoning,
      model: "fixture",
      generationConfig: { temperature: 0, thinkingConfig: { thinkingBudget: 128 } },
      request: {
        ...reasoning,
        generationConfig: { thinking_config: { thinking_budget: 128 }, maxOutputTokens: 512 },
        contents: [{ parts: [{ text: "keep me" }] }],
      },
    };
    const original = structuredClone(body);
    assert.deepEqual(stripCloudCodeThinkingConfig(body), {
      model: "fixture",
      generationConfig: { temperature: 0 },
      request: {
        generationConfig: { maxOutputTokens: 512 },
        contents: [{ parts: [{ text: "keep me" }] }],
      },
    });
    assert.deepEqual(body, original);
  });

  it("preserves unrelated settings and does not synthesize missing envelopes", () => {
    for (const body of [
      {},
      { generationConfig: { topP: 0.9 }, request: { contents: [] } },
      { generationConfig: null, request: [{ thinking: "untouched" }] },
      { request: { generationConfig: [] } },
    ]) {
      assert.deepEqual(stripCloudCodeThinkingConfig({ ...body, thinking: true }), body);
    }
  });

  it("normalizes repeated model prefixes and leaves incomplete or unknown targets alone", () => {
    assert.equal(
      shouldStripCloudCodeThinking("antigravity", " Models/ANTIGRAVITY/gpt-4o-mini "),
      true
    );
    assert.equal(
      shouldStripCloudCodeThinking("antigravity", "models/antigravity/GPT-OSS-20B"),
      true
    );
    assert.equal(shouldStripCloudCodeThinking("", "claude-3-7-sonnet"), false);
    assert.equal(shouldStripCloudCodeThinking("antigravity", ""), false);
    assert.equal(shouldStripCloudCodeThinking("antigravity", "unlisted-fixture-model"), false);
  });
});
