import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as bench from "../../scripts/perf/local-chat-entry-bench.ts";

type Sample = bench.Sample;

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SCRIPT_PATH = path.join(REPO_ROOT, "scripts/perf/local-chat-entry-bench.ts");

function sample(partial: Partial<Sample>): Sample {
  return {
    round: 0,
    ok: true,
    status: 200,
    upstreamCalls: 1,
    upstreamSha256: "a".repeat(64),
    completionContent: "ok",
    finishReason: "stop",
    wallMs: 50,
    cpuUserMs: 20,
    cpuSystemMs: 5,
    gcCount: 0,
    gcDurationMs: 0,
    heapBeforeBytes: 1000,
    heapAfterBytes: 1010,
    netHeapBytes: 10,
    peakSampledHeapBytes: 1050,
    peakSampledRssBytes: 5000,
    ...partial,
  };
}

function rec(byte: string) {
  return { sha256: byte.repeat(64), bytes: 1024 };
}

function goodBodyText(): string {
  return JSON.stringify({
    id: "chatcmpl_ok",
    object: "chat.completion",
    choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  });
}

test("parseArgs defaults and validation", () => {
  const def = bench.parseArgs([]);
  assert.equal(def.runs, 5);
  assert.equal(def.warmup, 1);
  assert.deepEqual(def.layers.length, 2);
  assert.equal(def.out, null);
  assert.equal(def.includeLongContext, false);

  const custom = bench.parseArgs([
    "--runs",
    "3",
    "--warmup",
    "2",
    "--layers",
    "http-route",
    "--out",
    "/tmp/x.json",
  ]);
  assert.equal(custom.runs, 3);
  assert.equal(custom.warmup, 2);
  assert.deepEqual(custom.layers, ["http-route"]);
  assert.equal(custom.out, "/tmp/x.json");
  assert.equal(custom.includeLongContext, false);
  assert.deepEqual(bench.parseArgs(["--include-long-context", "--runs", "2"]), {
    runs: 2,
    warmup: 1,
    layers: ["handler", "http-route"],
    out: null,
    includeLongContext: true,
  });

  assert.throws(() => bench.parseArgs(["--runs", "0"]), /integer/);
  assert.throws(() => bench.parseArgs(["--runs", "101"]), /integer/);
  assert.throws(() => bench.parseArgs(["--warmup", "21"]), /integer/);
  assert.throws(() => bench.parseArgs(["--layers", "nope"]), /unknown layer/);
  assert.throws(() => bench.parseArgs(["--layers", ""]), /at least one/);
  assert.throws(() => bench.parseArgs(["--unknown"]), /unknown argument/);
  assert.equal(bench.parseArgs(["--warmup", "0"]).warmup, 0);
  assert.equal(bench.parseArgs(["--warmup", " 0 "]).warmup, 0);
  assert.throws(() => bench.parseArgs(["--runs", ""]), /non-empty/);
  assert.throws(() => bench.parseArgs(["--runs", "   "]), /non-empty/);
  assert.throws(() => bench.parseArgs(["--warmup", ""]), /non-empty/);
  assert.throws(() => bench.parseArgs(["--warmup", " \t\n "]), /non-empty/);
  assert.throws(() => bench.parseArgs(["--warmup"]), /non-empty/);
  assert.throws(() => bench.parseArgs(["--include-long-context=true"]), /unknown argument/);
  assert.throws(() => bench.parseArgs(["--include-long-context", "false"]), /unknown argument/);
});

test("fixtures are deterministic, non-streaming and small", () => {
  const a = bench.buildFixtures();
  const b = bench.buildFixtures();
  assert.deepEqual(a, b);
  for (const [name, body] of Object.entries(a)) {
    const meta = bench.fixtureMeta(name, body);
    assert.equal(meta.stream, false);
    assert.ok(meta.wireBytes > 0 && meta.wireBytes < 64 * 1024);
    assert.equal(meta.sha256.length, 64);
  }
});

test("selectFixtures keeps default fixtures unchanged and adds opt-in ~0.5 MiB fixture", () => {
  const base = bench.buildFixtures();
  assert.deepEqual(bench.selectFixtures(false), base);
  const all = bench.selectFixtures(true);
  assert.deepEqual(all, bench.selectFixtures(true));
  assert.deepEqual(Object.keys(all), [
    "single-small",
    "single-tools20",
    "combo-small",
    "single-long-context",
  ]);
  for (const key of Object.keys(base)) {
    assert.deepEqual(all[key], base[key]);
  }
  const meta = bench.fixtureMeta("single-long-context", all["single-long-context"]);
  assert.equal(meta.model, "openai/gpt-4.1");
  assert.equal(meta.stream, false);
  assert.equal(meta.messages, 200);
  assert.equal(meta.tools, 30);
  assert.ok(meta.wireBytes > 400 * 1024 && meta.wireBytes < 1024 * 1024, String(meta.wireBytes));
  assert.equal(meta.sha256.length, 64);
});

test("percentile, median and wall summary handle small and empty inputs", () => {
  assert.equal(bench.percentile([10, 20, 30, 40], 50), 20);
  assert.equal(bench.percentile([10, 20, 30, 40], 95), 40);
  assert.throws(() => bench.percentile([], 50), /empty/);
  assert.equal(bench.median([]), null);
  assert.equal(bench.median([30, 10, 20]), 20);
  assert.equal(bench.median([40, 10, 30, 20]), 25);
  assert.equal(bench.median([]), null);
  assert.equal(bench.summarizeWall([]), null);
});

test("log switch evidence requires exactly one row and exact pipeline flag", () => {
  const offOk = bench.evaluateLogSwitchEvidence("off", [{ has_pipeline_details: 0 }]);
  assert.equal(offOk.matches, true);
  assert.equal(offOk.totalRows, 1);
  assert.equal(offOk.withPipeline, 0);

  const onOk = bench.evaluateLogSwitchEvidence("on", [{ has_pipeline_details: 1 }]);
  assert.equal(onOk.matches, true);
  assert.equal(onOk.totalRows, 1);
  assert.equal(onOk.withPipeline, 1);

  // Negative controls: 0 rows, >1 rows, or wrong flag must all fail.
  assert.equal(bench.evaluateLogSwitchEvidence("off", []).matches, false);
  assert.equal(bench.evaluateLogSwitchEvidence("on", []).matches, false);
  assert.equal(
    bench.evaluateLogSwitchEvidence("off", [
      { has_pipeline_details: 0 },
      { has_pipeline_details: 0 },
    ]).matches,
    false
  );
  assert.equal(
    bench.evaluateLogSwitchEvidence("on", [
      { has_pipeline_details: 1 },
      { has_pipeline_details: 1 },
    ]).matches,
    false
  );
  assert.equal(
    bench.evaluateLogSwitchEvidence("off", [{ has_pipeline_details: 1 }]).matches,
    false
  );
  assert.equal(bench.evaluateLogSwitchEvidence("on", [{ has_pipeline_details: 0 }]).matches, false);
});

