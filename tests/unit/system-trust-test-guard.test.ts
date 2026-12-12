// Guard: the test suite must NEVER touch the OS trust store. On 2026-07-05 the
// integration test "POST /cert: installs trust when cert exists" ran the REAL
// install path on a persistent self-hosted runner and wrote a 105-byte fake PEM
// into /usr/local/share/ca-certificates — update-ca-certificates then baked the
// invalid entry into ca-certificates.crt and broke ALL system TLS on the VM
// (curl error 77, apt cert failures, corrupted artifact downloads). Hosted
// runners are ephemeral, so the same write went unnoticed for months.
//
// OMNIROUTE_SKIP_SYSTEM_TRUST=1 (set globally in tests/_setup/isolateDataDir.ts)
// makes installCert/uninstallCert no-ops before any filesystem/spawn work.
//
// 2026-11-30: this very file, run on its own (`node --import tsx/esm --test <file>`,
// without the isolateDataDir setup), installed its fake PEM on a devbox and broke
// curl again. It now sets the guard itself before it loads install.ts, so running
// it alone cannot reach the OS trust store.
const GUARD_FROM_SETUP = process.env.OMNIROUTE_SKIP_SYSTEM_TRUST;
process.env.OMNIROUTE_SKIP_SYSTEM_TRUST = "1";

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Loaded after the guard is set: a static import would be hoisted above the line
// that sets it.
const { installCert } = await import("../../src/mitm/cert/install.ts");

const FAKE_PEM =
  "-----BEGIN CERTIFICATE-----\nMIIBpDCCAQ2gAwIBAgIUFakeGuardCertXX==\n-----END CERTIFICATE-----\n";

test("isolateDataDir setup exports the system-trust guard for every test process", () => {
  assert.equal(
    GUARD_FROM_SETUP,
    "1",
    "run unit tests through the npm scripts, which import tests/_setup/isolateDataDir.ts"
  );
});

test("installCert checks the guard before it inspects or repairs the installed cert", () => {
  // checkCertInstalled() is followed by ensureSystemCertMode(), which can run
  // `sudo chmod` on the system copy. The guard has to come first, or a matching
  // fake cert already in the store reaches sudo under the guard.
  const source = fs.readFileSync(path.resolve("src/mitm/cert/install.ts"), "utf8");
  const body = source.slice(source.indexOf("export async function installCert("));
  const guardAt = body.indexOf('process.env.OMNIROUTE_SKIP_SYSTEM_TRUST === "1"');
  const checkAt = body.indexOf("checkCertInstalled(certPath)");
  assert.ok(guardAt > 0 && checkAt > 0, "installCert keeps both the guard and the check");
  assert.ok(guardAt < checkAt, "the guard must run before checkCertInstalled/ensureSystemCertMode");
});

test("installCert under the guard skips the OS mutation but keeps input contracts", async () => {
  // Contract preserved: a missing cert file still throws (agent-bridge fallback
  // #4546 depends on it to build the environment-skip result).
  await assert.rejects(() => installCert("", "/nonexistent/omniroute-guard-test.pem"));

  // With a REAL (fake-content) cert file, the un-guarded path would go on to
  // sudo/update-ca-certificates — under the guard it must resolve without
  // mutating the OS trust store (this exact write bricked the VM's TLS).
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-trust-guard-"));
  const pem = path.join(dir, "omniroute-guard-test.pem");
  fs.writeFileSync(pem, FAKE_PEM);
  const logs: string[] = [];
  const originalLog = console.log;
  console.log = (...args: unknown[]) => {
    logs.push(args.map(String).join(" "));
  };
  try {
    await installCert("", pem);
  } finally {
    console.log = originalLog;
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
  assert.ok(
    logs.some((line) => line.includes("skipping OS trust-store mutation")),
    `installCert must stop at the guard, got: ${JSON.stringify(logs)}`
  );
});
