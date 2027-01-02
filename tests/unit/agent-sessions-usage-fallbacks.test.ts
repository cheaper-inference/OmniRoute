import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("agent-session-usage-");
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { buildAgentSessionUsage, recordAgentSession } =
  await import("../../src/lib/usage/usageHistory/agentSessionUsage.ts");

test.after(cleanup);

const timestamp = "2026-03-01T10:00:00.000Z";
const agentContext = {
  client: "editor",
  clientSessionId: "example",
  projectName: null,
  projectRepo: null,
  projectPath: null,
  projectSource: null,
  gitBranch: null,
};

test("a session without provider or model metadata retains the reported token counters", async () => {
  const usage = await buildAgentSessionUsage(
    {
      agentContext,
      tokens: { prompt_tokens: 11, completion_tokens: 4 },
      success: false,
    },
    timestamp,
    "default"
  );
  assert.ok(usage);
  assert.equal(usage.tokens.input, 11);
  assert.equal(usage.tokens.output, 4);
  assert.equal(usage.timestamp, timestamp);
  assert.equal(usage.success, false);
  assert.equal(usage.provider, null);
  assert.equal(usage.model, null);
  assert.equal(usage.connectionId, null);
  assert.equal(usage.apiKeyId, null);
  assert.equal(usage.apiKeyName, null);
});

test("session write failures are optional unless the caller can retry the transaction", async (t) => {
  const usage = await buildAgentSessionUsage({ agentContext }, timestamp, "default");
  assert.ok(usage);
  const db = getDbInstance();
  const failure = new Error("session store busy");
  t.mock.method(db, "prepare", () => {
    throw failure;
  });
  const warnings = t.mock.method(console, "warn", () => {});

  assert.equal(recordAgentSession(db, usage), null);
  assert.equal(warnings.mock.callCount(), 1);
  assert.equal(warnings.mock.calls[0].arguments[1], failure);
  assert.throws(
    () => recordAgentSession(db, usage, (error) => error === failure),
    (error) => error === failure
  );
  assert.equal(warnings.mock.callCount(), 1);
});
