import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";

import { inAccount } from "../../open-sse/services/agyCliPlatform.ts";
import {
  configModelSelection,
  processKey,
  unadvertisedModel,
} from "../../open-sse/services/agyCliAcp.ts";
import { withTransport } from "./agy-acp-fake.ts";

test("a new home on the same connection cannot reuse the old account worker", () => {
  const base = { connectionId: "c1", conversationId: "v1", agyPath: "/usr/bin/agy" };
  assert.notEqual(
    processKey({ ...base, home: "/profiles/one" }),
    processKey({ ...base, home: "/profiles/two" })
  );
});

test("reconnecting the same conversation starts a worker in the new home", async () => {
  await withTransport("happy", async ({ run, log, fake }) => {
    const turn = () => run({ conversationId: "reconnected" });
    const first = path.join(path.dirname(fake.path), "first");
    await inAccount(first, turn);
    await inAccount(first, turn);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 1);
    await inAccount(path.join(path.dirname(fake.path), "second"), turn);
    assert.equal(log().filter((entry) => entry.event === "argv").length, 2);
  });
});

test("the reported tier comes from this account's session", async () => {
  await withTransport("account-tier", async ({ run }) => {
    const result = await run();
    assert.deepEqual(result.tier, { name: "Paid Pro", id: "pro" });
  });
});

test("a resumed session can report a tier without creating a new session", async () => {
  await withTransport("resume-tier", async ({ run, log }) => {
    const result = await run({ sessionId: "session-1" });
    assert.deepEqual(result.tier, { name: "Ultra", id: "ultra" });
    assert.ok(!log().some((entry) => entry.method === "session/new"));
  });
});

test("a bare model can select a variant at the requested effort without switching families", () => {
  const model = {
    id: "model",
    type: "select",
    options: [{ value: "gemini-4-neon-low" }, { value: "gemini-4-neon-high" }],
  };
  const options = [model];
  const selection = configModelSelection(options, "gemini-4-neon", { effort: "high" });
  assert.equal(selection?.value, "gemini-4-neon-high");
  assert.equal(configModelSelection(options, "gemini-4-neon")?.value, "gemini-4-neon-low");
  assert.equal(
    configModelSelection([{ ...model, currentValue: "gemini-4-neon-high" }], "gemini-4-neon")
      ?.value,
    "gemini-4-neon-high"
  );
  assert.equal(configModelSelection(options, "gemini-4-neon", { effort: "max" }), null);
  assert.deepEqual(unadvertisedModel(options, "gemini-4"), [
    "gemini-4-neon-low",
    "gemini-4-neon-high",
  ]);
  assert.equal(unadvertisedModel(options, "gemini-4-neon"), null);
});

test("a retained model switches CLI variants and refuses an unavailable effort before prompting", async () => {
  await withTransport("effort-variants", async ({ run, log }) => {
    const turn = { model: "gemini-4-neon", conversationId: "variants" };
    await run({ ...turn, effort: "low" });
    await run({ ...turn, effort: "high" });
    await assert.rejects(run({ ...turn, effort: "max" }), { status: 400 });
    const entries = log();
    assert.deepEqual(
      entries.filter((e) => e.event === "config" && e.id === "model").map((e) => e.value),
      ["gemini-4-neon-low", "gemini-4-neon-high"]
    );
    assert.equal(entries.filter((e) => e.method === "session/prompt").length, 2);
    assert.equal(entries.filter((e) => e.event === "set-model").length, 0);
  });
});
