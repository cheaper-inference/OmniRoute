// Coverage merged per shard: "merge-shard" folds one shard's sealed artifact into a partial
// aggregate, with the verification and the fold the consumer runs, and "combine" folds the
// partials of a run into the aggregate c8 reports on. The serial "prepare" over the same
// artifacts is the reference. The two agree on every execution count; they can differ in how
// adjacent ranges are nested, and the tests below pin both the agreement and the difference.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";

const root = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const helperPath = join(root, "scripts/ci/prepare-v8-coverage.mjs");
const { combineCoveragePartials, mergeCoverageShard, packCoverageShard, prepareCoverageShards } =
  await import(pathToFileURL(helperPath).href);
const posix = { skip: process.platform === "win32" };
const candidateSha = spawnSync("git", ["rev-parse", "HEAD"], {
  cwd: root,
  encoding: "utf8",
}).stdout.trim();
const runId = "987654321";
const repository = "cheaper-inference/OmniRoute";
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}
const sourceUrl = (path) => pathToFileURL(join(root, path)).href;
const INSTRUMENTED = sourceUrl("scripts/quality/audit-dependencies.mjs");
const SECOND = sourceUrl("scripts/ci/select-v8-coverage.mjs");
const rawName = (position) => "coverage-7000-" + String(1794431026000 + position) + "-0.json";
const block = (name, ranges) => ({
  functionName: name,
  ranges: ranges.map(([startOffset, endOffset, count]) => ({ startOffset, endOffset, count })),
  isBlockCoverage: true,
});
const script = (url, functions) => ({ scriptId: "1", url, functions });
const sourceMap = (lineLengths = [40, 12]) => ({
  lineLengths,
  data: { version: 3, sources: [INSTRUMENTED], names: [], mappings: ";AAAA" },
  url: null,
});

const scratch = await mkdtemp(join(tmpdir(), "v8-shard-partials-"));
test.after(() => rm(scratch, { recursive: true, force: true }));
let sequence = 0;
const fresh = (label) => join(scratch, label + "-" + ++sequence);

// Packs "samples" (fold position → raw coverage) into the sealed artifacts of "total" shards.
// Position p belongs to shard shardOf(p), so the sorted names interleave the shards.
async function sealed({
  total,
  samples,
  shardOf = (position) => (position % total) + 1,
  attempt = "1",
}) {
  const dir = fresh("run");
  const directory = join(dir, "downloads");
  await mkdir(directory, { recursive: true });
  for (let index = 1; index <= total; index++) {
    const inputDirectory = join(dir, "raw-" + index);
    await mkdir(inputDirectory);
    for (const [position, raw] of samples.entries())
      if (shardOf(position) === index)
        await writeFile(join(inputDirectory, rawName(position)), JSON.stringify(raw));
    await packCoverageShard({
      inputDirectory,
      outputDirectory: join(directory, "coverage-shard-" + attempt + "-" + index),
      shard: index + "/" + total,
      candidateSha,
      runId,
      runAttempt: attempt,
      sourceRoot: root,
    });
  }
  return { dir, directory, total, attempt };
}

const binding = (run, extra) => ({
  total: run.total,
  candidateSha,
  runId,
  runAttempt: run.attempt,
  sourceRoot: root,
  ...extra,
});

// Each shard merges its own artifact, as its job does after packaging.
async function partials(run, extra) {
  const directory = fresh("partials");
  await mkdir(directory);
  const manifests = [];
  for (let index = 1; index <= run.total; index++)
    manifests.push(
      await mergeCoverageShard({
        artifactDirectory: join(run.directory, "coverage-shard-" + run.attempt + "-" + index),
        outputDirectory: join(directory, "coverage-partial-" + run.attempt + "-" + index),
        shard: index + "/" + run.total,
        candidateSha,
        runId,
        runAttempt: run.attempt,
        sourceRoot: root,
        ...extra,
      })
    );
  return { ...run, directory, manifests };
}

async function aggregateOf(operation, run, extra) {
  const outputDirectory = fresh("aggregate");
  const receipt = await operation({
    directory: run.directory,
    outputDirectory,
    ...binding(run, extra),
  });
  const bytes = await readFile(join(outputDirectory, "coverage-merged.json"));
  return { receipt, bytes, sha256: digest(bytes), merged: JSON.parse(bytes.toString("utf8")) };
}
const reference = (run, extra) => aggregateOf(prepareCoverageShards, run, extra);
const combined = (run, extra) => aggregateOf(combineCoveragePartials, run, extra);

