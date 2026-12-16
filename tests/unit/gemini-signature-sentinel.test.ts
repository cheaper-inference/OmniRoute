/**
 * Gemini API: the first functionCall of every model turn in the history needs a thoughtSignature,
 * or the request can answer 400 "missing thought_signature". Gemini CLI, opencode and the Vercel
 * AI SDK fill the gap with Google's documented `skip_thought_signature_validator` sentinel when
 * they have no real signature. OmniRoute does that on the Antigravity path only; on the direct
 * Gemini path it drops the signature-less call and sends its result as context text.
 *
 * GEMINI_SIGNATURE_SENTINEL_ENABLED (opt-in, default off) sends the native call with the sentinel
 * on the direct Gemini path. A real signature always wins; flag off is the old behaviour.
 */
import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";

import { translateRequest } from "../../open-sse/translator/index.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";
import {
  buildGeminiThoughtSignatureKey,
  clearGeminiThoughtSignatures,
  storeGeminiThoughtSignature,
} from "../../open-sse/services/geminiThoughtSignatureStore.ts";

const FLAG = "GEMINI_SIGNATURE_SENTINEL_ENABLED";
const BYPASS_ENV = "ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const SENTINEL = "skip_thought_signature_validator";
const globals = globalThis as unknown as Record<symbol, unknown>;
let savedEnv: Record<string, string | undefined> = {};
let savedResolver: unknown;

test.beforeEach(() => {
  savedEnv = { [FLAG]: process.env[FLAG], [BYPASS_ENV]: process.env[BYPASS_ENV] };
  savedResolver = globals[RESOLVER_KEY];
  delete globals[RESOLVER_KEY]; // the flag comes from the environment only
  delete process.env[FLAG];
  delete process.env[BYPASS_ENV];
  clearGeminiThoughtSignatures();
});
test.afterEach(() => {
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  if (savedResolver === undefined) delete globals[RESOLVER_KEY];
  else globals[RESOLVER_KEY] = savedResolver;
  clearGeminiThoughtSignatures();
});

type Part = {
  text?: string;
  thoughtSignature?: string;
  functionCall?: { id?: string; name?: string };
  functionResponse?: { id?: string; name?: string };
};
type Content = { role: string; parts: Part[] };

const call = (id: string, name = "bash") => ({
  id,
  type: "function",
  function: { name, arguments: '{"cmd":"ls"}' },
});
const history = (calls: ReturnType<typeof call>[]) => [
  { role: "user", content: "go" },
  { role: "assistant", content: null, tool_calls: calls },
  ...calls.map((c) => ({ role: "tool", tool_call_id: c.id, content: `out-${c.id}` })),
  { role: "user", content: "next" },
];

function translate(
  calls: ReturnType<typeof call>[],
  provider = "gemini",
  model = "gemini-3.1-pro"
) {
  const out = translateRequest(
    FORMATS.OPENAI,
    FORMATS.GEMINI,
    model,
    { model, messages: history(calls) },
    false,
    { _signatureNamespace: "ns-sentinel" },
    provider
  ) as { contents: Content[] };
  return out.contents;
}

const parts = (contents: Content[]) => contents.flatMap((c) => c.parts);
const calls = (contents: Content[]) => parts(contents).filter((p) => p.functionCall);

test("flag off: a signature-less call stays context text (today's direct-path behaviour)", () => {
  const contents = translate([call("call_a")]);
  assert.equal(calls(contents).length, 0);
  assert.ok(JSON.stringify(contents).includes("previous_tool_result_context"));
  assert.equal(JSON.stringify(contents).includes(SENTINEL), false);
});

test("flag on: the first functionCall of the turn carries the sentinel and its result is native", () => {
  process.env[FLAG] = "true";
  const contents = translate([call("call_a")]);
  const [fc] = calls(contents);
  assert.equal(fc.thoughtSignature, SENTINEL);
  assert.equal(fc.functionCall?.name, "bash");
  assert.equal(parts(contents).filter((p) => p.functionResponse).length, 1);
  assert.equal(JSON.stringify(contents).includes("previous_tool_result_context"), false);
});

test("flag on: a real stored signature is kept, never replaced by the sentinel", () => {
  process.env[FLAG] = "true";
  storeGeminiThoughtSignature(
    buildGeminiThoughtSignatureKey("ns-sentinel", "call_a"),
    "SIG_REAL_A"
  );
  const [fc] = calls(translate([call("call_a")]));
  assert.equal(fc.thoughtSignature, "SIG_REAL_A");
});

test("flag on: an unsigned sibling after a signed call stays native without the sentinel", () => {
  process.env[FLAG] = "true";
  storeGeminiThoughtSignature(
    buildGeminiThoughtSignatureKey("ns-sentinel", "call_a"),
    "SIG_REAL_A"
  );
  const found = calls(translate([call("call_a"), call("call_b", "cat")]));
  assert.equal(found.length, 2);
  assert.equal(found[0].thoughtSignature, "SIG_REAL_A");
  assert.equal(found[1].thoughtSignature, undefined);
});

test("flag on: with two signature-less calls the first one carries the sentinel", () => {
  process.env[FLAG] = "true";
  const found = calls(translate([call("call_a"), call("call_b", "cat")]));
  assert.equal(found.length, 2);
  assert.equal(found[0].thoughtSignature, SENTINEL);
});

test("flag on: Vertex keeps today's behaviour (no id, no sentinel)", () => {
  process.env[FLAG] = "true";
  const contents = translate([call("call_a")], "vertex");
  assert.equal(calls(contents).length, 0);
  assert.equal(JSON.stringify(contents).includes(SENTINEL), false);
});

test("flag on with the sentinel switched off by ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS=0: old behaviour", () => {
  process.env[FLAG] = "true";
  process.env[BYPASS_ENV] = "0";
  const contents = translate([call("call_a")]);
  assert.equal(calls(contents).length, 0);
  assert.ok(JSON.stringify(contents).includes("previous_tool_result_context"));
});

test("flag on: a Gemini 2.0 model keeps today's behaviour (it returns no signatures)", () => {
  process.env[FLAG] = "true";
  const contents = translate([call("call_a")], "gemini", "gemini-2.0-flash");
  assert.equal(calls(contents).length, 0);
  assert.equal(JSON.stringify(contents).includes(SENTINEL), false);
});

test("the flag is defined, boolean and off by default", () => {
  const definition = FEATURE_FLAG_DEFINITIONS.find((flag) => flag.key === FLAG);
  assert.ok(definition, "flag file registered");
  assert.equal(definition.type, "boolean");
  assert.equal(definition.defaultValue, "false");
});
