import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { fileURLToPath } from "node:url";

import {
  GENERATED_ARTIFACT_TAG,
  defaultGeneratedArtifactChecks,
  missingE2eTimings,
  runGeneratedArtifactChecks,
} from "../../scripts/check/check-generated-artifacts.mjs";
import { README_DIAGRAMS } from "../../scripts/docs/gen-readme-diagrams.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const noArgs = ["node", "script"];
const PR_ENV = { GITHUB_EVENT_NAME: "pull_request", GITHUB_HEAD_REF: "feat/x" };
const HERO = "docs/diagrams/readme-hero.svg";
const BUDGET = "docs/diagrams/free-tier-budget.svg";
const E2E_TIMINGS = "config/quality/e2e-timings.json";

// Two fake artifacts: the hero matches its generator, the budget card is stale.
const fakeChecks = () => {
  const calls: string[] = [];
  const checks = [
    {
      path: HERO,
      verify: async () => {
        calls.push(HERO);
        return null;
      },
    },
    {
      path: BUDGET,
      verify: async () => {
        calls.push(BUDGET);
        return `${BUDGET} is stale — regenerate with \`npm run docs:readme-diagrams\``;
      },
    },
  ];
  return { checks, calls };
};

function capture() {
  const lines: string[] = [];
  return { lines, log: (line: string) => lines.push(line) };
}

test("release mode judges every generated artifact and fails on a stale one", async () => {
  const { checks, calls } = fakeChecks();
  const { lines, log } = capture();
  const res = await runGeneratedArtifactChecks({ checks, argv: noArgs, env: {}, log });
  assert.deepEqual(calls, [HERO, BUDGET]);
  assert.deepEqual(res.failed, [BUDGET]);
  assert.match(lines.join("\n"), /mode=release \(auto: local run\); judging all 2 generated/);
  assert.match(lines.join("\n"), /✗ docs\/diagrams\/free-tier-budget\.svg is stale/);
});

test("pr mode leaves an artifact the change did not edit to the release refresh", async () => {
  const { checks, calls } = fakeChecks();
  const { lines, log } = capture();
  const res = await runGeneratedArtifactChecks({
    checks,
    argv: noArgs,
    env: PR_ENV,
    changedFiles: ["src/shared/constants/providers.ts"],
    log,
  });
  assert.deepEqual(calls, []);
  assert.deepEqual(res.failed, []);
  assert.deepEqual(res.skipped, [HERO, BUDGET]);
  assert.match(
    lines.join("\n"),
    new RegExp(`^\\${GENERATED_ARTIFACT_TAG} SKIP reason=pr-mode — `, "m")
  );
});

test("pr mode judges an artifact the change edited (a hand edit or stale regeneration fails)", async () => {
  const { checks, calls } = fakeChecks();
  const { log } = capture();
  const res = await runGeneratedArtifactChecks({
    checks,
    argv: noArgs,
    env: PR_ENV,
    changedFiles: [BUDGET, "scripts/docs/gen-readme-free-tier-budget.mjs"],
    log,
  });
  assert.deepEqual(calls, [BUDGET]);
  assert.deepEqual(res.failed, [BUDGET]);
});

test("a stale artifact is annotated with its path", async () => {
  const { checks } = fakeChecks();
  const { lines, log } = capture();
  await runGeneratedArtifactChecks({
    checks,
    argv: [...noArgs, "--mode=pr"],
    env: { GITHUB_ACTIONS: "true" },
    changedFiles: [HERO, BUDGET],
    log,
  });
  const problem = `${BUDGET} is stale — regenerate with \`npm run docs:readme-diagrams\``;
  const annotation = `::error file=${BUDGET},title=check:generated-artifacts: stale::${problem}`;
  const stale = lines.indexOf(`${GENERATED_ARTIFACT_TAG} ✗ ${problem}`);
  assert.ok(stale >= 0);
  assert.equal(lines[stale + 1], annotation);
  assert.deepEqual(
    lines.filter((line) => line.startsWith("::error")),
    [annotation]
  );
});

test("stale artifact annotations are capped at ten and only emitted in Actions", async () => {
  const changedFiles = Array.from({ length: 11 }, (_, i) => `docs/diagrams/stale-${i}.svg`);
  const checks = changedFiles.map((file) => ({
    path: file,
    verify: async () => `${file} is stale`,
  }));
  for (const [env, count] of [
    [{ GITHUB_ACTIONS: "true" }, 10],
    [{}, 0],
  ] as const) {
    const { lines, log } = capture();
    await runGeneratedArtifactChecks({
      checks,
      argv: [...noArgs, "--mode=pr"],
      env,
      changedFiles,
      log,
    });
    assert.equal(lines.filter((line) => line.startsWith(`${GENERATED_ARTIFACT_TAG} ✗`)).length, 11);
    assert.equal(lines.filter((line) => line.startsWith("::error")).length, count);
  }
});