async function refusal(operation, options) {
  let caught;
  await operation(options).catch((error) => {
    caught = error;
  });
  assert.ok(caught instanceof Error, "the operation must fail");
  assert.deepEqual(
    (await readdir(resolve(options.outputDirectory, ".."))).filter(
      (name) =>
        name.startsWith(".v8-evidence-") || name === options.outputDirectory.split("/").at(-1)
    ),
    [],
    "a refused operation publishes nothing and leaves no staging directory"
  );
  return caught;
}
const refusedCombine = (run, extra) =>
  refusal(combineCoveragePartials, {
    directory: run.directory,
    outputDirectory: fresh("refused"),
    ...binding(run, extra),
  });

const functionsOf = (merged, url) => merged.result.find((item) => item.url === url).functions;
const rangesOf = (merged, url, name) =>
  functionsOf(merged, url)
    .find((fn) => fn.functionName === name)
    .ranges.map((range) => [range.startOffset, range.endOffset, range.count]);

// Ranges that never touch: no order of merging can nest them differently.
function separate(position) {
  return {
    result: [
      script(INSTRUMENTED, [
        block("alpha", [
          [0, 200, position + 1],
          [10, 40, position % 2],
          [60, 90, position % 3],
          [70, 80, 0],
        ]),
        block("beta", [[200, 300, position % 4 === 0 ? 0 : 2]]),
      ]),
      script(SECOND, [block("gamma", [[0, 50, position]])]),
    ],
    "source-map-cache": { [INSTRUMENTED]: sourceMap() },
  };
}
const SEPARATE = Array.from({ length: 12 }, (_, position) => separate(position));

let plain;
test.before(async () => {
  const run = await sealed({ total: 3, samples: SEPARATE });
  plain = { run, partial: await partials(run) };
});

test(
  "a shard partial is a sealed artifact bound to the artifact it was merged from",
  posix,
  async () => {
    const { run, partial } = plain;
    for (const [offset, manifest] of partial.manifests.entries()) {
      const index = offset + 1;
      const artifact = join(partial.directory, "coverage-partial-1-" + index);
      assert.deepEqual((await readdir(artifact)).sort(byCodeUnit), [
        "manifest.json",
        "pack-manifest.json",
        "raw",
      ]);
      assert.deepEqual(await readdir(join(artifact, "raw")), ["coverage-partial.json.gz"]);
      assert.deepEqual(
        JSON.parse(await readFile(join(artifact, "manifest.json"), "utf8")),
        manifest
      );
      const packManifest = await readFile(
        join(run.directory, "coverage-shard-1-" + index, "manifest.json")
      );
      // The sealed raw manifest travels with the partial, byte for byte: the consumer checks
      // the statement against it without downloading the raw artifact.
      assert.ok((await readFile(join(artifact, "pack-manifest.json"))).equals(packManifest));
      assert.equal(manifest.schemaVersion, 1);
      assert.equal(manifest.candidateSha, candidateSha);
      assert.equal(manifest.runId, runId);
      assert.equal(manifest.runAttempt, "1");
      assert.equal(manifest.shard, index + "/3");
      assert.equal(manifest.sourceRoot, root);
      assert.deepEqual(manifest.sourceFiles, JSON.parse(packManifest).sourceFiles);
      assert.equal(manifest.transformEvidence, undefined);
      assert.equal(manifest.inputFiles, 1);
      assert.equal(manifest.inputs[0].name, "coverage-partial.json");
      assert.deepEqual(
        { ...manifest.partial, mergeOrderSha256: null },
        {
          policy: "v8-shard-partial-v1",
          packManifestSha256: digest(packManifest),
          inputFiles: 4,
          inputBytes: JSON.parse(packManifest).inputBytes,
          packedBytes: JSON.parse(packManifest).packedBytes,
          generatedEvidenceBytes: 0,
          mergeOrderSha256: null,
          relocatedFiles: 0,
          projectedFiles: 0,
          ignoredNodeTestMockScripts: 0,
          layoutProjection: {
            policy: "tsx-generated-layout-v1",
            projectedScriptSamples: 0,
            transformations: [],
          },
        }
      );
      assert.match(manifest.partial.mergeOrderSha256, /^[a-f0-9]{64}$/);
      // The partial itself is an aggregate c8 could read: this shard's inputs, already merged.
      const packed = await readFile(join(artifact, "raw", "coverage-partial.json.gz"));
      const bytes = gunzipSync(packed);
      assert.deepEqual(
        [manifest.inputs[0].packedSha256, manifest.inputs[0].sha256, manifest.inputs[0].bytes],
        [digest(packed), digest(bytes), bytes.length]
      );
      const mine = SEPARATE.filter((_, position) => (position % 3) + 1 === index);
      assert.deepEqual(rangesOf(JSON.parse(bytes), SECOND, "gamma"), [
        [0, 50, mine.reduce((sum, raw) => sum + raw.result[1].functions[0].ranges[0].count, 0)],
      ]);
    }
  }
);

