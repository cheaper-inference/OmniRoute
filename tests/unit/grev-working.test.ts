import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "grev-focus-"));
process.env.DATA_DIR = dir;
const { workingContext } = await import("../../open-sse/handlers/chatCore/workingContext.ts");
const { attachRetrieval, runRetrieval } =
  await import("../../open-sse/handlers/chatCore/gatewayRetrieval.ts");
const { grevPrefix } = await import("../../open-sse/handlers/chatCore/grevPrefix.ts");
const core = await import("../../src/lib/db/core.ts");
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 4 });
});
const opt = {
  principal: "test",
  session: "focus",
  provider: "llama-cpp",
  model: "local",
  limit: 16384,
};
const user = (content: string) => ({ role: "user", content });
const first = user("Only use blue. Make three labels.");
const tag = {
  role: "assistant",
  content: "[CCR retrieve hash=0123456789abcdef01234567 chars=900] test",
};
const raw = [first, user("second"), user("third")];
const turn = (args: string, text: string) => JSON.stringify({ action: args, text });
test("preserves the user's wording, locks one goal, publishes progress only at cuts and honors cancellation", () => {
  const a = workingContext({ messages: [first] }, opt)!;
  assert.match(a.act(turn("commit", "Print labels")), /locked/);
  const b = workingContext({ messages: raw }, opt)!;
  const wire = { messages: [tag, ...raw.slice(1)] };
  const current = b.project(wire, true);
  assert.match(JSON.stringify(current), /Only use blue/);
  assert.equal(current.messages.at(-1).content, "third");
  assert.match(b.act(turn("commit", "Replace goal")), /locked/);
  const c = workingContext({ messages: raw }, opt)!;
  assert.match(c.act(turn("progress", "First label ready")), /saved/);
  const d = workingContext({ messages: [...raw, user("fourth")] }, opt)!;
  const revised = d.project({ messages: [...wire.messages, user("fourth")] }, true);
  assert.deepEqual(revised.messages.slice(0, -1), current.messages);
  const next = d.project({ messages: [tag, tag, user("fourth")] }, true);
  assert.match(JSON.stringify(next), /First label ready/);
  assert.ok(d.stats.tokens <= 204);
  assert.ok(!workingContext({ messages: raw }, { ...opt, principal: "other" })!.stats.active);
  assert.equal(workingContext({ messages: [...raw, user("/cancel")] }, opt)!.stats.active, false);
});
test("limits goals independently and never strips a client message resembling injected memory", () => {
  const slot = { role: "system", content: "z".repeat(600) };
  const body = { messages: [{ ...slot }, slot, first] };
  const w = workingContext(body, { ...opt, session: "limit", memorySlot: slot })!;
  assert.equal(w.clean.messages[0], body.messages[0]);
  assert.ok(!w.clean.messages.includes(slot));
  assert.ok(w.project(w.clean, true).messages.includes(slot));
  assert.equal(w.stats.tokens, 0);
  assert.equal(w.stats.memoryTokens, 608);
  assert.equal(w.stats.limited, false);
  assert.match(w.act(turn("commit", "q".repeat(600))), /exceeds/);
});
test("injected memory survives unrelated additions, refreshes on edit and disappears immediately after deletion", async () => {
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  const add = (id: string) =>
    db
      .prepare(
        "INSERT INTO memories (id,api_key_id,session_id,type,key,content,metadata,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)"
      )
      .run(id, "owner", "chat", "factual", id, "old", "{}", now, now);
  add("original");
  const { DEFAULT_MEMORY_SETTINGS } = await import("../../src/lib/memory/settings.ts");
  const settings = {
    ...DEFAULT_MEMORY_SETTINGS,
    enabled: true,
    skillsEnabled: false,
    maxTokens: 500,
  };
  let runs = 0;
  const inject: Parameters<typeof grevPrefix>[0] = async ({ body }) => {
    runs++;
    const row = db.prepare("SELECT content,updated_at FROM memories WHERE id='original'").get() as
      { content: string; updated_at: string } | undefined;
    const slot = row ? { role: "system", content: row.content } : undefined;
    return {
      body: {
        ...body,
        messages: slot ? [slot, ...Array.from(body.messages as unknown[])] : body.messages,
      },
      memorySettings: settings,
      memorySlot: slot,
      memoryRefs: row
        ? [{ id: "original", owner: "owner", updated: Date.parse(row.updated_at) }]
        : [],
      builtinToolNames: [],
      injectedCustomSkillNames: [],
    };
  };
  const send = () =>
    grevPrefix(
      inject,
      { ...opt, session: "mem", enabled: true },
      {
        provider: "llama-cpp",
        body: { messages: raw },
        memoryOwnerId: "owner",
        sourceFormat: "openai",
        targetFormat: "openai",
        effectiveModel: "local",
        backgroundReason: null,
        log: null,
      },
      async () => ({ settings, revision: "a" })
    );
  const before = await send();
  add("other");
  assert.deepEqual((await send()).body, before.body);
  assert.equal(runs, 1);
  db.prepare("UPDATE memories SET content='new',updated_at=? WHERE id='original'").run(
    new Date(Date.now() + 1000).toISOString()
  );
  const edited = await send();
  assert.equal(runs, 2);
  assert.equal(edited.refreshed, true);
  assert.deepEqual(edited.memorySlot, { role: "system", content: "new" });
  const project = (r: typeof before) =>
    workingContext(r.body, { ...opt, memorySlot: r.memorySlot, session: "memory" })!;
  assert.deepEqual(project(edited).clean, project(before).clean);
  db.prepare("DELETE FROM memories WHERE id='original'").run();
  const after = await send();
  assert.equal(runs, 3);
  assert.equal(after.memorySlot, undefined);
  assert.equal(edited.missing, 0);
  assert.equal(after.missing, 1);
  assert.deepEqual(project(after).clean, project(before).clean);
});
for (const stream of [false, true])
  test("objective calls are private and independent of CCR counts, stream=" + stream, async () => {
    const w = workingContext({ messages: [first] }, { ...opt, session: "gateway" + stream })!;
    const a = attachRetrieval(w.clean, w.clean, "test", 16000, () => 50, w)!;
    let sends = 0;
    const reply = await runRetrieval(a.body, a.state, async (body) => {
      const m =
        sends++ === 0
          ? {
              role: "assistant",
              tool_calls: [
                {
                  id: "goal",
                  index: 0,
                  type: "function",
                  function: { name: "context_objective", arguments: turn("commit", "Labels") },
                },
              ],
            }
          : { role: "assistant", content: "done" };
      if (sends === 2) assert.match((body.messages as typeof raw).at(-1)!.content, /locked/);
      return {
        response: stream
          ? new Response(
              "data: " + JSON.stringify({ choices: [{ delta: m }] }) + "\n\ndata: [DONE]\n\n",
              { headers: { "Content-Type": "text/event-stream" } }
            )
          : Response.json({ choices: [{ message: m }] }),
      };
    });
    const text = await reply.response.text();
    assert.match(text, /done/);
    assert.doesNotMatch(text, /context_objective/);
    assert.equal(a.state.attempts, 0);
    assert.equal(w.stats.active, true);
    const later = workingContext({ messages: raw }, { ...opt, session: "gateway" + stream })!;
    assert.match(later.act(turn("complete", "")), /closed/);
    assert.equal(later.stats.active, false);
  });

