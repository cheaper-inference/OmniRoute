import test from "node:test";
import assert from "node:assert/strict";
import childProcess from "node:child_process";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { writeNodeCliFixture } from "../helpers/nodeCliFixture.ts";

const { AuggieExecutor, __resetAuggieModels, initAuggieModels, resolveAuggieModel } =
  await import("../../open-sse/executors/auggie.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "auggie-model-discovery-"));
const prevBin = process.env.AUGGIE_BIN;
test.after(() => {
  resetDbInstance();
  if (prevBin === undefined) delete process.env.AUGGIE_BIN;
  else process.env.AUGGIE_BIN = prevBin;
  fs.rmSync(TMP, { recursive: true, force: true });
});

function run(model: string, signal: AbortSignal | null) {
  return new AuggieExecutor().execute({
    model,
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: {},
    signal,
    log: null,
  } as never);
}

test("a client that aborts during the first discovery does not disable discovery for later requests", async () => {
  __resetAuggieModels();
  process.env.AUGGIE_BIN = writeNodeCliFixture(
    TMP,
    "fake-auggie-abort",
    `if (process.argv[2]==="model") { setTimeout(()=>process.stdout.write("[newmodel]\\n"), 400); } else { process.stdout.write("ok"); }`
  );
  const ac = new AbortController();
  const first = run("sonnet4.6", ac.signal);
  setTimeout(() => ac.abort(), 100);
  await first.catch(() => {});
  const second = await run("newmodel", null);
  assert.equal(second.response.status, 200, (await second.response.text()).slice(0, 140));
});

test("concurrent first requests spawn `auggie model list` once", async () => {
  __resetAuggieModels();
  const log = path.join(TMP, "spawns.log");
  process.env.AUGGIE_BIN = writeNodeCliFixture(
    TMP,
    "fake-auggie-count",
    `if (process.argv[2]==="model") { require("fs").appendFileSync(${JSON.stringify(log)}, "x\\n"); setTimeout(()=>process.stdout.write("[newmodel]\\n"), 300); } else { process.stdout.write("ok"); }`
  );
  await Promise.all([1, 2, 3, 4, 5].map(() => run("sonnet4.6", null)));
  const n = fs.existsSync(log) ? fs.readFileSync(log, "utf8").trim().split("\n").length : 0;
  assert.equal(n, 1, `spawned ${n} discovery processes for 5 concurrent first requests`);
});

test("a discovery that finishes after reset cannot populate the model cache", async () => {
  __resetAuggieModels();
  process.env.AUGGIE_BIN = writeNodeCliFixture(
    TMP,
    "fake-auggie-before-reset",
    `process.stdout.write("[before-reset]\\n");`
  );
  const beforeReset = initAuggieModels();
  __resetAuggieModels();
  await beforeReset;
  assert.equal(resolveAuggieModel("before-reset").ok, false, "published a model after reset");

  process.env.AUGGIE_BIN = writeNodeCliFixture(
    TMP,
    "fake-auggie-after-reset",
    `process.stdout.write("[after-reset]\\n");`
  );
  await initAuggieModels();
  assert.deepEqual(resolveAuggieModel("after-reset"), { ok: true, model: "after-reset" });
});

test("a client that aborts during first-use discovery does not start the chat CLI", async (t) => {
  __resetAuggieModels();
  process.env.AUGGIE_BIN = writeNodeCliFixture(
    TMP,
    "fake-auggie-late",
    `if (process.argv[2]==="model") { setTimeout(()=>process.stdout.write("[x]\\n"), 1500); } else { process.stdout.write("unexpected chat"); }`
  );
  const spawn = t.mock.method(childProcess, "spawn");
  syncBuiltinESMExports();
  t.after(() => {
    spawn.mock.restore();
    syncBuiltinESMExports();
  });
  const ac = new AbortController();
  const p = run("sonnet4.6", ac.signal);
  const discovery = initAuggieModels();
  ac.abort();
  const pending = Symbol("pending");
  try {
    const got = await Promise.race([p, delay<typeof pending>(700, pending, { ref: false })]);
    if (got === pending) assert.fail("execute() is still pending 700 ms after the client left");
    assert.equal(got.response.status, 502);
    const body = await got.response.json();
    assert.equal(body.error.message, "Auggie CLI request aborted");
  } finally {
    await discovery;
  }
  assert.deepEqual(resolveAuggieModel("x"), { ok: true, model: "x" }, "discovery did not finish");
  assert.deepEqual(
    spawn.mock.calls.map((call) => call.arguments[1]),
    [["model", "list"]],
    "expected one discovery spawn and no chat spawn"
  );
});