test(
  "combined partials give the reference aggregate when no range can nest differently",
  posix,
  async () => {
    const expected = await reference(plain.run);
    const actual = await combined(plain.partial);
    assert.equal(actual.sha256, expected.sha256, "the same aggregate, byte for byte");
    assert.deepEqual(rangesOf(actual.merged, INSTRUMENTED, "alpha"), [
      [0, 200, 78],
      [10, 40, 6],
      [60, 90, 12],
      [70, 80, 0],
    ]);
    assert.deepEqual(actual.receipt, {
      candidateSha,
      runId,
      runAttempt: "1",
      producerAttempts: ["1", "1", "1"],
      shards: 3,
      method: "v8-shard-partial-v1",
      inputFiles: 12,
      inputBytes: expected.receipt.inputBytes,
      packedBytes: expected.receipt.packedBytes,
      partialBytes: plain.partial.manifests.reduce((sum, manifest) => sum + manifest.inputBytes, 0),
      partialManifestHashes: actual.receipt.partialManifestHashes,
      packManifestHashes: expected.receipt.manifestHashes,
      aggregateBytes: expected.receipt.aggregateBytes,
      aggregateSha256: expected.receipt.aggregateSha256,
      relocatedFiles: 0,
      projectedFiles: 0,
      pathPolicy: "git-tracked-file-urls-v1",
      status: "COMPLETE",
    });
    assert.equal(actual.receipt.partialManifestHashes.length, 3);
  }
);

test(
  "a shard merges the same partial on the calling thread and on worker threads",
  posix,
  async () => {
    const threaded = await partials(plain.run, { workers: 2 });
    assert.deepEqual(threaded.manifests, plain.partial.manifests);
    for (let index = 1; index <= 3; index++) {
      const name = join("coverage-partial-1-" + index, "raw", "coverage-partial.json.gz");
      assert.ok(
        (await readFile(join(threaded.directory, name))).equals(
          await readFile(join(plain.partial.directory, name))
        )
      );
    }
    const viaThreads = await combined(plain.partial, { workers: 2 });
    assert.equal(viaThreads.sha256, (await combined(plain.partial)).sha256);
  }
);

test(
  "adjacent ranges merged per shard keep every count and may nest differently",
  posix,
  async () => {
    // Inputs A and C (shard 1) leave [10,20) unexecuted; input B (shard 2) leaves [20,30).
    // The reference folds A, B, C: after A and B the two siblings have the same count, the merge
    // library joins them into [10,30), and C then splits that range again from the inside.
    // Per shard, A and C are merged first: [10,20) and [20,30) never have the same count, so they
    // stay siblings. Every offset has the same execution count in both aggregates.
    const hole = (start, end) => ({
      result: [
        script(INSTRUMENTED, [
          block("alpha", [
            [0, 200, 1],
            [start, end, 0],
          ]),
        ]),
      ],
      "source-map-cache": { [INSTRUMENTED]: sourceMap() },
    });
    const run = await sealed({
      total: 2,
      samples: [hole(10, 20), hole(20, 30), hole(10, 20)],
      shardOf: (position) => (position === 1 ? 2 : 1),
    });
    const expected = await reference(run);
    const actual = await combined(await partials(run));
    assert.deepEqual(rangesOf(expected.merged, INSTRUMENTED, "alpha"), [
      [0, 200, 3],
      [10, 30, 2],
      [10, 20, 1],
    ]);
    assert.deepEqual(rangesOf(actual.merged, INSTRUMENTED, "alpha"), [
      [0, 200, 3],
      [10, 20, 1],
      [20, 30, 2],
    ]);
    assert.notEqual(actual.sha256, expected.sha256);
  }
);

