import { createHash } from "node:crypto";
import { constants, type BigIntStats } from "node:fs";
import { lstat, open, realpath, type FileHandle } from "node:fs/promises";
import { extname, isAbsolute, resolve } from "node:path";
import { inspectMedia } from "./inspect.mjs";
import { MediaError, type Descriptor } from "./protocol.ts";

function local(path: string) {
  // Reject UNC, Windows devices, alternate data streams and URL schemes before stat.
  if (
    /^[\\/]{2}|^\\|[\r\n\0]/.test(path) ||
    path.replace(/^[a-z]:[\\/]/i, "").includes(":") ||
    path
      .split(/[\\/]/)
      .some((part) =>
        /^(?:con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³]|conin\$|conout\$) *(?:\.|$)/i.test(part)
      )
  )
    throw new Error("native_media_invalid");
}

export async function describe(cwd: string, input: string, index: number) {
  try {
    local(cwd);
    local(input);
    if (!isAbsolute(cwd)) throw new Error();
    const path = resolve(cwd, input);
    local(path);
    const ext = extname(path).toLowerCase();
    if (ext !== ".mp3" && ext !== ".mp4") throw new Error();
    const before = await lstat(path, { bigint: true });
    if (!before.isFile() || before.size === 0n || (await realpath(path)) !== path)
      throw new Error();
    const descriptor: Descriptor = {
      size: Number(before.size),
      mime: ext === ".mp3" ? "audio/mpeg" : "video/mp4",
    };
    return { path, before, index, descriptor };
  } catch {
    throw new MediaError("native_media_invalid", index);
  }
}
type Source = Awaited<ReturnType<typeof describe>>;

function unchanged(a: BigIntStats, b: BigIntStats) {
  return (
    b.isFile() &&
    a.ino === b.ino &&
    a.dev === b.dev &&
    a.size === b.size &&
    a.mtimeNs === b.mtimeNs &&
    a.ctimeNs === b.ctimeNs
  );
}

export async function openOriginal(source: Source, signal: AbortSignal) {
  const {
    path,
    index,
    before,
    descriptor: { size, mime },
  } = source;
  let handle: FileHandle | undefined;
  try {
    signal.throwIfAborted();
    handle = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    const file = handle;
    async function verify() {
      signal.throwIfAborted();
      if (
        !unchanged(before, await file.stat({ bigint: true })) ||
        !unchanged(before, await lstat(path, { bigint: true }))
      )
        throw new MediaError("native_media_integrity_failed", index);
    }
    await verify();
    const duration = await inspectMedia(file, size, mime, signal);
    // Use positional reads on the same descriptor for validation, hashing and upload.
    async function* chunks() {
      for (let offset = 0; offset < size;) {
        signal.throwIfAborted();
        const chunk = Buffer.allocUnsafe(Math.min(65536, size - offset));
        const { bytesRead } = await file.read(chunk, 0, chunk.length, offset);
        if (!bytesRead) throw new MediaError("native_media_integrity_failed", index);
        offset += bytesRead;
        yield chunk.subarray(0, bytesRead);
      }
      await verify();
    }
    const hash = createHash("sha256");
    for await (const chunk of chunks()) hash.update(chunk);
    const sha256 = hash.digest("hex");
    let sent = false;
    async function upload() {
      await verify();
      const stream = chunks(),
        check = createHash("sha256");
      let remaining = size;
      return new ReadableStream<Uint8Array>(
        {
          async pull(controller) {
            const next = await stream.next();
            if (next.done || !Buffer.isBuffer(next.value))
              throw new MediaError("native_media_integrity_failed", index);
            check.update(next.value);
            remaining -= next.value.length;
            // A peer can acknowledge Content-Length before fetch pulls again.
            // Finish all checks before releasing the final chunk.
            if (remaining === 0) {
              if (!(await stream.next()).done || check.digest("hex") !== sha256)
                throw new MediaError("native_media_integrity_failed", index);
              sent = true;
            }
            controller.enqueue(next.value);
            if (sent) controller.close();
          },
          async cancel() {
            await stream.return(undefined);
          },
        },
        { highWaterMark: 1 }
      );
    }
    return { handle: file, duration, sha256, upload, verify, sent: () => sent };
  } catch (error) {
    await handle?.close();
    if (error instanceof MediaError) throw error;
    throw new MediaError("native_media_invalid", index);
  }
}
