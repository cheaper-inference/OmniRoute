import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "gemini4-continuation-"));
process.env.DATA_DIR = dataDir;
const core = await import("../../src/lib/db/core.ts");
const { resolveResilienceSettings } = await import("../../src/lib/resilience/settings.ts");
const { executeProviderRequest } =
  await import("../../open-sse/handlers/chatCore/executeProviderRequest.ts");
const { GEMINI_MAX_CONTINUATIONS } = await import("../../open-sse/services/geminiContinuation.ts");
const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { normalizeOpenAICompatibleFinishReasonString } =
  await import("../../open-sse/utils/finishReason.ts");
type Deps =
  import("../../open-sse/handlers/chatCore/executeProviderRequest.ts").ExecuteProviderRequestDeps;

const RESEND = "GEMINI_CONTINUATION_RESEND_ENABLED";
const FOLD = "GEMINI_FOLD_USER_AFTER_TOOL_RESULT_ENABLED";
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const GEMINI_4 = ["gemini-4-argon", "gemini-4-carbon", "gemini-4-hydrogen", "gemini-4-neon"];

test.afterEach(() => {
  delete process.env[RESEND];
  delete process.env[FOLD];
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
});

type GenerationConfig = {
  maxOutputTokens?: number;
  thinkingConfig?: { thinkingLevel?: string };
};
const build = (model: string, extra: Record<string, unknown>, messages?: unknown[]) =>
  openaiToGeminiRequest(
    model,
    { messages: messages ?? [{ role: "user", content: "hi" }], ...extra },
    true
  ) as { generationConfig: GenerationConfig; contents: Array<{ role: string; parts: unknown[] }> };

// ── thinkingLevel: Gemini 4 answers 400 THINKING_LEVEL_MINIMAL ───────────────────────────
test("an explicit minimal thinkingLevel becomes low on every Gemini 4 model, other levels stay", () => {
  for (const model of [...GEMINI_4, "vertex/gemini-4-argon"]) {
    for (const extra of [
      { thinkingLevel: "minimal" },
      { thinking_level: "MINIMAL" },
      { generationConfig: { thinkingConfig: { thinkingLevel: "minimal" } } },
    ]) {
      const level = build(model, extra).generationConfig.thinkingConfig?.thinkingLevel;
      assert.equal(level, "low", `${model} ${JSON.stringify(extra)}`);
    }
    assert.equal(
      build(model, { thinkingLevel: "high" }).generationConfig.thinkingConfig?.thinkingLevel,
      "high"
    );
  }
});

test("minimal stays minimal where the model accepts it", () => {
  const level = build("gemini-3.5-flash-lite", { thinkingLevel: "minimal" }).generationConfig
    .thinkingConfig?.thinkingLevel;
  assert.equal(level, "minimal");
});

test("a Gemini CONTINUATION finish that is not resumed reads as length", () => {
  assert.equal(normalizeOpenAICompatibleFinishReasonString("CONTINUATION"), "length");
});

// ── fold: user text after a function response (flag GEMINI_FOLD_USER_AFTER_TOOL_RESULT_ENABLED)
const TOOL_TURN = [
  { role: "user", content: "list the files" },
  {
    role: "assistant",
    content: null,
    tool_calls: [{ id: "call_1", type: "function", function: { name: "ls", arguments: "{}" } }],
  },
  { role: "tool", tool_call_id: "call_1", content: "a.txt b.txt" },
];
const STEER = { role: "user", content: "also skip hidden ones" };
const lastTurn = (model: string, messages: unknown[]) => {
  const contents = build(model, {}, messages).contents;
  return contents[contents.length - 1];
};

test("fold flag OFF: the user text stays a separate part before the function response (today's shape)", () => {
  const turn = lastTurn("gemini-4-neon", [...TOOL_TURN, STEER]);
  assert.deepEqual(turn.parts[0], { text: "also skip hidden ones" });
  assert.equal(turn.parts.length, 2);
  assert.ok("functionResponse" in (turn.parts[1] as object));
});

test("fold flag ON: Gemini 4 gets the user text appended to the tool result", () => {
  process.env[FOLD] = "true";
  const turn = lastTurn("gemini-4-neon", [...TOOL_TURN, STEER]);
  assert.equal(turn.parts.length, 1);
  const response = (turn.parts[0] as { functionResponse: { response: { result: string } } })
    .functionResponse.response;
  assert.equal(response.result, "a.txt b.txt\n\nalso skip hidden ones");
});

test("fold flag ON: models below Gemini 4 and a tool result with no user text after it are unchanged", () => {
  process.env[FOLD] = "true";
  const off = lastTurn("gemini-3.7-flash", [...TOOL_TURN, STEER]);
  assert.equal(off.parts.length, 2, "gemini 3.7 keeps two parts");
  const plain = lastTurn("gemini-4-neon", TOOL_TURN);
  assert.equal(plain.parts.length, 1);
  assert.equal(
    (plain.parts[0] as { functionResponse: { response: { result: string } } }).functionResponse
      .response.result,
    "a.txt b.txt"
  );
});