test(
  "a function-level sample with a count is the one case where counts can differ",
  posix,
  async () => {
    // V8 reports a function without block detail only when it never ran (count 0); a count on
    // such a sample was not seen in 171 thousand real functions. If it happens, the incremental
    // merge keeps the count of the first two such samples and drops the rest, so the result
    // depends on which samples meet first: the reference and the partials then disagree.
    const coarse = {
      result: [
        script(INSTRUMENTED, [
          {
            functionName: "alpha",
            ranges: [{ startOffset: 0, endOffset: 200, count: 1 }],
            isBlockCoverage: false,
          },
        ]),
      ],
      "source-map-cache": { [INSTRUMENTED]: sourceMap() },
    };
    const detailed = {
      result: [
        script(INSTRUMENTED, [
          block("alpha", [
            [0, 200, 1],
            [10, 20, 0],
          ]),
        ]),
      ],
      "source-map-cache": { [INSTRUMENTED]: sourceMap() },
    };
    const run = await sealed({
      total: 2,
      samples: [coarse, coarse, detailed],
      shardOf: (position) => (position === 1 ? 2 : 1),
    });
    const expected = await reference(run);
    const actual = await combined(await partials(run));
    assert.deepEqual(rangesOf(expected.merged, INSTRUMENTED, "alpha"), [
      [0, 200, 3],
      [10, 20, 2],
    ]);
    assert.deepEqual(rangesOf(actual.merged, INSTRUMENTED, "alpha"), [
      [0, 200, 1],
      [10, 20, 0],
    ]);
  }
);

// A copy of the partial artifacts with one of them rewritten.
async function altered(change) {
  const directory = fresh("altered");
  await cp(plain.partial.directory, directory, { recursive: true });
  await change(directory);
  return { ...plain.partial, directory };
}
const rewriteManifest = (index, edit) => async (directory) => {
  const path = join(directory, "coverage-partial-1-" + index, "manifest.json");
  const manifest = JSON.parse(await readFile(path, "utf8"));
  edit(manifest);
  await writeFile(path, JSON.stringify(manifest, null, 2) + "\n");
};

