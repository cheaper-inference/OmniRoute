import { randomUUID } from "node:crypto";
import { Readable } from "node:stream";
import { z } from "zod";
import {
  integrity,
  MediaError,
  upstreamFailure,
  type MediaTarget,
  type NativeRoute,
} from "../../handlers/chatCore/nativeMediaContract.ts";
import { readResponseTextWithinCap } from "../../utils/responseBodyCap.ts";

// No default Files URL. A deployment can register the provider's documented multipart
// contract for ONE exact target. Never take a path or an origin from client input.
const filesContract = z.strictObject({
  connectionId: z.string().min(1),
  workspace: z.string().min(1),
  model: z.string().min(1),
  path: z
    .string()
    .max(180)
    .regex(/^\/backend-api\/codex\/(?:[a-z0-9_-]{1,150}\/){0,76}files$/),
  deletePath: z
    .string()
    .max(190)
    .regex(/^\/backend-api\/codex\/(?:[a-z0-9_-]{1,150}\/){0,76}files\/\{id\}$/)
    .optional(),
  types: z
    .array(z.enum(["audio/mpeg", "video/mp4"]))
    .min(1)
    .max(2),
});
export function registeredFiles(target: MediaTarget, config?: string) {
  if (!config || config.length > 4096) return null;
  try {
    const file = filesContract.parse(JSON.parse(config));
    return file.model === target.model &&
      file.workspace === target.workspace &&
      file.connectionId === target.connectionId
      ? file
      : null;
  } catch {
    // An absent or invalid registration cannot change the Responses destination.
    return null;
  }
}

type CleanupLog = {
  ensure(): void;
  remember(id: string): void;
  settle(id: string, removed: boolean): void;
};
type Send = (operation: string, options: RequestInit) => Promise<Response>;
export function codexMediaTransport(
  target: MediaTarget,
  files: ReturnType<typeof registeredFiles>,
  send: Send,
  cleanup?: CleanupLog
): NativeRoute {
  const owned = new Set<string>();
  return {
    target,
    operations: mediaOperations(),
    connector: {
      async upload(file, bytes, signal) {
        if (!files?.types.includes(file.mime))
          throw new MediaError(
            "unavailable",
            "The selected Codex connection has no original file upload operation.",
            422
          );
        if (files.deletePath) cleanup?.ensure();
        const init = multipart(file, bytes, signal);
        const response = await send(files.path, init);
        if (!response.ok) {
          await response.body?.cancel();
          throw upstreamFailure(response.status);
        }
        const payload: unknown = JSON.parse(await readResponseTextWithinCap(response, 65536));
        const { id } = z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,180}$/) }).parse(payload);
        if (owned.has(id)) integrity();
        owned.add(id);
        if (files.deletePath && cleanup) {
          try {
            cleanup.remember(id);
          } catch (error) {
            await remove(id, AbortSignal.timeout(5000));
            throw error;
          }
        }
        const metadata = z.object({ bytes: z.number().int().optional() }).safeParse(payload);
        if (
          !metadata.success ||
          (metadata.data.bytes !== undefined && metadata.data.bytes !== file.size)
        ) {
          await remove(id, AbortSignal.timeout(5000));
          integrity();
        }
        return {
          id,
          connectionId: target.connectionId,
          mime: file.mime,
          bytes: metadata.data.bytes,
        };
      },
      remove: files?.deletePath ? remove : undefined,
      send: (serialized, signal) =>
        send("responses", {
          method: "POST",
          headers: { "content-type": "application/json", accept: "text/event-stream" },
          redirect: "error",
          body: serialized,
          signal,
        }),
    },
  };
  async function remove(id: string, signal: AbortSignal) {
    if (!files?.deletePath || !owned.delete(id)) return;
    const path = files.deletePath.replace("{id}", id);
    let removed = false;
    try {
      await removeOwnedFile(send, path, signal);
      removed = true;
    } finally {
      cleanup?.settle(id, removed);
    }
  }
}

async function removeOwnedFile(send: Send, path: string, signal: AbortSignal) {
  for (let attempt = 0; attempt < 3; attempt++) {
    signal.throwIfAborted();
    let result: Response;
    try {
      result = await send(path, {
        method: "DELETE",
        signal,
        redirect: "error",
        headers: { accept: "application/json" },
      });
    } catch (error) {
      if (attempt === 2 || signal.aborted || error instanceof MediaError) throw error;
      continue;
    }
    await result.body?.cancel().catch(() => undefined);
    if (result.ok || result.status === 404) {
      return;
    }
    if (attempt === 2 || (result.status < 500 && result.status !== 408 && result.status !== 429))
      throw upstreamFailure(result.status);
  }
}

function multipart(
  file: { mime: string; size: number },
  bytes: AsyncIterable<Buffer>,
  signal: AbortSignal
) {
  const boundary = "omni-" + randomUUID();
  const suffix = file.mime === "video/mp4" ? "mp4" : "mp3";
  const start = Buffer.from(
    "--" +
      boundary +
      '\r\nContent-Disposition: form-data; name="purpose"\r\n\r\nuser_data\r\n--' +
      boundary +
      '\r\nContent-Disposition: form-data; name="file"; filename="media.' +
      suffix +
      '"\r\nContent-Type: ' +
      file.mime +
      "\r\n\r\n"
  );
  const end = Buffer.from("\r\n--" + boundary + "--\r\n");
  async function* form() {
    yield start;
    let count = 0;
    for await (const chunk of bytes) {
      signal.throwIfAborted();
      count += chunk.length;
      if (count > file.size) integrity();
      yield chunk;
    }
    if (count !== file.size) integrity();
    yield end;
  }
  const stream = Readable.from(form(), { objectMode: false, signal });
  const init: RequestInit & { duplex: "half" } = {
    method: "POST",
    duplex: "half",
    redirect: "error",
    signal,
    body: Readable.toWeb(stream) as ReadableStream<Uint8Array>,
    headers: {
      "content-type": "multipart/form-data; boundary=" + boundary,
      "content-length": String(start.length + file.size + end.length),
      accept: "application/json",
    },
  };
  return init;
}

// Registration makes the transport addressable. A diagnostic must establish each operation.
function mediaOperations(): NativeRoute["operations"] {
  return {
    inlineAudio: "unverified",
    audioFile: "unverified",
    videoUpload: "unverified",
    hostedVideo: "unverified",
    mixed: "unverified",
  };
}
