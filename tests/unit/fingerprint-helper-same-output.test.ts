import assert from "node:assert/strict";
import test from "node:test";

import { projectCodexRequestTraceMetadata } from "../../open-sse/config/codexIdentity.ts";
import { sessionAffinityAccountIdentity } from "../../src/lib/db/sessionAffinity/accountIdentity.ts";

// Expected values were computed with the inline sha256 these call sites used before the
// fingerprint helper; stored affinity pins and logged trace tags must stay the same.

test("session-affinity account identity keeps its digest", () => {
  assert.equal(
    sessionAffinityAccountIdentity({ id: "golden-connection" }, "openai"),
    "ec23aa5ddc8ef19b67e9eb3cb77d15db4bbf20c8b9186cb8ea33a76df0e6dca8"
  );
});

test("Codex trace tags keep their 12-character values", () => {
  const trace = projectCodexRequestTraceMetadata(
    {
      model: "chatgpt-web-codex/think",
      input: [],
      client_metadata: {
        thread_source: "user",
        session_id: "golden-session",
        "x-codex-turn-metadata": { thread_id: "golden-thread", turn_id: "golden-turn" },
      },
      tools: [],
    },
    { originator: "codex_cli_rs" }
  );
  assert.ok(trace);
  assert.equal(trace.threadTag, "d5c6491f668d");
  assert.equal(trace.turnTag, "f339a2b79dc0");
  assert.equal(trace.sessionTag, "1e591f4cbe50");
});
