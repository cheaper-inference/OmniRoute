// Coverage evidence of the unit shards: "pack" seals the raw V8 files of one shard, "prepare"
// authenticates the shards of a run and folds them into the one aggregate c8 reports on.
//
// "prepare" verifies the raw inputs on worker threads when it runs from the command line
// (min(cores, 4), or V8_PREPARE_WORKERS threads) and folds them on the main thread in the
// order of the serial loop, so the aggregate is the serial one byte for byte.
// V8_PREPARE_WORKERS=1 is the switch back to the serial path: nothing else changes.
// prepareCoverageShards() called as a function stays serial unless "workers" is passed.
//
// Memory: every worker is a V8 isolate of this process and takes the job's
// --max-old-space-size (NODE_OPTIONS: 8192 MB in the Coverage job, 2048 MB in a unit shard's
// merge-shard step, so 5 isolates fit its 16 GB runner) as its own heap limit; resourceLimits is
// ignored while that flag is set. A runaway worker would therefore exhaust the runner
// instead of failing with a message. Measured use is far from that: 0.8 GB resident with 4
// threads over 1,528 real raw inputs, 2.1 GB at the worst observed. What bounds it is the byte
// budget of inputs verified ahead of the fold (VERIFY_AHEAD_BYTES) and one remembered source
// map and source text per file and thread. If a job ever runs short, lower the thread count.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstat, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { availableParallelism } from "node:os";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual, promisify } from "node:util";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { gzip, gunzip } from "node:zlib";
import { realpathSync } from "node:fs";
import { verifyCoverageSelection } from "./select-v8-coverage.mjs";
import { createSourceMapLayoutProjector } from "./v8-source-map-layouts.mjs";
import {
  createMapDigestMemo,
  initializeTransformCache,
  matchingTransformProofs,
  packTransformEvidence,
  readTransformEvidence,
  transformProducerIdentity,
} from "./v8-transform-evidence.mjs";

const require = createRequire(import.meta.url);
const { mergeProcessCovs, mergeScriptCovs } = require("@bcoe/v8-coverage");
const requireFromC8 = createRequire(require.resolve("c8/package.json"));
const TestExclude = requireFromC8("test-exclude");
const { buildYargs } = require("c8/lib/parse-args");
const c8Version = require("c8/package.json").version;
const compress = promisify(gzip);
const decompress = promisify(gunzip);
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const PATH_POLICY = "git-tracked-file-urls-v1";
const MAX_REPORTED_LAYOUT_SOURCES = 32;
const RAW_NAME = /^[a-zA-Z0-9_.-]+\.json$/;
const SHA256 = /^[a-f0-9]{64}$/;
const SHA = /^[a-f0-9]{40}$/;
// A shard partial: the shard's own raw inputs already folded into one aggregate, sealed in the
// layout of a raw artifact so the consumer admits and verifies it with the same code. The sealed
// manifest of the raw artifact it was folded from travels with it, byte for byte.
const PARTIAL_POLICY = "v8-shard-partial-v1";
const PARTIAL_INPUT = "coverage-partial.json";
const PACK_MANIFEST = "pack-manifest.json";
function byCodeUnit(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}
const VERIFY_WORKER = "omnirouteV8CoverageVerifier";
const DEFAULT_VERIFY_WORKERS = 4;
// "auto" stays serial below this many inputs: threads take longer to start than a handful of
// inputs takes to verify. A real Coverage job has tens of thousands.
const AUTO_VERIFY_MIN_INPUTS = 16;
const MAX_VERIFY_WORKERS = 16;
// Raw bytes that may be verified ahead of the fold. Inputs range from kilobytes to tens of
// megabytes, so a byte budget bounds memory where a fixed count would stall behind one large
// input or hold dozens of them.
const VERIFY_AHEAD_BYTES = 256 * 1024 * 1024;
// How long the fold waits for the input at its head. A thread that neither answers nor exits
// would otherwise hold the job until its own timeout, an hour later and with no message.
const VERIFY_STALL_MS = 5 * 60 * 1000;
// How long closing the pool waits for a thread to finish the input it is verifying and exit
// after it was asked to stop. Only a thread still running past it is ended with terminate():
// terminate() in the middle of a gunzip can abort the whole process (Node 24,
// CompressionStream::Close "close before init" during the worker's cleanup).
const VERIFY_STOP_MS = 30 * 1000;

function identity({ candidateSha, runId, runAttempt }) {
  if (
    !SHA.test(candidateSha || "") ||
    !/^[1-9][0-9]*$/.test(runId || "") ||
    !/^[1-9][0-9]*$/.test(runAttempt || "")
  ) {
    throw new Error("Coverage requires candidate SHA, run ID and run attempt");
  }
  return { candidateSha, runId: String(runId), runAttempt: String(runAttempt) };
}

function shardIdentity(shard) {
  const match = /^([1-9][0-9]*)\/([1-9][0-9]*)$/.exec(shard || "");
  if (!match || +match[1] > +match[2] || +match[2] > 256) throw new Error("Invalid coverage shard");
  return { index: +match[1], total: +match[2] };
}

function safePath(path) {
  return (
    typeof path === "string" &&
    path.length > 0 &&
    !isAbsolute(path) &&
    !/[\\\x00-\x1f]/.test(path) &&
    !path.split("/").some((part) => !part || part === "." || part === "..")
  );
}

// Path arithmetic is pure, and every raw sample names the same few thousand files. Both
// lookups remember results only: a call that throws is evaluated again and throws again.
const insidePaths = new Map();
const absolutePaths = new Map();

function inside(root, absolute) {
  let known = insidePaths.get(root);
  if (!known) insidePaths.set(root, (known = new Map()));
  let result = known.get(absolute);
  if (result === undefined) {
    const path = relative(root, absolute);
    result =
      path &&
      !isAbsolute(path) &&
      path !== ".." &&
      !path.startsWith(`..${process.platform === "win32" ? "\\" : "/"}`)
        ? path.split(process.platform === "win32" ? "\\" : "/").join("/")
        : null;
    known.set(absolute, result);
  }
  return result;
}

