import test from "node:test";
import assert from "node:assert/strict";
import { shouldProvisionStorageKey } from "../../bin/cli/utils/storageKeyProvision.mjs";

// argv shape is [node, script, ...args]
const argv = (...args: string[]) => ["node", "omniroute", ...args];

test("storage key: informational commands do NOT provision a key", () => {
  assert.equal(shouldProvisionStorageKey(argv("--version")), false);
  assert.equal(shouldProvisionStorageKey(argv("-V")), false);
  assert.equal(shouldProvisionStorageKey(argv("--help")), false);
  assert.equal(shouldProvisionStorageKey(argv("-h")), false);
  assert.equal(shouldProvisionStorageKey(argv("help")), false);
  assert.equal(shouldProvisionStorageKey(argv("completion")), false);
});

test("storage key: bare `omniroute` provisions (serve is the default command)", () => {
  // No args → Commander runs the isDefault `serve` command, which needs the key.
  assert.equal(shouldProvisionStorageKey(argv()), true);
});

test("storage key: --help/--version anywhere in the args still skips", () => {
  assert.equal(shouldProvisionStorageKey(argv("serve", "--help")), false);
  assert.equal(shouldProvisionStorageKey(argv("keys", "list", "-h")), false);
  assert.equal(shouldProvisionStorageKey(argv("--lang", "en", "--version")), false);
});

test("storage key: real commands DO provision (preserves #1622 persistence)", () => {
  assert.equal(shouldProvisionStorageKey(argv("serve")), true);
  assert.equal(shouldProvisionStorageKey(argv("keys", "list")), true);
  assert.equal(shouldProvisionStorageKey(argv("providers")), true);
  assert.equal(shouldProvisionStorageKey(argv("serve", "--port", "20128")), true);
  // global --lang option before a real command must not suppress provisioning
  assert.equal(shouldProvisionStorageKey(argv("--lang", "en", "serve")), true);
});

test("runtime check: uninstall runs on any Node.js, other commands need a supported one", async () => {
  const { shouldValidateCliRuntime } = await import("../../bin/cli/utils/storageKeyProvision.mjs");
  assert.equal(shouldValidateCliRuntime(argv("uninstall")), false);
  assert.equal(shouldValidateCliRuntime(argv("uninstall", "--full", "--yes")), false);
  assert.equal(shouldValidateCliRuntime(argv("--lang", "pt-BR", "uninstall")), false);
  assert.equal(shouldValidateCliRuntime(argv("--output=json", "uninstall")), false);
  assert.equal(shouldValidateCliRuntime(argv("--", "uninstall")), false);

  assert.equal(shouldValidateCliRuntime(argv()), true);
  assert.equal(shouldValidateCliRuntime(argv("serve")), true);
  // Only the command counts: a value that reads "uninstall" does not skip the check.
  assert.equal(shouldValidateCliRuntime(argv("--context", "uninstall", "serve")), true);
});

test("storage key: defensive on non-array input → fail-safe to provisioning", () => {
  // Non-array argv collapses to [] → treated as a bare invocation (default serve),
  // so it provisions. Fail-safe: better to have the key than to skip it.
  // @ts-expect-error intentional bad input
  assert.equal(shouldProvisionStorageKey(undefined), true);
});

test("storage key: only the parsed native Antigravity commands skip provisioning", () => {
  assert.equal(
    shouldProvisionStorageKey(argv("-q", "--output=json", "--", "runtime", "update-agy")),
    false
  );
  assert.equal(shouldProvisionStorageKey(argv("--context", "runtime", "usage", "agy")), false);
  assert.equal(shouldProvisionStorageKey(argv("--context", "runtime", "serve")), true);
  assert.equal(shouldProvisionStorageKey(argv("runtime", "check")), true);
  assert.equal(shouldProvisionStorageKey(argv("usage", "quota")), true);
});