for (const [name, change, message] of [
  [
    "another candidate",
    rewriteManifest(2, (manifest) => (manifest.candidateSha = "b".repeat(40))),
    /^Incompatible coverage shard identity \{"shard":2,"field":"candidateSha"\}$/,
  ],
  [
    "another attempt",
    rewriteManifest(2, (manifest) => (manifest.runAttempt = "2")),
    /^Incompatible coverage shard identity \{"shard":2,"field":"runAttempt"\}$/,
  ],
  [
    "another run",
    rewriteManifest(2, (manifest) => (manifest.runId = "123")),
    /^Incompatible coverage shard identity \{"shard":2,"field":"runId"\}$/,
  ],
  [
    "another shard under this shard's name",
    async (directory) => {
      await rm(join(directory, "coverage-partial-1-2"), { recursive: true });
      await cp(join(directory, "coverage-partial-1-1"), join(directory, "coverage-partial-1-2"), {
        recursive: true,
      });
    },
    /^Incompatible coverage shard identity \{"shard":2,"field":"shard"\}$/,
  ],
  [
    "a missing shard",
    (directory) => rm(join(directory, "coverage-partial-1-3"), { recursive: true }),
    /^V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch \{"missing":\["coverage-partial-1-3"\],"unexpected":\[\]\}$/,
  ],
  [
    "an entry that is no partial of this run",
    (directory) => writeFile(join(directory, "notes.txt"), "x"),
    /^V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch \{"missing":\[\],"unexpected":\["notes.txt"\]\}$/,
  ],
  [
    "a manifest that claims other bytes",
    rewriteManifest(1, (manifest) => (manifest.inputs[0].sha256 = "c".repeat(64))),
    /^Raw coverage hash mismatch$/,
  ],
  [
    "partial bytes replaced after sealing",
    async (directory) => {
      const file = join(directory, "coverage-partial-1-1", "raw", "coverage-partial.json.gz");
      await writeFile(file, gzipSync(Buffer.from(JSON.stringify(separate(99)))));
    },
    /^Packed coverage hash mismatch$/,
  ],
  [
    "a manifest without the partial statement",
    rewriteManifest(3, (manifest) => delete manifest.partial),
    /^V8_EVIDENCE_INCOMPLETE:partial-manifest-invalid \{"shard":3\}$/,
  ],
  [
    "a manifest whose partial statement names no sealed artifact",
    rewriteManifest(3, (manifest) => (manifest.partial.packManifestSha256 = "not-a-hash")),
    /^V8_EVIDENCE_INCOMPLETE:partial-manifest-invalid \{"shard":3\}$/,
  ],
  [
    "a raw shard artifact under a partial's name",
    async (directory) => {
      await rm(join(directory, "coverage-partial-1-3"), { recursive: true });
      await cp(
        join(plain.run.directory, "coverage-shard-1-3"),
        join(directory, "coverage-partial-1-3"),
        { recursive: true }
      );
    },
    /^V8_EVIDENCE_INCOMPLETE:partial-manifest-invalid \{"shard":3\}$/,
  ],
  [
    "a partial whose statement claims other raw inputs than its sealed manifest",
    rewriteManifest(2, (manifest) => (manifest.partial.inputFiles += 1)),
    /^V8_EVIDENCE_INCOMPLETE:partial-pack-mismatch \{"shard":2\}$/,
  ],
  [
    "a partial whose statement claims other raw bytes than its sealed manifest",
    rewriteManifest(2, (manifest) => (manifest.partial.inputBytes += 1)),
    /^V8_EVIDENCE_INCOMPLETE:partial-pack-mismatch \{"shard":2\}$/,
  ],
  [
    "a sealed manifest replaced after the merge",
    async (directory) => {
      const path = join(directory, "coverage-partial-1-2", "pack-manifest.json");
      await writeFile(
        path,
        (await readFile(path, "utf8")).replace('"inputFiles": 4', '"inputFiles": 5')
      );
    },
    /^V8_EVIDENCE_INCOMPLETE:partial-pack-mismatch \{"shard":2\}$/,
  ],
  [
    "the sealed manifest of another shard, with a statement that names it",
    async (directory) => {
      const other = await readFile(join(directory, "coverage-partial-1-1", "pack-manifest.json"));
      await writeFile(join(directory, "coverage-partial-1-2", "pack-manifest.json"), other);
      await rewriteManifest(
        2,
        (manifest) => (manifest.partial.packManifestSha256 = digest(other))
      )(directory);
    },
    /^V8_EVIDENCE_INCOMPLETE:partial-pack-mismatch \{"shard":2\}$/,
  ],
  [
    "a partial without its sealed manifest",
    (directory) => rm(join(directory, "coverage-partial-1-2", "pack-manifest.json")),
    /^Invalid coverage artifact layout$/,
  ],
  [
    "a partial left by an attempt the selection did not choose",
    (directory) =>
      cp(join(directory, "coverage-partial-1-1"), join(directory, "coverage-partial-2-1"), {
        recursive: true,
      }),
    /^V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch \{"missing":\[\],"unexpected":\["coverage-partial-2-1"\]\}$/,
  ],
  [
    "a partial whose aggregate holds no instrumented candidate coverage",
    async (directory) => {
      // A re-sealed partial whose only script is Node's own, which the report never maps to a
      // candidate file: the hashes match, the statement matches its sealed manifest, and the
      // shard still has to bring coverage of its own.
      const artifact = join(directory, "coverage-partial-1-2");
      const bytes = Buffer.from(
        JSON.stringify({
          result: [script("node:internal/main/test_runner", [block("t", [[0, 10, 1]])])],
        })
      );
      const packed = gzipSync(bytes);
      await writeFile(join(artifact, "raw", "coverage-partial.json.gz"), packed);
      await rewriteManifest(2, (manifest) => {
        manifest.inputs[0] = {
          ...manifest.inputs[0],
          bytes: bytes.length,
          sha256: digest(bytes),
          packedBytes: packed.length,
          packedSha256: digest(packed),
        };
        manifest.inputBytes = bytes.length;
        manifest.packedBytes = packed.length;
      })(directory);
    },
    /^A shard has no instrumented candidate coverage$/,
  ],
]) {
  test("combine refuses " + name, posix, async () => {
    const error = await refusedCombine(await altered(change));
    assert.match(error.message, message);
  });
}

