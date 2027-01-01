import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const data = fs.mkdtempSync(path.join(os.tmpdir(), "grev-packed-"));
process.env.DATA_DIR = data;
const { appendPreservingCcrEngine: engine, archivePermission } =
  await import("../../open-sse/services/compression/engines/appendPreservingCcr/index.ts");
const { PACK_HEADER, packedEntries } =
  await import("../../open-sse/services/compression/engines/appendPreservingCcr/packedIndex.ts");
const { attachRetrieval, runRetrieval, checkRetrievalWire } =
  await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
const core = await import("../../src/lib/db/core.ts");
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(data, { recursive: true, force: true, maxRetries: 4 });
});

test("pack batches 12 and 24 once, keep the prefix stable, and retrieve two original leaves", async () => {
  const owner = "pack-test";
  const messages = [{ role: "user", content: "Chapter 1 " + "words ".repeat(360) + "fact-1" }];
  const options = {
    principalId: owner,
    modelContextLimit: 10000,
    stepConfig: {
      archivePermission,
      rolloverScope: owner,
      triggerPercent: 1,
      preserveRecentPercent: 1,
      minRetainedMessages: 1,
    },
  };
  const estimate = (x: unknown) => Math.ceil(JSON.stringify(x).length / 4);
  const render = () => engine.apply({ messages }, options).body as { messages: typeof messages };
  messages.push(
    { role: "assistant", content: "answer" },
    { role: "user", content: "Chapter 2 " + "words ".repeat(360) + "fact-2" }
  );
  let first = "",
    initialHashes: string[] = [];
  for (let i = 1; i <= 37; i++) {
    messages.push(
      { role: "assistant", content: "answer" },
      {
        role: "user",
        content: "Chapter " + (i + 2) + " " + "words ".repeat(360) + "fact-" + (i + 2),
      }
    );
    const out = render();
    assert.deepEqual(render(), out);
    assert.equal(out.messages.at(-1)?.content, messages.at(-1)?.content);
    const index = out.messages.find((m) => m.content.startsWith(PACK_HEADER))?.content ?? "";
    const auth = attachRetrieval({ messages }, out, owner, 60000, estimate)!;
    checkRetrievalWire(auth.body, auth.state);
    const hashes = [...auth.state.allowed];
    assert.equal(hashes.length, i);
    assert.deepEqual(hashes.slice(0, -1), initialHashes);
    initialHashes = hashes;
    if (i === 12) {
      first = index;
      assert.equal(packedEntries(first).length, 12);
    }
    if (i > 12) assert.equal(index, first);
    if (i >= 24) {
      const sealed = out.messages.filter((m) => m.content.startsWith(PACK_HEADER));
      assert.equal(sealed.length, Math.floor(i / 12));
      for (const m of sealed) assert.equal(packedEntries(m.content).length, 12);
    }
    if (i === 24) {
      const packs = out.messages.filter((m) => m.content.startsWith(PACK_HEADER));
      assert.equal(packs.length, 2);
      assert.equal(out.messages.filter((m) => m.content.startsWith(PACK_HEADER)).length, 2);
      const entries = packs.flatMap((m) => packedEntries(m.content));
      assert.deepEqual(
        entries.map((x) => x.hash),
        hashes
      );
      let rounds = 0;
      await runRetrieval(auth.body, auth.state, async (body) => {
        rounds++;
        if (rounds === 2) {
          const results = (body.messages as typeof messages).filter((x) => x.role === "tool");
          assert.equal(results.length, 2);
          assert.equal(results[0].content, messages[0].content + "\n\nanswer");
          assert.equal(results[1].content, messages[42].content + "\n\nanswer");
        }
        const message =
          rounds === 1
            ? {
                role: "assistant",
                tool_calls: [0, 21].map((n) => ({
                  id: "read" + n,
                  type: "function",
                  function: {
                    name: "context_archive_retrieve",
                    arguments: JSON.stringify({ hash: hashes[n] }),
                  },
                })),
              }
            : { role: "assistant", content: "done" };
        return { response: Response.json({ choices: [{ message }] }) } as Awaited<
          ReturnType<Parameters<typeof runRetrieval>[2]>
        >;
      });
      assert.equal(auth.state.delivered, 2);
      assert.equal(attachRetrieval(out, out, owner, 60000, estimate), null);
    }
  }
});

