import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { computeTarget } from "../../../open-sse/services/compression/adaptiveCompression/computeTarget.ts";
import { forwardedOutputLimit } from "../../../open-sse/handlers/chatCore/upstreamRequestParams.ts";

const chatCore = readFileSync(
  fileURLToPath(new URL("../../../open-sse/handlers/chatCore.ts", import.meta.url)),
  "utf8"
);

test("chatCore threads modelContextLimit + requestMaxTokens into selectCompressionPlan", () => {
  // the adaptive options object literal must reference both inputs
  assert.match(chatCore, /modelContextLimit:/);
  assert.match(chatCore, /requestMaxTokens:/);
});

test("chatCore reserves the output limit the request is forwarded with", () => {
  // Reading `max_tokens` alone missed `max_completion_tokens` and `max_output_tokens`; the
  // smallest of every name (explicitClientOutputLimit, stream continuation's rule) reserves
  // less than the upstream receives when the names disagree. The behavior is covered in
  // adaptive-reserve-forwarded-limit-21987.test.ts.
  assert.match(chatCore, /requestMaxTokens\s*=\s*forwardedOutputLimit\(/);
  assert.doesNotMatch(chatCore, /\?\.max_tokens === "number"/);
  assert.doesNotMatch(chatCore, /explicitClientOutputLimit/);
});

test("the reserve follows whichever output-limit name the client used", () => {
  const config = { outputReserve: 4096, safetyMargin: 0, pct: 1, absoluteBudget: 0 };
  const target = { targetFormat: "openai", modelSupportsMaxTokens: true, provider: "x" };
  for (const body of [
    { max_tokens: 8000 },
    { max_completion_tokens: 8000 },
    { max_output_tokens: 8000 },
  ]) {
    assert.equal(
      computeTarget("reserve-output", 200_000, forwardedOutputLimit(body, target), config),
      200_000 - 8000,
      JSON.stringify(body)
    );
  }
  // no explicit limit → the configured default reserve, unchanged
  assert.equal(
    computeTarget(
      "reserve-output",
      200_000,
      forwardedOutputLimit({ messages: [] }, target),
      config
    ),
    200_000 - 4096
  );
});

test("chatCore emits the adaptive telemetry block via onAdaptive", () => {
  assert.match(chatCore, /onAdaptive/);
  assert.match(chatCore, /adaptiveTelemetry/);
});