test("combine refuses partials whose shards disagree on the map of one source", posix, async () => {
  // Projecting one layout onto another needs the transform its producer executed, and a
  // partial carries none: the difference is refused instead of merged.
  const run = await sealed({
    total: 2,
    samples: SEPARATE.slice(0, 4).map((raw, position) => ({
      ...raw,
      "source-map-cache": { [INSTRUMENTED]: sourceMap(position % 2 ? [41, 12] : [40, 12]) },
    })),
  });
  const error = await refusedCombine(await partials(run));
  assert.match(
    error.message,
    /^V8_EVIDENCE_INCOMPLETE:source-map-layout-generated-evidence-missing \{/
  );
  assert.equal(error.layoutDiagnostics.sources[0].source, "scripts/quality/audit-dependencies.mjs");
  assert.equal(error.layoutDiagnostics.sources[0].shard, 2);
});

test(
  "combine folds the producers the selection chose and refuses anything else it is given",
  posix,
  async () => {
    // Shard 3 was rerun: its attempt 2 is the producer. The Coverage job downloads the chosen
    // partials by artifact id, so the attempt-1 partial of shard 3 is never among them.
    const rerun = await sealed({ total: 3, samples: SEPARATE, attempt: "2" });
    const second = await partials(rerun);
    const directory = fresh("mixed");
    await cp(plain.partial.directory, directory, { recursive: true });
    await rm(join(directory, "coverage-partial-1-3"), { recursive: true });
    await cp(
      join(second.directory, "coverage-partial-2-3"),
      join(directory, "coverage-partial-2-3"),
      {
        recursive: true,
      }
    );
    const runHeadSha = "a".repeat(40);
    const selection = {
      schemaVersion: 1,
      policy: "v8-shard-partial-provenance-v1",
      repository,
      candidateSha,
      runHeadSha,
      runId,
      consumerAttempt: "2",
      total: 3,
      producers: [1, 2, 3].map((index) => ({
        index,
        producerAttempt: index === 3 ? "2" : "1",
        jobId: String(100 + index),
        artifactId: String(200 + index),
        artifactName: "coverage-partial-" + (index === 3 ? "2" : "1") + "-" + index,
        artifactDigest: "sha256:" + String(index).repeat(64),
        jobStartedAt: index === 3 ? "2026-11-18T13:00:00.000Z" : "2026-11-18T12:00:00.000Z",
        artifactCreatedAt: index === 3 ? "2026-11-18T13:01:00.000Z" : "2026-11-18T12:01:00.000Z",
        jobCompletedAt: index === 3 ? "2026-11-18T13:02:00.000Z" : "2026-11-18T12:02:00.000Z",
        attemptStartedAt: index === 3 ? "2026-11-18T13:00:00.000Z" : "2026-11-18T12:00:00.000Z",
        nextAttemptStartedAt: index === 3 ? null : "2026-11-18T13:00:00.000Z",
      })),
    };
    const mixed = { ...plain.partial, directory, attempt: "2" };
    const actual = await combined(mixed, { selection, runHeadSha, repository });
    assert.deepEqual(actual.receipt.producerAttempts, ["1", "1", "2"]);
    assert.equal(
      actual.sha256,
      (await combined(plain.partial)).sha256,
      "the same inputs, the same counts"
    );
    // The superseded partial, had it been downloaded too, is refused, not silently skipped.
    await cp(
      join(plain.partial.directory, "coverage-partial-1-3"),
      join(directory, "coverage-partial-1-3"),
      {
        recursive: true,
      }
    );
    const extra = await refusedCombine(mixed, { selection, runHeadSha, repository });
    assert.match(
      extra.message,
      /^V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch \{"missing":\[\],"unexpected":\["coverage-partial-1-3"\]\}$/
    );
    // Without the partial of the attempt that was chosen, the superseded one does not stand in.
    await rm(join(directory, "coverage-partial-2-3"), { recursive: true });
    const error = await refusedCombine(mixed, { selection, runHeadSha, repository });
    assert.match(
      error.message,
      /^V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch \{"missing":\["coverage-partial-2-3"\],"unexpected":\["coverage-partial-1-3"\]\}$/
    );
    // A receipt of raw artifacts does not admit partials.
    await rm(join(directory, "coverage-partial-1-3"), { recursive: true });
    await cp(
      join(second.directory, "coverage-partial-2-3"),
      join(directory, "coverage-partial-2-3"),
      {
        recursive: true,
      }
    );
    const raw = structuredClone(selection);
    raw.policy = "v8-shard-provenance-v1";
    for (const producer of raw.producers)
      producer.artifactName = producer.artifactName.replace("coverage-partial-", "coverage-shard-");
    const wrongKind = await refusedCombine(mixed, { selection: raw, runHeadSha, repository });
    assert.equal(wrongKind.message, "V8_EVIDENCE_INCOMPLETE:receipt-policy-invalid");
  }
);

test("prepare and merge-shard refuse a partial renamed as a raw artifact", posix, async () => {
  const directory = fresh("renamed");
  await cp(plain.run.directory, directory, { recursive: true });
  await rm(join(directory, "coverage-shard-1-3"), { recursive: true });
  await cp(
    join(plain.partial.directory, "coverage-partial-1-3"),
    join(directory, "coverage-shard-1-3"),
    {
      recursive: true,
    }
  );
  const error = await refusal(prepareCoverageShards, {
    directory,
    outputDirectory: fresh("refused-prepare"),
    ...binding(plain.run),
  });
  assert.equal(error.message, 'V8_EVIDENCE_INCOMPLETE:partial-in-raw-inventory {"shard":3}');
  const merged = await refusal(mergeCoverageShard, {
    artifactDirectory: join(directory, "coverage-shard-1-3"),
    outputDirectory: fresh("refused-remerge"),
    shard: "3/3",
    candidateSha,
    runId,
    runAttempt: "1",
    sourceRoot: root,
  });
  assert.equal(merged.message, 'V8_EVIDENCE_INCOMPLETE:partial-in-raw-inventory {"shard":3}');
});

// Two checkouts of one tiny fixture repository, under different paths.
async function twoCheckouts(label) {
  const dir = fresh(label);
  const firstRoot = join(dir, "packed-under");
  const secondRoot = join(dir, "merged-under");
  await mkdir(firstRoot, { recursive: true });
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: "Coverage Fixture",
    GIT_AUTHOR_EMAIL: "coverage@example.test",
    GIT_COMMITTER_NAME: "Coverage Fixture",
    GIT_COMMITTER_EMAIL: "coverage@example.test",
  };
  const git = (args, options = {}) => {
    const result = spawnSync("git", args, { cwd: firstRoot, env, encoding: "utf8", ...options });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim();
  };
  await writeFile(join(firstRoot, "tool.mjs"), "export const tool = (value) => value + 1;\n");
  git(["init", "--quiet"]);
  git(["add", "tool.mjs"]);
  git(["commit", "--quiet", "-m", "fixture"]);
  const sha = git(["rev-parse", "HEAD"]);
  git(["clone", "--quiet", firstRoot, secondRoot], { cwd: dir });
  return { dir, firstRoot, secondRoot, identity: { candidateSha: sha, runId, runAttempt: "1" } };
}