test("initial registration preserves the client tools if the template rejects a named choice", async () => {
  const client = { type: "function", function: { name: "next_packet" } };
  const body = {
    messages: [
      user(
        "Audit the whole catalog. Review each of the next several batches and summarize all findings at the end."
      ),
    ],
    tools: [client],
  };
  const w = workingContext(body, { ...opt, session: "fallback" })!;
  assert.ok(w.decide);
  const a = attachRetrieval(w.clean, w.clean, "test", 16000, () => 50, w)!;
  let sends = 0;
  const reply = await runRetrieval(a.body, a.state, async (wire) => {
    assert.equal((wire.tools as unknown[])[0], client);
    if (++sends === 1) {
      assert.equal((wire.tool_choice as typeof client).function.name, "context_objective");
      return { response: new Response("", { status: 422 }) };
    }
    assert.equal(wire.tool_choice, undefined);
    return {
      response: Response.json({ choices: [{ message: { role: "assistant", content: "ready" } }] }),
    };
  });
  assert.equal(sends, 2);
  assert.equal(reply.response.status, 200);
  assert.equal(w.stats.active, false);
});

test("vision and memory stay outside the goal budget", () => {
  const options = { ...opt, session: "vision" };
  const w = workingContext({ messages: [first] }, options)!;
  w.act(turn("commit", "Print labels"));
  const picture = {
    role: "user",
    content: [
      { type: "text", text: "attached" },
      { type: "image_url", image_url: { url: "data:image/png;base64," + "A".repeat(18000) } },
    ],
  };
  const b = workingContext({ messages: [first, picture] }, options)!;
  b.act(turn("progress", "Checked the blue sample"));
  const memorySlot = { role: "system", content: "m".repeat(3000) };
  const c = workingContext(
    { messages: [memorySlot, first, picture, user("next")] },
    { ...options, memorySlot }
  )!;
  const wire = c.project({ messages: [tag, picture, user("next")] }, true);
  assert.equal(wire.messages[1], picture);
  assert.match(JSON.stringify(wire.messages.slice(2)), /Checked the blue sample/);
  assert.ok(wire.messages.includes(memorySlot));
  assert.ok(c.stats.tokens <= 204);
  assert.equal(c.stats.limited, false);
});

