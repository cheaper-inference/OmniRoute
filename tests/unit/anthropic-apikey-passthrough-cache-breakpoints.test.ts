import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";

// A Claude-format client that sends no cache_control markers is re-billed for its whole prefix
// on every turn. `claude` and `anthropic-compatible-*` already get OmniRoute's breakpoints; the
// Anthropic API-key provider (`anthropic`) speaks the same Messages API and must get them too.

type Json = Record<string, unknown>;
let lastBeta = "";
type Block = Json & { cache_control?: Json };
type Turn = { role: string; content: Block[] };

const text = (t: string): Block => ({ type: "text", text: t });
const SYSTEM = [text("You are a careful assistant."), text("Project notes.")];
const turnN = (): Turn[] => [
  { role: "user", content: [text("u1")] },
  { role: "assistant", content: [text("a1")] },
  { role: "user", content: [text("u2")] },
];
const turnN1 = (): Turn[] => [
  ...turnN(),
  { role: "assistant", content: [text("a2")] },
  { role: "user", content: [text("u3")] },
];

const reply = {
  id: "msg_fixture",
  type: "message",
  role: "assistant",
  model: "claude-sonnet-5",
  content: [{ type: "text", text: "ok" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 4, output_tokens: 1 },
};

async function anthropicCall(
  context: TestContext,
  messages: Turn[],
  options: { provider?: string; providerSpecificData?: Json; system?: Block[] } = {}
): Promise<Json> {
  const seen: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    lastBeta = new Headers(init.headers).get("anthropic-beta") ?? "";
    seen.push(JSON.parse(String(init.body)) as Json);
    return Response.json(reply);
  });
  const body = {
    model: "claude-sonnet-5",
    max_tokens: 64,
    stream: false,
    system: structuredClone(options.system ?? SYSTEM),
    messages: structuredClone(messages),
  };
  await handleChatCore({
    body: structuredClone(body),
    credentials: {
      apiKey: "fixture-key",
      providerSpecificData: options.providerSpecificData ?? {},
    },
    modelInfo: {
      provider: options.provider ?? "anthropic",
      model: "claude-sonnet-5",
      extendedContext: false,
    },
    clientRawRequest: {
      endpoint: "/v1/messages",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    userAgent: "marker-less-client/1.0",
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen.length, 1);
  return seen[0];
}

const markedBlocks = (body: Json): Block[] =>
  [
    ...((body.system as Block[]) ?? []),
    ...((body.messages as Turn[]) ?? []).flatMap((m) =>
      Array.isArray(m.content) ? m.content : []
    ),
  ].filter((block) => block.cache_control);

const withoutMarkers = (turns: Turn[]) =>
  JSON.stringify(
    turns.map((t) => ({
      ...t,
      content: t.content.map(({ cache_control: _drop, ...block }) => block),
    }))
  );

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("anthropic: a marker-less body reaches the upstream with the standard breakpoints", async (context) => {
  const out = await anthropicCall(context, turnN1());
  const system = out.system as Block[];
  assert.deepEqual(system[system.length - 1].cache_control, { type: "ephemeral", ttl: "1h" });
  const turns = out.messages as Turn[];
  assert.deepEqual(turns[2].content[0].cache_control, { type: "ephemeral" }); // second-to-last user
  assert.deepEqual(turns[3].content[0].cache_control, { type: "ephemeral" }); // last assistant
  assert.equal(markedBlocks(out).length, 3);
  // The 1h system marker needs the extended-cache-ttl beta on the API-key route.
  assert.match(lastBeta, /extended-cache-ttl-2025-04-11/);
});

test("anthropic: call N and call N+1 keep the same system block and the same turn prefix", async (context) => {
  const first = await anthropicCall(context, turnN());
  const second = await anthropicCall(context, turnN1());
  // The system block, marker included, is byte-identical, so its cache entry is read on call N+1.
  assert.equal(JSON.stringify(second.system), JSON.stringify(first.system));
  assert.ok(markedBlocks(first).length >= 2, "call N carries breakpoints");
  // Ignoring markers, call N+1 is call N plus the appended turns: the cached prefix still matches.
  const prefix = withoutMarkers(first.messages as Turn[]);
  const grown = withoutMarkers(
    (second.messages as Turn[]).slice(0, (first.messages as Turn[]).length)
  );
  assert.equal(grown, prefix);
});

test("anthropic: markers the client sent stay byte-untouched and nothing is added", async (context) => {
  const system = structuredClone(SYSTEM);
  system[1].cache_control = { type: "ephemeral", ttl: "5m" };
  const out = await anthropicCall(context, turnN1(), { system });
  assert.equal(markedBlocks(out).length, 1);
  assert.deepEqual((out.system as Block[])[1].cache_control, { type: "ephemeral", ttl: "5m" });
});

for (const providerSpecificData of [
  { cache: { supportsPromptCaching: false } },
  { cache: { cacheControlPassthrough: "strip" } },
]) {
  test(`anthropic: a connection with ${JSON.stringify(providerSpecificData.cache)} opts out`, async (context) => {
    const out = await anthropicCall(context, turnN1(), { providerSpecificData });
    assert.equal(markedBlocks(out).length, 0);
  });
}

test("claude keeps getting the breakpoints", async (context) => {
  const out = await anthropicCall(context, turnN1(), { provider: "claude" });
  assert.equal(markedBlocks(out).length, 3);
});

test("third-party Claude-shape providers still get none", async (context) => {
  const out = await anthropicCall(context, turnN1(), { provider: "kimi-coding" });
  assert.equal(markedBlocks(out).length, 0);
});
