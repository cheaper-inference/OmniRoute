// The per-shard coverage merge runs in SHADOW next to the merge that decides: its steps may
// fail without failing a job, run after every step that decides, and nothing reads them.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { load } from "js-yaml";

const read = (path) => readFileSync(new URL("../../../" + path, import.meta.url), "utf8");
const ci = load(read(".github/workflows/ci.yml"));
const unit = ci.jobs["test-unit"];
const coverage = ci.jobs["test-coverage"];
const UNIT_SHADOW = [
  "Merge shard coverage into a partial (shadow)",
  "Upload shard partial coverage (shadow)",
];
const COVERAGE_SHADOW = [
  "Download shard partial coverage (shadow)",
  "Combine partials and compare with the reference (shadow)",
  "Upload shadow comparison",
];
const named = (job, name) => {
  const steps = job.steps.filter((step) => step.name === name);
  assert.equal(steps.length, 1, "one step named " + name);
  return steps[0];
};
const indexOf = (job, name) => job.steps.indexOf(named(job, name));
const commands = (step) =>
  String(step.run ?? "")
    .replace(/\\\n[ \t]{0,40}/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
const SHADOW_WORDS =
  /coverage[_-]partial|coverage-shadow|merge-shard|\bcombine\b|compare-v8-coverage-shadow/;

function assertShadowTail(job, names, deciding) {
  const tail = job.steps.slice(-names.length);
  assert.deepEqual(
    tail.map((step) => step.name),
    names,
    "the shadow steps are the last steps of the job, in this order"
  );
  for (const step of tail) {
    assert.equal(step["continue-on-error"], true, step.name + " may fail without failing the job");
    assert.equal(typeof step["timeout-minutes"], "number", step.name + " has its own ceiling");
    assert.doesNotMatch(String(step.if ?? ""), /always\(\)|failure\(\)|cancelled\(\)/, step.name);
  }
  for (const name of deciding)
    assert.ok(
      indexOf(job, name) < job.steps.length - names.length,
      name + " runs before the shadow"
    );
  // No step that decides mentions the shadow: not in a condition, a command, an input or an id.
  for (const step of job.steps.slice(0, -names.length))
    assert.doesNotMatch(JSON.stringify(step), SHADOW_WORDS, String(step.name ?? step.uses));
  assert.equal(job["continue-on-error"], undefined, "the job itself still fails when it must");
  return tail;
}

test("each unit shard merges its own coverage after it sealed and uploaded the raw artifact", () => {
  const [merge, upload] = assertShadowTail(unit, UNIT_SHADOW, [
    "Package successful shard coverage",
    "Upload complete shard coverage",
    "Preserve raw coverage from failed shards",
  ]);
  const pack = named(unit, "Package successful shard coverage");
  const sealed = / pack \S+ (\S+) /.exec(pack.run)[1];
  // The shard folds the artifact it sealed, with the binding the packaging step used.
  const call = commands(merge).find((line) => line.includes("prepare-v8-coverage.mjs"));
  assert.ok(call, "the merge step calls the preparer");
  assert.ok(
    call.includes(
      "node scripts/ci/prepare-v8-coverage.mjs merge-shard " +
        sealed +
        ' coverage-partial-upload "$TEST_SHARD" "$GITHUB_SHA" "$GITHUB_RUN_ID" "$GITHUB_RUN_ATTEMPT" "$GITHUB_WORKSPACE"'
    ),
    call
  );
  assert.equal(merge.env.TEST_SHARD, pack.env.TEST_SHARD);
  assert.equal(merge.env.NODE_V8_COVERAGE, undefined);
  assert.equal(merge.env.NODE_OPTIONS, named(coverage, "Merge + report + gate").env.NODE_OPTIONS);
  // A failure is announced as a warning with its reason, and the step fails without the job.
  assert.match(
    merge.run,
    /echo "::warning title=Coverage shadow::merge-shard failed on shard \$TEST_SHARD: /
  );
  assert.equal(merge.if, undefined, "only when every step before it passed");
  // The partial is its own artifact, kept for days, and uploaded only when the merge worked.
  assert.match(upload.uses, /^actions\/upload-artifact@[a-f0-9]{40}$/);
  assert.equal(upload.if, "${{ steps." + merge.id + ".outcome == 'success' }}");
  assert.equal(upload.with.name, "coverage-partial-${{ github.run_attempt }}-${{ matrix.shard }}");
  assert.equal(upload.with.path, "coverage-partial-upload/");
  assert.ok(upload.with["retention-days"] <= 7, "short retention");
  const raw = named(unit, "Upload complete shard coverage");
  assert.equal(raw.with.name, "coverage-shard-${{ github.run_attempt }}-${{ matrix.shard }}");
  assert.notEqual(raw.with.path, upload.with.path);
});

test("the unit shard budget grows by the ceilings of its shadow steps", () => {
  // A step ceiling fails only the step. The job ceiling cancels the job, shadow or not, so the
  // steps that decide keep the 35 minutes they had.
  const shadow = unit.steps.slice(-UNIT_SHADOW.length);
  const ceilings = shadow.reduce((sum, step) => sum + step["timeout-minutes"], 0);
  assert.ok(ceilings <= 7, "the shadow may cost a shard at most 7 minutes: " + ceilings);
  assert.ok(
    unit["timeout-minutes"] >= 35 + ceilings,
    unit["timeout-minutes"] + " >= 35 + " + ceilings
  );
});

test("the Coverage job compares the per-shard merge after every step that decides", () => {
  const [download, combine, upload] = assertShadowTail(coverage, COVERAGE_SHADOW, [
    "Select coverage producers for this attempt",
    "Download all shard coverage",
    "Merge + report + gate",
    "Collect coverage metrics",
    "Coverage ratchet",
    "Coverage require-tighten (blocking)",
    "Build coverage summary",
    "Upload coverage artifacts",
  ]);
  for (const step of [download, combine, upload]) {
    assert.equal(step.if, undefined, step.name + " runs only when the report that decides passed");
    assert.equal(step.id, undefined, step.name + " exposes nothing to other steps");
  }
  const ceilings = [download, combine, upload].reduce(
    (sum, step) => sum + step["timeout-minutes"],
    0
  );
  assert.ok(ceilings <= 15, "the shadow may cost the Coverage job at most 15 minutes: " + ceilings);
  // Partials are fetched by name; the raw artifacts the report reads are still fetched by id.
  assert.match(download.uses, /^actions\/download-artifact@[a-f0-9]{40}$/);
  assert.equal(download.with.pattern, "coverage-partial-*");
  assert.equal(download.with["merge-multiple"], false);
  const raw = named(coverage, "Download all shard coverage");
  assert.equal(raw.with["artifact-ids"], "${{ steps.coverage_selection.outputs.artifact_ids }}");
  assert.equal(raw.with.pattern, undefined);
  assert.notEqual(raw.with.path, download.with.path);

  // "combine" takes the producers and the binding "prepare" took.
  const lines = commands(combine);
  const reference = commands(named(coverage, "Merge + report + gate"));
  const binding = (list, operation) => {
    const line = list.find((entry) => entry.includes("prepare-v8-coverage.mjs " + operation + " "));
    assert.ok(line, operation);
    return line
      .split(" " + operation + " ")[1]
      .split(" > ")[0]
      .split(" ")
      .slice(2);
  };
  assert.deepEqual(binding(lines, "combine"), binding(reference, "prepare"));
  const partials = download.with.path.replace("/", "");
  assert.ok(
    lines.some((line) => line.includes(" combine " + partials + " coverage-shadow-verified "))
  );
  assert.equal(combine.env.RUN_HEAD_SHA, named(coverage, "Merge + report + gate").env.RUN_HEAD_SHA);
  assert.equal(combine.env.V8_PREPARE_WORKERS, "1", "one partial in memory at a time");

  // The shadow report: the reporter and the exclusions of the report that decides, no gate.
  const report = (list) => list.find((line) => line.includes("npx c8 report"));
  const flags = (line, prefix) => line.split(" ").filter((part) => part.startsWith(prefix));
  const [shadowReport, decidingReport] = [report(lines), report(reference)];
  assert.deepEqual(flags(shadowReport, "--exclude="), flags(decidingReport, "--exclude="));
  assert.match(shadowReport, /--merge-async\b/);
  assert.match(shadowReport, /--reporter=json-summary\b/);
  assert.match(shadowReport, /--temp-directory coverage-shadow-verified\b/);
  assert.match(shadowReport, /--reports-dir coverage-shadow\b/);
  assert.doesNotMatch(shadowReport, /--check-coverage|--statements|--lines|--functions|--branches/);

  // The comparison reads both sides and writes only under the shadow's own directory.
  const compare = lines.find((line) => line.includes("compare-v8-coverage-shadow.mjs"));
  assert.ok(
    compare.includes(
      "node scripts/ci/compare-v8-coverage-shadow.mjs coverage-shards-verified/coverage-merged.json coverage-shadow-verified/coverage-merged.json coverage/coverage-summary.json coverage-shadow/coverage-summary.json coverage/coverage-preparation.json coverage-shadow/coverage-combination.json coverage-shadow/coverage-shadow-compare.json"
    ),
    compare
  );
  for (const line of lines) {
    assert.doesNotMatch(line, />{1,2} ?coverage\//, "nothing is written into the report: " + line);
    assert.doesNotMatch(line, /--reports-dir coverage(?: |$)/, line);
  }
  assert.match(combine.run, /echo "::warning title=Coverage shadow::\$1"/);
  for (const reason of [
    "combine failed: ",
    "the report of the per-shard aggregate failed",
    "the comparison could not be made",
  ])
    assert.ok(combine.run.includes('warn "' + reason), reason);

  assert.match(upload.uses, /^actions\/upload-artifact@[a-f0-9]{40}$/);
  assert.equal(upload.with.name, "coverage-shadow-compare");
  assert.match(upload.with.path, /^coverage-shadow\/coverage-shadow-compare\.json$/m);
  assert.ok(upload.with["retention-days"] <= 30);
  assert.equal(upload.with["if-no-files-found"], "warn");
  // The artifact other jobs read is the one it was.
  const published = named(coverage, "Upload coverage artifacts");
  assert.doesNotMatch(published.with.path, /shadow|partial/);
});

test("no job, gate or policy reads the shadow", () => {
  const shadowSteps = new Set([
    ...unit.steps.slice(-UNIT_SHADOW.length),
    ...coverage.steps.slice(-COVERAGE_SHADOW.length),
  ]);
  for (const [id, job] of Object.entries(ci.jobs)) {
    const { steps = [], ...rest } = job;
    assert.doesNotMatch(JSON.stringify(rest), SHADOW_WORDS, id + " (job keys)");
    for (const step of steps)
      if (!shadowSteps.has(step))
        assert.doesNotMatch(
          JSON.stringify(step),
          SHADOW_WORDS,
          id + ": " + (step.name ?? step.uses)
        );
  }
  assert.equal(coverage.needs, "test-unit");
  assert.equal(coverage.if, "${{ !cancelled() && needs.test-unit.result == 'success' }}");
  for (const path of [
    ".github/workflows/quality.yml",
    ".github/workflows/nightly-release-green.yml",
    "config/quality/admission-policy.json",
    "config/quality/gate-manifest.json",
    "scripts/ci/select-v8-coverage.mjs",
  ])
    assert.doesNotMatch(read(path), /coverage-partial|coverage-shadow|merge-shard/, path);
  // The producers the Coverage job accepts are still chosen by the two steps that decide.
  const select = read("scripts/ci/select-v8-coverage.mjs");
  for (const name of ["Package successful shard coverage", "Upload complete shard coverage"]) {
    assert.ok(select.includes('"' + name + '"'), name);
    named(unit, name);
  }
});

// ── The steps themselves, run as the workflow writes them ──
const root = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const posix = { skip: process.platform === "win32" };

test("the shadow steps run end to end and only warn when they fail", posix, async (t) => {
  const { packCoverageShard } = await import(
    pathToFileURL(join(root, "scripts/ci/prepare-v8-coverage.mjs")).href
  );
  const total = unit.strategy.matrix.shard.length;
  const candidateSha = spawnSync("git", ["rev-parse", "HEAD"], {
    cwd: root,
    encoding: "utf8",
  }).stdout.trim();
  const runId = "987654321";
  const attempt = "1";
  const repository = "cheaper-inference/OmniRoute";
  const dir = await mkdtemp(join(tmpdir(), "ci-coverage-shadow-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(join(dir, "scripts/ci"), { recursive: true });
  for (const name of [
    "prepare-v8-coverage.mjs",
    "select-v8-coverage.mjs",
    "v8-source-map-layouts.mjs",
    "v8-transform-evidence.mjs",
    "compare-v8-coverage-shadow.mjs",
  ])
    await cp(join(root, "scripts/ci", name), join(dir, "scripts/ci", name));
  // c8 is replaced by a stand-in that reports what it was given: one statement per function.
  await mkdir(join(dir, "bin"));
  await writeFile(
    join(dir, "bin/npx"),
    "#!" +
      process.execPath +
      "\n" +
      'const fs=require("node:fs"),path=require("node:path");const args=process.argv.slice(2);\n' +
      'if(args[0]!=="c8"||args[1]!=="report")process.exit(91);\n' +
      "const at=(flag)=>args[args.indexOf(flag)+1];\n" +
      'const merged=JSON.parse(fs.readFileSync(path.join(at("--temp-directory"),"coverage-merged.json")));\n' +
      "const files={};let total=0,covered=0;\n" +
      "for(const script of merged.result){const all=script.functions.length;\n" +
      "const hit=script.functions.filter((fn)=>fn.ranges[0].count>0).length;total+=all;covered+=hit;\n" +
      "const m={total:all,covered:hit,skipped:0,pct:100};\n" +
      'files[require("node:url").fileURLToPath(script.url)]={lines:m,statements:m,functions:m,branches:m};}\n' +
      "const m={total,covered,skipped:0,pct:100};\n" +
      'fs.mkdirSync(at("--reports-dir"),{recursive:true});\n' +
      'fs.writeFileSync(path.join(at("--reports-dir"),"coverage-summary.json"),JSON.stringify({total:{lines:m,statements:m,functions:m,branches:m},...files}));\n',
    { mode: 0o755 }
  );
  const environment = (extra) => ({
    ...process.env,
    PATH: join(dir, "bin") + ":" + dirname(process.execPath) + ":/usr/bin:/bin",
    NODE_PATH: join(root, "node_modules"),
    GITHUB_SHA: candidateSha,
    GITHUB_RUN_ID: runId,
    GITHUB_RUN_ATTEMPT: attempt,
    GITHUB_WORKSPACE: root,
    GITHUB_REPOSITORY: repository,
    GITHUB_STEP_SUMMARY: join(dir, "summary.md"),
    RUN_HEAD_SHA: candidateSha,
    EVENT_NAME: "pull_request",
    V8_PREPARE_WORKERS: "1",
    ...extra,
  });
  const step = (job, name, env) =>
    spawnSync("/bin/bash", ["-e", "-c", named(job, name).run], {
      cwd: dir,
      encoding: "utf8",
      timeout: 60_000,
      env: environment(env),
    });
  const source = pathToFileURL(join(root, "scripts/quality/audit-dependencies.mjs")).href;
  const raw = (index) => ({
    result: [
      {
        scriptId: "1",
        url: source,
        functions: [
          {
            functionName: "alpha",
            ranges: [
              { startOffset: 0, endOffset: 200, count: index },
              { startOffset: 10, endOffset: 40, count: index % 2 },
            ],
            isBlockCoverage: true,
          },
        ],
      },
    ],
  });

  // Each shard: seal the raw artifact, then run the shadow merge step on it.
  await mkdir(join(dir, "coverage-shards"));
  await mkdir(join(dir, "coverage-partials"));
  for (let index = 1; index <= total; index++) {
    const input = join(dir, "raw-" + index);
    await mkdir(input);
    await writeFile(join(input, "coverage-4606-1794431026139-0.json"), JSON.stringify(raw(index)));
    await packCoverageShard({
      inputDirectory: input,
      outputDirectory: join(dir, "coverage-shard-upload"),
      shard: index + "/" + total,
      candidateSha,
      runId,
      runAttempt: attempt,
      sourceRoot: root,
    });
    if (index === 1) {
      // Another attempt than the one that sealed the artifact: a warning, a failed step.
      const refused = step(unit, UNIT_SHADOW[0], {
        TEST_SHARD: "1/" + total,
        GITHUB_RUN_ATTEMPT: "2",
      });
      assert.equal(refused.status, 1);
      assert.match(
        refused.stdout,
        /^::warning title=Coverage shadow::merge-shard failed on shard 1\/8: \[coverage-evidence\] Incompatible coverage shard identity$/m
      );
    }
    const merged = step(unit, UNIT_SHADOW[0], { TEST_SHARD: index + "/" + total });
    assert.equal(merged.status, 0, merged.stdout + merged.stderr);
    assert.doesNotMatch(merged.stdout, /::warning/);
    assert.match(merged.stdout, /"policy":"v8-shard-partial-v1"/);
    await rename(
      join(dir, "coverage-shard-upload"),
      join(dir, "coverage-shards", "coverage-shard-" + attempt + "-" + index)
    );
    await rename(
      join(dir, "coverage-partial-upload"),
      join(dir, "coverage-partials", "coverage-partial-" + attempt + "-" + index)
    );
  }

  // The Coverage job: the report that decides, then the shadow.
  await mkdir(join(dir, "coverage"));
  await writeFile(
    join(dir, "coverage/coverage-selection.json"),
    JSON.stringify({
      schemaVersion: 1,
      policy: "v8-shard-provenance-v1",
      repository,
      candidateSha,
      runHeadSha: candidateSha,
      runId,
      consumerAttempt: attempt,
      total,
      producers: Array.from({ length: total }, (_, offset) => ({
        index: offset + 1,
        producerAttempt: attempt,
        jobId: String(101 + offset),
        artifactId: String(201 + offset),
        artifactName: "coverage-shard-" + attempt + "-" + (offset + 1),
        artifactDigest: "sha256:" + String(offset + 1).repeat(64),
        jobStartedAt: "2026-11-18T12:00:00.000Z",
        artifactCreatedAt: "2026-11-18T12:01:00.000Z",
        jobCompletedAt: "2026-11-18T12:02:00.000Z",
        attemptStartedAt: "2026-11-18T12:00:00.000Z",
        nextAttemptStartedAt: null,
      })),
    })
  );
  const decided = step(coverage, "Merge + report + gate");
  assert.equal(decided.status, 0, decided.stdout + decided.stderr);
  const reference = await readFile(join(dir, "coverage/coverage-summary.json"), "utf8");

  const shadow = step(coverage, COVERAGE_SHADOW[1]);
  assert.equal(shadow.status, 0, shadow.stdout + shadow.stderr);
  assert.match(shadow.stdout, /^::notice title=Coverage shadow::acceptable: /m);
  assert.doesNotMatch(shadow.stdout, /::warning/);
  const compared = JSON.parse(
    await readFile(join(dir, "coverage-shadow/coverage-shadow-compare.json"), "utf8")
  );
  assert.equal(compared.acceptable, true);
  assert.equal(compared.provenance.sameInputs, true);
  assert.equal(compared.offsets.functions.compared, 1);
  assert.equal(compared.offsets.functions.differentCounts, 0);
  assert.equal(compared.totals.statements.reference.total, 1);
  assert.match(await readFile(join(dir, "summary.md"), "utf8"), /^### Coverage shadow/m);
  // The report that decides is untouched by the shadow.
  assert.equal(await readFile(join(dir, "coverage/coverage-summary.json"), "utf8"), reference);

  // A partial that never arrived: the step fails with a warning that names it.
  await rm(join(dir, "coverage-shadow-verified"), { recursive: true });
  await rm(join(dir, "coverage-partials/coverage-partial-1-5"), { recursive: true });
  const missing = step(coverage, COVERAGE_SHADOW[1]);
  assert.equal(missing.status, 1);
  assert.match(
    missing.stdout,
    /^::warning title=Coverage shadow::combine failed: \[coverage-evidence\] V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch \{"missing":\["coverage-partial-1-5"\],"unexpected":\[\]\}$/m
  );
});
