import test from "node:test";
import assert from "node:assert/strict";
import {
  observation,
  priorFetch,
  markerCount,
  startWindow,
} from "../../open-sse/handlers/chatCore/rolloverObservation.ts";
import {
  reuse,
  totals,
  contextBar,
} from "../../src/app/(dashboard)/dashboard/analytics/rolloverMetrics.ts";
import type { Sample } from "../../src/lib/db/rolloverReport.ts";

const answer = { choices: [{ finish_reason: "stop", message: { content: "the answer" } }] };
const call = { function: { name: "grevcaching_retrieve" } };
const row: Sample = {
  at: 1,
  provider: "local",
  model: "text",
  input: 450,
  limit: 1000,
  reclaimed: 350,
  blocks: 2,
  compacted: false,
  followup: false,
  trigger: 900,
  reason: "archived",
  ...observation(answer, { prompt_tokens_details: { cached_tokens: 0 } }, 10),
};
test("KV reuse excludes new input and does not depend on retrieval", () => {
  const t = { ...row, priorWindow: 50000, prompt: 56000, cache: 49000, blocks: 0 };
  assert.deepEqual(reuse(t), {
    prior: 50000,
    reused: 49000,
    reread: 1000,
    added: 6000,
    processed: 7000,
    rate: 98,
  });
  assert.equal(reuse({ ...t, cache: 50000, outcome: "fetch" })?.rate, 100);
  assert.equal(reuse({ ...t, cache: 0 })?.rate, 0);
  assert.equal(reuse({ ...t, cache: null }), null);
  assert.equal(reuse({ ...t, prompt: 40000 }), null);
  assert.equal(reuse({ ...t, outcome: "failed" }), null);
  assert.equal(reuse({ ...t, priorWindow: null }), null);
  assert.equal(
    totals([t, { ...t, priorWindow: 10000, cache: 10000 }, row]).rate,
    (100 * 59000) / 60000
  );
  assert.equal(totals([row]).rate, null);
});
test("group new references once and retain only comparable windows", () => {
  const sample = (id: string, refs: string[]) =>
    startWindow(
      [id],
      {
        messages: [
          { role: "system", content: "[CCR context rollover] instructions" },
          ...refs.map((x) => ({
            role: "assistant",
            content: "[CCR retrieve hash=" + x + " chars=800]",
          })),
        ],
      },
      () => 10
    );
  const first = sample("a", ["A", "B"]);
  assert.deepEqual(first.snapshot.rolloverGroups, [30]);
  first.finish({ ...row, prompt: 49000, completion: 1000 });
  const second = sample("a", ["A", "B"]);
  assert.match(first.snapshot.chatKey!, /^[a-f0-9]{32}$/);
  assert.equal(second.snapshot.chatKey, first.snapshot.chatKey);
  assert.notEqual(sample("different", []).snapshot.chatKey, first.snapshot.chatKey);
  assert.equal(startWindow(null, {}, () => 0).snapshot.chatKey, undefined);
  assert.equal(second.snapshot.priorWindow, 50000);
  assert.deepEqual(second.snapshot.rolloverGroups, [30]);
  second.finish({ ...row, prompt: 56000, completion: 800 });
  const third = sample("a", ["A", "B", "C"]);
  assert.deepEqual(third.snapshot.rolloverGroups, [30, 10]);
  assert.equal(third.snapshot.originalChars, 2400);
  assert.equal(third.snapshot.priorWindow, null);
  assert.equal(sample("b", ["A", "B"]).snapshot.priorWindow, null);
});
test("response classification remains separate from KV usage", () => {
  for (const r of [
    {},
    { choices: [{ finish_reason: "length", message: { content: "partial" } }] },
    { choices: [{ finish_reason: "stop", message: { content: "" } }] },
    { stop_reason: "tool_use", content: [{ type: "tool_use", name: "search" }] },
  ]) {
    assert.notEqual(observation(r, null, null).outcome, "direct");
  }
  assert.equal(observation(answer, null, null, true).outcome, "failed");
  assert.equal(observation(answer, null, null, false, true).outcome, "followup");
  assert.equal(observation(answer, null, null, false, false, true).outcome, "unknown");
  assert.equal(
    observation(
      { status: "completed", output: [{ type: "function_call", name: "grevcaching_retrieve" }] },
      null,
      null
    ).outcome,
    "fetch"
  );
  assert.equal(
    observation({ stop_reason: "end_turn", content: [{ type: "text", text: "done" }] }, null, null)
      .outcome,
    "direct"
  );
});
test("recognizes a continuation after CCR independently of KV reuse", () => {
  const messages = [
    { role: "assistant", tool_calls: [call] },
    { role: "tool", content: "data" },
  ];
  assert.ok(priorFetch({ messages }));
  assert.ok(!priorFetch({ messages: [...messages, { role: "user", content: "next" }] }));
  assert.equal(
    markerCount({ messages: [{ role: "assistant", content: "[CCR retrieve hash=abc]" }] }),
    1
  );
});
test("rollover is occupied space, independent of savings", () => {
  const b = contextBar({ ...row, rolloverGroups: [40, 30] });
  assert.deepEqual([b.rollover, b.active, b.free], [70, 380, 550]);
  assert.equal(contextBar({ ...row, limit: null }).free, null);
  assert.equal(contextBar({ ...row, prompt: 510 }).free, 490);
  assert.equal(contextBar(row).rollover, null);
});