test("inspectUpstreamWindow uses real [start, end) indices and requires exactly 1 valid hash", () => {
  const all = [rec("1"), rec("2"), rec("3")];
  const w1 = bench.inspectUpstreamWindow(all, 0, 1);
  assert.equal(w1.count, 1);
  assert.equal(w1.singleCallOk, true);
  assert.deepEqual(w1.hashes, [rec("1").sha256]);

  const w2 = bench.inspectUpstreamWindow(all, 1, 2);
  assert.equal(w2.count, 1);
  assert.equal(w2.singleCallOk, true);
  assert.deepEqual(w2.hashes, [rec("2").sha256]);
  assert.notEqual(w2.hashes[0], w1.hashes[0]);

  const w3 = bench.inspectUpstreamWindow(all, 2, 3);
  assert.deepEqual(w3.hashes, [rec("3").sha256]);

  // Negative controls: empty window, 2 calls, empty/invalid sha256 all fail.
  assert.equal(bench.inspectUpstreamWindow(all, 1, 1).count, 0);
  assert.equal(bench.inspectUpstreamWindow(all, 1, 1).singleCallOk, false);
  assert.equal(bench.inspectUpstreamWindow(all, 0, 2).count, 2);
  assert.equal(bench.inspectUpstreamWindow(all, 0, 2).singleCallOk, false);
  assert.equal(bench.inspectUpstreamWindow([{ sha256: "", bytes: 10 }], 0, 1).singleCallOk, false);
  assert.equal(
    bench.inspectUpstreamWindow([{ sha256: "abc", bytes: 10 }], 0, 1).singleCallOk,
    false
  );
});

test("evaluateOutboundPair rejects empty or multi-call windows even if hashes look equal", () => {
  const rA = rec("a");
  const rB = rec("b");
  const good = bench.evaluateOutboundPair([rA], [rA], true, true);
  assert.equal(good.ok, true);
  assert.equal(good.hashesEqual, true);
  assert.equal(good.offCount, 1);
  assert.equal(good.onCount, 1);
  assert.equal(good.offHashes.length, 1);
  assert.equal(good.offHashes[0].length, 64);

  // Two empty arrays must never pass.
  const emptyPair = bench.evaluateOutboundPair([], [], false, false);
  assert.equal(emptyPair.ok, false);
  assert.equal(emptyPair.hashesEqual, false);
  assert.equal(emptyPair.offHashes.length, 0);

  // Off side called upstream twice with identical payload -> count=2 -> fail.
  const doubleOff = bench.evaluateOutboundPair([rA, rA], [rA], true, true);
  assert.equal(doubleOff.offCount, 2);
  assert.equal(doubleOff.ok, false);

  // Different bodies between log off and log on -> fail.
  assert.equal(bench.evaluateOutboundPair([rA], [rB], true, true).ok, false);
  assert.equal(bench.evaluateOutboundPair([rA], [rB], true, true).hashesEqual, false);

  // Same hash but response completion check failed -> still fails pair check.
  assert.equal(bench.evaluateOutboundPair([rA], [rA], false, true).ok, false);
  assert.equal(bench.evaluateOutboundPair([rA], [rA], true, false).ok, false);
});

test("validateCompletionPayload accepts normal completion and rejects HTTP 200 non-completions", () => {
  const ok = bench.validateCompletionPayload(goodBodyText());
  assert.equal(ok.ok, true);
  assert.equal(ok.content, "ok");
  assert.equal(ok.reason, null);

  const customOk = bench.validateCompletionPayload(
    JSON.stringify({
      choices: [{ message: { role: "assistant", content: "answer is 42" }, finish_reason: "stop" }],
    }),
    "answer is 42"
  );
  assert.equal(customOk.ok, true);

  const nonJson = bench.validateCompletionPayload("<html>502 Bad Gateway</html>");
  assert.equal(nonJson.ok, false);
  assert.ok(nonJson.reason);

  const errEnvelope = bench.validateCompletionPayload(
    JSON.stringify({ error: { message: "boom" } })
  );
  assert.equal(errEnvelope.ok, false);

  const emptyChoices = bench.validateCompletionPayload(JSON.stringify({ choices: [] }));
  assert.equal(emptyChoices.ok, false);

  const emptyContent = bench.validateCompletionPayload(
    JSON.stringify({
      choices: [{ message: { role: "assistant", content: "" }, finish_reason: "stop" }],
    })
  );
  assert.equal(emptyContent.ok, false);

  const wrongContent = bench.validateCompletionPayload(
    JSON.stringify({
      choices: [{ message: { role: "assistant", content: "hello world" }, finish_reason: "stop" }],
    })
  );
  assert.equal(wrongContent.ok, false);
  assert.equal(wrongContent.content, "hello world");

  const noFinishReason = bench.validateCompletionPayload(
    JSON.stringify({ choices: [{ message: { role: "assistant", content: "ok" } }] })
  );
  assert.equal(noFinishReason.ok, false);
});

test("completion finish_reason must be stop and content must match exactly, with finishReason on samples", () => {
  const withFinish = (finish: unknown, content = "ok") => {
    const choice: Record<string, unknown> = { message: { role: "assistant", content } };
    if (finish !== undefined) choice.finish_reason = finish;
    return JSON.stringify({ choices: [choice] });
  };

  const good = bench.validateCompletionPayload(withFinish("stop"));
  assert.equal(good.ok, true);
  assert.equal(good.finishReason, "stop");
  assert.equal(good.content, "ok");

  // Same content but non-stop terminal reason must fail.
  const lengthRes = bench.validateCompletionPayload(withFinish("length"));
  assert.equal(lengthRes.ok, false);
  assert.equal(lengthRes.finishReason, "length");
  assert.match(String(lengthRes.reason), /finish_reason "stop"/);

  // Same content without finish_reason (or null) must fail.
  const missingFinish = bench.validateCompletionPayload(withFinish(undefined));
  assert.equal(missingFinish.ok, false);
  assert.equal(missingFinish.finishReason, null);
  const nullFinish = bench.validateCompletionPayload(withFinish(null));
  assert.equal(nullFinish.ok, false);
  assert.equal(nullFinish.finishReason, null);

  // Substring matches around "ok" must fail exact-content equality.
  for (const text of ["ok extra", "prefix ok", "OK", " ok"]) {
    const r = bench.validateCompletionPayload(withFinish("stop", text));
    assert.equal(r.ok, false, `unexpected pass for content ${JSON.stringify(text)}`);
    assert.equal(r.content, text);
    assert.equal(r.finishReason, "stop");
  }

  // Explicit expectedContent parameter also requires exact equality.
  assert.equal(
    bench.validateCompletionPayload(withFinish("stop", "answer is 42"), "answer is 42").ok,
    true
  );
  assert.equal(
    bench.validateCompletionPayload(withFinish("stop", "answer is 42."), "answer is 42").ok,
    false
  );

  // Request outcome and raw samples expose finishReason for verification.
  const lengthOutcome = bench.evaluateRequestOutcome(200, withFinish("length"), [rec("a")]);
  assert.equal(lengthOutcome.ok, false);
  assert.equal(lengthOutcome.finishReason, "length");
  assert.equal(lengthOutcome.completionContent, "ok");
  assert.ok(String(lengthOutcome.error).includes("finish_reason"));

  const stopOutcome = bench.evaluateRequestOutcome(200, withFinish("stop"), [rec("a")]);
  assert.equal(stopOutcome.ok, true);
  assert.equal(stopOutcome.finishReason, "stop");

  const s = bench.summarizeSamples([
    sample({ round: 0 }),
    sample({
      round: 1,
      ok: false,
      status: 200,
      finishReason: lengthOutcome.finishReason,
      completionContent: lengthOutcome.completionContent,
      error: lengthOutcome.error,
    }),
  ]);
  assert.equal(s.okCount, 1);
  assert.equal(s.failedCount, 1);
  assert.equal(s.failures[0].finishReason, "length");
});

