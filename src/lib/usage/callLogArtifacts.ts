import fs from "node:fs";
import path from "node:path";
import { boolean, number, strictObject, type infer as Infer } from "zod";
import type { RequestPipelinePayloads } from "@omniroute/open-sse/utils/requestLogger.ts";
import { resolveWritableDataDir } from "../dataPaths.ts";
import {
  getCallLogMinFreeDiskBytes,
  getCallLogPipelineMaxSizeBytes,
  isChatDebugFileEnabled,
} from "../logEnv.ts";
import {
  CALL_LOG_SIZE_LIMIT_REASON as SIZE_LIMIT_EXCEEDED_REASON,
  CALL_LOG_BODY_OMITTED_FOR_SIZE_LIMIT as OMITTED_FOR_SIZE_LIMIT,
  CALL_LOG_STREAM_CHUNKS_OMITTED_FOR_SIZE_LIMIT as STREAM_CHUNKS_OMITTED_FOR_SIZE_LIMIT,
  isSizeLimitOmissionMarker,
} from "../../shared/constants/callLogSizeLimitMarkers.ts";

const isCloud = typeof globalThis.caches === "object" && globalThis.caches !== null;
const isBuildPhase =
  process.env.NEXT_PHASE === "phase-production-build" || process.env.OMNIROUTE_BUILDING === "1";

/**
 * Directory holding per-request artifact files. Resolved lazily on every call
 * so a test-context redirect picked up after import (see `resolveWritableDataDir`)
 * carries the artifacts along with the database instead of leaving them in the
 * operator's real data directory.
 */
export function getCallLogsDir(): string | null {
  if (isCloud) return null;
  return path.join(resolveWritableDataDir({ isCloud }), "call_logs");
}
export const MAX_CALL_LOG_ARTIFACT_BYTES = 512 * 1024;

// Artifacts hold full request/response bodies (prompts, tool output): keep them
// owner-only regardless of the process umask, as defense in depth on top of the
// private DATA_DIR (bind-mounted or externally created DATA_DIRs skip that chmod).
const PRIVATE_DIR_MODE = 0o700;
const PRIVATE_FILE_MODE = 0o600;
let callLogsRootTightened = false;

function ensurePrivateArtifactDir(rootDir: string, dir: string) {
  fs.mkdirSync(dir, { recursive: true, mode: PRIVATE_DIR_MODE });
  if (callLogsRootTightened) return;
  try {
    // Tighten a root created before this hardening; only the subtree OmniRoute owns,
    // never the operator-configured DATA_DIR itself.
    fs.chmodSync(rootDir, PRIVATE_DIR_MODE);
  } catch {
    // Best effort (e.g. a root owned by another UID): the artifact file itself is still 0600.
  }
  callLogsRootTightened = true;
}

// Re-exported for backward compatibility: consumers (completedRequestDetails.ts)
// import this marker check from here. Definition now lives in the shared
// constants module so the client-side detail view can use the exact same check
// without importing this fs/path-dependent, server-only module (see #13894).
export { isSizeLimitOmissionMarker };

// The error is the only field that says *why* a request failed, and it is
// typically ~90 bytes next to the multi-hundred-KB bodies that trip the cap.
// Dropping it made a size-limited row undiagnosable: a provider outage, a local
// timeout and an upstream 400 all rendered as the same omission marker. It is
// kept at every fallback stage instead, truncated rather than discarded.
const MAX_PRESERVED_ERROR_BYTES = 4 * 1024;
const ERROR_TRUNCATED_FOR_SIZE_LIMIT = "[truncated: call log artifact size limit exceeded]";

function truncateUtf8(text: string, maxBytes: number): string {
  const buffer = Buffer.from(text, "utf8");
  if (buffer.length <= maxBytes) return text;
  // Cut back off a partial multi-byte sequence so the tail is not a U+FFFD.
  let end = maxBytes;
  while (end > 0 && (buffer[end] & 0xc0) === 0x80) end--;
  return buffer.subarray(0, end).toString("utf8");
}

/**
 * Keep the error through a size-limit fallback, truncating it if it is itself
 * large. Returns the value unchanged when it already fits, so a normal-sized
 * error is byte-identical to what a non-truncated artifact would carry.
 */
function preserveErrorForSizeLimit(error: unknown): unknown {
  if (error === null || error === undefined) return null;
  let serialized: string;
  try {
    serialized = typeof error === "string" ? error : (JSON.stringify(error) ?? String(error));
  } catch {
    // A circular or unserializable error must not take the whole artifact down.
    serialized = String(error);
  }
  if (Buffer.byteLength(serialized, "utf8") <= MAX_PRESERVED_ERROR_BYTES) return error;
  return `${truncateUtf8(serialized, MAX_PRESERVED_ERROR_BYTES)} ${ERROR_TRUNCATED_FOR_SIZE_LIMIT}`;
}