test("a failed retry keeps the last measured window and never adds a zero reuse", () => {
  const open = () => startWindow(["caller", "model", "retry"], { messages: [] }, () => 1);
  const a = open();
  a.finish({ ...row, prompt: 49000, completion: 1000 });
  const failed = open();
  failed.finish(observation(null, null, null, true));
  const b = open();
  assert.equal(b.snapshot.priorWindow, 50000);
  const measured = { ...row, ...b.snapshot, prompt: 56000, cache: 49000 };
  const missed = { ...measured, ...observation(null, null, null, true) };
  assert.equal(totals([missed, measured]).rate, 98);
  assert.equal(totals([missed, measured]).count, 1);
});

test("rebuilds count the replacement window once, even with no prior window", () => {
  const rebuild = { ...row, newReferences: 12, priorWindow: null, prompt: 22040, cache: 0 };
  const next = { ...rebuild, newReferences: 0, priorWindow: 22042, prompt: 22425, cache: 22041 };
  assert.equal(reuse(rebuild)?.added, null);
  assert.equal(reuse(rebuild)?.reread, 22040);
  assert.equal(reuse({ ...rebuild, cache: 8000 })?.reread, 14040);
  assert.equal(reuse({ ...rebuild, cache: null }), null);
  assert.equal(reuse({ ...rebuild, outcome: "failed" }), null);
  assert.equal(reuse({ ...rebuild, newReferences: 0 }), null);
  const combined = totals([next, rebuild]);
  assert.equal(combined.count, 2);
  assert.equal(combined.reread, 22041);
  assert.equal(combined.rate, 50);
  assert.equal(reuse({ ...next, compacted: true, cache: 0 })?.reread, 22425);
  assert.equal(reuse({ ...next, prompt: 20000, cache: 0 })?.reread, 20000);
});

test("a transient front trim preserves surviving groups and restores the same tag boundaries", () => {
  const request = (refs: string[]) => {
    const turn = startWindow(
      ["trim-test"],
      {
        messages: refs.map((hash) => ({
          role: "assistant",
          content: "[CCR retrieve hash=" + hash + " chars=800]",
        })),
      },
      () => 10
    );
    turn.finish({ ...row, prompt: 100, completion: 1 });
    return turn.snapshot;
  };
  request(["a", "b"]);
  request(["a", "b", "c", "d"]);
  const trimmed = request(["b", "c", "d"]);
  assert.equal(trimmed.newReferences, 0);
  assert.deepEqual(trimmed.rolloverGroups, [10, 20]);
  assert.equal(trimmed.originalChars, 2400);
  assert.deepEqual(request(["c", "d"]).rolloverGroups, [20]);
  const restored = request(["a", "b", "c", "d", "e"]);
  assert.equal(restored.newReferences, 1);
  assert.deepEqual(restored.rolloverGroups, [20, 20, 10]);
  assert.deepEqual(request(["other", "d"]).rolloverGroups, [20]);
});

test("history kept at rollover excludes new input and fixed overhead and stays fixed between cuts", () => {
  const messages = [
    { role: "system", content: "instructions" },
    { role: "assistant", content: "[CCR retrieve hash=a chars=800]" },
    { role: "user", content: "prior" },
    { role: "assistant", content: "answer" },
    { role: "user", content: "current" },
  ];
  const open = () => startWindow(["kept-count"], { messages }, () => 10);
  const first = open();
  assert.equal(first.snapshot.retainedAtCut, 20);
  first.finish({ ...row, prompt: 100, completion: 1 });
  messages.push({ role: "assistant", content: "done" }, { role: "user", content: "question" });
  assert.equal(open().snapshot.retainedAtCut, 20);
});

test("CCR footprint uses the configured text counter for packed and individual markers, independent of the tail", () => {
  const marker = "[CCR retrieve hash=aaaaaaaaaaaaaaaaaaaaaaaa chars=15000] Preview: dense 123456";
  const messages = [
    {role:"system",content:"[CCR context rollover] Rules"},
    {role:"assistant",content:"[CCR packed index]\n"+marker},
    {role:"assistant",content:marker.replace(/a{24}/,"b".repeat(24))},
    {role:"user",content:"old"},
    {role:"assistant",content:"reply"},
    {role:"user",content:"next"}
  ];
  const count=(text:string)=>text.length;
  const open=()=>startWindow(["dense-markers"],{messages},()=>1,count);
  const cut=open();
  const cost=messages.slice(0,3).reduce((n,m)=>n+m.content.length+5,0);
  assert.equal(cut.snapshot.rolloverGroups.reduce((a,b)=>a+b,0),cost);
  assert.equal(cut.snapshot.retainedAtCut,18);
  cut.finish({...row,prompt:cost+27,completion:5});
  messages.push({role:"assistant",content:"more"},{role:"user",content:"ask again"});
  const next=open();
  assert.deepEqual(next.snapshot.rolloverGroups,cut.snapshot.rolloverGroups);
  assert.equal(next.snapshot.retainedAtCut,18);
  assert.equal(contextBar({...row,...next.snapshot,prompt:cost+65}).active,65);
});