function gitTree(root, sha) {
  const git = (args) =>
    execFileSync("git", ["-C", root, ...args], { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  if (git(["rev-parse", "--verify", `${sha}^{commit}`]).trim() !== sha)
    throw new Error("Candidate commit mismatch");
  const entries = git(["ls-tree", "-rz", "--full-tree", sha]).split("\0").filter(Boolean);
  return new Map(
    entries.map((entry) => {
      const tab = entry.indexOf("\t");
      const match = /^(\d{6}) (blob|commit) ([a-f0-9]{40})$/.exec(entry.slice(0, tab));
      const path = entry.slice(tab + 1);
      if (!match || !safePath(path)) throw new Error("Invalid candidate source path");
      return [path, { mode: match[1], type: match[2], blob: match[3] }];
    })
  );
}

async function regular(path) {
  if (!(await lstat(path)).isFile()) throw new Error("Coverage evidence must be a regular file");
}

async function sourceIdentity(root, path, tree) {
  if (!safePath(path)) throw new Error("Unsafe coverage source path");
  const entry = tree.get(path);
  if (!entry || entry.type !== "blob" || !["100644", "100755"].includes(entry.mode))
    throw new Error("Coverage source is not a regular tracked file");
  let cursor = root;
  const parts = path.split("/");
  for (const part of parts) {
    cursor = join(cursor, part);
    if ((await lstat(cursor)).isSymbolicLink())
      throw new Error("Coverage source cannot traverse a symlink");
  }
  await regular(cursor);
  const bytes = await readFile(cursor);
  const blob = createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
  if (blob !== entry.blob) throw new Error("Coverage source differs from its candidate blob");
  return { path, blob, bytes: bytes.length, sha256: hash(bytes) };
}

function absolutePath(value, base) {
  if (typeof value !== "string") throw new Error("Invalid coverage path");
  // One-off queried URLs never repeat (see remember()).
  if (value.includes("?") || value.includes("#")) return resolveAbsolutePath(value, base);
  let known = absolutePaths.get(base);
  if (!known) absolutePaths.set(base, (known = new Map()));
  let result = known.get(value);
  if (result === undefined) {
    result = resolveAbsolutePath(value, base);
    known.set(value, result);
  }
  return result;
}

function resolveAbsolutePath(value, base) {
  if (value.startsWith("file:")) return fileURLToPath(value);
  if (isAbsolute(value)) return value;
  if (base && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(value)) return resolve(base, value);
  return null;
}

function c8CoveragePolicy(cwd) {
  const policy = buildYargs().parse(["report", "--exclude=tests/**", "--exclude=**/*.test.*"]);
  const exclude = new TestExclude({
    cwd,
    exclude: policy.exclude,
    include: policy.include,
    extension: policy.extension,
    excludeNodeModules: policy.excludeNodeModules,
    relativePath: !policy.allowExternal,
  });
  return { policy, exclude };
}

/**
 * A pure result, computed once per URL or path. A computation that throws is not remembered,
 * and neither is a URL with a query or a fragment: tests import modules under one-off queries
 * (?case=…, ?t=<clock>), so those keys never repeat and a memo of them would only grow.
 */
function remember(memo, key, compute) {
  if (key.includes("?") || key.includes("#")) return compute(key);
  if (!memo.has(key)) memo.set(key, compute(key));
  return memo.get(key);
}

/**
 * What one thread keeps while it verifies raw samples. The memos only skip work whose
 * result is already known; they never change what a sample is checked against.
 */
function verificationContext({ total, sourceRoot, tree, verifiedSources }) {
  const { policy, exclude } = c8CoveragePolicy(sourceRoot);
  const decisions = new Map();
  return {
    total,
    sourceRoot,
    tree,
    verifiedSources,
    policy,
    // c8 asks the same question about the same file in every sample.
    exclude: {
      shouldInstrument(filename) {
        if (!decisions.has(filename)) decisions.set(filename, exclude.shouldInstrument(filename));
        return decisions.get(filename);
      },
    },
    // Candidate source identity → the embedded text last verified against it.
    trustedTexts: new Map(),
    // Source file → the source map last digested for the transform proofs. One entry per
    // file, whatever the query it was imported under: the digest depends on the map alone.
    mapDigest: createMapDigestMemo(),
    // Script URL → the name c8 merges it under; source map URL → the key c8 stores it under.
    mergeUrls: new Map(),
    cacheKeys: new Map(),
  };
}

function verifyEmbeddedSources(data, origin, target, sources, exclude, trusted) {
  for (const [url, cache] of Object.entries(data["source-map-cache"] || {})) {
    const absolute = absolutePath(url);
    const path = absolute && inside(origin, absolute);
    const map = cache?.data;
    if (!path || !sources.has(path) || !exclude.shouldInstrument(resolve(target, path))) continue;
    if (map?.sourcesContent == null) continue;
    if (
      !Array.isArray(map.sourcesContent) ||
      !Array.isArray(map.sources) ||
      map.sourcesContent.length > map.sources.length
    )
      throw new Error("V8_EVIDENCE_INCOMPLETE:generated-evidence-embedded-source");
    const root = map.sourceRoot
      ? absolutePath(map.sourceRoot, dirname(absolute))
      : dirname(absolute);
    if (!root) throw new Error("V8_EVIDENCE_INCOMPLETE:generated-evidence-embedded-source");
    for (const [index, text] of map.sourcesContent.entries()) {
      if (text == null) continue;
      const source = absolutePath(map.sources[index], root);
      const expected = source && sources.get(inside(origin, source));
      // The same text embedded by an earlier sample was already hashed against this blob.
      const known = typeof text === "string" && expected && trusted?.get(expected) === text;
      if (typeof text !== "string" || !expected || (!known && hash(text) !== expected.sha256))
        throw new Error(`V8_EVIDENCE_INCOMPLETE:generated-evidence-embedded-source (${path})`);
      if (!known) trusted?.set(expected, text);
    }
  }
}

function parseCoverage(bytes, shard, rawInput) {
  try {
    return JSON.parse(bytes.toString("utf8"));
  } catch (cause) {
    const detail = JSON.stringify({ shard, rawInput, bytes: bytes.length });
    throw new Error(`V8_EVIDENCE_INCOMPLETE:invalid-raw-json ${detail}`, { cause });
  }
}

function validateCoverage(data) {
  if (!data || !Array.isArray(data.result)) throw new Error("Invalid V8 coverage result");
  for (const script of data.result) {
    if (typeof script.url !== "string" || !Array.isArray(script.functions))
      throw new Error("Invalid V8 script");
    for (const fn of script.functions) {
      if (!Array.isArray(fn.ranges) || !fn.ranges.length) throw new Error("Missing V8 ranges");
      for (const range of fn.ranges) {
        if (
          ![range.startOffset, range.endOffset, range.count].every(
            (value) => Number.isSafeInteger(value) && value >= 0
          ) ||
          range.endOffset < range.startOffset
        )
          throw new Error("Invalid V8 range");
      }
    }
  }
  const maps = data["source-map-cache"];
  if (maps !== undefined && (!maps || typeof maps !== "object" || Array.isArray(maps)))
    throw new Error("Invalid V8 source-map-cache");
}

function isNodeTestMockWrapper(script, maps) {
  if (
    !script.url.startsWith("file:") ||
    !script.url.includes("?node-test-mock=") ||
    Object.hasOwn(maps, script.url) ||
    script.functions.length !== 1
  )
    return false;
  const url = new URL(script.url);
  if (url.hash || !/^\?node-test-mock=(?:0|[1-9][0-9]*)$/.test(url.search)) return false;
  url.search = "";
  const [fn] = script.functions;
  if (fn.functionName !== "" || fn.isBlockCoverage !== true || fn.ranges.length !== 2) return false;

  // Node's ESM mock loader emits a single wrapper with an unexecuted error
  // branch. Its exact offsets depend on the base URL embedded twice by Node.
  // The reserved query alone can also identify a genuine import.
  const quoted = JSON.stringify(url.href);
  const prefix = `import $__test from 'node:test';\nif (!$__test.mock._mockExports.has(${quoted})) `;
  const missing = JSON.stringify(`mock exports not found for "${url.href}"`);
  const branch = `{\n  throw new Error(${missing});\n}`;
  const suffix = `\n\nconst $__exports = $__test.mock._mockExports.get(${quoted});\n\n\n`;
  const [root, failure] = fn.ranges;
  return (
    root.startOffset === 0 &&
    root.count === 1 &&
    root.endOffset >= prefix.length + branch.length + suffix.length &&
    failure.startOffset === prefix.length &&
    failure.endOffset === prefix.length + branch.length &&
    failure.count === 0
  );
}

/** Only declared candidate paths move. Counters, ranges and mappings never change. */
function visitPaths(data, origin, target, tree, visit) {
  const transform = (value, base, requireTracked = false) => {
    const absolute = absolutePath(value, base);
    if (!absolute) return value;
    const path = inside(origin, absolute);
    if (!path || !tree.has(path)) {
      if (requireTracked || (origin !== target && inside(target, absolute)))
        throw new Error("Coverage source-map path escapes its candidate");
      return value;
    }
    visit(path);
    if (origin === target) return value;
    const moved = resolve(target, path);
    if (value.startsWith("file:")) {
      const url = new URL(value);
      const result = pathToFileURL(moved);
      result.search = url.search;
      result.hash = url.hash;
      return result.href;
    }
    return isAbsolute(value) ? moved : value;
  };
  for (const script of data.result) script.url = transform(script.url);
  if (data["source-map-cache"]) {
    const normalized = {};
    for (const [url, entry] of Object.entries(data["source-map-cache"])) {
      const original = absolutePath(url);
      const path = original && inside(origin, original);
      const tracked = path && tree.has(path);
      if (!entry || typeof entry !== "object") throw new Error("Invalid source map entry");
      const map = entry.data;
      if (tracked && map) {
        if (!Array.isArray(map.sources)) throw new Error("Invalid source map sources");
        const mapRoot = map.sourceRoot
          ? absolutePath(map.sourceRoot, dirname(original))
          : dirname(original);
        if (!mapRoot) throw new Error("Invalid source map root");
        for (const source of map.sources) transform(source, mapRoot, true);
        map.sources = map.sources.map((source) => {
          const absolute = absolutePath(source, mapRoot);
          const sourcePath = inside(origin, absolute);
          return origin === target ? source : pathToFileURL(resolve(target, sourcePath)).href;
        });
        // Absolute source URLs above make the relocation explicit; no old root
        // may be prepended by source-map consumers after moving the script.
        if (origin !== target) map.sourceRoot = "";
      }
      const key = transform(url);
      if (Object.hasOwn(normalized, key)) throw new Error("Duplicate relocated source map");
      normalized[key] = entry;
    }
    data["source-map-cache"] = normalized;
  }
}

async function freshStage(outputDirectory) {
  const output = resolve(outputDirectory);
  if (
    await lstat(output).catch((error) => {
      if (error.code !== "ENOENT") throw error;
      return null;
    })
  )
    throw new Error("Coverage output already exists");
  await mkdir(dirname(output), { recursive: true });
  return { output, stage: await mkdtemp(join(dirname(output), ".v8-evidence-")) };
}

export async function initializeCoverageTransformCache(options) {
  const binding = identity(options);
  const shard = shardIdentity(options.shard);
  const sourceRoot = resolve(options.sourceRoot || process.cwd());
  gitTree(sourceRoot, binding.candidateSha);
  const producer = transformProducerIdentity({
    ...binding,
    shard: `${shard.index}/${shard.total}`,
    sourceRoot,
  });
  return initializeTransformCache({ directory: options.directory, producer });
}

export async function packCoverageShard(options) {
  const binding = identity(options);
  const shard = shardIdentity(options.shard);
  const sourceRoot = resolve(options.sourceRoot || process.cwd());
  const tree = gitTree(sourceRoot, binding.candidateSha);
  const { exclude } = c8CoveragePolicy(sourceRoot);
  const input = resolve(options.inputDirectory);
  const files = (await readdir(input)).sort(byCodeUnit);
  if (!files.length) throw new Error("No V8 coverage inputs");
  const { output, stage } = await freshStage(options.outputDirectory);
  const sources = new Map();
  const inputs = [];
  try {
    await mkdir(join(stage, "raw"));
    for (const name of files) {
      if (!RAW_NAME.test(name)) throw new Error("Unexpected V8 input name");
      const path = join(input, name);
      await regular(path);
      const bytes = await readFile(path);
      const data = parseCoverage(bytes, options.shard, name);
      validateCoverage(data);
      const referenced = new Set();
      visitPaths(data, sourceRoot, sourceRoot, tree, (path) => referenced.add(path));
      for (const path of referenced) {
        if (!sources.has(path)) sources.set(path, await sourceIdentity(sourceRoot, path, tree));
      }
      // c8 may use embedded source text instead of reading the checked-out file.
      verifyEmbeddedSources(data, sourceRoot, sourceRoot, sources, exclude);
      const packed = await compress(bytes, { level: 1 });
      await writeFile(join(stage, "raw", `${name}.gz`), packed, { flag: "wx" });
      inputs.push({
        name,
        bytes: bytes.length,
        sha256: hash(bytes),
        packedBytes: packed.length,
        packedSha256: hash(packed),
      });
    }
    if (JSON.stringify(files) !== JSON.stringify((await readdir(input)).sort(byCodeUnit)))
      throw new Error("Coverage inputs changed during packaging");
    const transformEvidence = await packTransformEvidence({
      directory: options.transformCacheDirectory,
      artifactDirectory: stage,
      sourceFiles: sources,
      producer: transformProducerIdentity({
        ...binding,
        shard: `${shard.index}/${shard.total}`,
        sourceRoot,
      }),
    });
    const manifest = {
      schemaVersion: 1,
      ...binding,
      shard: `${shard.index}/${shard.total}`,
      sourceRoot,
      pathPolicy: PATH_POLICY,
      nodeVersion: process.version,
      c8Version,
      sourceFiles: [...sources.values()].sort((a, b) => a.path.localeCompare(b.path)),
      inputFiles: inputs.length,
      inputBytes: inputs.reduce((sum, item) => sum + item.bytes, 0),
      packedBytes: inputs.reduce((sum, item) => sum + item.packedBytes, 0),
      inputs,
      transformEvidence,
    };
    await writeFile(join(stage, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", {
      flag: "wx",
    });
    await rename(stage, output);
    return manifest;
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}

/**
 * Threads that verify raw inputs. No request keeps every step on the calling thread: that
 * serial path is what the parallel one must reproduce byte for byte, and what every caller
 * of the function gets unless it asks otherwise. "auto", which only the command line passes,
 * takes the machine's cores up to DEFAULT_VERIFY_WORKERS once there are enough inputs.
 */
export function resolveVerificationWorkers({
  requested,
  files,
  parallelism = availableParallelism(),
}) {
  let count = 1;
  if (requested === "auto") {
    if (files >= AUTO_VERIFY_MIN_INPUTS) count = Math.min(parallelism, DEFAULT_VERIFY_WORKERS);
  } else if (requested !== undefined) {
    if (!/^[1-9][0-9]?$/.test(String(requested)) || Number(requested) > MAX_VERIFY_WORKERS)
      throw new Error("Invalid V8_PREPARE_WORKERS");
    count = Number(requested);
  }
  return Math.max(1, Math.min(count, files));
}

/**
 * Everything one raw input needs that does not depend on the inputs folded before it:
 * authentication, parsing, validation, relocation and the transform proofs. The caller
 * folds the returned sample in input order; nothing here reads or writes shared state.
 */
export async function verifyCoverageSample(item, context) {
  const { total, sourceRoot, tree, verifiedSources, policy, exclude } = context;
  await regular(item.file);
  const packed = await readFile(item.file);
  if (packed.length !== item.packedBytes || hash(packed) !== item.packedSha256)
    throw new Error("Packed coverage hash mismatch");
  const bytes = await decompress(packed, { maxOutputLength: item.bytes });
  if (bytes.length !== item.bytes || hash(bytes) !== item.sha256)
    throw new Error("Raw coverage hash mismatch");
  const data = parseCoverage(bytes, `${item.index}/${total}`, item.name);
  validateCoverage(data);
  verifyEmbeddedSources(
    data,
    item.origin,
    sourceRoot,
    verifiedSources,
    exclude,
    context.trustedTexts
  );
  const maps = new Map();
  for (const [url, cache] of Object.entries(data["source-map-cache"] || {})) {
    const absolute = absolutePath(url);
    const path = absolute && inside(item.origin, absolute);
    if (!path || !item.declared.has(path)) continue;
    const aliases = maps.get(path);
    if (!aliases) {
      maps.set(path, [cache]);
      continue;
    }
    // Node records each query-string import, while c8 combines them by path.
    // Only identical raw maps and layouts may share that canonical path.
    if (!isDeepStrictEqual(aliases[0], cache)) {
      const detail = JSON.stringify({ source: path, shard: item.index, rawInput: item.name });
      throw new Error(`V8_EVIDENCE_INCOMPLETE:ambiguous-source-map ${detail}`);
    }
    aliases.push(cache);
  }
  const actualScripts = data.result.filter(
    (script) => !isNodeTestMockWrapper(script, data["source-map-cache"] || {})
  );
  const ignoredNodeTestMockScripts = data.result.length - actualScripts.length;
  const originals = actualScripts.map((script) => {
    const absolute = absolutePath(script.url);
    const path = absolute && inside(item.origin, absolute);
    return {
      url: script.url,
      generatedProofs: matchingTransformProofs(
        item.generated,
        maps.get(path)?.[0],
        path,
        script.url,
        (map) => context.mapDigest(absolute, map)
      ),
    };
  });
  let moved = false;
  visitPaths(data, item.origin, sourceRoot, tree, (path) => {
    if (!item.declared.has(path)) throw new Error("Undeclared coverage source identity");
    if (item.origin !== sourceRoot) moved = true;
  });
  // The fold projects a script only under this candidate path. Null: never projected.
  const projectPaths = actualScripts.map((script) => {
    const absolute = absolutePath(script.url);
    const path = absolute && inside(sourceRoot, absolute);
    return path &&
      item.declared.has(path) &&
      script.functions.length &&
      exclude.shouldInstrument(absolute)
      ? path
      : null;
  });
  // c8 normalizes script and cache keys separately before each merge. Null: c8 drops the
  // script. The fold assigns the URL after the projection, as the serial loop always did.
  const mergeUrls = actualScripts.map((script) =>
    remember(context.mergeUrls, script.url, (scriptUrl) => {
      let url = scriptUrl;
      if (url.startsWith("node:")) url = url.slice(5) + ".js";
      if (url.startsWith("file://")) {
        try {
          url = fileURLToPath(url);
        } catch {
          return null;
        }
      }
      return (!policy.omitRelative || isAbsolute(url)) &&
        (policy.excludeAfterRemap || exclude.shouldInstrument(url))
        ? url
        : null;
    })
  );
  // An invalid cache key fails only where the fold stores the caches, after the projection.
  let cacheKeys;
  let cacheKeyError;
  try {
    cacheKeys = Object.keys(data["source-map-cache"] || {}).map((url) =>
      remember(context.cacheKeys, url, (key) => pathToFileURL(fileURLToPath(key)).href)
    );
  } catch (error) {
    cacheKeyError = error;
  }
  // Scripts that are neither projected nor merged never reach the fold.
  const kept = actualScripts.flatMap((_, index) =>
    projectPaths[index] !== null || mergeUrls[index] !== null ? [index] : []
  );
  const keep = (list) => kept.map((index) => list[index]);
  return {
    scripts: keep(actualScripts),
    originals: keep(originals),
    projectPaths: keep(projectPaths),
    mergeUrls: keep(mergeUrls),
    caches: Object.values(data["source-map-cache"] || {}),
    cacheKeys,
    cacheKeyError,
    maps,
    moved,
    ignoredNodeTestMockScripts,
  };
}

const NATIVE_ERRORS = {
  AggregateError,
  EvalError,
  RangeError,
  ReferenceError,
  SyntaxError,
  TypeError,
  URIError,
};

/** An error as plain data: a thread boundary keeps neither its class nor its own fields. */
export function encodeError(error) {
  if (!(error instanceof Error)) return { thrown: String(error) };
  const { name, message, stack, cause } = error;
  return {
    name,
    message,
    stack,
    fields: { ...error },
    ...(cause === undefined ? {} : { cause: encodeError(cause) }),
    ...(Array.isArray(error.errors) ? { errors: error.errors.map(encodeError) } : {}),
  };
}

/** The error the serial path would have thrown: same class, name, message, fields, cause. */
export function decodeError(encoded) {
  if (Object.hasOwn(encoded, "thrown")) return new Error(encoded.thrown);
  const options = Object.hasOwn(encoded, "cause")
    ? { cause: decodeError(encoded.cause) }
    : undefined;
  const Type = Object.hasOwn(NATIVE_ERRORS, encoded.name) ? NATIVE_ERRORS[encoded.name] : Error;
  const error =
    Type === AggregateError
      ? new AggregateError((encoded.errors || []).map(decodeError), encoded.message, options)
      : new Type(encoded.message, options);
  // A class this module cannot rebuild still reports its own name.
  if (error.name !== encoded.name)
    Object.defineProperty(error, "name", {
      value: encoded.name,
      configurable: true,
      writable: true,
    });
  error.stack = encoded.stack;
  return Object.assign(error, encoded.fields);
}

/** Worker thread: verifies one input at a time and posts the sample, or its error, back. */
function serveVerification({ total, sourceRoot, tree, verifiedSources, shards, faults }) {
  const context = verificationContext({
    total,
    sourceRoot,
    tree: new Set(tree),
    verifiedSources,
  });
  parentPort.on("message", async (message) => {
    if (message?.stop) {
      // Asked to stop: nothing new arrives, so let the event loop drain. The input in flight,
      // its reads and its gunzip, finishes before the thread exits on its own.
      parentPort.unref();
      return;
    }
    const { position, item } = message;
    try {
      // Test-only faults: a worker that stops, one that never answers, one that answers late,
      // and one that keeps its thread busy even after it was asked to stop.
      if (faults?.exitAt === position || faults?.exitAt === "all") process.exit(70);
      if (faults?.hangAt === position) await new Promise(() => {});
      if (faults?.holdAt === position) await new Promise(() => setInterval(() => {}, 60_000));
      if (faults?.delayMs?.[position])
        await new Promise((done) => setTimeout(done, faults.delayMs[position]));
      const sample = await verifyCoverageSample({ ...item, ...shards.get(item.index) }, context);
      if (sample.cacheKeyError) sample.cacheKeyError = encodeError(sample.cacheKeyError);
      parentPort.postMessage({ position, sample });
    } catch (error) {
      parentPort.postMessage({ position, error: encodeError(error) });
    }
  });
}

/**
 * Verifies inputs on worker threads. take(position) must be called in input order: it
 * resolves with that input's sample or rejects with its error, so the caller reports the
 * first failing input of the fold, as the serial loop does. Backpressure: inputs are
 * dispatched ahead of the fold only while they stay under "window" inputs and "windowBytes"
 * raw bytes (one input always may run), and a sample is released once the caller folded it.
 * An input that is not answered within "stallMs" of the fold reaching it fails the fold.
 */
function startVerification(
  inputs,
  context,
  {
    workers,
    window = Infinity,
    windowBytes = VERIFY_AHEAD_BYTES,
    stallMs = VERIFY_STALL_MS,
    stopMs = VERIFY_STOP_MS,
    faults,
    ...probe
  }
) {
  const outcomes = new Map();
  const waiting = new Map();
  const shards = new Map();
  for (const { index, origin, declared, generated } of inputs)
    if (!shards.has(index)) shards.set(index, { origin, declared, generated });
  let next = 0;
  let taken = 0;
  let aheadBytes = 0;
  let closing = false;
  const settled = new Set();
  // The first outcome of an input stands: a failure is never replaced by a late answer.
  const settle = (position, outcome) => {
    if (settled.has(position)) return;
    settled.add(position);
    const waiter = waiting.get(position);
    waiting.delete(position);
    if (waiter) waiter(outcome);
    else outcomes.set(position, outcome);
  };
  const failure = (reason, position, detail) => {
    const { index, name } = inputs[position];
    const report = JSON.stringify({ shard: index, rawInput: name, ...detail });
    return new Error(`V8_EVIDENCE_INCOMPLETE:verification-worker-${reason} ${report}`);
  };
  const slots = Array.from({ length: workers }, () => ({ position: null, alive: true }));
  const dispatch = () => {
    if (closing) return;
    for (const slot of slots) {
      if (next >= inputs.length || next - taken >= window) return;
      if (next > taken && aheadBytes >= windowBytes) return;
      if (!slot.alive || slot.position !== null) continue;
      const { origin: _origin, declared: _declared, generated: _generated, ...item } = inputs[next];
      slot.position = next++;
      aheadBytes += item.bytes;
      slot.worker.postMessage({ position: slot.position, item });
      probe.onDispatch?.({ dispatched: next, taken, aheadBytes });
    }
  };
  const lost = (slot, detail) => {
    if (closing || !slot.alive) return;
    slot.alive = false;
    const failed = (position) => settle(position, { error: failure("failed", position, detail) });
    if (slot.position !== null) failed(slot.position);
    slot.position = null;
    // No worker left: every input nobody verified fails. None is ever skipped.
    if (!slots.some((other) => other.alive)) while (next < inputs.length) failed(next++);
    dispatch();
  };
  // Ask each thread to stop and wait for it to exit; terminate() only one that outlives stopMs.
  const stop = async (slot) => {
    if (!slot.worker) return;
    const busy = slot.position !== null;
    slot.worker.postMessage({ stop: true });
    let timer;
    const exited = await Promise.race([
      slot.exited.then(() => true),
      new Promise((done) => {
        timer = setTimeout(() => done(false), stopMs);
      }),
    ]);
    clearTimeout(timer);
    if (!exited) await slot.worker.terminate();
    probe.onStop?.({ busy, forced: !exited });
  };
  const close = async () => {
    closing = true;
    await Promise.all(slots.map(stop));
  };
  for (const slot of slots) {
    try {
      slot.worker = spawnVerifier();
      slot.exited = new Promise((done) => slot.worker.once("exit", done));
    } catch (error) {
      // The spawn error is the one to report: a thread that fails to stop must not replace it.
      close().catch(() => undefined);
      throw error;
    }
    slot.worker.on("message", ({ position, sample, error }) => {
      slot.position = null;
      probe.onVerified?.({ position });
      if (sample?.cacheKeyError) sample.cacheKeyError = decodeError(sample.cacheKeyError);
      settle(position, error ? { error: decodeError(error) } : { sample });
      dispatch();
    });
    slot.worker.on("error", (error) => lost(slot, { reason: String(error?.message ?? error) }));
    // An answer this thread cannot read is a failed input, not a missing one.
    slot.worker.on("messageerror", (error) =>
      lost(slot, { reason: `unreadable answer: ${String(error?.message ?? error)}` })
    );
    slot.worker.on("exit", (exitCode) => lost(slot, { exitCode }));
  }
  function spawnVerifier() {
    return new Worker(new URL(import.meta.url), {
      workerData: {
        [VERIFY_WORKER]: {
          total: context.total,
          sourceRoot: context.sourceRoot,
          tree: [...context.tree.keys()],
          verifiedSources: context.verifiedSources,
          shards,
          faults,
        },
      },
    });
  }
  return {
    take(position) {
      while (taken < position) aheadBytes -= inputs[taken++].bytes;
      dispatch();
      return new Promise((done, fail) => {
        let watchdog;
        const deliver = ({ sample, error }) => {
          clearTimeout(watchdog);
          if (error) fail(error);
          else done(sample);
        };
        if (outcomes.has(position)) {
          deliver(outcomes.get(position));
          outcomes.delete(position);
          return;
        }
        waiting.set(position, deliver);
        // The caller closes the pool when the fold fails, which ends the silent thread.
        watchdog = setTimeout(
          () => settle(position, { error: failure("stalled", position, { stalledMs: stallMs }) }),
          stallMs
        );
      });
    },
    close,
  };
}

/**
 * One producer's sealed artifact: its manifest is admitted against the candidate and the
 * consumer checkout, and its raw inputs are queued for verification. Nothing is merged here.
 */
async function admitCoverageArtifact({
  artifact,
  index,
  total,
  producerBinding,
  sourceRoot,
  tree,
  verifiedSources,
  partial = false,
}) {
  const inputs = [];
  if (!(await lstat(artifact)).isDirectory()) throw new Error("Invalid coverage artifact layout");
  await regular(join(artifact, "manifest.json"));
  const manifestBytes = await readFile(join(artifact, "manifest.json"));
  const manifest = JSON.parse(manifestBytes.toString("utf8"));
  // A partial and a raw artifact never stand in for each other, whatever the directory is named.
  const statement = partial ? partialStatement(manifest, index) : undefined;
  if (!partial && manifest.partial !== undefined)
    throw new Error(
      `V8_EVIDENCE_INCOMPLETE:partial-in-raw-inventory ${JSON.stringify({ shard: index })}`
    );
  let artifactNames = ["manifest.json", "raw"];
  if (partial) artifactNames = ["manifest.json", PACK_MANIFEST, "raw"];
  else if (manifest.transformEvidence?.entries?.length)
    artifactNames = ["generated", "manifest.json", "raw"];
  if (JSON.stringify((await readdir(artifact)).sort(byCodeUnit)) !== JSON.stringify(artifactNames))
    throw new Error("Invalid coverage artifact layout");
  const field = identityMismatch(manifest, { producerBinding, index, total });
  if (field)
    throw new Error(
      `Incompatible coverage shard identity ${JSON.stringify({ shard: index, field })}`
    );
  const declared = new Set();
  for (const source of manifest.sourceFiles) {
    if (!safePath(source.path) || declared.has(source.path))
      throw new Error("Invalid or duplicate source identity");
    declared.add(source.path);
    if (!verifiedSources.has(source.path))
      verifiedSources.set(source.path, await sourceIdentity(sourceRoot, source.path, tree));
    const expectedSource = verifiedSources.get(source.path);
    if (["blob", "bytes", "sha256"].some((key) => source[key] !== expectedSource[key]))
      throw new Error("Coverage source blob mismatch");
  }
  const generated = await readTransformEvidence({
    artifactDirectory: artifact,
    evidence: manifest.transformEvidence,
    producer: transformProducerIdentity({
      ...producerBinding,
      shard: `${index}/${total}`,
      sourceRoot: manifest.sourceRoot,
    }),
    sourceFiles: new Map([...declared].map((path) => [path, verifiedSources.get(path)])),
  });
  const rawDirectory = join(artifact, "raw");
  if (!(await lstat(rawDirectory)).isDirectory()) throw new Error("Invalid raw coverage directory");
  const names = new Set();
  for (const item of manifest.inputs) {
    if (
      !RAW_NAME.test(item.name || "") ||
      names.has(item.name) ||
      !SHA256.test(item.sha256 || "") ||
      !SHA256.test(item.packedSha256 || "") ||
      !Number.isSafeInteger(item.bytes) ||
      item.bytes <= 0 ||
      !Number.isSafeInteger(item.packedBytes) ||
      item.packedBytes <= 0
    )
      throw new Error("Invalid or duplicate V8 coverage input");
    names.add(item.name);
    inputs.push({
      ...item,
      file: join(rawDirectory, `${item.name}.gz`),
      index,
      origin: manifest.sourceRoot,
      declared,
      generated,
    });
  }
  if (
    JSON.stringify((await readdir(rawDirectory)).sort(byCodeUnit)) !==
      JSON.stringify([...names].map((name) => `${name}.gz`).sort(byCodeUnit)) ||
    manifest.inputBytes !== manifest.inputs.reduce((sum, item) => sum + item.bytes, 0) ||
    manifest.packedBytes !== manifest.inputs.reduce((sum, item) => sum + item.packedBytes, 0)
  )
    throw new Error("Incomplete coverage shard inventory");
  if (partial) {
    await regular(join(artifact, PACK_MANIFEST));
    verifyPackStatement(await readFile(join(artifact, PACK_MANIFEST)), manifest, statement, index);
  }
  return {
    manifest,
    manifestBytes,
    statement,
    manifestSha256: hash(manifestBytes),
    generatedEvidenceBytes: manifest.transformEvidence?.payloadBytes || 0,
    inputs,
  };
}

/** The first identity field of a sealed manifest that does not fit its producer, or null. */
function identityMismatch(manifest, { producerBinding, index, total }) {
  const sourceRoot = manifest.sourceRoot;
  const checks = [
    ["schemaVersion", manifest.schemaVersion === 1],
    ...Object.entries(producerBinding).map(([key, value]) => [key, manifest[key] === value]),
    ["shard", manifest.shard === `${index}/${total}`],
    ["pathPolicy", manifest.pathPolicy === PATH_POLICY],
    [
      "sourceRoot",
      typeof sourceRoot === "string" &&
        isAbsolute(sourceRoot) &&
        resolve(sourceRoot) === sourceRoot,
    ],
    ["nodeVersion", manifest.nodeVersion === process.version],
    ["c8Version", manifest.c8Version === c8Version],
    [
      "inputs",
      Array.isArray(manifest.inputs) &&
        manifest.inputs.length > 0 &&
        manifest.inputFiles === manifest.inputs.length,
    ],
    ["sourceFiles", Array.isArray(manifest.sourceFiles)],
  ];
  return checks.find(([, ok]) => !ok)?.[0] ?? null;
}

/**
 * The inputs in fold order, and what verifies them. Fails before anything is written.
 * "producers": the shard indices that must each contribute instrumented coverage.
 */
function planCoverageFold(inputs, options, scope, producers) {
  inputs.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.index - b.index));
  const workers = resolveVerificationWorkers({
    requested: options.workers,
    files: inputs.length,
  });
  return { inputs, workers, producers, context: verificationContext(scope) };
}

/**
 * Verifies the planned inputs and folds them, strictly in order, into one aggregate in the
 * format c8 reads. Every expected producer must contribute instrumented coverage, whether or
 * not it brought an input.
 */
async function foldCoverageInputs({ inputs, workers, producers, context }, options) {
  const { verifiedSources } = context;
  options.onVerification?.({ workers, inputs: inputs.length });
  let verification;
  const instrumentedShards = new Set();
  const layouts = createSourceMapLayoutProjector();
  const sourceMapCache = Object.create(null);
  const mergeOrder = createHash("sha256");
  const mergedScripts = new Map();
  let relocatedFiles = 0;
  let projectedFiles = 0;
  let ignoredNodeTestMockScripts = 0;
  let firstLayoutError;
  const incompatibleLayouts = new Map();
  try {
    // One worker: the calling thread verifies each input right before folding it.
    verification =
      workers > 1
        ? startVerification(inputs, context, { ...options.verification, workers })
        : { take: (position) => verifyCoverageSample(inputs[position], context), close() {} };
    for (const [position, item] of inputs.entries()) {
      // Verified inputs are folded strictly in this order, whichever thread verified them.
      const sample = await verification.take(position);
      const { scripts, originals, maps } = sample;
      ignoredNodeTestMockScripts += sample.ignoredNodeTestMockScripts;
      const cacheUpdates = new Map();
      for (const [index, script] of scripts.entries()) {
        const path = sample.projectPaths[index];
        if (path === null) continue;
        instrumentedShards.add(item.index);
        const cache = maps.get(path)?.[0];
        try {
          const lineLengths = layouts.project({
            script,
            cache,
            originUrl: originals[index].url,
            sourcePath: path,
            sourceIdentity: verifiedSources.get(path),
            generatedProofs: originals[index].generatedProofs,
            shard: item.index,
            rawInput: item.name,
          });
          if (lineLengths) cacheUpdates.set(path, lineLengths);
        } catch (error) {
          if (!error.message?.startsWith("V8_EVIDENCE_INCOMPLETE:source-map-layout-")) throw error;
          const previous = incompatibleLayouts.get(path);
          if (previous) {
            previous.occurrences++;
            continue;
          }
          const detail = {
            source: path,
            shard: item.index,
            rawInput: item.name,
            producerProofs: originals[index].generatedProofs.length,
            firstObservation: layouts.firstObservation(path),
          };
          firstLayoutError ??= new Error(`${error.message} ${JSON.stringify(detail)}`, {
            cause: error,
          });
          const observation = { ...detail, reason: error.message };
          incompatibleLayouts.set(path, { ...observation, occurrences: 1 });
          if (incompatibleLayouts.size <= MAX_REPORTED_LAYOUT_SOURCES)
            options.onLayoutConflict?.(observation);
        }
      }
      // Keep checking authenticated inputs for independent layout failures.
      // An incompatible sample makes the aggregate inadmissible.
      if (firstLayoutError) continue;

      // All aliases read the original layout before every equivalent cache
      // receives the projection. c8 may retain any one of those aliases.
      for (const [path, lineLengths] of cacheUpdates)
        for (const cache of maps.get(path)) cache.lineLengths = lineLengths;
      if (sample.moved) relocatedFiles++;
      if (cacheUpdates.size) projectedFiles++;
      // Match c8's incremental report order. Merging batches or individual
      // scripts first can change how function and block coverage are combined.
      // c8 normalizes script and cache keys separately before each merge.
      if (sample.cacheKeyError) throw sample.cacheKeyError;
      for (const [index, entry] of sample.caches.entries()) {
        sourceMapCache[sample.cacheKeys[index]] = entry;
      }
      const sampleGroups = new Map();
      for (const [index, script] of scripts.entries()) {
        if (sample.mergeUrls[index] === null) continue;
        script.url = sample.mergeUrls[index];
        const group = sampleGroups.get(script.url);
        if (group) {
          group.push(script);
        } else {
          const prior = mergedScripts.get(script.url);
          sampleGroups.set(script.url, prior ? [prior, script] : [script]);
        }
      }
      // c8 groups each complete sample by URL before merging. Retain that
      // order and avoid re-normalizing scripts absent from this sample.
      for (const [url, group] of sampleGroups) {
        mergedScripts.set(url, mergeScriptCovs(group));
      }
      mergeOrder.update(JSON.stringify([item.name, item.index, item.sha256]) + "\n");
    }
    if (firstLayoutError) {
      firstLayoutError.layoutDiagnostics = {
        sourceCount: incompatibleLayouts.size,
        sources: [...incompatibleLayouts.values()].slice(0, MAX_REPORTED_LAYOUT_SOURCES),
      };
      throw firstLayoutError;
    }
    if (producers.some((index) => !instrumentedShards.has(index)))
      throw new Error("A shard has no instrumented candidate coverage");
    if (!mergedScripts.size) throw new Error("Empty merged candidate coverage");
    // The final process merge also sorts the URLs and assigns the script IDs.
    const merged = mergeProcessCovs([{ result: [...mergedScripts.values()] }]);
    // c8 still performs source mapping and produces the reports. Only this
    // aggregate is written, so disk no longer holds all normalized raw inputs.
    for (const script of merged.result) {
      if (isAbsolute(script.url)) script.url = pathToFileURL(script.url).href;
    }
    const aggregate = JSON.stringify({ ...merged, "source-map-cache": sourceMapCache });
    return {
      aggregate,
      mergeOrderSha256: mergeOrder.digest("hex"),
      relocatedFiles,
      projectedFiles,
      ignoredNodeTestMockScripts,
      layoutProjection: layouts.summary(),
    };
  } finally {
    await verification?.close();
  }
}

/**
 * "merge-shard": a shard folds the artifact it has just sealed into one partial aggregate.
 * The artifact is admitted, verified and folded by the code "prepare" runs on the consumer,
 * so the partial holds exactly what the consumer would have computed from this shard alone.
 */
export async function mergeCoverageShard(options) {
  const binding = identity(options);
  const shard = shardIdentity(options.shard);
  const sourceRoot = resolve(options.sourceRoot || process.cwd());
  const tree = gitTree(sourceRoot, binding.candidateSha);
  const verifiedSources = new Map();
  const admitted = await admitCoverageArtifact({
    artifact: resolve(options.artifactDirectory),
    index: shard.index,
    total: shard.total,
    producerBinding: binding,
    sourceRoot,
    tree,
    verifiedSources,
  });
  const scope = { total: shard.total, sourceRoot, tree, verifiedSources };
  const plan = planCoverageFold(admitted.inputs, options, scope, [shard.index]);
  const { output, stage } = await freshStage(options.outputDirectory);
  try {
    const { aggregate, ...folded } = await foldCoverageInputs(plan, options);
    const bytes = Buffer.from(aggregate);
    const packed = await compress(bytes, { level: 1 });
    await mkdir(join(stage, "raw"));
    await writeFile(join(stage, "raw", `${PARTIAL_INPUT}.gz`), packed, { flag: "wx" });
    await writeFile(join(stage, PACK_MANIFEST), admitted.manifestBytes, { flag: "wx" });
    const manifest = {
      schemaVersion: 1,
      ...binding,
      shard: `${shard.index}/${shard.total}`,
      sourceRoot,
      pathPolicy: PATH_POLICY,
      nodeVersion: process.version,
      c8Version,
      // The partial names the same candidate sources its raw inputs did.
      sourceFiles: admitted.manifest.sourceFiles,
      inputFiles: 1,
      inputBytes: bytes.length,
      packedBytes: packed.length,
      inputs: [
        {
          name: PARTIAL_INPUT,
          bytes: bytes.length,
          sha256: hash(bytes),
          packedBytes: packed.length,
          packedSha256: hash(packed),
        },
      ],
      partial: {
        policy: PARTIAL_POLICY,
        // The sealed raw artifact this partial was folded from, and what it held.
        packManifestSha256: admitted.manifestSha256,
        inputFiles: admitted.manifest.inputFiles,
        inputBytes: admitted.manifest.inputBytes,
        packedBytes: admitted.manifest.packedBytes,
        generatedEvidenceBytes: admitted.generatedEvidenceBytes,
        ...folded,
      },
    };
    await writeFile(join(stage, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", {
      flag: "wx",
    });
    await rename(stage, output);
    return manifest;
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}

/** "prepare": the raw artifacts of every shard, folded input by input into one aggregate. */
export async function prepareCoverageShards(options) {
  return foldCoverageArtifacts(options, false);
}

/**
 * "combine": the partials of every shard, folded shard by shard into one aggregate. A partial
 * goes through the admission, the verification and the fold of a raw input, and its statement
 * is checked against the sealed raw manifest it carries. It carries no transform evidence, so
 * two shards that disagree on the layout of one source are refused.
 */
export async function combineCoveragePartials(options) {
  return foldCoverageArtifacts(options, true);
}

async function foldCoverageArtifacts(options, partials) {
  const binding = identity(options);
  const total = options.total;
  if (!Number.isSafeInteger(total) || total < 1 || total > 256)
    throw new Error("Invalid shard total");
  const sourceRoot = resolve(options.sourceRoot || process.cwd());
  const tree = gitTree(sourceRoot, binding.candidateSha);
  const directory = resolve(options.directory);
  const kind = partials ? "partial" : "raw";
  const prefix = partials ? "coverage-partial" : "coverage-shard";
  const producers = options.selection
    ? verifyCoverageSelection(options.selection, { ...options, kind })
    : Array.from({ length: total }, (_, i) => ({
        index: i + 1,
        producerAttempt: binding.runAttempt,
        artifactName: `${prefix}-${binding.runAttempt}-${i + 1}`,
      }));
  if (partials) {
    // The chosen partials and nothing else: the job downloads them by artifact id, so an
    // entry of another attempt or another run is refused, never skipped.
    const present = await readdir(directory);
    const chosen = new Set(producers.map((producer) => producer.artifactName));
    const missing = [...chosen].filter((name) => !present.includes(name)).sort(byCodeUnit);
    const unexpected = present.filter((entry) => !chosen.has(entry)).sort(byCodeUnit);
    if (missing.length || unexpected.length) {
      const detail = JSON.stringify({ missing, unexpected });
      throw new Error(`V8_EVIDENCE_INCOMPLETE:downloaded-partial-inventory-mismatch ${detail}`);
    }
  } else {
    const expected = producers.map((producer) => producer.artifactName).sort(byCodeUnit);
    if (JSON.stringify((await readdir(directory)).sort(byCodeUnit)) !== JSON.stringify(expected))
      throw new Error("V8_EVIDENCE_INCOMPLETE:downloaded-shard-inventory-mismatch");
  }
  const statements = [];
  let firstRoot;
  const inputs = [];
  const verifiedSources = new Map();
  const manifestHashes = [];
  let generatedEvidenceBytes = 0;
  for (let index = 1; index <= total; index++) {
    const producer = producers[index - 1];
    const admitted = await admitCoverageArtifact({
      artifact: join(directory, producer.artifactName),
      index,
      total,
      producerBinding: { ...binding, runAttempt: producer.producerAttempt },
      sourceRoot,
      tree,
      verifiedSources,
      partial: partials,
    });
    if (partials) {
      // A partial carries no transform evidence: shards under different checkout paths cannot
      // be projected onto one layout, so they are refused before anything is folded.
      firstRoot ??= admitted.manifest.sourceRoot;
      if (admitted.manifest.sourceRoot !== firstRoot)
        throw new Error(
          "V8_EVIDENCE_INCOMPLETE:partial-checkout-roots-differ partials from different checkout " +
            "roots: the per-shard merge needs every shard on the same path; see " +
            "docs/ops/RUNNER_BOX.md " +
            JSON.stringify({
              shard: index,
              sourceRoot: admitted.manifest.sourceRoot,
              firstSourceRoot: firstRoot,
            })
        );
      statements.push(admitted.statement);
    }
    for (const input of admitted.inputs) inputs.push(input);
    manifestHashes.push(admitted.manifestSha256);
    generatedEvidenceBytes += admitted.generatedEvidenceBytes;
  }
  const plan = planCoverageFold(
    inputs,
    options,
    { total, sourceRoot, tree, verifiedSources },
    producers.map((producer) => producer.index)
  );
  const { output, stage } = await freshStage(options.outputDirectory);
  try {
    const { aggregate, ...folded } = await foldCoverageInputs(plan, options);
    await writeFile(join(stage, "coverage-merged.json"), aggregate, { flag: "wx" });
    await rename(stage, output);
    const sum = (list, key) => list.reduce((acc, item) => acc + item[key], 0);
    if (partials)
      return {
        ...binding,
        producerAttempts: producers.map((producer) => producer.producerAttempt),
        shards: total,
        method: PARTIAL_POLICY,
        // What the shards folded, and the sealed raw artifacts they folded it from.
        inputFiles: sum(statements, "inputFiles"),
        inputBytes: sum(statements, "inputBytes"),
        packedBytes: sum(statements, "packedBytes"),
        partialBytes: sum(inputs, "bytes"),
        partialManifestHashes: manifestHashes,
        packManifestHashes: statements.map((statement) => statement.packManifestSha256),
        aggregateBytes: Buffer.byteLength(aggregate),
        aggregateSha256: hash(aggregate),
        relocatedFiles: folded.relocatedFiles,
        projectedFiles: folded.projectedFiles,
        pathPolicy: PATH_POLICY,
        status: "COMPLETE",
      };
    return {
      ...binding,
      producerAttempts: producers.map((producer) => producer.producerAttempt),
      shards: total,
      inputFiles: inputs.length,
      inputBytes: inputs.reduce((sum, item) => sum + item.bytes, 0),
      packedBytes: inputs.reduce((sum, item) => sum + item.packedBytes, 0),
      generatedEvidenceBytes,
      manifestHashes,
      mergeOrderSha256: folded.mergeOrderSha256,
      aggregateBytes: Buffer.byteLength(aggregate),
      aggregateSha256: hash(aggregate),
      relocatedFiles: folded.relocatedFiles,
      projectedFiles: folded.projectedFiles,
      ignoredNodeTestMockScripts: folded.ignoredNodeTestMockScripts,
      layoutProjection: folded.layoutProjection,
      pathPolicy: PATH_POLICY,
      status: "COMPLETE",
    };
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}

/** The statement a shard sealed with its partial; anything else is not a partial. */
function partialStatement(manifest, index) {
  const statement = manifest.partial;
  if (
    statement?.policy !== PARTIAL_POLICY ||
    !SHA256.test(statement.packManifestSha256 || "") ||
    !["inputFiles", "inputBytes", "packedBytes"].every(
      (key) => Number.isSafeInteger(statement[key]) && statement[key] > 0
    ) ||
    !Number.isSafeInteger(statement.generatedEvidenceBytes) ||
    manifest.transformEvidence !== undefined ||
    !Array.isArray(manifest.inputs) ||
    manifest.inputs.length !== 1 ||
    manifest.inputs[0]?.name !== PARTIAL_INPUT
  )
    throw new Error(
      `V8_EVIDENCE_INCOMPLETE:partial-manifest-invalid ${JSON.stringify({ shard: index })}`
    );
  return statement;
}

// Not sourceRoot: merge-shard may fold an artifact sealed under another checkout path, and the
// partial names the root it relocated the coverage to (in CI both are $GITHUB_WORKSPACE).
const PACK_IDENTITY = [
  "candidateSha",
  "runId",
  "runAttempt",
  "shard",
  "pathPolicy",
  "nodeVersion",
  "c8Version",
];

/**
 * The partial's statement against the sealed raw manifest it carries: the manifest is the one
 * the statement names (its hash), of the same producer, and holds the raw inputs, bytes and
 * candidate sources the statement declares.
 */
function verifyPackStatement(packBytes, manifest, statement, index) {
  const mismatch = new Error(
    `V8_EVIDENCE_INCOMPLETE:partial-pack-mismatch ${JSON.stringify({ shard: index })}`
  );
  if (hash(packBytes) !== statement.packManifestSha256) throw mismatch;
  let pack;
  try {
    pack = JSON.parse(packBytes.toString("utf8"));
  } catch {
    throw mismatch;
  }
  const inputs = Array.isArray(pack?.inputs) ? pack.inputs : [];
  const sum = (key) => inputs.reduce((total, item) => total + item?.[key], 0);
  if (
    pack?.schemaVersion !== 1 ||
    pack.partial !== undefined ||
    PACK_IDENTITY.some((key) => pack[key] !== manifest[key]) ||
    !isDeepStrictEqual(pack.sourceFiles, manifest.sourceFiles) ||
    pack.inputFiles !== statement.inputFiles ||
    inputs.length !== statement.inputFiles ||
    pack.inputBytes !== statement.inputBytes ||
    sum("bytes") !== statement.inputBytes ||
    pack.packedBytes !== statement.packedBytes ||
    sum("packedBytes") !== statement.packedBytes ||
    (pack.transformEvidence?.payloadBytes || 0) !== statement.generatedEvidenceBytes
  )
    throw mismatch;
}

export async function verifyCoverageReport({ reportDirectory }) {
  const report = JSON.parse(await readFile(join(reportDirectory, "coverage-summary.json"), "utf8"));
  for (const name of ["statements", "lines", "functions", "branches"]) {
    const metric = report.total?.[name];
    if (
      !metric ||
      ![metric.total, metric.covered, metric.skipped].every(
        (value) => Number.isSafeInteger(value) && value >= 0
      ) ||
      metric.covered > metric.total ||
      metric.skipped > metric.total
    )
      throw new Error("Invalid coverage report counters");
  }
  if (!report.total.statements.total || !report.total.lines.total)
    throw new Error("Empty coverage report is incomplete");
  return {
    status: "MEASURED",
    statements: report.total.statements.total,
    lines: report.total.lines.total,
  };
}

async function main() {
  if (process.argv[2] === "init-cache") {
    const [directory, shard, candidateSha, runId, runAttempt, sourceRoot] = process.argv.slice(3);
    return initializeCoverageTransformCache({
      directory,
      shard,
      candidateSha,
      runId,
      runAttempt,
      sourceRoot,
    });
  }
  const [
    operation,
    input,
    output,
    shard,
    candidateSha,
    runId,
    runAttempt,
    sourceRoot,
    selectionPath,
    runHeadSha,
    repository,
  ] = process.argv.slice(2);
  const selection =
    (operation === "prepare" || operation === "combine") && selectionPath
      ? JSON.parse(await readFile(selectionPath, "utf8"))
      : undefined;
  const announce = ({ workers, inputs }) => {
    const where = workers > 1 ? String(workers) + " worker threads" : "the main thread";
    console.error(`[coverage-evidence] Verifying ${inputs} inputs on ${where}`);
  };
  if (operation === "merge-shard")
    return mergeCoverageShard({
      artifactDirectory: input,
      outputDirectory: output,
      shard,
      candidateSha,
      runId,
      runAttempt,
      sourceRoot,
      workers: process.env.V8_PREPARE_WORKERS || "auto",
      onVerification: announce,
    });
  if (operation === "combine")
    return combineCoveragePartials({
      directory: input,
      outputDirectory: output,
      total: Number(shard),
      candidateSha,
      runId,
      runAttempt,
      sourceRoot,
      selection,
      runHeadSha,
      repository,
      // One input per shard: under the input count "auto" waits for, so serial unless asked.
      workers: process.env.V8_PREPARE_WORKERS || "auto",
      onLayoutConflict: (observation) =>
        console.error(`[coverage-evidence] Layout conflict: ${JSON.stringify(observation)}`),
      onVerification: announce,
    });
  return operation === "pack"
    ? packCoverageShard({
        inputDirectory: input,
        outputDirectory: output,
        shard,
        candidateSha,
        runId,
        runAttempt,
        sourceRoot,
        transformCacheDirectory: selectionPath,
      })
    : operation === "prepare"
      ? prepareCoverageShards({
          directory: input,
          outputDirectory: output,
          total: Number(shard),
          candidateSha,
          runId,
          runAttempt,
          sourceRoot,
          selection,
          runHeadSha,
          repository,
          // Only the command line verifies in parallel; V8_PREPARE_WORKERS=1 keeps it serial.
          workers: process.env.V8_PREPARE_WORKERS || "auto",
          onLayoutConflict: (observation) =>
            console.error(`[coverage-evidence] Layout conflict: ${JSON.stringify(observation)}`),
          onVerification: announce,
        })
      : operation === "verify-report"
        ? verifyCoverageReport({ reportDirectory: input })
        : Promise.reject(
            new Error(
              "Usage: init-cache <directory> <shard> <sha> <run-id> <attempt> <root> | pack/prepare/merge-shard/combine <input> <output> <shard-or-total> <sha> <run-id> <attempt> <root> [cache-directory or selection head-sha repository] | verify-report <dir>"
            )
          );
}

if (!isMainThread) {
  // A verification worker is this same module: it must never run the command line again.
  if (workerData?.[VERIFY_WORKER]) serveVerification(workerData[VERIFY_WORKER]);
} else if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  main().then(
    ({ inputs: _inputs, sourceFiles: _sources, ...summary }) =>
      console.log(JSON.stringify(summary)),
    (error) => {
      console.error(`[coverage-evidence] ${error.message}`);
      if (error.layoutDiagnostics)
        console.error(
          `[coverage-evidence] Incompatible source layouts: ${JSON.stringify(error.layoutDiagnostics)}`
        );
      process.exitCode = 1;
    }
  );
}