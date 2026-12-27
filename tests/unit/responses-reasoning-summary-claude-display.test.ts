/**
 * Claude streams readable thinking only when the request carries `thinking.display: "summarized"`.
 * A Responses client asks for that with `reasoning.summary`. If the request loses it, every
 * thinking delta is empty, the client sees nothing while the model thinks, and a combo's
 * first-output budget gives up on a working target.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-responses-summary-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { buildClaudeCodeCompatibleRequest } =
  await import("../../open-sse/services/claudeCodeCompatible.ts");
const { stripInternalBodyFields } = await import("../../open-sse/config/cliFingerprints.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const MODEL = "claude-opus-4-8";

function responsesBody(reasoning: Record<string, unknown>) {
  return {
    model: MODEL,
    stream: true,
    input: [{ role: "user", content: [{ type: "input_text", text: "Which is larger?" }] }],
    reasoning,
  };
}

function translate(targetFormat: string, reasoning: Record<string, unknown>) {
  return translateRequest(
    FORMATS.OPENAI_RESPONSES,
    targetFormat,
    MODEL,
    responsesBody(reasoning),
    true
  ) as Record<string, unknown>;
}

const claudeThinking = (reasoning: Record<string, unknown>) =>
  translate(FORMATS.CLAUDE, reasoning).thinking as Record<string, unknown> | undefined;

for (const summary of ["auto", "concise", "detailed"]) {
  test(`reasoning.summary "${summary}" asks Claude for summarized thinking`, () => {
    assert.equal(claudeThinking({ effort: "high", summary })?.display, "summarized");
  });
}

test("a Claude Code compatible upstream gets summarized thinking too", () => {
  const sourceBody = responsesBody({ effort: "high", summary: "auto" });
  const request = buildClaudeCodeCompatibleRequest({
    sourceBody,
    normalizedBody: translate(FORMATS.OPENAI, sourceBody.reasoning),
    model: MODEL,
    stream: true,
    sessionId: "session",
    cwd: "/tmp",
    now: new Date(0),
  });
  assert.equal((request.thinking as Record<string, unknown>).display, "summarized");
});

test("thinking display is left alone when no summary is requested", () => {
  for (const reasoning of [
    { effort: "high" },
    { effort: "high", summary: null },
    { effort: "high", summary: "none" },
  ]) {
    const thinking = claudeThinking(reasoning);
    assert.ok(thinking, JSON.stringify(reasoning));
    assert.equal("display" in thinking, false, JSON.stringify(reasoning));
  }
});

test("a requested summary does not turn thinking on", () => {
  const thinking = claudeThinking({ effort: "none", summary: "auto" });
  assert.equal(thinking?.display, undefined);
});

test("no internal marker reaches a Chat Completions upstream", () => {
  const body = stripInternalBodyFields(
    translate(FORMATS.OPENAI, { effort: "high", summary: "auto" })
  ) as Record<string, unknown>;
  assert.equal(body.reasoning_effort, "high");
  assert.deepEqual(
    Object.keys(body).filter((key) => key.startsWith("_")),
    []
  );
});
