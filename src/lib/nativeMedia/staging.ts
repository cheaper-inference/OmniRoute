import { createHash, randomUUID } from "node:crypto";
import { open, unlink, type FileHandle } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inspectMedia } from "../../../bin/cli/claude-media/inspect.mjs";
import {
  MediaError,
  integrity,
  type MediaFile,
} from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";

export async function* readBody(
  body: ReadableStream<Uint8Array>,
  maximum: number,
  signal: AbortSignal
) {
  const reader = body.getReader();
  const cancel = () => void reader.cancel().catch(() => undefined);
  signal.addEventListener("abort", cancel, { once: true });
  let count = 0;
  try {
    while (true) {
      signal.throwIfAborted();
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) return;
      count += value.byteLength;
      if (count > maximum)
        throw new MediaError(
          "too_large",
          "Upload exceeds the declared " + maximum + " bytes.",
          413
        );
      yield value;
    }
  } finally {
    signal.removeEventListener("abort", cancel);
    cancel();
    reader.releaseLock();
  }
}

export async function stageOriginal(
  request: Request,
  index: number,
  expected: MediaFile,
  maxSeconds: number | null,
  signal: AbortSignal
) {
  const length = request.headers.get("content-length");
  const invalid = () =>
    new MediaError("invalid", "Check the size and format of file " + (index + 1) + ".");
  if (
    !request.body ||
    request.headers.get("content-type") !== expected.mime ||
    request.headers.has("content-encoding") ||
    (length !== null && length !== String(expected.size))
  )
    throw invalid();

  // Unlink before writing the first byte. A crash or restart closes the last reference,
  // including when the upload never reached commit. A path is never a selection handle.
  const path = join(tmpdir(), "omniroute-native-" + randomUUID());
  const handle = await open(path, "wx+", 0o600);
  try {
    await unlink(path);
    const digest = createHash("sha256");
    let size = 0;
    for await (const chunk of readBody(request.body, expected.size, signal)) {
      digest.update(chunk);
      for (let n = 0; n < chunk.length;) {
        signal.throwIfAborted();
        const { bytesWritten } = await handle.write(chunk, n, chunk.length - n);
        if (!bytesWritten) integrity();
        size += bytesWritten;
        n += bytesWritten;
      }
    }
    if (size !== expected.size || digest.digest("hex") !== expected.sha256) integrity();
    const duration = await inspectMedia(handle, size, expected.mime, signal).catch(() => {
      signal.throwIfAborted();
      throw invalid();
    });
    if (maxSeconds !== null && duration > maxSeconds)
      throw new MediaError(
        "too_large",
        "File " + (index + 1) + " exceeds the duration limit of " + maxSeconds + " seconds.",
        413
      );
    return handle;
  } catch (error) {
    await handle.close();
    throw error;
  }
}

export async function* originalBytes(handle: FileHandle, file: MediaFile, signal: AbortSignal) {
  const hash = createHash("sha256");
  let offset = 0;
  while (offset < file.size) {
    signal.throwIfAborted();
    const chunk = Buffer.allocUnsafe(Math.min(65536, file.size - offset));
    const { bytesRead } = await handle.read(chunk, 0, chunk.length, offset);
    if (!bytesRead) integrity();
    offset += bytesRead;
    hash.update(chunk.subarray(0, bytesRead));
    yield chunk.subarray(0, bytesRead);
  }
  if (hash.digest("hex") !== file.sha256) integrity();
}
