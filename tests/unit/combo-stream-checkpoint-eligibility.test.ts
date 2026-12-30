import assert from "node:assert/strict";
import { test } from "node:test";

import { COMBO_CHECKPOINT_RESUME_FIELD } from "../../open-sse/services/combo/reasoningCheckpoint";
import {
  COMBO_STREAM_CHECKPOINT_FLAG,
  markCheckpointResumeBody,
  resolveStreamCheckpointResume,
} from "../../open-sse/services/combo/streamCheckpointAttempt";
import type { ResolvedComboTarget } from "../../open-sse/services/combo/types";

function target(provider: string): ResolvedComboTarget {
  return {
    kind: "model",
    provider,
    modelStr: provider + "/example",
    stepId: provider,
    executionKey: provider,
    providerId: null,
    connectionId: null,
    weight: 1,
    label: null,
  };
}

const current = target("first");
const follower = target("second");
const body = { stream: true, messages: [{ role: "user", content: "hello" }] };
const deps: Parameters<typeof resolveStreamCheckpointResume>[0] = {
  body,
  combo: {
    name: "sample",
    models: [current.modelStr, follower.modelStr],
    config: {
      resumeStreamFromCheckpoint: true,
      reasoningCheckpointProviders: [" SECOND ", "second"],
    },
  },
  config: {},
  clientRequestedStream: true,
  effectiveSessionId: null,
  sticky: { targets: [current, follower], stuck: false, messageHash: null },
  strategy: "priority",
  sourceFormat: "openai",
};

test("checkpoint eligibility respects session, model and priority constraints", (t) => {
  const prior = process.env[COMBO_STREAM_CHECKPOINT_FLAG];
  process.env[COMBO_STREAM_CHECKPOINT_FLAG] = "true";
  t.after(() => {
    if (prior === undefined) delete process.env[COMBO_STREAM_CHECKPOINT_FLAG];
    else process.env[COMBO_STREAM_CHECKPOINT_FLAG] = prior;
  });
  assert.deepEqual(resolveStreamCheckpointResume(deps, current, false), new Set(["second"]));
  assert.equal(resolveStreamCheckpointResume(deps, current, true), null);
  assert.equal(resolveStreamCheckpointResume(deps, { ...current, modelPinned: true }, false), null);
  for (const patch of [
    { effectiveSessionId: "bound" },
    { sticky: { ...deps.sticky, stuck: true } },
    { sourceFormat: "claude" },
  ]) {
    assert.equal(resolveStreamCheckpointResume({ ...deps, ...patch }, current, false), null);
  }

  const opts = {
    deps,
    index: 0,
    state: { orderedTargets: [current, follower] },
    protectedPriorityTarget: false,
  };
  const marked = markCheckpointResumeBody(opts, body, current);
  assert.deepEqual(marked, { ...body, [COMBO_CHECKPOINT_RESUME_FIELD]: true });
  assert.equal(Object.hasOwn(body, COMBO_CHECKPOINT_RESUME_FIELD), false);
  assert.equal(markCheckpointResumeBody({ ...opts, index: 1 }, body, follower), body);
  assert.equal(
    markCheckpointResumeBody(
      { ...opts, state: { orderedTargets: [current, target("third")] } },
      body,
      current
    ),
    body
  );
});