test("private checkpoints run once per archive group, protect the commitment and publish findings at the next cut", () => {
  const options = { ...opt, session: "checkpoint", limit: 32768 };
  const a = workingContext({ messages: [first] }, options)!;
  a.act(turn("commit", "Labels"));
  const b = workingContext({ messages: raw }, options)!;
  b.project(b.clean, true);
  assert.equal(
    b.checkpoint(() => 500, 28000, 32000),
    undefined
  );
  assert.match(
    b.checkpoint(() => 24000, 28000, 32000)!,
    /progress/
  );
  assert.match(b.act(turn("progress", "Blue label B-17")), /saved/);
  const c = workingContext({ messages: [...raw, user("fourth")] }, options)!;
  assert.equal(
    c.checkpoint(() => 24100, 28000, 32000),
    undefined
  );
  const cut = c.project({ messages: [tag, user("fourth")] }, true);
  assert.match(JSON.stringify(cut), /Blue label B-17/);
  assert.equal(
    c.checkpoint(() => 24000, 28000, 32000),
    undefined
  );
  const d = workingContext({ messages: [...raw, user("fourth"), user("5"), user("6")] }, options)!;
  d.project({ messages: [tag, user("fourth"), user("5"), user("6")] }, true);
  assert.match(
    d.checkpoint(() => 24000, 28000, 32000)!,
    /progress/
  );
  assert.match(d.act(turn("complete", "")), /skipped/);
  assert.ok(d.stats.active);
});

for (const stream of [true, false])
  test(
    "preserves the original answer when completion is bundled with it, stream=" + stream,
    async () => {
      const options = { ...opt, session: "done" + stream };
      workingContext({ messages: [first] }, options)!.act(turn("commit", "Print labels"));
      const w = workingContext({ messages: raw }, options)!;
      const a = attachRetrieval(w.clean, w.clean, "test", 16000, () => 50, w)!;
      const msg = {
        role: "assistant",
        content: "exact answer",
        tool_calls: [
          {
            index: 0,
            id: "close",
            type: "function",
            function: { name: "context_objective", arguments: turn("complete", "") },
          },
        ],
      };
      let sends = 0;
      const r = await runRetrieval(a.body, a.state, async () => {
        sends++;
        return {
          response: stream
            ? new Response(
                "data: " +
                  JSON.stringify({ choices: [{ delta: msg, finish_reason: "tool_calls" }] }) +
                  "\n\ndata: [DONE]\n\n",
                { headers: { "Content-Type": "text/event-stream" } }
              )
            : Response.json({ choices: [{ message: msg, finish_reason: "tool_calls" }] }),
        };
      });
      const text = await r.response.text();
      assert.equal(sends, 1);
      assert.match(text, /exact answer/);
      assert.match(text, /"finish_reason":"stop"/);
      assert.doesNotMatch(text, /context_objective|unavailable/);
      assert.equal(w.stats.active, false);
    }
  );

test("128K allows independent goals with one shared budget and stable IDs", () => {
  const options = { ...opt, session: "goals", limit: 128000 };
  const ask = (messages = raw, limit = options.limit) =>
    workingContext({ messages }, { ...options, limit })!;
  const batch = JSON.stringify({
    action: "commit",
    goals: ["Art", "Code", "Sound", "Physics", "Build", "Tests"],
    text: "",
  });
  assert.match(ask([first], 127999).act(batch), /One objective/);
  const a = ask([first]);
  assert.match(a.act(batch), /6 Tests/);
  assert.equal(a.stats.activeGoals, 6);
  assert.equal(a.stats.cap, 1600);
  const b = ask();
  assert.match(b.act(turn("complete", "")), /ID is required/);
  assert.equal(b.stats.activeGoals, 6);
  const c = ask();
  assert.match(c.act(JSON.stringify({ action: "list" })), /2 Code/);
  assert.match(c.act(JSON.stringify({ action: "progress", id: 2, text: "compiled" })), /saved/);
  const d = ask();
  const wire = d.project({ messages: [tag, raw[2]] }, true);
  const content = JSON.stringify(wire);
  assert.equal(content.split("Only use blue").length, 2);
  assert.match(content, /compiled/);
  assert.ok(d.stats.tokens <= 1600);
  assert.match(d.act(JSON.stringify({ action: "complete", id: 1, text: "" })), /closed/);
  assert.equal(d.stats.activeGoals, 5);
  const e = ask([...raw, user("new objectives")]);
  assert.doesNotMatch(JSON.stringify(e.project({ messages: [tag, raw[2]] })), /"Art"/);
  assert.match(e.act(JSON.stringify({ action: "list" })), /2 Code/);
  assert.match(
    e.act(
      JSON.stringify({
        action: "commit",
        text: "",
        goals: Array.from({ length: 10 }, (_, i) => "x".repeat(500) + i),
      })
    ),
    /exceeds/
  );
  assert.equal(e.stats.activeGoals, 5);
  const reduced = ask(raw, 65536);
  assert.equal(reduced.stats.activeGoals, 1);
  assert.equal(reduced.stats.suspended, 4);
  assert.equal(ask().stats.activeGoals, 5);
  const cancelled = ask([...raw, user("/cancel 2")]);
  assert.equal(cancelled.stats.activeGoals, 4);
  assert.equal(ask([...raw, user("/cancel")]).stats.activeGoals, 0);
});