test("evaluateRequestOutcome requires status 2xx, valid completion content and exactly 1 upstream hash", () => {
  const goodBody = goodBodyText();
  const badBody = JSON.stringify({
    choices: [
      { message: { role: "assistant", content: "unexpected text" }, finish_reason: "stop" },
    ],
  });

  const pass = bench.evaluateRequestOutcome(200, goodBody, [rec("a")]);
  assert.equal(pass.ok, true);
  assert.equal(pass.upstreamCalls, 1);
  assert.equal(pass.completionContent, "ok");
  assert.equal(pass.finishReason, "stop");
  assert.equal(pass.error, undefined);

  // HTTP 200 alone is never sufficient: bad completion content fails.
  const badContent = bench.evaluateRequestOutcome(200, badBody, [rec("a")]);
  assert.equal(badContent.ok, false);
  assert.match(String(badContent.error), /content does not equal expected text/);
  assert.ok(badContent.responsePreview?.includes("unexpected text"));

  // HTTP 200 with empty choices / non-JSON also fails.
  assert.equal(bench.evaluateRequestOutcome(200, '{"choices":[]}', [rec("a")]).ok, false);
  assert.equal(bench.evaluateRequestOutcome(200, "not json", [rec("a")]).ok, false);

  // Good body on client side but 0 upstream calls recorded -> fails.
  assert.equal(bench.evaluateRequestOutcome(200, goodBody, []).ok, false);
  // Good body on client side but 2 upstream calls recorded -> fails.
  assert.equal(bench.evaluateRequestOutcome(200, goodBody, [rec("a"), rec("a")]).ok, false);
  // Non-2xx status fails even with valid-looking body.
  assert.equal(bench.evaluateRequestOutcome(502, goodBody, [rec("a")]).ok, false);
});

test("resolveSampleOutcome never upgrades a failed send verdict into a passing sample", () => {
  const failedSend = {
    status: 200,
    ok: false,
    upstreamCalls: 1,
    upstreamSha256: "a".repeat(64),
    completionContent: null,
    finishReason: null,
    error: 'content does not equal expected text "ok"',
    responsePreview: '{"bad":true}',
  };
  const out = bench.resolveSampleOutcome(failedSend, null);
  assert.equal(out.ok, false);
  assert.equal(out.status, 200);
  assert.ok(out.error?.includes("content does not equal expected text"));
  assert.equal(out.responsePreview, '{"bad":true}');

  const okSend = { ...failedSend, ok: true, error: undefined, responsePreview: undefined };
  assert.equal(bench.resolveSampleOutcome(okSend, null).ok, true);
  assert.equal(bench.resolveSampleOutcome(null, new Error("socket hang up")).status, null);
  assert.ok(
    bench.resolveSampleOutcome(null, new Error("socket hang up")).error?.includes("socket hang up")
  );

  // Raw samples built from a failed send result must mark scenario failed.
  const failedSample = sample({ round: 0, ...out });
  const okSample = sample({ round: 1 });
  assert.equal(bench.evaluateScenarioSamples([okSample, failedSample], 2).ok, false);
});

test("evaluateWarmupEvidence accounts for every expected warmup call", () => {
  assert.equal(bench.evaluateWarmupEvidence([], 0).matches, true);
  assert.equal(bench.evaluateWarmupEvidence([{ ok: true }, { ok: true }], 2).matches, true);
  assert.equal(bench.evaluateWarmupEvidence([{ ok: true }], 2).matches, false);
  assert.equal(bench.evaluateWarmupEvidence([{ ok: true }, { ok: false }], 2).matches, false);
  assert.equal(bench.evaluateWarmupEvidence([], 1).matches, false);
});

test("failed samples stay visible and force scenario failure without polluting ok stats", () => {
  const rows = [
    sample({ round: 0, wallMs: 60 }),
    sample({
      round: 1,
      ok: false,
      status: 200,
      wallMs: 2,
      completionContent: "hello world",
      error: 'content lacks expected text "ok"',
      responsePreview: '{"choices":[]}',
    }),
    sample({ round: 2, wallMs: 70 }),
  ];
  const s = bench.summarizeSamples(rows);
  assert.equal(s.total, 3);
  assert.equal(s.okCount, 2);
  assert.equal(s.failedCount, 1);
  assert.equal(s.allOk, false);
  assert.deepEqual(s.statusCounts, { "200": 3 });
  assert.ok(s.wallMs);
  assert.equal(s.wallMs.p50, 60);
  assert.equal(s.wallMs.n, 2);
  assert.equal(s.failures.length, 1);
  assert.equal(s.failures[0].round, 1);
  assert.equal(s.failures[0].status, 200);
  assert.equal(s.failures[0].responsePreview, '{"choices":[]}');

  // Scenario gate must reject 2/3 ok even though percentiles only use ok samples.
  const gate = bench.evaluateScenarioSamples(rows, 3);
  assert.equal(gate.ok, false);
  assert.equal(bench.evaluateScenarioSamples(rows.slice(0, 2), 3).ok, false);
  assert.equal(bench.evaluateScenarioSamples([], 0).ok, false);

  const clean = [sample({ round: 0 }), sample({ round: 1 })];
  assert.equal(bench.summarizeSamples(clean).allOk, true);
  assert.equal(bench.evaluateScenarioSamples(clean, 2).ok, true);
});

test("CLI exits with code 2 on bad flags without booting the benchmark", () => {
  const res = spawnSync(process.execPath, ["--import", "tsx/esm", SCRIPT_PATH, "--runs", "0"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
    timeout: 30_000,
  });
  assert.equal(res.status, 2);
});

