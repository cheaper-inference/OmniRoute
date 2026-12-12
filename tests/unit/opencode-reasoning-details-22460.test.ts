// #22460: opencode-go's Zen gateway rejects a chat request whose assistant history carries
// `reasoning_details` — including an empty array — with
// "cannot preserve this message field across protocols". `reasoning_content` is accepted and
// must survive. The strip must be copy-on-write: a combo fallback replays the original body
// against another target, so the caller's messages array cannot be mutated.
import test from "node:test";
import assert from "node:assert/strict";

const { OpencodeExecutor } = await import("../../open-sse/executors/opencode.ts");

type ChatBody = {
  model?: string;
  messages: Array<Record<string, unknown>>;
};

function transform(executor: InstanceType<typeof OpencodeExecutor>, body: ChatBody): ChatBody {
  return executor.transformRequest("kimi-k2.6", body, true, { apiKey: "test-key" }) as ChatBody;
}

test("#22460 opencode-go chat drops assistant reasoning_details and keeps reasoning_content", () => {
  const executor = new OpencodeExecutor("opencode-go");
  executor._requestFormat = "openai";
  const original: ChatBody = {
    model: "kimi-k2.6",
    messages: [
      {
        role: "assistant",
        content: "prior answer",
        reasoning_content: "keep this",
        reasoning_details: [{ type: "reasoning.encrypted", id: "rs_1" }],
      },
      { role: "user", content: "next turn" },
    ],
  };

  const out = transform(executor, original);

  assert.equal(
    Object.hasOwn(out.messages[0], "reasoning_details"),
    false,
    "the rejected field must not reach the opencode-go chat surface"
  );
  assert.equal(out.messages[0].reasoning_content, "keep this");
  assert.equal(out.messages[1].reasoning_content, undefined);
  assert.deepEqual(
    original.messages[0].reasoning_details,
    [{ type: "reasoning.encrypted", id: "rs_1" }],
    "the caller's body must stay reusable for another combo target"
  );
});

test("#22460 an empty reasoning_details array is dropped too", () => {
  const executor = new OpencodeExecutor("opencode-go");
  executor._requestFormat = "openai";
  const out = transform(executor, {
    model: "kimi-k2.6",
    messages: [{ role: "assistant", content: "prior", reasoning_details: [] }],
  });

  assert.equal(Object.hasOwn(out.messages[0], "reasoning_details"), false);
});

test("#22460 the responses surface is not rewritten by the chat-only strip", () => {
  const executor = new OpencodeExecutor("opencode-go");
  executor._requestFormat = "openai-responses";
  const details = [{ type: "reasoning.encrypted", id: "rs_1" }];
  const out = transform(executor, {
    model: "kimi-k2.6",
    messages: [{ role: "assistant", content: "prior", reasoning_details: details }],
  });

  assert.deepEqual(out.messages[0].reasoning_details, details);
});