test("fold flag ON, two calls: call N+1 keeps every earlier content byte-identical", () => {
  process.env[FOLD] = "true";
  const first = build("gemini-4-neon", {}, [...TOOL_TURN, STEER]).contents;
  const second = build("gemini-4-neon", {}, [
    ...TOOL_TURN,
    STEER,
    { role: "assistant", content: "done" },
    { role: "user", content: "thanks" },
  ]).contents;
  assert.equal(JSON.stringify(second.slice(0, first.length)), JSON.stringify(first));
  assert.equal(second.length, first.length + 2);
});

// ── resend: CONTINUATION + continuationToken (flag GEMINI_CONTINUATION_RESEND_ENABLED) ────
const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const geminiChunk = (text: string, extra: Record<string, unknown> = {}, usage?: unknown) =>
  frame({
    candidates: [{ content: { role: "model", parts: [{ text }] }, index: 0, ...extra }],
    ...(usage ? { usageMetadata: usage } : {}),
  });

const SEGMENT_1 =
  geminiChunk("part one ") +
  geminiChunk(
    "ends here. ",
    { finishReason: "CONTINUATION", continuationToken: "tok-1" },
    { promptTokenCount: 10, candidatesTokenCount: 100, totalTokenCount: 110 }
  );
const SEGMENT_2 =
  geminiChunk("part two ", { continuationToken: "tok-mid" }) +
  geminiChunk(
    "done.",
    { finishReason: "STOP" },
    { promptTokenCount: 30, candidatesTokenCount: 40, totalTokenCount: 70 }
  );
const WITHOUT_TOKEN = geminiChunk(
  "cut ",
  { finishReason: "CONTINUATION" },
  { candidatesTokenCount: 5 }
);
// A second segment that also ends with CONTINUATION and a token.
const SEGMENT_2_MORE =
  geminiChunk("part two ", { continuationToken: "tok-mid" }) +
  geminiChunk(
    "cut.",
    { finishReason: "CONTINUATION", continuationToken: "tok-2" },
    { promptTokenCount: 30, candidatesTokenCount: 40, totalTokenCount: 70 }
  );
// Every segment of a long answer: the same counts each time, so the sum is easy to read.
const ENDLESS =
  geminiChunk("x ") +
  geminiChunk(
    "y.",
    { finishReason: "CONTINUATION", continuationToken: "tok-n" },
    { promptTokenCount: 10, candidatesTokenCount: 10, totalTokenCount: 20 }
  );

const sse = (text: string) =>
  new Response(encoder.encode(text), { headers: { "content-type": "text/event-stream" } });

const turn = (text: string, role = "user") => ({ role, parts: [{ text }] });

function dependencies(
  execute: Deps["executor"]["execute"],
  model: string,
  contents: unknown[]
): Deps {
  const controller = new AbortController();
  const credentials = { apiKey: "synthetic-key" };
  const rawBody = { contents };
  return {
    agentGoalPolicy: {
      detected: false,
      readinessMaxTimeoutMs: 600_000,
      streamRecoveryEnabled: false,
    },
    assertManagedLeaseFence: () => {},
    buildUpstreamHeadersForExecute: () => ({}),
    clientRawRequest: { headers: new Headers(), signal: controller.signal },
    clientResponseFormat: "gemini",
    connectionId: null,
    correlationId: null,
    credentials,
    dedupEnabled: false,
    dedupHash: null,
    effectiveModel: model,
    executor: { execute },
    extendedContext: false,
    getExecutionCredentials: () => credentials,
    getExecutorClientHeaders: () => ({}),
    isModelScope: () => false,
    isOpencodeClient: false,
    log: null,
    model,
    onCredentialsRefreshed: null,
    pendingScope: { id: null, model, provider: "gemini", connectionId: null },
    provider: "gemini",
    providerRequestCapture: { capture: () => {}, body: (fallback: unknown) => fallback },
    rawBody,
    recordKeyHealthStatus: () => {},
    requestedModel: model,
    resilienceSettings: resolveResilienceSettings(null),
    settings: null,
    skipUpstreamRetry: false,
    stream: true,
    streamController: { signal: controller.signal },
    targetFormat: "gemini",
    trace: () => {},
    traceId: "gemini4-continuation",
    translatedBody: rawBody,
    trustedEffortContext: {},
    upstreamStream: true,
    userAgent: "offline-test",
  } as unknown as Deps;
}

async function drive(
  flag: string | undefined,
  responses: Array<string | null>,
  model = "gemini-4-argon",
  contents: unknown[] = [turn("hi")]
) {
  if (flag === undefined) delete process.env[RESEND];
  else process.env[RESEND] = flag;
  const bodies: Array<Record<string, unknown>> = [];
  const execute: Deps["executor"]["execute"] = async (input) => {
    bodies.push(structuredClone((input as { body: Record<string, unknown> }).body));
    const next = responses[Math.min(bodies.length - 1, responses.length - 1)];
    return {
      response: next === null ? new Response("{}", { status: 503 }) : sse(next),
      url: "http://x",
      headers: {},
      transformedBody: input.body,
    };
  };
  const result = await executeProviderRequest(dependencies(execute, model, contents), model);
  const client = decoder.decode(await new Response(result.response.body).arrayBuffer());
  return { client, bodies };
}