test("executeCleanup removes dirs, restores env and fetch, and survives throwing harness cleanup", async () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "bench-cleanup-unit-"));
  const outerDir = path.join(base, "outer");
  const innerDir = path.join(base, "inner");
  fs.mkdirSync(outerDir, { recursive: true });
  fs.mkdirSync(innerDir, { recursive: true });
  fs.writeFileSync(path.join(outerDir, "marker.txt"), "x");

  const srv = http.createServer((_req, res) => {
    res.writeHead(200);
    res.end("ok");
  });
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", () => resolve()));

  const previousEnv = new Map<string, string | undefined>();
  for (const k of ["DATA_DIR", "ENABLE_REQUEST_LOGS", "JWT_SECRET"]) {
    previousEnv.set(k, process.env[k]);
  }
  process.env.DATA_DIR = outerDir;
  process.env.ENABLE_REQUEST_LOGS = "true";
  delete process.env.JWT_SECRET;

  const previousFetch = globalThis.fetch;
  const dummyFetch = (() => Promise.reject(new Error("unused"))) as typeof fetch;
  globalThis.fetch = dummyFetch;
  let gcStopped = 0;

  try {
    const result = await bench.executeCleanup({
      bridgeServer: null,
      upstreamServer: srv,
      harnessCleanup: async () => {
        globalThis.fetch = dummyFetch;
        throw new Error("simulated harness cleanup failure");
      },
      outerDataDir: outerDir,
      innerDataDir: innerDir,
      previousFetch,
      previousEnv,
      stopGc: () => {
        gcStopped += 1;
      },
    });
    assert.equal(result.outerDataDirRemoved, true);
    assert.equal(result.innerDataDirRemoved, true);
    assert.equal(result.envRestored, true);
    assert.equal(result.fetchRestored, true);
    assert.equal(result.ok, true);
    assert.equal(globalThis.fetch, previousFetch);
    assert.equal(gcStopped, 1);
    assert.equal(process.env.DATA_DIR, previousEnv.get("DATA_DIR"));
    assert.equal(process.env.ENABLE_REQUEST_LOGS, previousEnv.get("ENABLE_REQUEST_LOGS"));
    assert.equal(
      Object.prototype.hasOwnProperty.call(process.env, "JWT_SECRET"),
      previousEnv.get("JWT_SECRET") !== undefined
    );
    assert.equal(srv.listening, false);
    assert.equal(fs.existsSync(base), true);
  } finally {
    globalThis.fetch = previousFetch;
    for (const [k, v] of previousEnv) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    fs.rmSync(base, { recursive: true, force: true });
  }

  const nullCleanup = await bench.executeCleanup({
    bridgeServer: null,
    upstreamServer: null,
    harnessCleanup: null,
    outerDataDir: null,
    innerDataDir: null,
    previousFetch: globalThis.fetch,
    previousEnv: new Map(),
    stopGc: null,
  });
  assert.equal(nullCleanup.ok, true);
});

test("attributeGcWindows attributes late-arriving GC entries to original window only", () => {
  const windows = [
    { t0: 100, t1: 110 },
    { t0: 120, t1: 130 },
  ];
  const entries = [
    { startTime: 105, duration: 2.5 },
    { startTime: 125, duration: 1.5 },
    { startTime: 114, duration: 9 },
    { startTime: 99.9, duration: 7 },
    { startTime: 130.1, duration: 4 },
  ];
  const res = bench.attributeGcWindows(entries, windows);
  assert.deepEqual(res, [
    { gcCount: 1, gcDurationMs: 2.5 },
    { gcCount: 1, gcDurationMs: 1.5 },
  ]);
  assert.deepEqual(bench.attributeGcWindows([], windows), [
    { gcCount: 0, gcDurationMs: 0 },
    { gcCount: 0, gcDurationMs: 0 },
  ]);
});

test("drainPendingCallLogSaves fails run path when any drain check returns false", async () => {
  const okRes = await bench.drainPendingCallLogSaves(async () => true, 1000, 0);
  assert.deepEqual(okRes, { drained: true });
  await assert.rejects(
    bench.drainPendingCallLogSaves(async () => false, 10, 0),
    /did not complete/
  );
  let calls = 0;
  await assert.rejects(
    bench.drainPendingCallLogSaves(
      async () => {
        calls += 1;
        return calls === 1;
      },
      10,
      5
    ),
    /became pending again/
  );
  await assert.rejects(
    bench.drainPendingCallLogSaves(
      async () => {
        throw new Error("synthetic saver error");
      },
      10,
      0
    ),
    /synthetic saver error/
  );
});

test("findOwnedHarnessTempDirs selects only fresh own-prefix real dirs", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "bench-owned-pure-"));
  try {
    const prefix = "bench-test-1";
    const oldOwn = path.join(base, "omniroute-" + prefix + "-preexist");
    fs.mkdirSync(oldOwn);
    const before = new Set(["omniroute-" + prefix + "-preexist"]);
    const freshOwn = fs.mkdtempSync(path.join(base, "omniroute-" + prefix + "-"));
    const otherOwn = fs.mkdtempSync(path.join(base, "omniroute-other-run-"));
    const symlinkPath = path.join(base, "omniroute-" + prefix + "-link");
    fs.symlinkSync(otherOwn, symlinkPath, "dir");
    const found = bench.findOwnedHarnessTempDirs(base, prefix, before);
    assert.deepEqual(found, [freshOwn]);
    assert.deepEqual(bench.findOwnedHarnessTempDirs(base, "", before), []);
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});

test("executeCleanup cleans only owned partial-init temp dirs and reports residue honestly", async () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "bench-partial-clean-"));
  const ownedDir = path.join(base, "owned-partial");
  const foreignDir = path.join(base, "foreign-not-owned");
  const outerDir = path.join(base, "outer");
  fs.mkdirSync(ownedDir);
  fs.mkdirSync(foreignDir);
  fs.mkdirSync(outerDir);
  fs.writeFileSync(path.join(ownedDir, "partial.sqlite"), "partial");
  const realPrevSecret = process.env.API_KEY_SECRET;
  const prevEnv = new Map<string, string | undefined>([["API_KEY_SECRET", undefined]]);
  process.env.API_KEY_SECRET = "synthetic-partial-init-secret";
  try {
    const okRes = await bench.executeCleanup({
      bridgeServer: null,
      upstreamServer: null,
      harnessCleanup: null,
      outerDataDir: outerDir,
      innerDataDir: null,
      previousFetch: globalThis.fetch,
      previousEnv: prevEnv,
      stopGc: null,
      extraOwnedTempDirs: [ownedDir],
      closePartialResources: async () => {},
    });
    assert.equal(okRes.extraOwnedTempDirsRemoved, true);
    assert.equal(okRes.unremovedOwnedTempDirCount, 0);
    assert.equal(okRes.partialResourcesClosed, true);
    assert.equal(okRes.envRestored, true);
    assert.equal(okRes.stdoutWriteRestored, true);
    assert.equal(Object.prototype.hasOwnProperty.call(process.env, "API_KEY_SECRET"), false);
    assert.equal(okRes.ok, true);
    assert.equal(fs.existsSync(ownedDir), false);
    assert.equal(fs.existsSync(foreignDir), true, "non-owned dirs must never be removed");

    const roParent = path.join(base, "ro-parent");
    fs.mkdirSync(roParent);
    const stuckDir = path.join(roParent, "stuck-owned");
    fs.mkdirSync(stuckDir);
    fs.chmodSync(roParent, 0o555);
    try {
      const failRes = await bench.executeCleanup({
        bridgeServer: null,
        upstreamServer: null,
        harnessCleanup: null,
        outerDataDir: null,
        innerDataDir: null,
        previousFetch: globalThis.fetch,
        previousEnv: prevEnv,
        stopGc: null,
        extraOwnedTempDirs: [stuckDir],
        closePartialResources: async () => {
          throw new Error("synthetic db close failure");
        },
      });
      assert.equal(failRes.partialResourcesClosed, false);
      if (process.getuid && process.getuid() !== 0) {
        assert.equal(failRes.extraOwnedTempDirsRemoved, false);
        assert.equal(failRes.unremovedOwnedTempDirCount, 1);
        assert.equal(failRes.ok, false);
      }
      fs.chmodSync(roParent, 0o755);
    } finally {
      fs.chmodSync(roParent, 0o755);
    }
  } finally {
    if (realPrevSecret === undefined) delete process.env.API_KEY_SECRET;
    else process.env.API_KEY_SECRET = realPrevSecret;
    fs.rmSync(base, { recursive: true, force: true });
  }
});