test("reserve only a share of previous active history, keep the crossing exchange and never split a turn", () => {
  const msgs = [{ role: "system", content: "Keep the original instructions." }];
  const add = (n: number) => {
    for (let i = 0; i < n; i++)
      msgs.push(
        { role: "user", content: msgs.length + " " + "x".repeat(760) },
        { role: "assistant", content: "ok" }
      );
  };
  const options = {
    principalId: "tail",
    modelContextLimit: 10000,
    stepConfig: {
      archivePermission,
      rolloverScope: "tail",
      triggerPercent: 90,
      preserveRecentPercent: 10,
      minRetainedMessages: 1,
      measureWindow: (b: { messages: typeof msgs }) =>
        b.messages.some((m) => m.role === "user") ? 9500 : 7500,
    },
  };
  add(25);
  msgs.push({ role: "user", content: "fresh" });
  const render = () => engine.apply({ messages: msgs }, options).body.messages as typeof msgs;
  const first = render().filter((m) => m.role === "user");
  msgs.push({ role: "assistant", content: "new answer" });
  add(5);
  msgs.push({ role: "user", content: "latest" });
  const second = render().filter((m) => m.role === "user");
  assert.ok(second.length < first.length);
  assert.ok(second.length >= 2);
  assert.equal(second.at(-1)?.content, "latest");
});
test("automatic lookups use only authorized visible blocks, leave the prefix intact and meter actual results", async () => {
  const owner = "project";
  const messages = [
    { role: "user", content: "Record this decision. " + "notes ".repeat(140) },
    { role: "assistant", content: "Birch retention is 21 days." },
    { role: "user", content: "A later unrelated turn." },
    { role: "assistant", content: "Noted." },
    { role: "user", content: "What is Birch retention?" },
  ];
  const options = {
    principalId: owner,
    modelContextLimit: 1000,
    stepConfig: {
      archivePermission,
      rolloverScope: owner,
      triggerPercent: 1,
      preserveRecentPercent: 1,
      minRetainedMessages: 1,
    },
  };
  const out = engine.apply({ messages }, options).body;
  const estimate = (x: unknown) => Math.ceil(JSON.stringify(x).length / 4);
  const original = JSON.stringify(out);
  for (const [who, budget, query, expected] of [
    [owner, 8000, "What is Birch retention?", 1],
    ["another", 8000, "What is Birch retention?", 0],
    [owner, 8000, "What is 17 plus 25?", 0],
    [owner, 100, "What is Birch retention?", 0],
  ] as const) {
    const body = structuredClone(out);
    (body.messages as typeof messages).at(-1)!.content = query;
    const auth = attachRetrieval({ messages }, body, who, budget, estimate)!;
    await runRetrieval(auth.body, auth.state, async (wire) => {
      checkRetrievalWire(wire, auth.state);
      const items = wire.messages as typeof messages;
      const results = items.filter((x) => x.role === "tool");
      assert.equal(results.length, expected);
      if (expected) {
        assert.match(items.at(-2)!.content, /^Context rollover/);
        assert.match(results[0].content, /Birch retention is 21 days/);
      }
      return {
        response: Response.json({
          choices: [{ message: { role: "assistant", content: "done" } }],
          usage: { prompt_tokens: 1234 },
        }),
      } as Awaited<ReturnType<Parameters<typeof runRetrieval>[2]>>;
    });
    assert.equal(auth.state.delivered, expected);
    if (expected) assert.equal(auth.state.initialUsage?.prompt_tokens, 1234);
  }
  assert.equal(JSON.stringify(out), original);
});

test("25K active at a 100K limit keeps 10% of prior turns independent of new input and fixed overhead", () => {
  const history = Array.from({ length: 25 }, (_, i) => [
    { role: "user", content: i + " " + "x".repeat(3900) },
    { role: "assistant", content: "OK" },
  ]).flat();
  for (const size of [10, 40000]) {
    const messages = [
      { role: "system", content: "s".repeat(40000) },
      ...history,
      { role: "user", content: "q".repeat(size) },
    ];
    const result = engine.apply(
      { messages },
      {
        principalId: "window-test",
        modelContextLimit: 100000,
        stepConfig: {
          archivePermission,
          triggerPercent: 90,
          preserveRecentPercent: 10,
          minRetainedMessages: 2,
          measureWindow: () => 91000,
        },
      }
    );
    const wire = result.body.messages as typeof messages;
    assert.deepEqual(
      wire.filter((m) => m.role === "user"),
      messages.filter((m) => m.role === "user").slice(-4)
    );
    assert.deepEqual(wire.slice(-7), messages.slice(-7));
  }
});