const textOf = (client: string) =>
  [...client.matchAll(/"text":"([^"]*)"/g)].map((match) => match[1]).join("");

test("resend flag OFF: the frames are byte for byte the upstream's and nothing is resent", async () => {
  const off = await drive(undefined, [SEGMENT_1, SEGMENT_2]);
  assert.equal(off.client, SEGMENT_1);
  assert.equal(off.bodies.length, 1);
  const explicit = await drive("false", [SEGMENT_1, SEGMENT_2]);
  assert.equal(explicit.client, SEGMENT_1);
  assert.equal(explicit.bodies.length, 1);
});

test("resend flag ON: the same body is resent with the token and the segments are one answer", async () => {
  const on = await drive("true", [SEGMENT_1, SEGMENT_2]);
  assert.equal(on.bodies.length, 2);
  const { continuationToken, ...rest } = on.bodies[1];
  assert.equal(continuationToken, "tok-1");
  assert.deepEqual(rest, on.bodies[0], "the resend is the first body plus the token");
  assert.equal(textOf(on.client), "part one ends here. part two done.");
  assert.equal(on.client.match(/"finishReason"/g)?.length, 1);
  assert.match(on.client, /"finishReason":"STOP"/);
  assert.doesNotMatch(on.client, /CONTINUATION/);
  assert.match(on.client, /"promptTokenCount":10/, "the prompt count stays the first segment's");
  assert.match(on.client, /"candidatesTokenCount":140/, "output counts add up");
});

test("resend flag ON: no token, a failed resend and other models leave the stream untouched", async () => {
  const noToken = await drive("true", [WITHOUT_TOKEN]);
  assert.equal(noToken.client, WITHOUT_TOKEN);
  assert.equal(noToken.bodies.length, 1);
  const failed = await drive("true", [SEGMENT_1, null]);
  assert.equal(failed.bodies.length, 2, "the resend was tried");
  assert.equal(failed.client, SEGMENT_1, "the original terminal is delivered unchanged");
  const other = await drive("true", [SEGMENT_1, SEGMENT_2], "gemini-3.7-flash");
  assert.equal(other.client, SEGMENT_1);
  assert.equal(other.bodies.length, 1);
});

test("resend flag ON: a failed second resend still carries the usage of both segments", async () => {
  // First resend works, the second fails: the last segment keeps CONTINUATION and its token.
  const failedSecond = await drive("true", [SEGMENT_1, SEGMENT_2_MORE, null]);
  assert.equal(failedSecond.bodies.length, 3, "the second resend was tried");
  assert.equal(failedSecond.client.match(/"finishReason"/g)?.length, 1);
  assert.match(failedSecond.client, /"finishReason":"CONTINUATION"/);
  assert.match(
    failedSecond.client,
    /"promptTokenCount":10\b/,
    "the prompt count is the first segment's"
  );
  assert.match(
    failedSecond.client,
    /"candidatesTokenCount":140\b/,
    "output counts of both segments add up"
  );
  assert.match(failedSecond.client, /"totalTokenCount":150\b/, "the total adds the later output");
  assert.equal(textOf(failedSecond.client), "part one ends here. part two cut.");
});

test("resend flag ON: at the segment cap the usage of all segments is in the last frame", async () => {
  // Every segment ends with CONTINUATION; after the cap the last one is delivered.
  const capped = await drive("true", [ENDLESS]);
  assert.equal(capped.bodies.length, GEMINI_MAX_CONTINUATIONS + 1, "the cap stops the resends");
  assert.equal(capped.client.match(/"finishReason"/g)?.length, 1);
  assert.match(capped.client, /"finishReason":"CONTINUATION"/);
  assert.match(capped.client, /"promptTokenCount":10\b/);
  const segments = GEMINI_MAX_CONTINUATIONS + 1;
  assert.match(capped.client, new RegExp(`"candidatesTokenCount":${segments * 10}\\b`));
  assert.match(capped.client, new RegExp(`"totalTokenCount":${20 + (segments - 1) * 10}\\b`));
});

test("resend flag ON, two calls: call N+1 (one more turn) resends its own body plus the token", async () => {
  const first = await drive("true", [SEGMENT_1, SEGMENT_2], "gemini-4-argon", [turn("hi")]);
  const second = await drive("true", [SEGMENT_1, SEGMENT_2], "gemini-4-argon", [
    turn("hi"),
    turn("part one ends here. part two done.", "model"),
    turn("and then?"),
  ]);
  assert.equal(first.client, second.client);
  const firstContents = first.bodies[1].contents as unknown[];
  const secondContents = second.bodies[1].contents as unknown[];
  assert.equal(
    JSON.stringify(secondContents.slice(0, firstContents.length)),
    JSON.stringify(firstContents)
  );
  assert.equal(secondContents.length, firstContents.length + 2);
  assert.equal(second.bodies[1].continuationToken, "tok-1");
  const { continuationToken: _t, ...resent } = second.bodies[1];
  assert.deepEqual(resent, second.bodies[0], "the resend repeats the N+1 body unchanged");
});