// One shard of the fixture: raw coverage written under packedRoot, sealed there, merged under
// mergedRoot into <downloads>/coverage-partial-1-<index>.
async function fixturePartial(
  { dir, identity },
  { index, total, packedRoot, mergedRoot, downloads }
) {
  const input = join(dir, "raw-" + index);
  await mkdir(input, { recursive: true });
  await writeFile(
    join(input, rawName(0)),
    JSON.stringify({
      result: [
        script(pathToFileURL(join(packedRoot, "tool.mjs")).href, [
          block("tool", [[0, 40, index + 1]]),
        ]),
      ],
    })
  );
  await packCoverageShard({
    ...identity,
    inputDirectory: input,
    outputDirectory: join(dir, "sealed-" + index),
    shard: index + "/" + total,
    sourceRoot: packedRoot,
  });
  return mergeCoverageShard({
    ...identity,
    artifactDirectory: join(dir, "sealed-" + index),
    outputDirectory: join(downloads, "coverage-partial-1-" + index),
    shard: index + "/" + total,
    sourceRoot: mergedRoot,
  });
}

test(
  "a partial merged under another checkout path still matches its sealed manifest",
  posix,
  async () => {
    // A shard may fold an artifact sealed under another root: the partial names the root it
    // relocated the coverage to, the sealed manifest keeps the root it was packed under.
    const fixture = await twoCheckouts("relocated");
    const { dir, firstRoot, secondRoot, identity } = fixture;
    const downloads = join(dir, "partials");
    const manifest = await fixturePartial(fixture, {
      index: 1,
      total: 1,
      packedRoot: firstRoot,
      mergedRoot: secondRoot,
      downloads,
    });
    assert.equal(manifest.sourceRoot, secondRoot);
    assert.equal(manifest.partial.relocatedFiles, 1);
    const receipt = await combineCoveragePartials({
      ...identity,
      directory: downloads,
      outputDirectory: join(dir, "aggregate"),
      total: 1,
      sourceRoot: secondRoot,
    });
    assert.equal(receipt.status, "COMPLETE");
    const merged = JSON.parse(
      await readFile(join(dir, "aggregate", "coverage-merged.json"), "utf8")
    );
    assert.deepEqual(
      merged.result.map((item) => item.url),
      [pathToFileURL(join(secondRoot, "tool.mjs")).href]
    );
  }
);

