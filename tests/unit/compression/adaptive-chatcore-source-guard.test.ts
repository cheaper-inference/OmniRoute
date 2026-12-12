import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { computeTarget } from "../../../open-sse/services/compression/adaptiveCompression/computeTarget.ts";
import { explicitClientOutputLimit } from "../../../open-sse/services/streamLengthContinuation.ts";

const chatCore = readFileSync(
  fileURLToPath(new URL("../../../open-sse/handlers/chatCore.ts", import.meta.url)),
  "utf8"
);

test("chatCore threads modelContextLimit + requestMaxTokens into selectCompressionPlan", () => {
  // the adaptive options object literal must reference both inputs
  assert.match(chatCore, /modelContextLimit:/);
  assert.match(chatCore, /requestMaxTokens:/);
});

test("chatCore reads the client's output limit under every wire name for the adaptive reserve", () => {
  // Reading `max_tokens` alone missed Chat Completions' `max_completion_tokens` (the
  // only name OpenAI's reasoning models accept) and the Responses API's
  // `max_output_tokens`: those requests reserved only the config default and could
  // overflow the window after compression. The shared reader covers all names.
  assert.match(chatCore, /requestMaxTokens\s*=\s*explicitClientOutputLimit\(/);
  assert.doesNotMatch(chatCore, /\?\.max_tokens === "number"/);
});

test("the reserve follows whichever output-limit name the client used", () => {
  const config = { outputReserve: 4096, safetyMargin: 0, pct: 1, absoluteBudget: 0 };
  for (const body of [
    { max_tokens: 8000 },
    { max_completion_tokens: 8000 },
    { max_output_tokens: 8000 },
  ]) {
    assert.equal(
      computeTarget("reserve-output", 200_000, explicitClientOutputLimit(body), config),
      200_000 - 8000,
      JSON.stringify(body)
    );
  }
  // no explicit limit → the configured default reserve, unchanged
  assert.equal(
    computeTarget("reserve-output", 200_000, explicitClientOutputLimit({ messages: [] }), config),
    200_000 - 4096
  );
});

test("chatCore emits the adaptive telemetry block via onAdaptive", () => {
  assert.match(chatCore, /onAdaptive/);
  assert.match(chatCore, /adaptiveTelemetry/);
});
