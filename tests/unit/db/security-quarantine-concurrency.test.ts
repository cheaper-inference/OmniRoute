import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import { setTimeout as delay } from "node:timers/promises";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { quarantineResultSchema } from "../../../open-sse/services/securityQuarantine.ts";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const workerFile = path.join(root, "tests/fixtures/security-quarantine-worker.ts");
const eventSchema = z.object({ event: z.string() }).passthrough();
type WorkerEvent = z.infer<typeof eventSchema>;
const readySchema = z.object({
  event: z.literal("ready"),
  driver: z.string(),
  busyTimeout: z.literal(2000),
  name: z.string(),
  pid: z.number(),
});
const committedSchema = z.object({
  event: z.literal("result"),
  status: z.literal("committed"),
  value: quarantineResultSchema,
  elapsedMs: z.number(),
});
const refusedSchema = z.object({
  event: z.literal("result"),
  status: z.literal("refused"),
  code: z.literal("storage_unavailable"),
  httpStatus: z.literal(503),
  message: z.literal("Connection unavailable under security isolation."),
  elapsedMs: z.number(),
});
const resultSchema = z.discriminatedUnion("status", [committedSchema, refusedSchema]);

function startWorker(runtime: string, driver: string, dataDir: string) {
  const args = runtime === process.execPath ? ["--import", "tsx/esm", workerFile] : [workerFile];
  const child = spawn(runtime, args, {
    cwd: root,
    env: {
      ...process.env,
      DATA_DIR: dataDir,
      OMNIROUTE_PLUGINS_DIR: path.join(dataDir, "plugins"),
      DISABLE_SQLITE_AUTO_BACKUP: "true",
      APP_LOG_TO_FILE: "false",
      NODE_ENV: "test",
      QUARANTINE_TEST_DRIVER: driver,
    },
    stdio: ["pipe", "pipe", "pipe"],
  });
  const events: WorkerEvent[] = [];
  const waiters: {
    event: string;
    resolve: (value: WorkerEvent) => void;
    reject: (error: Error) => void;
  }[] = [];
  let stderr = "";
  let terminalError: Error | null = null;
  child.stderr.on("data", (value: Buffer) => {
    stderr += value.toString();
  });
  const lines = createInterface({ input: child.stdout });
  lines.on("line", (line) => {
    if (!line.startsWith("QUARANTINE_TEST ")) return;
    const event = eventSchema.parse(JSON.parse(line.slice("QUARANTINE_TEST ".length)));
    const at = waiters.findIndex((waiter) => waiter.event === event.event);
    if (at < 0) events.push(event);
    else waiters.splice(at, 1)[0].resolve(event);
  });
  child.stdin.on("error", (error) => {
    terminalError = error;
    for (const waiter of waiters.splice(0)) waiter.reject(error);
  });
  const exited = new Promise<void>((resolve, reject) => {
    child.on("error", (error) => {
      terminalError = error;
      reject(error);
    });
    child.on("close", (code, signal) => {
      lines.close();
      terminalError = new Error(
        `Synthetic worker ended: code=${code}, signal=${signal}, stderr=${stderr}`
      );
      for (const waiter of waiters.splice(0)) waiter.reject(terminalError);
      if (code === 0) resolve();
      else reject(terminalError);
    });
  });
  // Register rejection handling immediately; stop() still observes the original result.
  void exited.catch(() => {});
  return {
    async next(event: string): Promise<WorkerEvent> {
      const at = events.findIndex((value) => value.event === event);
      if (at >= 0) return events.splice(at, 1)[0];
      if (terminalError) throw terminalError;
      return await new Promise<WorkerEvent>((resolve, reject) => {
        const waiter = {
          event,
          resolve: (value: WorkerEvent) => {
            clearTimeout(timer);
            resolve(value);
          },
          reject: (error: Error) => {
            clearTimeout(timer);
            reject(error);
          },
        };
        const timer = setTimeout(() => {
          const at = waiters.indexOf(waiter);
          if (at >= 0) waiters.splice(at, 1);
          reject(new Error(`Timed out waiting for ${event}: ${stderr}`));
        }, 15_000);
        waiters.push(waiter);
      });
    },
    send(command: string) {
      child.stdin.write(`${JSON.stringify(command)}\n`);
    },
    async stop() {
      if (child.exitCode === null && !child.killed) {
        child.stdin.end('"stop"\n');
        const timer = setTimeout(() => child.kill("SIGTERM"), 5_000);
        try {
          await exited;
        } finally {
          clearTimeout(timer);
        }
      } else await exited;
    },
  };
}