test("large chats cap goals plus notes independently from memories", () => {
  const options = { ...opt, session: "half", limit: 128000 };
  const memorySlot = { role: "system", content: "m".repeat(1500) };
  const request = (messages = raw) =>
    workingContext({ messages: [memorySlot, ...messages] }, { ...options, memorySlot })!;
  const a = request([first]);
  assert.match(
    a.act(JSON.stringify({ action: "commit", text: "", goals: ["Alpha", "Beta"] })),
    /locked/
  );
  const b = request();
  assert.match(
    b.act(JSON.stringify({ action: "progress", id: 1, text: "x".repeat(1100) })),
    /saved/
  );
  assert.ok(b.stats.goalTokens! > 1100 && b.stats.goalTokens! <= 1600);
  const c = request();
  assert.match(
    c.act(JSON.stringify({ action: "progress", id: 2, text: "y".repeat(900) })),
    /too long/
  );
  const d = request();
  const result = d.project({ messages: [tag, raw.at(-1)!] }, true);
  assert.ok(result.messages.includes(memorySlot));
  assert.ok(d.stats.tokens <= 1600);
  assert.equal(d.stats.activeGoals, 2);
  assert.equal(d.stats.goalTokens, b.stats.goalTokens);
  assert.doesNotMatch(JSON.stringify(result), /yyy/);
});

test("full memory survives a rollover even when it exceeds the former combined cap", () => {
  const options = { ...opt, session: "pressure", limit: 131072 };
  const a = workingContext({ messages: [first] }, options)!;
  a.act(turn("commit", "Blue labels"));
  const m = { role: "system", content: "m".repeat(7700) };
  const b = workingContext({ messages: [m, ...raw] }, { ...options, memorySlot: m })!;
  const projected = b.project({ messages: [tag, raw.at(-1)!] }, true);
  assert.ok(projected.messages.includes(m));
  assert.equal(b.stats.activeGoals, 1);
  assert.equal(b.stats.memoryTokens, 7708);
  assert.equal(b.stats.goalBudget, 1638);
  assert.ok(b.stats.tokens <= 1638);
  assert.match(JSON.stringify(projected), /Blue labels/);
  const c = workingContext({ messages: raw }, { ...options, refreshed: true, missing: 1 })!;
  const after = c.project({ messages: [tag, raw.at(-1)!] }, true);
  assert.equal(c.stats.removedMemories, 1);
  assert.equal(c.stats.memoryTokens, 0);
  assert.deepEqual(
    after.messages,
    projected.messages.filter((x) => x !== m)
  );
});

test("the report exposes counts without goal text, memory content or session IDs", async () => {
  const { beginSample, finishSample, readRolloverReport } =
    await import("../../src/lib/db/rolloverReport.ts");
  const focus = workingContext(
    { messages: [first] },
    { ...opt, session: "hidden-session", limit: 128000 }
  )!;
  focus.act(turn("commit", "private goal title"));
  const snapshot = {
    working: focus.stats,
    provider: "llama-cpp",
    model: "local",
    limit: 128000,
    input: 1234,
    reclaimed: 0,
    blocks: 0,
    trigger: 115200,
    reason: "gateway-ready",
    compacted: false,
    followup: false,
  };
  beginSample("report-check", snapshot);
  finishSample("report-check", { outcome: "direct", prompt: 1234, cache: 1200, ttft: 55 });
  const stored = core
    .getDbInstance()
    .prepare("SELECT snapshot,result FROM rollover_samples WHERE request_id=?")
    .get("report-check");
  assert.doesNotMatch(JSON.stringify(stored), /private goal title|Only use blue|hidden-session/);
  const [row] = readRolloverReport("all");
  assert.equal(row.goalCount, 1);
  assert.ok(row.goalMax! > 1);
  assert.equal("working" in row, false);
  assert.equal(row.cache, 1200);
});