test("combine refuses partials merged under different checkout roots", posix, async () => {
  // Shards on runners with different checkout paths (the self-hosted slots) merge partials that
  // name different roots. A partial carries no transform evidence, so combine cannot project
  // one layout onto the other: it refuses up front, with the reason and where to read more.
  const fixture = await twoCheckouts("two-roots");
  const { dir, firstRoot, secondRoot, identity } = fixture;
  const downloads = join(dir, "partials");
  for (const [index, root] of [
    [1, firstRoot],
    [2, secondRoot],
  ])
    await fixturePartial(fixture, {
      index,
      total: 2,
      packedRoot: root,
      mergedRoot: root,
      downloads,
    });
  const error = await refusal(combineCoveragePartials, {
    ...identity,
    directory: downloads,
    outputDirectory: join(dir, "aggregate"),
    total: 2,
    sourceRoot: secondRoot,
  });
  assert.equal(
    error.message,
    "V8_EVIDENCE_INCOMPLETE:partial-checkout-roots-differ partials from different checkout roots: " +
      "the per-shard merge needs every shard on the same path; see docs/ops/RUNNER_BOX.md " +
      JSON.stringify({ shard: 2, sourceRoot: secondRoot, firstSourceRoot: firstRoot })
  );
  // The same two shards merged under one root combine.
  const same = join(dir, "same-root");
  for (const index of [1, 2])
    await fixturePartial(
      { dir: join(dir, "again"), identity },
      { index, total: 2, packedRoot: firstRoot, mergedRoot: firstRoot, downloads: same }
    );
  const receipt = await combineCoveragePartials({
    ...identity,
    directory: same,
    outputDirectory: join(dir, "same-aggregate"),
    total: 2,
    sourceRoot: secondRoot,
  });
  assert.equal(receipt.status, "COMPLETE");
});

test("a shard refuses to merge an artifact that is not its own", posix, async () => {
  const artifactDirectory = join(plain.run.directory, "coverage-shard-1-2");
  const merge = (extra) =>
    refusal(mergeCoverageShard, {
      artifactDirectory,
      outputDirectory: fresh("refused-partial"),
      shard: "2/3",
      candidateSha,
      runId,
      runAttempt: "1",
      sourceRoot: root,
      ...extra,
    });
  assert.equal(
    (await merge({ shard: "1/3" })).message,
    'Incompatible coverage shard identity {"shard":1,"field":"shard"}'
  );
  assert.equal(
    (await merge({ runAttempt: "2" })).message,
    'Incompatible coverage shard identity {"shard":2,"field":"runAttempt"}'
  );
  assert.equal((await merge({ shard: "9/3" })).message, "Invalid coverage shard");
  const existing = fresh("existing");
  await mkdir(existing);
  await assert.rejects(
    mergeCoverageShard({
      artifactDirectory,
      outputDirectory: existing,
      shard: "2/3",
      candidateSha,
      runId,
      runAttempt: "1",
      sourceRoot: root,
    }),
    /^Error: Coverage output already exists$/
  );
});

test("merge-shard and combine run from the command line the workflow uses", posix, async () => {
  const directory = fresh("cli-partials");
  await mkdir(directory);
  const run = (args) =>
    spawnSync(process.execPath, [helperPath, ...args], {
      cwd: root,
      encoding: "utf8",
      timeout: 60_000,
      env: { ...process.env, V8_PREPARE_WORKERS: "1" },
    });
  for (let index = 1; index <= 3; index++) {
    const merged = run([
      "merge-shard",
      join(plain.run.directory, "coverage-shard-1-" + index),
      join(directory, "coverage-partial-1-" + index),
      index + "/3",
      candidateSha,
      runId,
      "1",
      root,
    ]);
    assert.equal(merged.status, 0, merged.stderr);
    const summary = JSON.parse(merged.stdout);
    assert.equal(summary.partial.policy, "v8-shard-partial-v1");
    assert.equal(summary.inputs, undefined, "the printed summary leaves the inventories out");
    assert.equal(summary.sourceFiles, undefined);
    assert.match(merged.stderr, /^\[coverage-evidence\] Verifying 4 inputs on the main thread$/m);
  }
  const outputDirectory = fresh("cli-aggregate");
  const result = run(["combine", directory, outputDirectory, "3", candidateSha, runId, "1", root]);
  assert.equal(result.status, 0, result.stderr);
  const receipt = JSON.parse(result.stdout);
  assert.equal(receipt.status, "COMPLETE");
  assert.equal(receipt.method, "v8-shard-partial-v1");
  assert.equal(
    digest(await readFile(join(outputDirectory, "coverage-merged.json"))),
    (await combined(plain.partial)).sha256
  );
  const refused = run([
    "combine",
    directory,
    fresh("cli-refused"),
    "4",
    candidateSha,
    runId,
    "1",
    root,
  ]);
  assert.equal(refused.status, 1);
  assert.match(
    refused.stderr,
    /^\[coverage-evidence\] V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch /m
  );
});
