import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { parse } from "yaml";

const action = parse(
  readFileSync(new URL("../../../.github/actions/npm-ci-retry/action.yml", import.meta.url), "utf8")
) as { runs: { steps: Array<{ name?: string; shell?: string; run?: string }> } };
const install = action.runs.steps.find((step) => step.name?.startsWith("npm ci"));

function runInstall(codes: number[]) {
  assert.equal(install?.shell, "bash");
  assert.ok(install?.run);
  // Execute the actual composite shell. Only npm/network and sleep cross the fixture boundary.
  const result = spawnSync(
    "bash",
    [
      "--noprofile",
      "--norc",
      "-eo",
      "pipefail",
      "-c",
      `
    IFS=, read -r -a codes <<< "$FIXTURE_NPM_CODES"
    attempt_count=0
    npm() {
      local code="\${codes[$attempt_count]:-99}"
      attempt_count=$((attempt_count + 1))
      printf 'ATTEMPT:%s\\n' "$*"
      return "$code"
    }
    sleep() { printf 'DELAY:%s\\n' "$*"; }
    ${install.run}
  `,
    ],
    {
      env: { ...process.env, FIXTURE_NPM_CODES: codes.join(",") },
      encoding: "utf8",
      timeout: 5_000,
    }
  );
  assert.equal(result.error, undefined);
  return {
    ...result,
    attempts: result.stdout.split("\n").filter((line) => line.startsWith("ATTEMPT:")),
    delays: result.stdout.split("\n").filter((line) => line.startsWith("DELAY:")),
  };
}

test("exhausted npm ci retries fail the composite with the last install exit", () => {
  const result = runInstall([41, 42, 43]);
  assert.equal(result.status, 43, result.stderr);
  assert.equal(result.attempts.length, 3);
  assert.deepEqual(result.delays, ["DELAY:20", "DELAY:40"]);
  assert.ok(result.attempts.every((line) => /^ATTEMPT:ci(?: |$)/.test(line)));
});

test("a deterministic install failure never becomes a successful cache miss", () => {
  assert.equal(runInstall([42, 42, 42]).status, 42);
});

test("a successful retry stops further installs", () => {
  const result = runInstall([42, 0, 43]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.attempts.length, 2);
  assert.deepEqual(result.delays, ["DELAY:20"]);
});

test("an initial successful install does not wait or retry", () => {
  const result = runInstall([0]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.attempts.length, 1);
  assert.deepEqual(result.delays, []);
});

// The npm self-install of the "Select the lockfile-compatible npm version" step reaches the
// registry too: one EIDLETIMEOUT there failed a whole E2E shard of merge-queue batch b164
// (2026-12-02) before any test ran. It retries like the npm ci step above.
const selectNpm = action.runs.steps.find((step) => (step as { id?: string }).id === "npm");
const PINNED = JSON.parse(
  readFileSync(new URL("../../../config/ci/toolchain.json", import.meta.url), "utf8")
).npm as string;

// The b164 log, verbatim but for the timestamps.
const EIDLETIMEOUT_LINES = [
  "npm error code EIDLETIMEOUT",
  "npm error errno EIDLETIMEOUT",
  "npm error Invalid response body while trying to fetch https://registry.npmjs.org/npm: " +
    "Idle timeout reached for host `registry.npmjs.org:443`",
];

/**
 * Runs the step's real script as GitHub does (bash -e -o pipefail) in a scratch checkout with a
 * fake `npm` and a fake `sleep` first on PATH. `codes` are the exits of the successive
 * `npm install --global` calls (an exit != 0 prints the EIDLETIMEOUT lines); a call past the list
 * exits 99.
 */
