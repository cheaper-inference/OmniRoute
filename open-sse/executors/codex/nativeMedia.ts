import { randomUUID } from "node:crypto";
import { Readable } from "node:stream";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import {
  integrity,
  MediaError,
  upstreamFailure,
  type MediaRemoval,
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
  // Only register 404 when the provider documents it as absence on this exact route.
  absentStatus: z.literal(404).optional(),
  types: z
    .array(z.enum(["audio/mpeg", "video/mp4"]))
    .min(1)
    .max(2),
});
export function registeredFiles(target: MediaTarget, config?: string) {
  if (!config || config.length > 4096) return null;
  try {
    const file = filesContract.parse(JSON.parse(config));
    if (file.absentStatus && !file.deletePath) return null;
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
  matches(target: MediaTarget): boolean;
  ensure(): void;
  remember(id: string): void;
  settle(id: string, outcome: MediaRemoval): void;
  recover(remove: (id: string) => Promise<MediaRemoval>, signal: AbortSignal): Promise<void>;
};
type Files = NonNullable<ReturnType<typeof registeredFiles>>;
type Revalidate = () => Promise<{ target: MediaTarget; files: Files | null }>;
type Send = (operation: string, options: RequestInit) => Promise<Response>;
export function codexMediaTransport(
  target: MediaTarget,
  files: ReturnType<typeof registeredFiles>,
  send: Send,
  cleanup?: CleanupLog,
  revalidate?: Revalidate
): NativeRoute & { recover(signal: AbortSignal): Promise<void> } {
  const { owned, remove, recover } = fileRemoval(target, files, send, cleanup, revalidate);
  return {
    target,
    operations: mediaOperations(),
    recover,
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
}

function fileRemoval(
  target: MediaTarget,
  files: Files | null,
  send: Send,
  cleanup?: CleanupLog,
  revalidate?: Revalidate
) {
  const owned = new Set<string>();
  const checkedDelete: Send = async (path, init) => {
    if (revalidate) {
      const current = await revalidate();
      if (!isDeepStrictEqual(current.target, target) || !isDeepStrictEqual(current.files, files))
        throw upstreamFailure(403);
    }
    return send(path, init);
  };

  async function recover(signal: AbortSignal): Promise<void> {
    if (!revalidate || !files?.deletePath || !cleanup?.matches(target)) return;
    const deadline = AbortSignal.any([signal, AbortSignal.timeout(5000)]);
    // Only an atomic journal claim can authorize a previous process's file.
    // Never add it to the IDs accepted by ordinary removal.
    await cleanup.recover(async (id) => {
      if (owned.has(id)) return "skipped";
      return removeOwnedFile(checkedDelete, files, id, deadline);
    }, deadline);
  }

  async function remove(id: string, signal: AbortSignal): Promise<MediaRemoval> {
    if (!files?.deletePath || !owned.delete(id)) return "skipped";
    let outcome: MediaRemoval = "uncertain";
    try {
      outcome = await removeOwnedFile(checkedDelete, files, id, signal);
      return outcome;
    } finally {
      cleanup?.settle(id, outcome);
    }
  }
  return { owned, remove, recover };
}

async function removeOwnedFile(
  send: Send,
  files: Files,
  id: string,
  signal: AbortSignal
): Promise<MediaRemoval> {
  if (!files.deletePath || signal.aborted) return "skipped";
  const path = files.deletePath.replace("{id}", id);
  for (let attempt = 0; attempt < 3; attempt++) {
    if (signal.aborted) return "uncertain";
    let result: Response;
    try {
      result = await send(path, {
        method: "DELETE",
        signal,
        redirect: "error",
        headers: { accept: "application/json" },
      });
    } catch (error) {
      if (signal.aborted || error instanceof MediaError) return "uncertain";
      continue;
    }
    const outcome = await deletionOutcome(result, id, files);
    if (outcome !== "retryable") return outcome;
  }
  return "retryable";
}

async function deletionOutcome(
  response: Response,
  id: string,
  files: Files
): Promise<MediaRemoval> {
  const { status } = response;
  if (status === 200) {
    try {
      const body: unknown = JSON.parse(await readResponseTextWithinCap(response, 65536));
      const receipt = z.object({ id: z.literal(id), deleted: z.literal(true) });
      return receipt.safeParse(body).success ? "deleted" : "uncertain";
    } catch {
      return "uncertain";
    }
  }
  await response.body?.cancel().catch(() => undefined);
  if (status === 204) return "deleted";
  if (status === files.absentStatus) return "already-absent";
  return status >= 500 || status === 408 || status === 429 ? "retryable" : "uncertain";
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
