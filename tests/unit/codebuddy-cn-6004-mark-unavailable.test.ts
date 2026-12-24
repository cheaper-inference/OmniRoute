// CodeBuddy CN code 6004 (frequency limit) on a non-429 status goes through markAccountUnavailable.
// checkFallbackError returns no connection rule scope for it, so auth.ts records the cooldown as a
// lock on the model that hit the limit, on that connection only: the connection stays usable for
// its other models and is not parked.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const testDataDir = mkdtempSync(join(tmpdir(), "omniroute-cbcn-6004-"));
process.env.DATA_DIR = testDataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { clearAllModelLockouts, isModelLocked } =
  await import("../../open-sse/services/accountFallback.ts");

const HOUR = 3_600_000;
// Wall-clock text in UTC+8, the zone the CodeBuddy CN gateway writes in.
const cst = (ms: number) => new Date(ms + 8 * HOUR).toISOString().slice(0, 19).replace("T", " ");

test.after(() => {
  clearAllModelLockouts();
  resetDbInstance();
  rmSync(testDataDir, { recursive: true, force: true });
});

test("codebuddy-cn 403 with code 6004 locks the model on that connection, not the connection", async () => {
  const connection = await createProviderConnection({
    provider: "codebuddy-cn",
    authType: "oauth",
    name: "cbcn-6004",
    accessToken: "cbcn-access",
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(connection.id);
  const body = JSON.stringify({
    code: 6004,
    msg: `超出频率限制，请于 ${cst(Date.now() + 2 * HOUR)} 后重试`,
  });

  await markAccountUnavailable(connectionId, 403, body, "codebuddy-cn", "model-a");

  assert.equal(isModelLocked("codebuddy-cn", connectionId, "model-a"), true);
  assert.equal(isModelLocked("codebuddy-cn", connectionId, "model-b"), false);
  const after = await getProviderConnectionById(connectionId);
  const parkedUntil = after?.rateLimitedUntil ? new Date(after.rateLimitedUntil).getTime() : 0;
  assert.ok(parkedUntil <= Date.now(), `connection parked until ${after?.rateLimitedUntil}`);
});
