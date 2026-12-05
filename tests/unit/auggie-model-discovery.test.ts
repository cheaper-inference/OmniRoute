import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { writeNodeCliFixture } from "../helpers/nodeCliFixture.ts";

const { AuggieExecutor, __resetAuggieModels } = await import("../../open-sse/executors/auggie.ts");

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "auggie-model-discovery-"));
const prevBin = process.env.AUGGIE_BIN;
test.after(() => {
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

test("a client that aborts during first-use discovery does not start the chat CLI", async () => {
  __resetAuggieModels();
  const spawned = path.join(TMP, "chat-spawned");
  process.env.AUGGIE_BIN = writeNodeCliFixture(
    TMP,
    "fake-auggie-late",
    `if (process.argv[2]==="model") { setTimeout(()=>process.stdout.write("[x]\\n"), 1500); } else { require("fs").writeFileSync(${JSON.stringify(spawned)}, "1"); setTimeout(()=>process.stdout.write("late"), 3000); }`
  );
  const ac = new AbortController();
  const p = run("sonnet4.6", ac.signal);
  setTimeout(() => ac.abort(), 300);
  const pending = Symbol("pending");
  const got = await Promise.race([p, new Promise((r) => setTimeout(() => r(pending), 1000))]);
  assert.notEqual(got, pending, "execute() is still pending 700 ms after the client left");
  assert.equal(fs.existsSync(spawned), false, "the chat CLI was spawned after the abort");
  await p.catch(() => {});
});
