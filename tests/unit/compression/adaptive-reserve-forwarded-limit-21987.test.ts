import { test } from "node:test";
import assert from "node:assert/strict";
import { computeTarget } from "../../../open-sse/services/compression/adaptiveCompression/computeTarget.ts";
import {
  forwardedOutputLimit,
  normalizeUpstreamRequestParams,
} from "../../../open-sse/handlers/chatCore/upstreamRequestParams.ts";
import { translateRequest } from "../../../open-sse/translator/index.ts";

// #21987: the adaptive context budget reserves room for the client's output limit. A request
// can carry the limit under more than one name and each target forwards one of them, so the
// reserve must be the value the upstream receives, not the smallest of every name. Each case
// sends the body through the real forwarding (translateRequest, then
// normalizeUpstreamRequestParams) and checks the reserve against the cap that comes out.

type Body = Record<string, unknown>;

const CONTEXT_WINDOW = 200_000;
const CONFIG = { outputReserve: 4096, safetyMargin: 0, pct: 1, absoluteBudget: 0 };
const MODEL = "test-model";
const MESSAGES = [{ role: "user", content: "hi" }];

function forwardedCap(
  body: Body,
  targetFormat: string,
  provider: string,
  modelSupportsMaxTokens: boolean
): unknown {
  const translatedBody = translateRequest(
    "openai",
    targetFormat,
    MODEL,
    structuredClone(body),
    false,
    null,
    provider
  ) as Body;
  normalizeUpstreamRequestParams({
    translatedBody,
    modelSupportsMaxTokens,
    provider,
    model: MODEL,
    targetFormat,
    providerSpecificData: null,
  });
  const generationConfig = translatedBody.generationConfig as Body | undefined;
  return (
    translatedBody.max_output_tokens ??
    translatedBody.max_tokens ??
    translatedBody.max_completion_tokens ??
    generationConfig?.maxOutputTokens ??
    null
  );
}

const TARGETS = [
  { name: "OpenAI, model takes max_tokens", targetFormat: "openai", modelSupportsMaxTokens: true },
  {
    name: "OpenAI, model takes only max_completion_tokens",
    targetFormat: "openai",
    modelSupportsMaxTokens: false,
  },
  { name: "Claude", targetFormat: "claude", modelSupportsMaxTokens: true },
  { name: "Responses", targetFormat: "openai-responses", modelSupportsMaxTokens: true },
  { name: "Gemini", targetFormat: "gemini", modelSupportsMaxTokens: true },
];

const BODIES: Array<{ label: string; body: Body; expected: number[] }> = [
  {
    label: "max_tokens=8000 + max_completion_tokens=1024",
    body: { messages: MESSAGES, max_tokens: 8000, max_completion_tokens: 1024 },
    expected: [8000, 1024, 8000, 1024, 8000],
  },
  {
    label: "max_output_tokens=8000 + max_completion_tokens=1024",
    body: { messages: MESSAGES, max_output_tokens: 8000, max_completion_tokens: 1024 },
    expected: [8000, 1024, 1024, 8000, 1024],
  },
];

for (const { label, body, expected } of BODIES) {
  TARGETS.forEach((target, index) => {
    test(`#21987 ${target.name}, ${label}: the reserve is the forwarded output limit`, () => {
      const provider = "limit-test-provider";
      const forwarded = forwardedCap(
        body,
        target.targetFormat,
        provider,
        target.modelSupportsMaxTokens
      );
      const reserved = forwardedOutputLimit(body, { ...target, provider });
      assert.equal(forwarded, expected[index], "forwarded cap");
      assert.equal(reserved, forwarded, "reserved limit = forwarded cap");
      assert.equal(
        computeTarget("reserve-output", CONTEXT_WINDOW, reserved, CONFIG),
        CONTEXT_WINDOW - expected[index]
      );
    });
  });
}

test("#21987 the provider cap applies to the reserve as it does to the forwarded request (#711)", () => {
  const body = { messages: MESSAGES, max_tokens: 100_000 };
  const target = { targetFormat: "openai", modelSupportsMaxTokens: true, provider: "openai" };
  const forwarded = forwardedCap(body, target.targetFormat, target.provider, true);
  assert.equal(forwarded, 16384);
  assert.equal(forwardedOutputLimit(body, target), forwarded);
});