function writeWrapper(outDir: string, source: string): string {
  const file = path.join(outDir, "wrapper.mjs");
  fs.writeFileSync(file, source, "utf8");
  return file;
}

function runChild(outDir: string, wrapperSource: string | null, args: string[]) {
  const outJson = path.join(outDir, "report.json");
  const nodeArgs = ["--expose-gc", "--import", "tsx/esm"];
  if (wrapperSource) nodeArgs.push("--import", writeWrapper(outDir, wrapperSource));
  nodeArgs.push(SCRIPT_PATH, ...args, "--out", outJson);
  const res = spawnSync(process.execPath, nodeArgs, {
    cwd: REPO_ROOT,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
    timeout: 150_000,
    env: {
      ...process.env,
      DISABLE_SQLITE_AUTO_BACKUP: "true",
      APP_LOG_TO_FILE: "false",
      APP_LOG_LEVEL: "error",
    },
  });
  const report = fs.existsSync(outJson) ? JSON.parse(fs.readFileSync(outJson, "utf8")) : null;
  return { res, report, outJson };
}

const SHA256_RE = /^[0-9a-f]{64}$/;

/** Lists every TCP destination of the child, on any transport, and passes them all through. */
function recordConnectionsWrapper(outFile: string): string {
  return `
import fs from "node:fs";
import net from "node:net";
const hosts = [];
const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  const [first, second] = Array.isArray(args[0]) ? args[0] : args;
  if (typeof first === "object" && first) {
    if (!first.path) hosts.push(first.host || "localhost");
  } else if (!Number.isNaN(Number(first))) {
    hosts.push(typeof second === "string" ? second : "localhost");
  }
  return connect.apply(this, args);
};
process.on("exit", () => fs.writeFileSync(${JSON.stringify(outFile)}, JSON.stringify(hosts)));
`;
}

/** Observe only the synthetic long-context payloads received by the HTTP stand-in. */
function recordLongContextWrapper(outFile: string): string {
  return `
import http from "node:http";
import { createHash } from "node:crypto";
const records = [];
const emit = http.Server.prototype.emit;
const describe = (message) => message ? {
  role: message.role,
  contentHash: createHash("sha256").update(JSON.stringify(message.content) ?? "undefined").digest("hex"),
} : null;
http.Server.prototype.emit = function (event, ...args) {
  if (event === "request" && args[0].method === "POST") {
    const req = args[0];
    const chunks = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => {
      let body;
      try { body = JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return; }
      // The bridge receives provider-qualified model IDs; only the upstream uses the bare ID.
      if (body?.model !== "gpt-4.1") return;
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const tools = Array.isArray(body.tools) ? body.tools : [];
      records.push({
        messages: messages.length,
        tools: tools.length,
        first: describe(messages[0]),
        last: describe(messages.at(-1)),
      });
    });
  }
  return emit.call(this, event, ...args);
};
process.on("exit", () => fs.writeFileSync(${JSON.stringify(outFile)}, JSON.stringify(records)));
`;
}

test(
  "real benchmark child runs offline, asserts exact 1-call/1-row/content checks and cleans up",
  { timeout: 180_000 },
  () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "local-chat-bench-pos-"));
    try {
      const hostsFile = path.join(outDir, "hosts.json");
      const wrapper = recordConnectionsWrapper(hostsFile);
      const { res, report } = runChild(outDir, wrapper, ["--runs", "2", "--warmup", "1"]);
      assert.ok(report, `report not written: exit=${res.status}, stderr=${res.stderr.slice(-600)}`);
      assert.equal(res.status, 0, `exit=${res.status}, self=${JSON.stringify(report.selfCheck)}`);
      assert.equal(report.ok, true);
      assert.equal(report.schemaVersion, 2);
      assert.equal(report.fatalError, null);

      const pc = report.selfCheck.positiveControl;
      assert.equal(report.selfCheck.positiveControlOk, true);
      assert.equal(pc.status, 200);
      assert.equal(pc.upstreamCalls, 1);
      assert.equal(pc.completionContent, "ok");
      assert.ok(SHA256_RE.test(pc.upstreamSha256));

      assert.equal(report.selfCheck.logSwitchOk, true);
      assert.equal(report.selfCheck.logSwitchChecks.length, 12);
      for (const c of report.selfCheck.logSwitchChecks) {
        assert.equal(c.matches, true, JSON.stringify(c));
        assert.equal(c.totalRows, 1, JSON.stringify(c));
        assert.equal(c.responseOk, true);
        if (c.logMode === "off") {
          assert.equal(c.withPipeline, 0);
          assert.equal(c.expectedFlag, 0);
        } else {
          assert.equal(c.withPipeline, 1);
          assert.equal(c.expectedFlag, 1);
        }
      }

      assert.equal(report.selfCheck.outboundByteEquivalent, true);
      assert.equal(report.selfCheck.outboundPairs.length, 6);
      for (const p of report.selfCheck.outboundPairs) {
        assert.equal(p.ok, true, JSON.stringify(p));
        assert.equal(p.offCount, 1);
        assert.equal(p.onCount, 1);
        assert.equal(p.offHashes.length, 1);
        assert.equal(p.onHashes.length, 1);
        assert.ok(SHA256_RE.test(p.offHashes[0]));
        assert.equal(p.offHashes[0], p.onHashes[0]);
      }

      assert.equal(report.selfCheck.warmupOk, true);
      assert.equal(report.selfCheck.warmup.matches, true);
      assert.equal(report.selfCheck.warmup.total, 12);
      assert.equal(report.selfCheck.warmup.okCount, 12);
      assert.equal(report.selfCheck.nonLoopbackAttempts, 0);
      assert.equal(report.selfCheck.allSamplesSucceeded, true);
      assert.equal(report.boundary.fullServiceStack, false);

      assert.equal(report.scenarios.length, 12);
      for (const sc of report.scenarios) {
        assert.equal(sc.ok, true, JSON.stringify(sc.summary.failures));
        assert.equal(sc.expectedSamples, 2);
        assert.equal(sc.samples.length, 2);
        assert.equal(sc.summary.okCount, 2);
        assert.equal(sc.summary.failedCount, 0);
        assert.equal(sc.summary.allOk, true);
        for (const s of sc.samples) {
          assert.equal(s.ok, true);
          assert.equal(s.status, 200);
          assert.equal(s.upstreamCalls, 1);
          assert.equal(s.completionContent, "ok");
          assert.ok(SHA256_RE.test(s.upstreamSha256));
          assert.ok(Number.isFinite(s.peakSampledRssBytes) && s.peakSampledRssBytes > 0);
        }
      }

      assert.equal(report.cleanup.outerDataDirRemoved, true);
      assert.equal(report.cleanup.innerDataDirRemoved, true);
      assert.equal(report.cleanup.envRestored, true);
      assert.equal(report.cleanup.fetchRestored, true);
      assert.equal(report.cleanup.ok, true);

      const hosts: string[] = JSON.parse(fs.readFileSync(hostsFile, "utf8"));
      assert.ok(hosts.includes("127.0.0.1"), "the wrapper saw no connection to the stand-in");
      assert.deepEqual(
        hosts.filter((host) => !["127.0.0.1", "localhost", "::1"].includes(host)),
        [],
        "the benchmark opened a connection outside loopback"
      );
    } finally {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
  }
);

