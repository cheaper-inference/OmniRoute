/**
 * #20533: a 429 whose only retry hint is "Try again in N seconds" (SAP AI Core, OpenAI-style
 * rate limits) got the default backoff, because that phrase was read only for Cline. The same
 * hint inside a 200 text/event-stream error frame was dropped too. The phrase needs a number,
 * so "try again in a moment" still yields nothing.
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  parseDetailedRetryFromErrorText,
  parseRetryFromErrorText,
} from "../../open-sse/services/accountFallback.ts";
import { parseProseRetryDelayMs, parseUpstreamError } from "../../open-sse/utils/error.ts";
import { runNonStreamingProviderLeg } from "../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts";
import { baseInput } from "./_helpers/nonStreamingProviderLegFixtures.ts";

const SAP_BODY = JSON.stringify({ error: { message: "Try again in 42 seconds" } });
const DAY_MS = 24 * 60 * 60 * 1000;

const frame = (error: unknown) => `data: ${JSON.stringify({ error })}\n\ndata: [DONE]\n\n`;

async function runLegWithFrame(error: unknown) {
  return runNonStreamingProviderLeg(
    baseInput({
      executeProviderRequest: async () => ({
        response: new Response(frame(error), { headers: { "content-type": "text/event-stream" } }),
        url: "https://api.example.com/v1/chat/completions",
        headers: {},
        transformedBody: null,
      }),
    })
  );
}

test("the cooldown parser reads 'Try again in N seconds' for any provider", () => {
  assert.equal(parseRetryFromErrorText(SAP_BODY, "openai"), 42_000);
  assert.equal(parseRetryFromErrorText("Try again in 42 seconds", null), 42_000);
  assert.equal(parseDetailedRetryFromErrorText(SAP_BODY, "openai")?.provenance, "body");
});

test("milliseconds, fractional seconds, minutes and minutes with seconds", () => {
  assert.equal(
    parseRetryFromErrorText("Rate limit reached. Please try again in 6ms.", "openai"),
    6
  );
  assert.equal(parseRetryFromErrorText("Please try again in 1.5s.", "openai"), 1_500);
  assert.equal(parseRetryFromErrorText("Try again in 2 minutes.", "openai"), 120_000);
  assert.equal(parseRetryFromErrorText("Please try again in 7m12s.", "openai"), 432_000);
});

test("the wait is capped at 24 hours", () => {
  assert.equal(parseRetryFromErrorText("Try again in 999999 minutes", "openai"), DAY_MS);
});

test("a phrase without a positive number gives no hint", () => {
  assert.equal(parseRetryFromErrorText("Please try again in a moment.", "openai"), null);
  assert.equal(parseRetryFromErrorText("Try again in 0 seconds", "openai"), null);
});

test("parseUpstreamError carries the wait of a 429 that has no Retry-After header", async () => {
  const details = await parseUpstreamError(new Response(SAP_BODY, { status: 429 }), "openai");
  assert.equal(details.statusCode, 429);
  assert.equal(details.retryAfterMs, 42_000);
});

test("a 503 with the same text does not become a rate-limit wait", async () => {
  const details = await parseUpstreamError(new Response(SAP_BODY, { status: 503 }), "openai");
  assert.equal(details.retryAfterMs ?? null, null);
});

test("the combo drain prose reader also reads the phrase", () => {
  assert.equal(parseProseRetryDelayMs("Too many requests. Try again in 42 seconds"), 42_000);
});

test("a 429 SSE error frame carries its wait on the leg error", async () => {
  const result = await runLegWithFrame({
    code: 429,
    message: "Too many requests. Try again in 42 seconds",
  });
  assert.equal(result.kind, "error");
  if (result.kind !== "error") return;
  assert.equal(result.result.status, 429);
  assert.equal((result.result as { retryAfterMs?: number }).retryAfterMs, 42_000);
});

test("a 503 SSE error frame keeps no wait", async () => {
  const result = await runLegWithFrame({ code: 503, message: "Try again in 42 seconds" });
  assert.equal(result.kind, "error");
  if (result.kind !== "error") return;
  assert.equal(result.result.status, 503);
  assert.equal((result.result as { retryAfterMs?: number }).retryAfterMs ?? null, null);
});
