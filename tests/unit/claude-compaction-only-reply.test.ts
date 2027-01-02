import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// An on-demand compaction (`compaction: {type: "summarize"}`) is answered with a `compaction` block
// alone, no text. The reply shape is the one in Anthropic's docs:
// https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand
const MODEL = "claude-sonnet-4-6";
const SUMMARY = {
  type: "compaction",
  content: "Summary of the conversation: the user is designing a recipe app.",
  signature: "EuYBCkQY",
};
const USAGE = {
  input_tokens: 0,
  output_tokens: 0,
  iterations: [{ type: "compaction", input_tokens: 144, output_tokens: 276 }],
};

const harness = await createChatPipelineHarness("claude-compaction-only-reply");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection, waitFor } =
  harness;

type Block = Record<string, unknown>;
type UpstreamCall = { body: Block; account: string };
let calls: UpstreamCall[] = [];
/** Blocks and stop reason the mocked provider answers a compaction request with. */
let compactionReply: { content: Block[]; stop_reason: string };
let limitedAccount = "";
/** Provider calls that must be in flight before the mock answers any of them. */
let inFlight = 1;

function claudeStream(content: Block[], stopReason: string, usage: Block): Response {
  const events: Block[] = [
    {
      type: "message_start",
      message: {
        id: "msg_1",
        type: "message",
        role: "assistant",
        model: MODEL,
        content: [],
        stop_reason: null,
        usage: { input_tokens: 0, output_tokens: 0 },
      },
    },
  ];
  content.forEach((block, index) => {
    // The docs: one content_block_start with the complete block and no content_block_delta.
    events.push(
      { type: "content_block_start", index, content_block: block },
      { type: "content_block_stop", index }
    );
  });
  events.push(
    { type: "message_delta", delta: { stop_reason: stopReason, stop_sequence: null }, usage },
    { type: "message_stop" }
  );
  const text = events.map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join("");
  return new Response(text, { headers: { "content-type": "text/event-stream" } });
}

async function upstream(_input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  let body: Block = {};
  try {
    body = JSON.parse(String(init?.body ?? "{}"));
  } catch {
    // not a model call
  }
  if (typeof body.model !== "string") return new Response("{}", { status: 404 });
  const account = new Headers(init?.headers).get("x-api-key") ?? "";
  calls.push({ body, account });
  await waitFor(() => calls.length >= inFlight, 2000);
  if (!body.model.startsWith("claude")) return buildOpenAIResponse("other model", body.model);
  if (limitedAccount && account === limitedAccount) {
    const message = "This request would exceed your account's rate limit. Please try again later.";
    return Response.json(
      { type: "error", error: { type: "rate_limit_error", message } },
      { status: 429, headers: { "retry-after": "30" } }
    );
  }
  const reply = body.compaction
    ? { ...compactionReply, usage: USAGE }
    : {
        content: [{ type: "text", text: "An ordinary answer." }],
        stop_reason: "end_turn",
        usage: { input_tokens: 10, output_tokens: 5 },
      };
  if (body.stream) return claudeStream(reply.content, reply.stop_reason, reply.usage);
  return Response.json({ id: "msg_1", type: "message", role: "assistant", model: MODEL, ...reply });
}

function ask(model: string, extra: Block = {}) {
  return handleChat(
    buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01", "anthropic-beta": "compact-2026-09-04" },
      body: {
        model,
        max_tokens: 16000,
        stream: false,
        messages: [{ role: "user", content: "Design a recipe app." }],
        ...extra,
      },
    })
  ) as Promise<Response>;
}
const compact = (model: string, extra: Block = {}) =>
  ask(model, { compaction: { type: "summarize" }, ...extra });

/** The blocks a streaming client receives whole in content_block_start. */
function streamedBlocks(text: string): unknown[] {
  return text
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)))
    .filter((event) => event.type === "content_block_start")
    .map((event) => event.content_block);
}

async function reset() {
  await harness.resetStorage(); // also restores the real fetch
  calls = [];
  globalThis.fetch = upstream as typeof fetch;
  await seedConnection("anthropic", { name: "b", apiKey: "account-b", priority: 2 });
}

test.beforeEach(async () => {
  limitedAccount = "";
  inFlight = 1;
  compactionReply = { content: [SUMMARY], stop_reason: "compaction" };
  await reset();
});
test.after(() => harness.cleanup());