export type CallLogDetailState =
  "none" | "pending" | "ready" | "missing" | "corrupt" | "legacy-inline";

const arrayCount = number().int().min(0).max(0xffffffff).optional();
const outboundRequestShapeSchema = strictObject({
  messages: arrayCount,
  inputItems: arrayCount,
  contents: arrayCount,
  tools: arrayCount,
  outputLimit: boolean(),
  streamOptions: boolean(),
  reasoningOptions: boolean(),
});

export type OutboundRequestShape = Infer<typeof outboundRequestShapeSchema>;

/** Validate the optional diagnostic at both artifact boundaries. */
export function parseOutboundRequestShape(value: unknown): OutboundRequestShape | null {
  const parsed = outboundRequestShapeSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

export type CallLogArtifact = {
  schemaVersion: 5;
  summary: {
    id: string;
    timestamp: string;
    method: string;
    path: string;
    status: number;
    model: string;
    requestedModel: string | null;
    provider: string;
    account: string;
    connectionId: string | null;
    duration: number;
    tokens: {
      in: number;
      out: number;
      cacheRead: number | null;
      cacheWrite: number | null;
      reasoning: number | null;
      compressed: number | null;
    };
    requestType: string | null;
    sourceFormat: string | null;
    targetFormat: string | null;
    apiKeyId: string | null;
    apiKeyName: string | null;
    comboName: string | null;
    comboStepId: string | null;
    comboExecutionKey: string | null;
  };
  requestBody: unknown;
  responseBody: unknown;
  error: unknown;
  outboundRequestShape?: OutboundRequestShape;
  pipeline?: RequestPipelinePayloads;
};

export type CallLogArtifactWriteResult = {
  relPath: string;
  sizeBytes: number;
  sha256: string;
};

export type PurgeCallLogArtifactDirectoryResult = {
  deletedArtifacts: number;
  errors: number;
};

/**
 * Absolute path of `relativePath` under `baseDir`, or null when it would leave `baseDir`.
 * `artifact_relpath` is read from SQLite, which an operator can restore from a file, so
 * every join of it onto the call_logs directory goes through here.
 */
export function resolveInsideBase(baseDir: string, relativePath: string): string | null {
  const root = path.resolve(baseDir);
  const absPath = path.join(root, relativePath);
  return absPath.startsWith(root + path.sep) ? absPath : null;
}

export function buildArtifactRelativePath(timestamp: string, id: string) {
  const parsed = new Date(timestamp);
  const safeTimestamp = (
    Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString()
  ).replace(/[:]/g, "-");
  const dateFolder = safeTimestamp.slice(0, 10);
  return path.posix.join(dateFolder, `${safeTimestamp}_${id}.json`);
}

// FNV-1a, 32 bit. This is an integrity check against disk rot and partial restores, not a
// password hash and not tamper protection. It stays FNV on purpose: a SHA-256 over file content
// trips the CodeQL "insecure password hashing" rule for no gain here, and the stored 8-hex value
// is pinned by existing rows.
function computeArtifactChecksum(serialized: string | Uint8Array): string {
  const bytes = typeof serialized === "string" ? Buffer.from(serialized) : serialized;
  let hash = 0x811c9dc5;
  for (const byte of bytes) {
    hash ^= byte;
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

/**
 * True when the file text still matches the checksum stored with its call_logs row.
 * A row with no stored checksum (written before it existed, or inserted by hand) cannot be
 * verified and counts as good. The caller treats false as an unreadable artifact.
 */
export function verifyArtifactChecksum(
  fileContent: string | Uint8Array,
  storedChecksum: string | null | undefined
): boolean {
  if (typeof storedChecksum !== "string" || storedChecksum.trim() === "") return true;
  return computeArtifactChecksum(fileContent) === storedChecksum.trim().toLowerCase();
}

function truncateArtifactForStorage(artifact: CallLogArtifact): CallLogArtifact {
  const pipeline = artifact.pipeline;
  if (!pipeline?.streamChunks) return artifact;

  return {
    ...artifact,
    pipeline: {
      ...pipeline,
      streamChunks: {
        provider: pipeline.streamChunks.provider?.length
          ? [STREAM_CHUNKS_OMITTED_FOR_SIZE_LIMIT]
          : undefined,
        openai: pipeline.streamChunks.openai?.length
          ? [STREAM_CHUNKS_OMITTED_FOR_SIZE_LIMIT]
          : undefined,
        client: pipeline.streamChunks.client?.length
          ? [STREAM_CHUNKS_OMITTED_FOR_SIZE_LIMIT]
          : undefined,
      },
    },
  };
}

function omitOversizedPipeline(artifact: CallLogArtifact): CallLogArtifact {
  if (!artifact.pipeline) return artifact;

  return {
    ...artifact,
    pipeline: {
      error: {
        _omniroute_truncated: true,
        reason: SIZE_LIMIT_EXCEEDED_REASON,
      },
    },
  };
}

// Test-only export: the real byte budget for an artifact, so budget
// assertions measure against the same cap the ladder enforces instead of a
// hardcoded byte count.
export function getArtifactMaxBytesForTest(artifact: CallLogArtifact): number {
  return getArtifactMaxBytes(artifact);
}

function getArtifactMaxBytes(artifact: CallLogArtifact): number {
  return artifact.pipeline ? getCallLogPipelineMaxSizeBytes() : MAX_CALL_LOG_ARTIFACT_BYTES;
}

function buildMinimalArtifactForSizeLimit(artifact: CallLogArtifact) {
  return {
    schemaVersion: artifact.schemaVersion,
    summary: artifact.summary,
    requestBody: OMITTED_FOR_SIZE_LIMIT,
    responseBody: OMITTED_FOR_SIZE_LIMIT,
    // Never drop the error: it is the only field that says WHY the request
    // failed (e.g. "Fetch timeout after 110000ms on https://..."). Diagnosing
    // provider outages from a log row that shows only an omission marker is
    // impossible; the error string is tiny next to the request/response bodies.
    error: preserveErrorForSizeLimit(artifact.error),
    pipeline: {
      error: {
        _omniroute_truncated: true,
        reason: SIZE_LIMIT_EXCEEDED_REASON,
      },
    },
  };
}

/**
 * Fallback ladder for an artifact that does not fit its byte budget, ordered
 * from "keeps the most" to "keeps the least": the first stage that fits wins.
 *
 * Ordering rule: drop the payload that most plausibly tripped the cap, and
 * drop a payload that is *duplicated elsewhere in the artifact* before one
 * that is unique. `pipeline` carries both sides of the exchange already
 * translated (`clientRawRequest`/`providerRequest`/`providerResponse`/
 * `clientResponse`), so evicting it to keep `requestBody` traded the whole
 * upstream exchange -- including the only record of what the provider
 * actually answered -- for a raw client prompt the pipeline already holds a
 * translated copy of. The request body goes first on its own now (it is the
 * usual cap-tripper and the least diagnostic side), then both bodies, and
 * `pipeline` survives one stage longer; the previous order is still reached
 * when dropping the request body alone is not enough.
 *
 * Two consumers depend on that ordering, not just human diagnosis:
 * `resolvePreviousResponseState` (db/responsesContinuationStore.ts) rebuilds
 * `previous_response_id` history from `pipeline.clientRawRequest` /
 * `pipeline.clientResponse` and returns null -- forcing the client to resend
 * full history -- for any artifact whose pipeline was omitted; and
 * `maybeEnrichCompletedDetail` (usage/completedRequestDetails.ts) reads
 * `pipeline.providerResponse` in preference to `responseBody`.
 */
function buildSizeLimitStages(artifact: CallLogArtifact): Array<() => unknown> {
  // One parametrized helper for both body-omission stages: request-only keeps
  // the response verbatim, both-bodies drops it too. Single spread + single
  // error-preservation call, so the two stages cannot drift apart.
  const omitBodies = <T extends object>(value: T, keepResponse = false) => ({
    ...value,
    requestBody: OMITTED_FOR_SIZE_LIMIT,
    responseBody: keepResponse
      ? (value as { responseBody: unknown }).responseBody
      : OMITTED_FOR_SIZE_LIMIT,
    error: preserveErrorForSizeLimit(artifact.error),
  });

  return [
    () => truncateArtifactForStorage(artifact),
    // Request body alone: the usual cap-tripper (multi-hundred-KB client
    // prompts) and the least diagnostic side. The response can still explain
    // why the provider rejected the request when pipeline capture is disabled.
    () => omitBodies(artifact, true),
    // Bodies alone: worth a stage only when there is a pipeline to keep in
    // exchange. Without one it produces the same bytes as the stage two lines
    // below, so it is left out rather than costing a redundant stringify.
    ...(artifact.pipeline ? [() => omitBodies(artifact)] : []),
    () => omitOversizedPipeline(artifact),
    () => omitBodies(omitOversizedPipeline(artifact)),
    // The summary alone exceeded the cap (pathological). Keep the error so the
    // row stays diagnosable, drop everything else including the summary body.
    () => buildMinimalArtifactForSizeLimit(artifact),
  ];
}

function serializeArtifactForStorage(artifact: CallLogArtifact): string {
  if (artifact.outboundRequestShape === undefined) return serializeBaseArtifact(artifact);
  const { outboundRequestShape, ...base } = artifact;
  const serialized = serializeBaseArtifact(base);
  const shape = parseOutboundRequestShape(outboundRequestShape);
  if (!shape) return serialized;
  const suffix = `,"outboundRequestShape":${JSON.stringify(shape)}}`;
  // Pick the same size-limit stage as before. The optional diagnostic must never
  // evict retained request/response data or a pipeline that otherwise fits.
  if (
    !isChatDebugFileEnabled() &&
    Buffer.byteLength(serialized) + Buffer.byteLength(suffix) - 1 > getArtifactMaxBytes(base)
  ) {
    return serialized;
  }
  return serialized.slice(0, -1) + suffix;
}

function serializeBaseArtifact(artifact: CallLogArtifact): string {
  // Debug mode: write full untruncated payload
  if (isChatDebugFileEnabled()) {
    return JSON.stringify(artifact, null, 2);
  }

  const maxBytes = getArtifactMaxBytes(artifact);
  // Single-pass, non-pretty serialization on the hot path. Artifacts are machine-read via
  // JSON.parse (readCallArtifact), so pretty-printing only doubled the bytes and CPU of
  // serializing large request/response bodies on every request — a contributor to the
  // CPU-runaway. The debug path above keeps pretty output for human inspection.
  const serialized = JSON.stringify(artifact);
  if (Buffer.byteLength(serialized) <= maxBytes) {
    return serialized;
  }

  for (const buildStage of buildSizeLimitStages(artifact)) {
    const candidate = JSON.stringify(buildStage());
    if (Buffer.byteLength(candidate) <= maxBytes) {
      return candidate;
    }
  }

  // Last resort: not even the summary fit. The error still rides along --
  // without it this row says only "something was too big", which is the state
  // the size-limit fallbacks exist to remove.
  return JSON.stringify({
    schemaVersion: artifact.schemaVersion,
    _omniroute_truncated: true,
    reason: SIZE_LIMIT_EXCEEDED_REASON,
    error: preserveErrorForSizeLimit(artifact.error),
  });
}

let freeBytesProbe: ((dir: string) => number) | null = null;
let lastLowDiskWarningAt = 0;

/** Test hook: replace the free-space probe (null restores statfs). */
export function setFreeBytesProbeForTest(probe: ((dir: string) => number) | null): void {
  freeBytesProbe = probe;
}

function readFreeBytes(dir: string): number {
  if (freeBytesProbe) return freeBytesProbe(dir);
  const stats = fs.statfsSync(dir);
  return stats.bavail * stats.bsize;
}

/**
 * False when the volume that holds the call_logs directory (and, normally, storage.sqlite)
 * has less free space than the floor. Artifacts must not take the last bytes that the usage
 * ledger and call log row writes need. Fails open: a probe error never drops a log.
 */
export function hasRoomForCallLogArtifact(): boolean {
  const floor = getCallLogMinFreeDiskBytes();
  const logsDir = getCallLogsDir();
  if (floor === 0 || !logsDir) return true;
  try {
    // call_logs is created on the first write: measure the nearest existing parent.
    let dir = logsDir;
    while (!fs.existsSync(dir) && path.dirname(dir) !== dir) dir = path.dirname(dir);
    const free = readFreeBytes(dir);
    if (free >= floor) return true;
    const now = Date.now();
    if (now - lastLowDiskWarningAt > 60_000) {
      lastLowDiskWarningAt = now;
      console.warn(
        `[callLogs] Low disk space (${free} bytes free, floor ${floor}); call log details are skipped.`
      );
    }
    return false;
  } catch {
    return true;
  }
}

export function writeCallArtifact(
  artifact: CallLogArtifact,
  relativePath = buildArtifactRelativePath(artifact.summary.timestamp, artifact.summary.id)
): CallLogArtifactWriteResult | null {
  const logsDir = getCallLogsDir();
  if (!logsDir || isBuildPhase) return null;

  const absPath = resolveInsideBase(logsDir, relativePath);
  if (!absPath) return null;
  const tmpPath = `${absPath}.${process.pid}.${Date.now()}.tmp`;

  try {
    const serialized = serializeArtifactForStorage(artifact);
    const sizeBytes = Buffer.byteLength(serialized);
    // Keep the legacy field name for storage compatibility, but use a non-cryptographic checksum
    // so artifact bookkeeping is not treated as password hashing by static analysis.
    const fileChecksum = computeArtifactChecksum(serialized);

    ensurePrivateArtifactDir(logsDir, path.dirname(absPath));
    // The mode is applied at creation and survives the atomic rename.
    fs.writeFileSync(tmpPath, serialized, { mode: PRIVATE_FILE_MODE });
    fs.renameSync(tmpPath, absPath);

    return {
      relPath: relativePath,
      sizeBytes,
      sha256: fileChecksum,
    };
  } catch (error) {
    try {
      fs.rmSync(tmpPath, { force: true });
    } catch {
      // Best effort cleanup only.
    }
    console.error("[callLogs] Failed to write request artifact:", (error as Error).message);
    return null;
  }
}

export function readCallArtifact(relativePath: string | null): {
  artifact: CallLogArtifact | null;
  state: "ready" | "missing" | "corrupt";
} {
  if (!relativePath) {
    return { artifact: null, state: "missing" };
  }
  const logsDir = getCallLogsDir();
  if (!logsDir) {
    return { artifact: null, state: "missing" };
  }

  try {
    const absPath = resolveInsideBase(logsDir, relativePath);
    if (!absPath || !fs.existsSync(absPath)) {
      return { artifact: null, state: "missing" };
    }
    return {
      artifact: JSON.parse(fs.readFileSync(absPath, "utf8")) as CallLogArtifact,
      state: "ready",
    };
  } catch (error) {
    console.error("[callLogs] Failed to read request artifact:", (error as Error).message);
    return { artifact: null, state: "corrupt" };
  }
}

export function deleteCallArtifact(
  relativePath: string | null,
  baseDir: string | null = getCallLogsDir()
): boolean {
  if (!baseDir || !relativePath) return false;

  try {
    const resolvedBaseDir = path.resolve(baseDir);
    const absPath = resolveInsideBase(resolvedBaseDir, relativePath);
    if (!absPath || !fs.existsSync(absPath)) return false;
    fs.rmSync(absPath, { force: true });
    const parentDir = path.dirname(absPath);
    if (parentDir !== resolvedBaseDir) {
      try {
        fs.rmdirSync(parentDir);
      } catch {
        // Directory is non-empty or already gone.
      }
    }
    return true;
  } catch {
    return false;
  }
}

export function cleanupEmptyCallLogDirs(baseDir: string | null = getCallLogsDir()) {
  if (!baseDir || !fs.existsSync(baseDir)) return;

  try {
    for (const entry of fs.readdirSync(baseDir)) {
      const entryPath = path.join(baseDir, entry);
      const stat = fs.statSync(entryPath);
      if (!stat.isDirectory()) continue;
      if (fs.readdirSync(entryPath).length === 0) {
        fs.rmSync(entryPath, { recursive: true, force: true });
      }
    }
  } catch {
    // Best effort only.
  }
}

export function listCallLogArtifactFiles(baseDir: string | null = getCallLogsDir()) {
  if (!baseDir || !fs.existsSync(baseDir)) return [];

  return fs
    .readdirSync(baseDir)
    .flatMap((entry) => {
      const entryPath = path.join(baseDir, entry);
      try {
        const stat = fs.statSync(entryPath);
        if (!stat.isDirectory()) return [];

        return fs
          .readdirSync(entryPath)
          .filter((file) => file.endsWith(".json"))
          .map((file) => {
            const absPath = path.join(entryPath, file);
            const fileStat = fs.statSync(absPath);
            return {
              relativePath: path.posix.join(entry, file),
              absPath,
              mtimeMs: fileStat.mtimeMs,
            };
          });
      } catch {
        return [];
      }
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
}

export function purgeCallLogArtifactDirectory(
  baseDir: string | null = getCallLogsDir()
): PurgeCallLogArtifactDirectoryResult {
  const result = { deletedArtifacts: 0, errors: 0 };
  if (!baseDir || !fs.existsSync(baseDir)) return result;

  try {
    result.deletedArtifacts = listCallLogArtifactFiles(baseDir).length;
  } catch {
    result.deletedArtifacts = 0;
  }

  try {
    fs.rmSync(baseDir, { recursive: true, force: true });
  } catch (error) {
    console.error("[callLogArtifacts] Failed to purge call log artifacts:", error);
    result.deletedArtifacts = 0;
    result.errors++;
  }

  return result;
}
