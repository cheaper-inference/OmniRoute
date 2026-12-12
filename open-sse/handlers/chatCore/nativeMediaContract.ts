import type { CodexExecutor } from "../../executors/codex.ts";
export type MediaFile = { mime: "audio/mpeg" | "video/mp4"; size: number; sha256: string };
export type MediaTarget = {
  provider: string;
  model: string;
  connectionId: string;
  workspace: string;
  route: string;
  transport: string;
  revision: string;
};
export type MediaOperations = Record<
  "inlineAudio" | "audioFile" | "videoUpload" | "hostedVideo" | "mixed",
  "verified" | "available" | "unsupported" | "unverified"
>;
export type UploadedFile = { id: string; connectionId: string; mime: MediaFile["mime"] };
export type MediaLimits = {
  maxFiles: number;
  maxBytes: number;
  maxTotalBytes: number;
  maxEncodedBytes: number;
  maxDurationSeconds: number | null;
  mimeTypes: MediaFile["mime"][];
};

/** A provider implementation owns authentication and transport. It must send exactly once. */
export type NativeRoute = {
  target: MediaTarget;
  operations: MediaOperations;
  limits?: Partial<MediaLimits>;
  connector?: {
    transform?(
      body: unknown,
      owner: string,
      signal: AbortSignal
    ): Promise<ReturnType<CodexExecutor["transformRequest"]>>;
    upload(
      file: Pick<MediaFile, "mime" | "size">,
      bytes: AsyncIterable<Buffer>,
      signal: AbortSignal
    ): Promise<UploadedFile>;
    remove?(id: string, signal: AbortSignal): Promise<void>;
    send(serialized: string, signal: AbortSignal): Promise<Response>;
  };
};

export class MediaError extends Error {
  readonly reason: string;
  constructor(
    code:
      | "unsupported"
      | "unverified"
      | "unavailable"
      | "integrity_failed"
      | "invalid"
      | "too_large"
      | "upstream_rejected"
      | "client_incompatible",
    message: string,
    readonly status = 400
  ) {
    super(message);
    this.reason = "native_media_" + code;
  }
}
export function integrity(): never {
  throw new MediaError(
    "integrity_failed",
    "The original selection or destination changed. Select the files again.",
    409
  );
}

export function upstreamFailure(status = 502) {
  const category =
    status === 429
      ? "Quota or rate limit reached"
      : status === 401
        ? "Authorization expired"
        : status === 403
          ? "Access denied"
          : status === 504
            ? "Request timed out"
            : "Provider request failed";
  return new MediaError(
    "upstream_rejected",
    category + ". Check the connection before retrying.",
    Number.isInteger(status) && status >= 400 && status < 600 ? status : 502
  );
}

const MiB = 1024 * 1024;
const ceiling = {
  maxFiles: 2,
  maxBytes: 128 * MiB,
  maxTotalBytes: 192 * MiB,
  maxEncodedBytes: 8 * MiB,
};
export const AUDIO_PREFIX = "data:audio/mpeg;base64,";

export function canAttempt(value: MediaOperations[keyof MediaOperations]) {
  return value === "verified" || value === "available";
}

export function checkMediaRoute(route: NativeRoute, files: Pick<MediaFile, "mime" | "size">[]) {
  requireRoute(route.target);
  requireOperations(route, files);
  const limits = effectiveLimits(route.limits);
  checkSizes(limits, files, route.operations);
  return { limits, operations: route.operations };
}

function requireRoute(target: MediaTarget) {
  if (
    target.provider !== "codex" ||
    target.route !== "responses" ||
    target.transport !== "http" ||
    !target.model ||
    typeof target.workspace !== "string" ||
    !target.connectionId ||
    !target.revision
  ) {
    throw new MediaError(
      "unverified",
      "This Codex transport has no verified original media support.",
      422
    );
  }
}

function requireOperations(route: NativeRoute, files: Pick<MediaFile, "mime" | "size">[]) {
  const { operations } = route;
  const audio = files.some((f) => f.mime === "audio/mpeg");
  const video = files.some((f) => f.mime === "video/mp4");
  const required: [string, MediaOperations[keyof MediaOperations]][] = [];
  if (audio) {
    required.push(["MP3 audio input", audioDelivery(operations)]);
  }
  if (video)
    required.push(
      ["Original MP4 upload", operations.videoUpload],
      ["Hosted video reading", operations.hostedVideo]
    );
  if (audio && video) required.push(["Mixed audio and video", operations.mixed]);
  const issue =
    required.find(([, v]) => v === "unsupported") ?? required.find(([, v]) => !canAttempt(v));
  if (issue || !route.connector) {
    const code = issue?.[1] === "unsupported" ? "unsupported" : "unverified";
    throw new MediaError(
      code,
      issue?.[0] === "Original MP4 upload" && code === "unverified"
        ? "No original MP4 upload is registered for this Codex route. Check the provider Files contract."
        : (issue?.[0] ?? "Original media delivery") +
            " is " +
            code +
            " on this Codex connection. Check the selected route.",
      422
    );
  }
}

function audioDelivery(operations: MediaOperations) {
  const modes = [operations.audioFile, operations.inlineAudio];
  if (modes.includes("verified")) return "verified";
  if (modes.includes("available")) return "available";
  return modes.every((mode) => mode === "unsupported") ? "unsupported" : "unverified";
}
function effectiveLimits(policy?: Partial<MediaLimits>) {
  const limits: MediaLimits = {
    ...ceiling,
    maxDurationSeconds: policy?.maxDurationSeconds ?? null,
    mimeTypes: policy?.mimeTypes ?? ["audio/mpeg", "video/mp4"],
  };
  for (const key of Object.keys(ceiling) as (keyof typeof ceiling)[]) {
    limits[key] = Math.min(ceiling[key], policy?.[key] ?? ceiling[key]);
    if (!Number.isSafeInteger(limits[key]) || limits[key] < 0) integrity();
  }
  if (
    limits.maxDurationSeconds !== null &&
    (!Number.isFinite(limits.maxDurationSeconds) || limits.maxDurationSeconds <= 0)
  )
    integrity();
  return limits;
}
function checkSizes(
  limits: MediaLimits,
  files: Pick<MediaFile, "mime" | "size">[],
  operations: MediaOperations
) {
  if (!files.length || files.length > limits.maxFiles)
    throw new MediaError("too_large", "Select up to " + limits.maxFiles + " files.", 413);
  let total = 0,
    encoded = 0;
  for (const [i, file] of files.entries()) {
    if (!limits.mimeTypes.includes(file.mime) || !Number.isSafeInteger(file.size) || file.size <= 0)
      throw new MediaError("invalid", "Check file " + (i + 1) + " and its format.");
    total += file.size;
    if (file.size > limits.maxBytes || total > limits.maxTotalBytes)
      throw new MediaError(
        "too_large",
        "File " + (i + 1) + " exceeds the per-file or combined byte limit.",
        413
      );
    if (file.mime === "audio/mpeg" && !canAttempt(operations.audioFile))
      encoded += AUDIO_PREFIX.length + 4 * Math.ceil(file.size / 3);
    if (encoded > limits.maxEncodedBytes)
      throw new MediaError(
        "too_large",
        "File " + (i + 1) + " exceeds the inline limit of " + limits.maxEncodedBytes + " bytes.",
        413
      );
  }
}
