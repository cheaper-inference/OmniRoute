import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { runQoderCli } from "../../open-sse/services/qoderCli.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

const FLAG = "QODER_CLI_NO_SESSION_PERSISTENCE";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

/** Fake qodercli that appends the argv of every call (one line per call) to a log file. */
async function withArgvLog(fn: (calls: () => string[][]) => Promise<void>) {
  const prevBin = process.env.CLI_QODER_BIN;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qodercli-argv-"));
  const log = path.join(dir, "argv.log");
  const stub = path.join(dir, "qodercli");
  fs.writeFileSync(
    stub,
    [
      "#!/bin/sh",
      `printf '%s\\n' "$*" >> "${log}"`,
      'case "$*" in',
      '  *--list-models*) printf "MODEL\\nAuto\\n"; exit 0;;',
      '  *--print*) cat >/dev/null; printf \'{"type":"result","is_error":false,"result":"ok"}\\n\'; exit 0;;',
      "esac",
      "exit 0",
    ].join("\n"),
    { mode: 0o755 }
  );
  process.env.CLI_QODER_BIN = stub;
  try {
    await fn(() =>
      fs.existsSync(log)
        ? fs
            .readFileSync(log, "utf8")
            .trim()
            .split("\n")
            .map((line) => line.split(" "))
        : []
    );
  } finally {
    if (prevBin === undefined) delete process.env.CLI_QODER_BIN;
    else process.env.CLI_QODER_BIN = prevBin;
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const printRun = () =>
  runQoderCli({ token: "pt-argv-fixture", prompt: "hi", stream: false, model: "auto" });

/** Run with the flag set in the environment only (no server resolver registered). */
async function withEnvFlag(value: string | undefined, fn: () => Promise<void>) {
  const store = globalThis as unknown as Record<symbol, unknown>;
  const prevResolver = store[RESOLVER_KEY];
  const prevEnv = process.env[FLAG];
  delete store[RESOLVER_KEY];
  if (value === undefined) delete process.env[FLAG];
  else process.env[FLAG] = value;
  try {
    await fn();
  } finally {
    if (prevResolver !== undefined) store[RESOLVER_KEY] = prevResolver;
    if (prevEnv === undefined) delete process.env[FLAG];
    else process.env[FLAG] = prevEnv;
  }
}

test("the flag is registered, boolean and off by default", () => {
  const flag = FEATURE_FLAG_DEFINITIONS.find((definition) => definition.key === FLAG);
  assert.ok(flag, `${FLAG} is in the flag catalog`);
  assert.equal(flag.type, "boolean");
  assert.equal(flag.defaultValue, "false");
});

test("flag off: the print call keeps its argument list", async () => {
  await withEnvFlag(undefined, () =>
    withArgvLog(async (calls) => {
      assert.equal((await printRun()).ok, true);
      const print = calls().find((argv) => argv.includes("--print"));
      assert.ok(print, "a --print call was made");
      assert.equal(print.includes("--no-session-persistence"), false);
      assert.deepEqual(print.slice(0, 3), ["--print", "--output-format", "json"]);
    })
  );
});

test("flag on: the print call carries --no-session-persistence, the model listing does not", async () => {
  await withEnvFlag("true", () =>
    withArgvLog(async (calls) => {
      assert.equal((await printRun()).ok, true);
      const print = calls().find((argv) => argv.includes("--print"));
      assert.ok(print, "a --print call was made");
      assert.equal(print.filter((arg) => arg === "--no-session-persistence").length, 1);
      for (const argv of calls().filter((a) => a.includes("--list-models"))) {
        assert.equal(argv.includes("--no-session-persistence"), false);
      }
    })
  );
});

test("the server flag resolver (DB override) decides over the environment", async () => {
  await withEnvFlag("true", () =>
    withArgvLog(async (calls) => {
      (globalThis as unknown as Record<symbol, unknown>)[RESOLVER_KEY] = () => false;
      await printRun();
      const print = calls().find((argv) => argv.includes("--print"));
      assert.equal(print?.includes("--no-session-persistence"), false);
    })
  );
});
