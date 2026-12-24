/**
 * The two places that drop a late refresh say so in one log line, with the reason
 * and the connection id and never a token value: a refresh that fails after the
 * rotation-lane timeout, and a connection write skipped because the stored refresh
 * token changed since the write was computed.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-late-refresh-log-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.CODEX_REFRESH_SPACING_MS = "0";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { serializeRefresh, setRefreshLaneMaxMsForTest } =
  await import("../../open-sse/services/refreshSerializer.ts");

test.after(() => {
  setRefreshLaneMaxMsForTest(null);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

// Fixture token values, built at run time so no literal looks like a credential.
const fixtureToken = (label: string) => ["rt", label, String(Date.now())].join("-");

test("a skipped connection write logs the connection id and no token", async () => {
  const oldToken = fixtureToken("old");
  const newerToken = fixtureToken("newer");
  const lateToken = fixtureToken("late");
  const connection = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "Skipped write log",
    accessToken: "access-old",
    refreshToken: oldToken,
    isActive: true,
  });
  const connectionId = (connection as { id: string }).id;
  await providersDb.updateProviderConnection(connectionId, { refreshToken: newerToken });

  const warnings: unknown[][] = [];
  const realWarn = console.warn;
  console.warn = (...args: unknown[]) => void warnings.push(args);
  let skipped: unknown;
  try {
    skipped = await providersDb.updateProviderConnection(
      connectionId,
      { refreshToken: lateToken },
      { expectedRefreshToken: oldToken }
    );
  } finally {
    console.warn = realWarn;
  }

  assert.equal(skipped, null);
  assert.equal(warnings.length, 1, "the skipped write logs one line");
  const line = JSON.stringify(warnings[0]);
  assert.ok(line.includes(connectionId), "the line names the connection");
  for (const token of [oldToken, newerToken, lateToken]) {
    assert.ok(!line.includes(token), "the line carries no token value");
  }
});

test("a refresh that fails after the lane timeout logs the connection id and no token", async () => {
  setRefreshLaneMaxMsForTest(50);
  const presented = fixtureToken("presented");
  const connectionId = "conn-late-failure";
  // Two parameters, like the health check's log: anything after the message is dropped.
  const warnings: string[][] = [];
  const log = {
    warn: (tag: string, msg: string) => void warnings.push([tag, msg]),
    error() {},
  };
  let failLate!: () => void;
  const result = await serializeRefresh(
    "claude",
    () =>
      new Promise((_resolve, reject) => {
        failLate = () => reject(new Error("upstream said no for " + presented));
      }),
    log,
    () => undefined,
    connectionId
  );
  assert.equal(result, null, "the caller sees the lane timeout as a refresh failure");
  failLate();
  for (let attempt = 0; attempt < 100 && warnings.length === 0; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 5));
  }

  assert.equal(warnings.length, 1, "the late failure logs one line");
  const line = JSON.stringify(warnings[0]);
  assert.ok(line.includes(connectionId), "the line names the connection");
  assert.ok(line.includes("(Error)"), "the line names the error type");
  assert.ok(!line.includes(presented), "the line carries no token value");
});