test(
  "opt-in --include-long-context adds one long-context fixture and keeps default CLI unchanged",
  { timeout: 360_000 },
  () => {
    const defaultDir = fs.mkdtempSync(path.join(os.tmpdir(), "local-chat-bench-def-"));
    const lcDir = fs.mkdtempSync(path.join(os.tmpdir(), "local-chat-bench-lc-"));
    try {
      const defaultHosts = path.join(defaultDir, "hosts.json");
      const defRun = runChild(defaultDir, recordConnectionsWrapper(defaultHosts), ["--runs", "1"]);
      assert.ok(defRun.report, `default report missing: stderr=${defRun.res.stderr.slice(-600)}`);
      assert.equal(defRun.res.status, 0);
      assert.equal(defRun.report.ok, true);
      assert.equal(defRun.report.options.includeLongContext, false);
      assert.equal(defRun.report.fixtureMeta.length, 3);
      assert.equal(defRun.report.scenarios.length, 12);
      assert.equal(defRun.report.selfCheck.logSwitchChecks.length, 12);
      assert.equal(defRun.report.selfCheck.outboundPairs.length, 6);
      assert.equal(defRun.report.selfCheck.warmup.total, 12);
      assert.equal(defRun.report.selfCheck.warmup.matches, true);
      assert.equal(defRun.report.selfCheck.nonLoopbackAttempts, 0);
      assert.equal(defRun.report.cleanup.ok, true);
      assert.equal(defRun.res.stdout, fs.readFileSync(defRun.outJson, "utf8"));

      const longHosts = path.join(lcDir, "hosts.json");
      const receivedFile = path.join(lcDir, "long-context-received.json");
      const longWrapper =
        recordConnectionsWrapper(longHosts) +
        recordLongContextWrapper(receivedFile) +
        '\nprocess.on("exit", () => console.log("late long-context diagnostic"));';
      const lcRun = runChild(lcDir, longWrapper, ["--include-long-context", "--runs", "1"]);
      assert.ok(lcRun.report, `lc report missing: stderr=${lcRun.res.stderr.slice(-400)}`);
      assert.equal(lcRun.res.status, 0, JSON.stringify(lcRun.report.selfCheck));
      assert.equal(lcRun.report.ok, true);
      assert.equal(lcRun.report.options.includeLongContext, true);
      assert.equal(lcRun.report.fixtureMeta.length, 4);
      assert.equal(lcRun.report.fixtureMeta[3].name, "single-long-context");
      assert.equal(lcRun.report.fixtureMeta[3].model, "openai/gpt-4.1");
      assert.equal(lcRun.report.fixtureMeta[3].stream, false);

      // Paired hashes alone cannot detect equally shortened requests. Check the
      // synthetic message and tool shape actually received by the stand-in.
      const fixture = bench.selectFixtures(true)["single-long-context"] as {
        messages: Array<{ role: string; content: unknown }>;
        tools: unknown[];
      };
      const summary = (message: { role: string; content: unknown }) => ({
        role: message.role,
        contentHash: createHash("sha256").update(JSON.stringify(message.content)).digest("hex"),
      });
      const received = JSON.parse(fs.readFileSync(receivedFile, "utf8"));
      assert.equal(received.length, 12); // log-switch, warmup and measured requests
      assert.equal(fixture.messages.length, 200);
      assert.equal(fixture.tools.length, 30);
      for (const request of received) {
        assert.deepEqual(request, {
          messages: 200,
          tools: 30,
          first: summary(fixture.messages[0]),
          last: summary(fixture.messages[fixture.messages.length - 1]),
        });
      }

      assert.equal(lcRun.report.selfCheck.logSwitchOk, true);
      assert.equal(lcRun.report.selfCheck.logSwitchChecks.length, 16);
      const lcLogChecks = lcRun.report.selfCheck.logSwitchChecks.filter((c) =>
        String(c.key).includes(":single-long-context:")
      );
      assert.equal(lcLogChecks.length, 4);
      for (const c of lcLogChecks) {
        assert.equal(c.matches, true, JSON.stringify(c));
        assert.equal(c.responseOk, true);
      }

      assert.equal(lcRun.report.selfCheck.outboundByteEquivalent, true);
      assert.equal(lcRun.report.selfCheck.outboundPairs.length, 8);
      const lcPairs = lcRun.report.selfCheck.outboundPairs.filter(
        (p) => p.fixture === "single-long-context"
      );
      assert.equal(lcPairs.length, 2);
      for (const p of lcPairs) {
        assert.equal(p.ok, true, JSON.stringify(p));
        assert.equal(p.offCount, 1);
        assert.equal(p.onCount, 1);
        assert.equal(p.offHashes[0], p.onHashes[0]);
        assert.ok(SHA256_RE.test(p.offHashes[0]));
      }
      assert.equal(new Set(lcPairs.map((p) => p.offHashes[0])).size, 1);

      assert.equal(lcRun.report.selfCheck.warmup.matches, true);
      assert.equal(lcRun.report.selfCheck.warmup.total, 16);
      assert.equal(lcRun.report.selfCheck.warmup.okCount, 16);
      assert.equal(lcRun.report.selfCheck.allSamplesSucceeded, true);
      assert.equal(lcRun.report.selfCheck.nonLoopbackAttempts, 0);
      assert.equal(lcRun.report.cleanup.ok, true);
      assert.equal(lcRun.res.stdout, fs.readFileSync(lcRun.outJson, "utf8"));
      assert.ok(lcRun.res.stdout.endsWith("}\n"));
      assert.ok(lcRun.res.stderr.includes("late long-context diagnostic"));
      for (const hostsFile of [defaultHosts, longHosts]) {
        const hosts: string[] = JSON.parse(fs.readFileSync(hostsFile, "utf8"));
        assert.ok(hosts.includes("127.0.0.1"), "no observed loopback connection");
        assert.deepEqual(
          hosts.filter((host) => !["127.0.0.1", "localhost", "::1"].includes(host)),
          [],
          "unexpected non-loopback TCP destination"
        );
      }

      assert.equal(lcRun.report.scenarios.length, 16);
      assert.equal(new Set(lcRun.report.scenarios.map((sc) => sc.key)).size, 16);
      for (const layer of ["handler", "http-route"]) {
        for (const log of ["off", "on"]) {
          const key = `${layer}:single-long-context:log-${log}`;
          const sc = lcRun.report.scenarios.find((s) => s.key === key);
          assert.ok(sc, `missing scenario ${key}`);
          assert.equal(sc.ok, true, JSON.stringify(sc.summary.failures));
          assert.equal(sc.expectedSamples, 1);
          assert.equal(sc.samples.length, 1);
          assert.equal(sc.summary.okCount, 1);
          assert.equal(sc.summary.failedCount, 0);
          const s = sc.samples[0];
          assert.equal(s.ok, true);
          assert.equal(s.status, 200);
          assert.equal(s.finishReason, "stop");
          assert.equal(s.completionContent, "ok");
          assert.equal(s.upstreamCalls, 1);
          assert.ok(SHA256_RE.test(s.upstreamSha256));
        }
      }
    } finally {
      fs.rmSync(defaultDir, { recursive: true, force: true });
      fs.rmSync(lcDir, { recursive: true, force: true });
    }
  }
);

