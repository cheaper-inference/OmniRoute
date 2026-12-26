import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("kea-10839-decision-header-replay");
const { handleChat, buildRequest, resetStorage, seedConnection, buildOpenAIResponse } = harness;

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

function captureUpstream() {
  const bodies: Record<string, unknown>[] = [];
  globalThis.fetch = async (_url, init) => {
    bodies.push(JSON.parse(String((init as RequestInit)?.body ?? "{}")));
    return buildOpenAIResponse("OK", "gpt-4o-mini");
  };
  return bodies;
}

// KEA-10839: the Idempotency-Key replay answer carried X-OmniRoute-Decision without strategy=.
test("KEA-10839: an Idempotency-Key replay keeps strategy= in X-OmniRoute-Decision", async () => {
  await seedConnection("openai", { apiKey: "sk-test" });
  captureUpstream();
  const send = () =>
    handleChat(
      buildRequest({
        headers: { "Idempotency-Key": "kea-10839-replay" },
        body: {
          model: "openai/gpt-4o-mini",
          max_tokens: 10,
          temperature: 0,
          messages: [{ role: "user", content: "Say OK." }],
        },
      })
    );
  const first = await send();
  await first.text();
  assert.match(first.headers.get("X-OmniRoute-Decision") ?? "", /strategy=single/);
  const replay = await send();
  await replay.text();
  assert.equal(
    replay.headers.get("X-OmniRoute-Idempotent"),
    "true",
    "the second answer is the replay"
  );
  assert.match(replay.headers.get("X-OmniRoute-Decision") ?? "", /strategy=/);
  assert.match(
    replay.headers.get("X-OmniRoute-Decision") ?? "",
    /^strategy=single; provider=openai; latency_ms=\d+$/
  );
});

test("KEA-10839: a semantic cache hit reports the current routing strategy", async () => {
  await seedConnection("openai", { apiKey: "sk-test" });
  await harness.combosDb.createCombo({
    name: "kea-10839-cache-combo",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
  });
  const upstream = captureUpstream();
  const send = (model: string) =>
    handleChat(
      buildRequest({
        body: {
          model,
          max_tokens: 10,
          temperature: 0,
          messages: [{ role: "user", content: "Say cached OK." }],
        },
      })
    );

  const first = await send("openai/gpt-4o-mini");
  await first.text();
  assert.equal(first.headers.get("X-OmniRoute-Cache"), "MISS");

  for (const [model, strategy] of [
    ["openai/gpt-4o-mini", "single"],
    ["kea-10839-cache-combo", "priority"],
  ]) {
    const hit = await send(model);
    await hit.text();
    assert.equal(hit.headers.get("X-OmniRoute-Cache"), "HIT");
    assert.match(
      hit.headers.get("X-OmniRoute-Decision") ?? "",
      new RegExp(`^strategy=${strategy}; provider=openai; latency_ms=\\d+$`)
    );
  }
  assert.equal(upstream.length, 1);
});