test("an unresolved --pinned-base fails before judging any generated artifacts", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gen-artifacts-pinned-"));
  try {
    const { checks, calls } = fakeChecks();
    const { lines, log } = capture();
    await assert.rejects(
      runGeneratedArtifactChecks({
        checks,
        argv: [...noArgs, "--mode=pr", "--pinned-base=deadbeef"],
        env: { GITHUB_ACTIONS: "true" },
        cwd: dir,
        log,
      }),
      /could not resolve pinned base deadbeef/
    );
    assert.deepEqual(calls, []);
    assert.deepEqual(lines, []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("pr mode without a diff base fails closed: every artifact is judged", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gen-artifacts-nobase-"));
  try {
    const { checks, calls } = fakeChecks();
    const { lines, log } = capture();
    const res = await runGeneratedArtifactChecks({
      checks,
      argv: noArgs,
      env: { ...PR_ENV, BASE_SHA: "deadbeef" },
      cwd: dir,
      log,
    });
    assert.deepEqual(calls, [HERO, BUDGET]);
    assert.deepEqual(res.failed, [BUDGET]);
    assert.match(lines.join("\n"), /no diff base .* judging all 2 .*fail-closed/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("missingE2eTimings lists the specs without an entry", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gen-artifacts-e2e-"));
  try {
    fs.mkdirSync(path.join(dir, "config", "quality"), { recursive: true });
    fs.mkdirSync(path.join(dir, "tests", "e2e"), { recursive: true });
    fs.writeFileSync(
      path.join(dir, "config", "quality", "e2e-timings.json"),
      JSON.stringify({ _meta: "x", "a.spec.ts": 1 })
    );
    for (const f of ["a.spec.ts", "b.spec.ts", "helper.ts"]) {
      fs.writeFileSync(path.join(dir, "tests", "e2e", f), "");
    }
    assert.deepEqual(missingE2eTimings(dir), ["b.spec.ts"]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

async function runWithE2eTimingChange(
  t: TestContext,
  {
    addedSpec,
    pinned = true,
    baseHasTimings = true,
  }: { addedSpec?: string; pinned?: boolean; baseHasTimings?: boolean } = {}
) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gen-artifacts-timing-change-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }));
  const git = (...args: string[]) =>
    execFileSync("git", args, {
      cwd: dir,
      encoding: "utf8",
      env: {
        PATH: process.env.PATH,
        GIT_CONFIG_GLOBAL: "/dev/null",
        GIT_CONFIG_NOSYSTEM: "1",
        GIT_AUTHOR_NAME: "test",
        GIT_AUTHOR_EMAIL: "test@example.invalid",
        GIT_COMMITTER_NAME: "test",
        GIT_COMMITTER_EMAIL: "test@example.invalid",
      },
    }).trim();
  function commit(message: string, parent?: string) {
    git("add", "--", ".");
    const parents = parent ? ["-p", parent] : [];
    const sha = git("commit-tree", git("write-tree"), "-m", message, ...parents);
    git("update-ref", "HEAD", sha);
    return sha;
  }

  git("init", "-q");
  fs.mkdirSync(path.join(dir, "config", "quality"), { recursive: true });
  fs.mkdirSync(path.join(dir, "tests", "e2e"), { recursive: true });
  for (const spec of ["a.spec.ts", "timed.spec.ts"]) {
    fs.writeFileSync(path.join(dir, "tests", "e2e", spec), "");
  }
  if (baseHasTimings) {
    fs.writeFileSync(path.join(dir, E2E_TIMINGS), JSON.stringify({ "timed.spec.ts": 1 }));
  }
  const base = commit("base");

  if (addedSpec) {
    fs.writeFileSync(path.join(dir, "tests", "e2e", addedSpec), "");
  }
  fs.writeFileSync(path.join(dir, E2E_TIMINGS), JSON.stringify({ "timed.spec.ts": 2 }));
  commit("head", base);

  const { lines, log } = capture();
  const run = runGeneratedArtifactChecks({
    checks: await defaultGeneratedArtifactChecks(dir),
    // Without a pinned base the gate finds its base by merge-base, as in Lint.
    argv: [...noArgs, "--mode=pr", ...(pinned ? [`--pinned-base=${base}`] : [])],
    env: pinned ? { CI: "true" } : { CI: "true", BASE_SHA: base },
    cwd: dir,
    log,
  });
  return { run, lines };
}

async function judgeE2eTimingChange(
  t: TestContext,
  opts?: Parameters<typeof runWithE2eTimingChange>[1]
) {
  const { run, lines } = await runWithE2eTimingChange(t, opts);
  const result = await run;
  return { result, output: lines.join("\n") };
}

test("an e2e spec already missing on the base is not this change's failure", async (t) => {
  const { result, output } = await judgeE2eTimingChange(t);
  assert.deepEqual(result.judged, [E2E_TIMINGS]);
  assert.deepEqual(result.failed, []);
  assert.match(output, /^\[generated-artifacts\] OK /m);
});

test("an e2e spec the change adds without timings still fails", async (t) => {
  const { result, output } = await judgeE2eTimingChange(t, { addedSpec: "b.spec.ts" });
  assert.deepEqual(result.failed, [E2E_TIMINGS]);
  assert.match(output, /misses 1 spec\(s\): b\.spec\.ts — run/);
  assert.doesNotMatch(output, /a\.spec\.ts/);
  assert.match(output, /^\[generated-artifacts\] FAIL /m);
});

test("without a pinned base (Lint) a spec the base already missed still fails, as before", async (t) => {
  const { result, output } = await judgeE2eTimingChange(t, { pinned: false });
  assert.deepEqual(result.failed, [E2E_TIMINGS]);
  assert.match(output, /misses 1 spec\(s\): a\.spec\.ts — run/);
});

test("a pinned base whose timings cannot be read ends the gate with an error, never a FAIL", async (t) => {
  const { run, lines } = await runWithE2eTimingChange(t, { baseHasTimings: false });
  await assert.rejects(run, /e2e-timings\.json/);
  assert.equal(
    lines.some((line) => line.includes("FAIL")),
    false,
    lines.join("\n")
  );
});

test("the default checks cover every README diagram plus the e2e timings seed", async () => {
  const checks = await defaultGeneratedArtifactChecks(root);
  assert.deepEqual(
    checks.map((c: { path: string }) => c.path),
    [...README_DIAGRAMS.map((d) => d.out), "config/quality/e2e-timings.json"]
  );
});