test(
  "HTTP 200 without expected completion content fails samples, cannot be hidden by stats, exits 1 and still cleans up",
  { timeout: 180_000 },
  () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "local-chat-bench-badbody-"));
    const hitsFile = path.join(outDir, "hits.txt");
    const wrapper = `
import http from "node:http";
import fs from "node:fs";
const origCreate = http.createServer.bind(http);
let serverCount = 0;
let hits = 0;
http.createServer = (...args) => {
  const fn = args[0];
  serverCount += 1;
  if (serverCount === 1) {
    // Keep the real stand-in handler running so upstreamBodies recording and
    // request body hashing are real; replace only the response payload on end.
    return origCreate((req, res) => {
      hits += 1;
      const proxied = new Proxy(res, {
        get(target, prop) {
          if (prop === "end") {
            return (_chunk, cb) => {
              if (!target.headersSent) {
                target.writeHead(200, { "content-type": "application/json" });
              }
              target.end(
                JSON.stringify({ error: { message: "synthetic bad completion" } }),
                typeof cb === "function" ? cb : undefined
              );
            };
          }
          const v = Reflect.get(target, prop, target);
          return typeof v === "function" ? v.bind(target) : v;
        },
      });
      return fn(req, proxied);
    });
  }
  return origCreate(...args);
};
process.on("exit", () => {
  fs.writeFileSync(${JSON.stringify(hitsFile)}, String(hits));
});
`;
    try {
      const { res, report } = runChild(outDir, wrapper, ["--runs", "1", "--warmup", "1"]);
      const hits = Number(fs.readFileSync(hitsFile, "utf8"));
      assert.ok(
        hits > 0,
        `fault wrapper never hit upstream stand-in (hits=${hits}, status=${res.status})`
      );
      assert.ok(report, `report missing: exit=${res.status}, stderr=${res.stderr.slice(-800)}`);
      assert.equal(res.status, 1);
      assert.equal(report.ok, false);
      assert.equal(report.fatalError, null);
      assert.equal(report.selfCheck.positiveControlOk, false);
      assert.equal(report.selfCheck.logSwitchOk, false);
      assert.equal(report.selfCheck.outboundByteEquivalent, false);
      assert.equal(report.selfCheck.warmupOk, false);
      assert.equal(report.selfCheck.allSamplesSucceeded, false);
      assert.equal(report.selfCheck.nonLoopbackAttempts, 0);
      assert.equal(
        report.selfCheck.outboundPairs.length,
        6,
        "negative run must preserve all 6 pairs"
      );
      for (const p of report.selfCheck.outboundPairs) {
        assert.equal(p.ok, false, JSON.stringify(p));
        assert.equal(p.offHashes.length, p.offCount);
        assert.equal(p.onHashes.length, p.onCount);
        if (p.fixture !== "combo-small") {
          // Single model makes 1 upstream call: even with matching hashes on
          // both sides, failed completion checks must keep pair.ok false.
          assert.equal(p.offCount, 1, JSON.stringify(p));
          assert.equal(p.onCount, 1, JSON.stringify(p));
          assert.equal(p.hashesEqual, true, JSON.stringify(p));
        } else {
          // Combo failover retries its second model on empty upstream output
          // (2 calls); multi-call windows must fail single-call verification.
          assert.ok(p.offCount > 1 && p.onCount > 1, JSON.stringify(p));
          assert.equal(p.offSingleCallOk, false);
          assert.equal(p.onSingleCallOk, false);
        }
      }

      assert.equal(report.scenarios.length, 12, "negative run must preserve all 12 scenarios");
      for (const sc of report.scenarios) {
        assert.equal(sc.ok, false);
        assert.equal(sc.summary.okCount, 0);
        assert.equal(sc.summary.failedCount, sc.expectedSamples);
        assert.equal(sc.samples.length, sc.expectedSamples);
        assert.equal(sc.summary.allOk, false);
        assert.equal(sc.summary.wallMs, null, "failed samples must not produce ok latency stats");
        assert.equal(sc.summary.failures.length, sc.expectedSamples);
        for (const s of sc.samples) {
          // OmniRoute normalizes an upstream 200 non-completion payload into a
          // gateway error (observed 502); whatever status is surfaced, sample.ok
          // must be false and error + raw response preview must be preserved.
          assert.equal(s.ok, false);
          assert.notEqual(s.status, null);
          assert.ok(Number.isInteger(s.upstreamCalls) && s.upstreamCalls >= 1, JSON.stringify(s));
          if (s.upstreamCalls === 1) assert.ok(SHA256_RE.test(s.upstreamSha256), JSON.stringify(s));
          else assert.equal(s.upstreamSha256, null);
          assert.equal(s.completionContent, null);
          assert.ok(typeof s.error === "string" && s.error.length > 0);
          assert.equal(typeof s.responsePreview, "string");
          assert.ok(s.responsePreview.length > 0);
        }
      }

      assert.equal(report.cleanup.outerDataDirRemoved, true);
      assert.equal(report.cleanup.innerDataDirRemoved, true);
      assert.equal(report.cleanup.envRestored, true);
      assert.equal(report.cleanup.fetchRestored, true);
      assert.equal(report.cleanup.ok, true);
    } finally {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
  }
);

