import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  MODEL_PROBE_TTL_MS,
  needsModelCapabilityProbe,
  shouldPauseCapabilityProbes,
  type ModelProbeEvidence,
} from "../../src/shared/contracts/modelCapabilityProbes.ts";

describe("model probe cache", () => {
  const now = 2 * MODEL_PROBE_TTL_MS;
  const answered: ModelProbeEvidence = { verdict: "answered", probedAt: now };
  const complete = { chat: answered, tools: answered, vision: answered };

  it("rechecks a single expired capability at the exact TTL boundary", () => {
    const cached = { ...complete, tools: { ...answered, probedAt: now - MODEL_PROBE_TTL_MS } };
    assert.equal(needsModelCapabilityProbe(cached, false, now - 1), false);
    assert.equal(needsModelCapabilityProbe(cached, false, now), true);
  });

  it("requires audio evidence only when audio probing is requested", () => {
    assert.equal(needsModelCapabilityProbe(complete, false, now), false);
    assert.equal(needsModelCapabilityProbe(complete, true, now), true);
    assert.equal(
      needsModelCapabilityProbe({ ...complete, audioInput: answered }, true, now),
      false
    );
  });

  it("does not probe missing capabilities until a settled chat failure expires", () => {
    for (const verdict of ["error", "not_found"] as const) {
      const cached = { chat: { verdict, probedAt: now } };
      assert.equal(needsModelCapabilityProbe(cached, true, now), false);
      assert.equal(needsModelCapabilityProbe(cached, true, now + MODEL_PROBE_TTL_MS), true);
    }
  });

  it("retries missing and transient chat results without pausing the batch", () => {
    assert.equal(needsModelCapabilityProbe(undefined, false, now), true);
    assert.equal(needsModelCapabilityProbe({}, false, now), true);
    assert.equal(shouldPauseCapabilityProbes({}), false);
    for (const verdict of ["timeout", "unavailable"] as const) {
      const cached = { ...complete, chat: { verdict, probedAt: now } };
      assert.equal(needsModelCapabilityProbe(cached, false, now), true);
      assert.equal(shouldPauseCapabilityProbes(cached), false);
    }
  });

  it("pauses on an auth or rate limit result even after earlier capabilities answered", () => {
    for (const verdict of ["auth", "rate_limited"] as const) {
      const cached = { ...complete, vision: { verdict, probedAt: now } };
      assert.equal(shouldPauseCapabilityProbes(cached), true);
      assert.equal(needsModelCapabilityProbe(cached, false, now), true);
    }
  });
});