function runSelectNpm(initial: string, codes: number[]) {
  assert.equal(selectNpm?.shell, "bash");
  assert.ok(selectNpm?.run);
  const dir = mkdtempSync(join(tmpdir(), "omni-npm-self-install-"));
  try {
    const bin = join(dir, "bin");
    mkdirSync(join(dir, "config/ci"), { recursive: true });
    mkdirSync(bin);
    writeFileSync(join(dir, "config/ci/toolchain.json"), JSON.stringify({ npm: PINNED }));
    writeFileSync(join(dir, "version"), initial);
    writeFileSync(join(dir, "calls"), "");
    writeFileSync(join(dir, "eidletimeout.log"), `${EIDLETIMEOUT_LINES.join("\n")}\n`);
    writeFileSync(
      join(bin, "npm"),
      `#!/usr/bin/env bash
set -u
state="$FAKE_NPM_STATE"
if [ "$1" = "--version" ]; then cat "$state/version"; exit 0; fi
if [ "$1" != "install" ] || [ "$2" != "--global" ]; then echo "unexpected: npm $*" >&2; exit 98; fi
n=$(cat "$state/count" 2>/dev/null || echo 0)
echo $((n + 1)) > "$state/count"
IFS=, read -r -a codes <<< "$FAKE_NPM_INSTALL_CODES"
code="\${codes[$n]:-99}"
printf 'INSTALL:%s\\n' "$*" >> "$state/calls"
if [ "$code" != "0" ]; then
  cat "$state/eidletimeout.log" >&2
  exit "$code"
fi
printf '%s' "\${3#npm@}" > "$state/version"
`
    );
    writeFileSync(
      join(bin, "sleep"),
      `#!/usr/bin/env bash\nprintf 'DELAY:%s\\n' "$*" >> "$FAKE_NPM_STATE/calls"\n`
    );
    chmodSync(join(bin, "npm"), 0o755);
    chmodSync(join(bin, "sleep"), 0o755);
    const result = spawnSync(
      "bash",
      ["--noprofile", "--norc", "-e", "-o", "pipefail", "-c", selectNpm.run],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 10_000,
        env: {
          ...process.env,
          PATH: [bin, dirname(process.execPath), process.env.PATH].join(":"),
          FAKE_NPM_STATE: dir,
          FAKE_NPM_INSTALL_CODES: codes.join(","),
          GITHUB_OUTPUT: join(dir, "outputs"),
        },
      }
    );
    assert.equal(result.error, undefined);
    const calls = readFileSync(join(dir, "calls"), "utf8").split("\n").filter(Boolean);
    let outputs = "";
    try {
      outputs = readFileSync(join(dir, "outputs"), "utf8");
    } catch {
      // no output written: the step failed before its last line
    }
    return { status: result.status, stderr: result.stderr, calls, outputs };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const installCall = (version: string) =>
  `INSTALL:install --global npm@${version} --ignore-scripts --no-audit --no-fund`;

test("every npm install --global of the npm selection step runs under the retry", () => {
  const script = String(selectNpm?.run);
  const lines = script.split("\n");
  const installs = lines.flatMap((line, i) => (/\bnpm install\b/.test(line) ? [i] : []));
  assert.equal(installs.length, 1, "one npm install, inside the retry function");
  const fn = /^(\s*)([A-Za-z_][\w]*)\(\)\s*\{\s*$/;
  const start = lines.findIndex((line) => fn.test(line));
  assert.ok(start >= 0, "the step defines a retry function");
  const [, indent, name] = fn.exec(lines[start]) ?? [];
  const end = lines.findIndex((line, i) => i > start && line === `${indent}}`);
  assert.ok(start < installs[0] && installs[0] < end, "npm install sits inside the function");
  const body = lines.slice(start, end).join("\n");
  assert.match(body, /max_attempts=3\b/);
  assert.match(body, /delay_seconds=20\b/);
  assert.match(body, /delay_seconds=\$\(\(delay_seconds \* 2\)\)/);
  assert.match(
    lines[installs[0]],
    /npm install --global "\$@" --ignore-scripts --no-audit --no-fund/
  );
  const calls = lines.slice(end + 1).filter((line) => new RegExp(`^\\s*${name}\\b`).test(line));
  assert.deepEqual(
    calls.map((line) => line.trim()),
    [`${name} npm@10.9.8`, `${name} "npm@$expected"`]
  );
});

test("one registry timeout of the npm self-install is retried and the step succeeds", () => {
  const result = runSelectNpm("10.9.8", [1, 0]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.calls, [installCall(PINNED), "DELAY:20", installCall(PINNED)]);
  assert.match(result.stderr, /EIDLETIMEOUT/);
  assert.equal(result.outputs, `version=${PINNED}\n`);
});

test("three registry timeouts in a row fail the step with npm's exit", () => {
  const result = runSelectNpm("10.9.8", [1, 1, 7]);
  assert.equal(result.status, 7, result.stderr);
  assert.deepEqual(result.calls, [
    installCall(PINNED),
    "DELAY:20",
    installCall(PINNED),
    "DELAY:40",
    installCall(PINNED),
  ]);
  assert.equal(result.outputs, "");
});

test("the 10.9.8 bootstrap and the pinned install each get their own retries", () => {
  const result = runSelectNpm("10.9.7", [1, 0, 1, 1, 0]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.calls, [
    installCall("10.9.8"),
    "DELAY:20",
    installCall("10.9.8"),
    installCall(PINNED),
    "DELAY:20",
    installCall(PINNED),
    "DELAY:40",
    installCall(PINNED),
  ]);
  assert.equal(result.outputs, `version=${PINNED}\n`);
});

test("the pinned npm already in place installs nothing and never waits", () => {
  const result = runSelectNpm(PINNED, []);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.calls, []);
  assert.equal(result.outputs, `version=${PINNED}\n`);
});