test(
  "upstream listen failure during init sets fatalError, exits 1 and still cleans temp dir, env and fetch",
  { timeout: 180_000 },
  () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "local-chat-bench-initfail-"));
    const wrapper = `
import http from "node:http";
const origCreate = http.createServer.bind(http);
let serverCount = 0;
http.createServer = (...args) => {
  const srv = origCreate(...args);
  serverCount += 1;
  if (serverCount === 1) {
    srv.listen = function () {
      setImmediate(() => srv.emit("error", new Error("synthetic upstream listen failure")));
      return srv;
    };
  }
  return srv;
};
`;
    try {
      const { res, report } = runChild(outDir, wrapper, ["--runs", "1", "--warmup", "0"]);
      assert.ok(
        report,
        `report missing on init failure: exit=${res.status}, stderr=${res.stderr.slice(-500)}`
      );
      assert.equal(res.status, 1);
      assert.equal(report.ok, false);
      assert.ok(
        typeof report.fatalError === "string" &&
          report.fatalError.includes("synthetic upstream listen failure")
      );
      assert.equal(report.selfCheck.positiveControlOk, false);
      assert.equal(report.selfCheck.allSamplesSucceeded, false);
      assert.deepEqual(report.scenarios, []);
      assert.equal(report.cleanup.outerDataDirRemoved, true);
      assert.equal(report.cleanup.innerDataDirRemoved, true);
      assert.equal(report.cleanup.envRestored, true);
      assert.equal(report.cleanup.fetchRestored, true);
      assert.equal(report.cleanup.ok, true);
    } finally {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
  }
);

test("CLI rejects blank or missing numeric operands with exit 2 and empty stdout", () => {
  const badCases: string[][] = [
    ["--warmup", ""],
    ["--warmup", "   "],
    ["--warmup", "\t\n "],
    ["--runs", ""],
    ["--runs", "   "],
    ["--runs"],
    ["--warmup"],
  ];
  for (const extraArgs of badCases) {
    const args = ["--import", "tsx/esm", SCRIPT_PATH].concat(extraArgs);
    const res = spawnSync(process.execPath, args, {
      cwd: REPO_ROOT,
      encoding: "utf8",
      timeout: 30_000,
    });
    assert.equal(res.status, 2, JSON.stringify(extraArgs) + " stderr=" + res.stderr.slice(0, 200));
    assert.equal(res.stdout, "");
  }
});

test(
  "direct script stdout is pure parseable JSON, matches --out byte for byte, and writes completely before exit",
  { timeout: 180_000 },
  () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "local-chat-bench-out-"));
    const outFile = path.join(outDir, "report.json");
    try {
      // A log writer that outlives the benchmark must not reach stdout.
      const lateWriter = writeWrapper(
        outDir,
        'process.on("exit", () => console.log("late diagnostic"));'
      );
      const args = [
        "--import",
        "tsx/esm",
        "--import",
        lateWriter,
        SCRIPT_PATH,
        "--layers",
        "handler",
        "--runs",
        "1",
        "--warmup",
        "0",
        "--out",
        outFile,
      ];
      const res = spawnSync(process.execPath, args, {
        cwd: REPO_ROOT,
        encoding: "utf8",
        maxBuffer: 32 * 1024 * 1024,
        timeout: 150_000,
        env: {
          ...process.env,
          DISABLE_SQLITE_AUTO_BACKUP: "true",
          APP_LOG_TO_FILE: "false",
        },
      });
      assert.equal(res.status, 0, "stderr tail=" + res.stderr.slice(-800));
      const outText = fs.readFileSync(outFile, "utf8");
      assert.equal(
        res.stdout,
        outText,
        "stdout and --out must be byte-identical from the same run"
      );
      assert.ok(res.stdout.endsWith("}\n"), "stdout must end with complete JSON newline");
      assert.ok(res.stderr.includes("late diagnostic"), "the late line goes to stderr");
      assert.equal(res.stdout.includes("[DB]"), false);
      assert.equal(res.stdout.includes("Translators initialized"), false);
      assert.equal(fs.statSync(outFile).mode & 0o777, 0o600);
      const parsed = JSON.parse(res.stdout);
      assert.equal(parsed.ok, true);
      assert.equal(parsed.scenarios.length, 6);
    } finally {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
  }
);

test(
  "runBench restores API_KEY_SECRET (absent and synthetic present) and stdout handle",
  { timeout: 180_000 },
  () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "local-chat-bench-env-"));
    const wrapper = String.raw`
const origWrite = process.stdout.write;
const origDataDir = process.env.DATA_DIR;
const mod = await import(${JSON.stringify(pathToFileURL(SCRIPT_PATH).href)});
const r = await mod.runBench({ runs: 1, warmup: 0, layers: ["handler"], out: null });
const restored = Object.prototype.hasOwnProperty.call(process.env, "API_KEY_SECRET")
  ? process.env.API_KEY_SECRET
  : undefined;
process.stdout.write("RESULT_JSON:" + JSON.stringify({
  hasKeyAfter: Object.prototype.hasOwnProperty.call(process.env, "API_KEY_SECRET"),
  keyMatchesSentinel: restored === "SYNTHETIC_TEST_SENTINEL_ONLY_67890",
  stdoutRestored: process.stdout.write === origWrite,
  dataDirRestored: (process.env.DATA_DIR === undefined && origDataDir === undefined) || process.env.DATA_DIR === origDataDir,
  ok: r.ok,
  cleanup: r.cleanup,
}) + "\n");
`;
    try {
      const wrapPath = writeWrapper(outDir, wrapper);
      for (const mode of ["absent", "present"] as const) {
        const env: NodeJS.ProcessEnv = {
          ...process.env,
          DISABLE_SQLITE_AUTO_BACKUP: "true",
          APP_LOG_TO_FILE: "false",
        };
        delete env.API_KEY_SECRET;
        if (mode === "present") env.API_KEY_SECRET = "SYNTHETIC_TEST_SENTINEL_ONLY_67890";
        const child = spawnSync(process.execPath, ["--import", "tsx/esm", "--import", wrapPath], {
          cwd: REPO_ROOT,
          encoding: "utf8",
          maxBuffer: 32 * 1024 * 1024,
          timeout: 120_000,
          env,
        });
        assert.equal(child.status, 0, mode + " stderr=" + child.stderr.slice(-800));
        const m = child.stdout.match(/RESULT_JSON:(\{.*\})/);
        assert.ok(m, mode + " wrapper output missing: " + child.stdout.slice(-500));
        const data = JSON.parse(m[1]);
        assert.equal(data.hasKeyAfter, mode === "present", mode + " hasKeyAfter mismatch");
        assert.equal(data.keyMatchesSentinel, mode === "present", mode + " sentinel mismatch");
        assert.equal(data.stdoutRestored, true);
        assert.equal(data.dataDirRestored, true);
        assert.equal(data.ok, true, mode + " cleanup=" + JSON.stringify(data.cleanup));
        assert.equal(data.cleanup.envRestored, true);
        assert.equal(data.cleanup.ok, true);
        assert.equal(child.stdout.includes("SYNTHETIC_TEST_SENTINEL_ONLY_67890"), false);
        assert.equal(child.stderr.includes("SYNTHETIC_TEST_SENTINEL_ONLY_67890"), false);
      }
    } finally {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
  }
);
