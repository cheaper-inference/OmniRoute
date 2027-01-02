import assert from "node:assert/strict";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import test, { type TestContext } from "node:test";

import { detectRestrictedEnvironment, getEnvBanner } from "../../bin/cli/utils/environment.mjs";

function probe(t: TestContext, tty: boolean, marker: boolean, cgroup: string | Error) {
  const env = process.env;
  const stdin = process.stdin;
  const descriptor = Object.getOwnPropertyDescriptor(stdin, "isTTY");
  const read = t.mock.method(fs, "readFileSync", () => {
    if (cgroup instanceof Error) throw cgroup;
    return cgroup;
  });
  t.mock.method(fs, "existsSync", (path: fs.PathLike) =>
    path === "/.dockerenv" ? marker : path === "/proc/1/cgroup"
  );
  try {
    syncBuiltinESMExports();
    process.env = { ...env };
    for (const key of [
      "CODESPACES",
      "GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN",
      "WSL_DISTRO_NAME",
      "WSL_INTEROP",
      "GITPOD_WORKSPACE_ID",
      "REPL_ID",
      "REPL_SLUG",
      "CI",
    ])
      delete process.env[key];
    Object.defineProperty(stdin, "isTTY", { configurable: true, value: tty });
    return {
      result: detectRestrictedEnvironment(),
      banner: getEnvBanner(),
      reads: read.mock.callCount(),
    };
  } finally {
    process.env = env;
    t.mock.restoreAll();
    syncBuiltinESMExports();
    if (descriptor) Object.defineProperty(stdin, "isTTY", descriptor);
    else Reflect.deleteProperty(stdin, "isTTY");
  }
}

test("the Docker marker takes precedence over a terminal without reading cgroups", (t) => {
  const { result, reads } = probe(t, true, true, "");
  assert.equal(reads, 0);
  assert.deepEqual(result, { type: "docker", canOpenBrowser: false, canUseTray: false });
});

test("Docker cgroup membership is recognized without a marker file", (t) => {
  const { result, banner } = probe(t, true, false, "0::/docker/example");
  assert.equal(result.type, "docker");
  assert.equal(banner, "[docker] limited environment detected");
});

test("an unreadable cgroup falls back to desktop for a terminal", (t) => {
  const { result, banner, reads } = probe(t, true, false, new Error("unavailable"));
  assert.ok(reads > 0);
  assert.deepEqual(result, { type: "desktop", canOpenBrowser: true, canUseTray: true });
  assert.equal(banner, null);
});

test("an unreadable cgroup keeps non-interactive input restricted", (t) => {
  const { result } = probe(t, false, false, new Error("unavailable"));
  assert.deepEqual(result, { type: "non-interactive", canOpenBrowser: false, canUseTray: false });
});