async function seedCombo(): Promise<string> {
  await seedConnection("openai", { apiKey: "other-provider" });
  await combosDb.createCombo({
    name: "compaction-pair",
    strategy: "priority",
    models: [`anthropic/${MODEL}`, "openai/gpt-4o-mini"],
  });
  return "compaction-pair";
}

test("a compaction-only reply reaches a non-streaming client as the provider sent it", async () => {
  const response = await compact(`anthropic/${MODEL}`);
  const body = await response.json();
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.deepEqual(body.content, [SUMMARY]);
  assert.equal(body.stop_reason, "compaction");
  assert.equal(calls.length, 1);

  // The account stays in use: the next turn sends the block back, signature included.
  const next = await ask(`anthropic/${MODEL}`, {
    messages: [
      { role: "assistant", content: [SUMMARY] },
      { role: "user", content: "Name the Recipe fields." },
    ],
  });
  assert.equal(next.status, 200);
  const [turn] = calls[1].body.messages as { content: Block[] }[];
  const { cache_control: _cacheControl, ...block } = turn.content[0];
  assert.deepEqual(block, SUMMARY);
});

test("a compaction-only reply reaches a streaming client whole", async () => {
  const response = await compact(`anthropic/${MODEL}`, { stream: true });
  const text = await response.text();
  assert.equal(response.status, 200);
  assert.deepEqual(streamedBlocks(text), [SUMMARY]);
  assert.doesNotMatch(text, /"type":"error"/);
});

for (const stream of [false, true]) {
  test(`a combo keeps the first model's compaction-only reply (stream: ${stream})`, async () => {
    const response = await compact(await seedCombo(), { stream });
    const text = await response.text();
    assert.equal(response.status, 200, text);
    assert.deepEqual(
      calls.map((call) => call.body.model),
      [MODEL]
    );
    if (stream) {
      assert.deepEqual(streamedBlocks(text), [SUMMARY]);
      return;
    }
    const body = JSON.parse(text);
    assert.deepEqual(body.content, [SUMMARY]);
    assert.equal(body.stop_reason, "compaction");
  });

  test(`a rate-limited account hands the compaction to the next one (stream: ${stream})`, async () => {
    await seedConnection("anthropic", { name: "a", apiKey: "account-a", priority: 1 });
    limitedAccount = "account-a";
    const response = await compact(`anthropic/${MODEL}`, { stream });
    const text = await response.text();
    assert.equal(response.status, 200, text);
    assert.deepEqual(
      calls.map((call) => call.account),
      ["account-a", "account-b"]
    );
    assert.deepEqual(stream ? streamedBlocks(text) : JSON.parse(text).content, [SUMMARY]);
  });
}

test("a compaction block without a summary is still an empty reply", async () => {
  for (const content of [[{ type: "compaction", content: "" }], [{ type: "text", text: "" }]]) {
    await reset();
    compactionReply = { content, stop_reason: "end_turn" };
    const response = await compact(`anthropic/${MODEL}`);
    assert.equal(response.status, 502, JSON.stringify(content));
  }
});

test("a combo moves on when the compaction block has no summary", async () => {
  compactionReply = { content: [{ type: "compaction", content: "" }], stop_reason: "end_turn" };
  for (const stream of [false, true]) {
    await reset();
    const response = await compact(await seedCombo(), { stream });
    assert.match(await response.text(), /other model/);
    assert.equal(calls.at(-1)?.body.model, "gpt-4o-mini");
  }
});

test("a stored answer and a stored summary never stand in for each other", async () => {
  const answer = [{ type: "text", text: "An ordinary answer." }];
  for (const compactFirst of [true, false]) {
    await reset();
    const model = `anthropic/${MODEL}`;
    const steps = [
      { run: () => compact(model, { temperature: 0 }), content: [SUMMARY] },
      { run: () => ask(model, { temperature: 0 }), content: answer },
    ];
    if (!compactFirst) steps.reverse();
    for (const step of steps) {
      assert.deepEqual((await (await step.run()).json()).content, step.content);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }
});

test("a summary and an answer asked at the same time are two provider calls", async () => {
  inFlight = 2;
  const model = `anthropic/${MODEL}`;
  const [summary, answer] = await Promise.all([
    compact(model, { temperature: 0 }),
    ask(model, { temperature: 0 }),
  ]);
  assert.deepEqual((await summary.json()).content, [SUMMARY]);
  assert.deepEqual((await answer.json()).content, [{ type: "text", text: "An ordinary answer." }]);
  assert.equal(calls.length, 2);
});