// tsx registers its loader in a worker; the first posix_spawn of a large
// binary can fail before that worker is ready. Retry the probe so a real
// absence still fails the matrix while a startup race does not.
function probeBun(): { ok: boolean; path: string; detail: string } {
  const candidates = [
    process.env.BUN_BINARY,
    path.join(homedir(), ".bun", "bin", "bun"),
    "bun",
  ].filter((candidate): candidate is string => Boolean(candidate));
  const details: string[] = [];
  for (const candidate of candidates) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const result = spawnSync(candidate, ["--version"], { encoding: "utf8", timeout: 5_000 });
      if (result.status === 0)
        return { ok: true, path: candidate, detail: String(result.stdout).trim() };
      const error = result.error as NodeJS.ErrnoException | undefined;
      details.push(`${candidate}:${result.status}|${error?.code ?? ""}`);
    }
  }
  return { ok: false, path: "bun", detail: details.join(",") };
}
const bun = probeBun();
const bunPath = bun.path;
const drivers = [
  { runtime: process.execPath, driver: "better-sqlite3" },
  { runtime: process.execPath, driver: "node:sqlite" },
  { runtime: bunPath, driver: "bun:sqlite" },
];

for (const { runtime, driver } of drivers) {
  for (const holdPastBound of [false, true]) {
    test(
      `${driver}: competing quarantine is atomic with holdPastBound=${holdPastBound}`,
      { timeout: 30_000 },
      async (t) => {
        if (driver === "bun:sqlite") {
          assert.ok(
            bun.ok,
            `Bun runtime is required for the quarantine driver matrix (${bun.detail}; cwd=${process.cwd()}; pathHasBun=${process.env.PATH?.includes(".bun/bin")})`
          );
        }
        const dataDir = mkdtempSync(path.join(tmpdir(), "quarantine-concurrency-"));
        const holder = startWorker(runtime, driver, dataDir);
        t.after(() => holder.stop());
        const first = readySchema.parse(await holder.next("ready"));
        assert.equal(first.driver, driver);
        holder.send("seed");
        await holder.next("seeded");
        const writer = startWorker(runtime, driver, dataDir);
        t.after(() => writer.stop());
        const second = readySchema.parse(await writer.next("ready"));
        assert.equal(second.driver, driver);
        assert.equal(second.name, first.name, "both initialized handles use exactly one real file");
        assert.notEqual(second.pid, first.pid);
        holder.send("snapshot");
        const before = (await holder.next("snapshot")).value;
        holder.send("hold");
        await holder.next("held");
        writer.send("quarantine");
        await writer.next("attempting");
        let firstResult: z.infer<typeof resultSchema>;
        if (holdPastBound) {
          // The lock remains held until the bounded refusal actually returns.
          firstResult = refusedSchema.parse(await writer.next("result"));
          assert.ok(
            firstResult.elapsedMs <= second.busyTimeout + 2_000,
            "configured busy timeout plus 2000ms scheduler tolerance"
          );
          holder.send("snapshot");
          assert.deepEqual((await holder.next("snapshot")).value, before);
          holder.send("release");
          await holder.next("released");
        } else {
          await delay(200);
          holder.send("release");
          await holder.next("released");
          firstResult = resultSchema.parse(await writer.next("result"));
          assert.ok(firstResult.elapsedMs <= second.busyTimeout + 2_000);
          if (firstResult.status === "refused") {
            holder.send("snapshot");
            assert.deepEqual((await holder.next("snapshot")).value, before);
          }
        }
        t.diagnostic(
          `${driver} first=${firstResult.status}, elapsedMs=${firstResult.elapsedMs.toFixed(1)}, busyTimeoutMs=2000`
        );
        // A test-only retry after release proves convergence without adding runtime retries.
        writer.send("quarantine");
        const converged = committedSchema.parse(await writer.next("result"));
        assert.equal(converged.value.created, firstResult.status !== "committed");
        assert.deepEqual(
          converged.value.addedConnectionIds,
          firstResult.status === "committed" ? [] : ["observed"]
        );
        assert.equal(converged.value.memberCount, 1);
        if (firstResult.status === "committed") {
          assert.equal(firstResult.value.created, true);
          assert.ok(firstResult.value.auditId);
          assert.deepEqual(firstResult.value.addedConnectionIds, ["observed"]);
          assert.equal(firstResult.value.memberCount, 1);
          assert.equal(converged.value.incidentId, firstResult.value.incidentId);
          assert.equal(converged.value.auditId, null);
        } else assert.ok(converged.value.auditId);
        holder.send("quarantine");
        const repeated = committedSchema.parse(await holder.next("result"));
        assert.equal(repeated.value.incidentId, converged.value.incidentId);
        assert.equal(repeated.value.created, false);
        assert.equal(repeated.value.auditId, null);
        holder.send("snapshot");
        const rows = z
          .record(z.string(), z.array(z.record(z.string(), z.unknown())))
          .parse((await holder.next("snapshot")).value);
        for (const table of [
          "security_quarantine_incidents",
          "security_origin_locks",
          "security_connection_locks",
          "security_quarantine_audit",
          "security_quarantine_audit_members",
        ])
          assert.equal(rows[table].length, 1, table);
        assert.equal(rows.provider_connections.length, 1);
        assert.equal(rows.provider_connections[0].id, "observed");
        assert.equal(rows.provider_connections[0].is_active, 0);
      }
    );
  }
}
