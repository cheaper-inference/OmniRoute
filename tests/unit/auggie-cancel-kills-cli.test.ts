import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { writeNodeCliFixture } from "../helpers/nodeCliFixture.ts";

const { AuggieExecutor, __resetAuggieModels } = await import("../../open-sse/executors/auggie.ts");
const { ensureStreamReadiness } = await import("../../open-sse/utils/streamReadiness.ts");

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auggie-cancel-"));
test.after(() => fs.rmSync(TMP, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));

// The fake CLI can take longer than the readiness timeout to start on a busy machine. Without this
// wait the cancel kills it before it writes its pid, and the test has no process to check.
async function waitForPidFile(file: string, timeoutMs: number): Promise<number> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
    if (text) return Number(text);
    if (Date.now() > deadline) throw new Error(`fake CLI wrote no pid within ${timeoutMs} ms`);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

// chatCore runs ensureStreamReadiness() on the executor body. On a stall it calls reader.cancel()
// without aborting the request signal, so cancel() itself has to stop the CLI.
test("cancelling the auggie body kills the CLI and raises no uncaught error", async () => {
  __resetAuggieModels();
  const pidFile = path.join(TMP, "pid");
  // The fake CLI writes its pid, stays silent for 1500 ms, then prints 3000 bytes every 100 ms.
  const bin = writeNodeCliFixture(
    TMP,
    "fake-auggie",
    `if (process.argv[2] === "model") { process.stdout.write("[x]\\n"); } else {
       require("fs").writeFileSync(${JSON.stringify(pidFile)}, String(process.pid));
       setTimeout(() => { setInterval(() => process.stdout.write("x".repeat(3000)), 100); }, 1500);
     }`
  );
  process.env.AUGGIE_BIN = bin;
  let uncaught: unknown = null;
  const onUncaught = (err: unknown) => {
    uncaught = err;
  };
  process.on("uncaughtException", onUncaught);
  const ac = new AbortController();
  let alive = true;
  let pid = 0;
  try {
    const result = await new AuggieExecutor().execute({
      model: "sonnet4.6",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
      signal: ac.signal,
      log: null,
    } as never);
    pid = await waitForPidFile(pidFile, 15_000);
    const ready = await ensureStreamReadiness(result.response, {
      timeoutMs: 300,
      maxTimeoutMs: 300,
      provider: "auggie",
      model: "sonnet4.6",
      log: null,
      signal: ac.signal,
    } as never);
    assert.equal(ready.ok, false, "precondition: the readiness check times out");
    await new Promise((resolve) => setTimeout(resolve, 1800));
    try {
      process.kill(pid, 0);
    } catch {
      alive = false;
    }
  } finally {
    process.off("uncaughtException", onUncaught);
    if (alive && pid) process.kill(pid, "SIGKILL");
  }
  assert.equal(alive, false, "the CLI process is still running after the body was cancelled");
  assert.equal(uncaught, null, `uncaught error after cancel: ${String(uncaught)}`);
});
