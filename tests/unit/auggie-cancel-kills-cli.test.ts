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

// chatCore runs ensureStreamReadiness() on the executor body. On a stall it calls reader.cancel()
// without aborting the request signal, so cancel() itself has to stop the CLI.
test("cancelling the auggie body kills the CLI and raises no uncaught error", async () => {
  __resetAuggieModels();
  const pidFile = path.join(TMP, "pid");
  // The fake CLI writes its pid, stays silent for 800 ms, then prints 3000 bytes every 100 ms.
  const bin = writeNodeCliFixture(
    TMP,
    "fake-auggie",
    `if (process.argv[2] === "model") { process.stdout.write("[x]\\n"); } else {
       require("fs").writeFileSync(${JSON.stringify(pidFile)}, String(process.pid));
       setTimeout(() => { setInterval(() => process.stdout.write("x".repeat(3000)), 100); }, 800);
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
    pid = Number(fs.readFileSync(pidFile, "utf8"));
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
