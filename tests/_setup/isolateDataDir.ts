// Test-only DATA_DIR isolation.
//
// Loaded via `node --import ./tests/_setup/isolateDataDir.ts` from the test/mutation
// invocations (package.json test scripts, stryker.conf.mjs tap.nodeArgs, the
// quality.yml TIA step, and the CI test jobs) — NEVER from production. It MUST stay
// out of open-sse/utils/setupPolyfill.ts, which is also imported by production
// (bin/omniroute.mjs, proxyFetch.ts, proxyDispatcher.ts) where redirecting DATA_DIR
// would point the live SQLite DB at a throwaway temp dir.
//
// Why: node:test spawns a process per test file and Stryker spawns one per sandbox,
// but every process resolves DATA_DIR to the SAME default (~/.omniroute) when the env
// var is unset (see src/lib/dataPaths.ts::resolveDataDir). Concurrent processes then
// open the SAME on-disk storage.sqlite, causing cross-file state races: SQLite lock
// contention that hangs `test:unit` under high `--test-concurrency`, and the
// non-deterministic baseline that forced Stryker to `concurrency: 1`.
//
// Giving each process its own DATA_DIR under the OS temp dir removes the shared file,
// so concurrent test processes never collide. Tests that set DATA_DIR explicitly keep
// winning — this only fills in an isolated default when none was chosen.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import "./modelLifecycleClock.ts";

// File logger worker threads can outlive a test's temporary DATA_DIR cleanup and then
// raise ENOENT/ENOTEMPTY after the test has already passed. Keep the global test default
// console-only; tests that cover file logging explicitly set APP_LOG_TO_FILE themselves.
process.env.APP_LOG_TO_FILE ||= "false";

// `node --test --test-force-exit` exits each test-file child as soon as its known tests finish,
// without flushing the child->runner stdout pipe (nodejs/node#64833; fix proposed in
// nodejs/node#64875, unreleased). Pipe writes are asynchronous on POSIX, so the tail of the
// file's report is dropped and the runner silently reports fewer tests. Node 22 and 26 are
// affected too. Blocking writes close the race; this only runs inside runner-spawned children
// (NODE_TEST_CONTEXT=child-v8), never in the runner itself (the runner's own piped stdout can
// still lose its tail; nothing parses it, and the regression test writes it to a file) or under
// Stryker. Remove once every supported Node line ships the upstream fix. Guarded by
// tests/unit/test-force-exit-report-flush.test.ts.
if (process.env.NODE_TEST_CONTEXT?.startsWith("child")) {
  (
    process.stdout as unknown as { _handle?: { setBlocking?: (blocking: boolean) => void } }
  )._handle?.setBlocking?.(true);
}

if (!process.env.DATA_DIR) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-"));
  process.env.DATA_DIR = dir;

  // Best-effort cleanup so a long suite run does not leak hundreds of temp DBs.
  process.on("exit", () => {
    try {
      fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {
      // ignore — the OS reaps its temp dir eventually.
    }
  });
}

// Plugin-dir guard: the plugin scanner (src/lib/plugins/scanner.ts) resolves its directory
// from OMNIROUTE_PLUGINS_DIR, else from HOME, which would point every test process at the
// developer's real ~/.omniroute/plugins (scanned, and loaded, by the chat pipeline). Keep it
// under the isolated DATA_DIR unless the caller already chose a directory; a blank value
// counts as unset, matching the scanner's own trim.
process.env.OMNIROUTE_PLUGINS_DIR =
  process.env.OMNIROUTE_PLUGINS_DIR?.trim() || path.join(process.env.DATA_DIR!, "plugins");

// System-trust guard: the suite must NEVER mutate the OS trust store. On a
// persistent self-hosted runner the cert-flow integration test installed a fake
// 105-byte PEM into /usr/local/share/ca-certificates and update-ca-certificates
// baked it into the bundle, breaking ALL system TLS on the VM (2026-07-05).
// installCert/uninstallCert/installTproxyCa/uninstallTproxyCa no-op under this.
process.env.OMNIROUTE_SKIP_SYSTEM_TRUST = "1";

// Browser-spawn guard: the Adobe Firefly session warm (adobeFireflySession.ts)
// spawns the SYSTEM Chrome with --remote-debugging-port whenever a test reaches it
// without a valid user JWT — which any mocked-fetch test does by construction.
// Per-call-site allowBrowserRefresh/tryBrowser flags are not enough: the warm is also
// reachable indirectly via client/handler paths, so the guard must be global.
// ||= (not =) so a browser-path integration test can still opt back in. The
// hard `= "0"` override (tests/_setup/disableAdobeBrowser.ts, #14876) is imported
// directly by the Firefly unit files only — importing it here would erase that opt-in.
process.env.ADOBE_FIREFLY_BROWSER_REFRESH ||= "0";

// DNS-write guard: the suite must NEVER mutate /etc/hosts. Tests that exercise
// the real MITM path call addDNSEntries(); this env var makes it a no-op.
process.env.OMNIROUTE_SKIP_DNS_WRITE = "1";

// Catalog cold-build bound: the models catalog waits CATALOG_BUILD_TIMEOUT_MS (25 s by default,
// sized for a real deployment) for a cold build, then answers 503 `catalog_build_timeout`. In a
// test process most of that first build is tsx compiling the modules the builder imports on
// demand, with V8 coverage on and other test files running beside it, so a loaded runner can cross
// the bound while the catalog itself is fine. The suites read the catalog for its contents, not its
// latency. Tests of the bound set their own value (12627, catalog-cache-bounds, issue-13389), and
// ||= keeps any value the caller chose. Guarded by tests/unit/isolate-datadir.test.ts.
process.env.CATALOG_BUILD_TIMEOUT_MS ||= "120000";
