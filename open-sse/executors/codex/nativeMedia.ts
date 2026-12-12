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

type Send = (operation: string, options: RequestInit) => Promise<Response>;
export function codexMediaTransport(
  target: MediaTarget,
  files: ReturnType<typeof registeredFiles>,
  send: Send
): NativeRoute {
  const owned = new Set<string>();
  return {
    target,
    operations: {
      inlineAudio: "available",
      audioFile: files?.types.includes("audio/mpeg") ? "available" : "unverified",
      videoUpload: files?.types.includes("video/mp4") ? "available" : "unverified",
      hostedVideo: "available",
      mixed: "available",
    },
    connector: {
      async upload(file, bytes, signal) {
        if (!files?.types.includes(file.mime))
          throw new MediaError(
            "unavailable",
            "The selected Codex connection has no original file upload operation.",
            422
          );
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
        const response = await send(files.path, init);
        if (!response.ok) {
          await response.body?.cancel();
          throw upstreamFailure(response.status);
        }
        const data = z
          .object({
            id: z.string().regex(/^[A-Za-z0-9_-]{1,180}$/),
            bytes: z.number().int().optional(),
          })
          .parse(JSON.parse(await readResponseTextWithinCap(response, 65536)));
        if (owned.has(data.id)) integrity();
        owned.add(data.id);
        if (data.bytes !== undefined && data.bytes !== file.size) {
          await remove(data.id, AbortSignal.timeout(5000));
          integrity();
        }
        return { id: data.id, connectionId: target.connectionId, mime: file.mime };
      },
      remove,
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
    if (!files || !owned.delete(id)) return;
    const result = await send(files.path + "/" + id, {
      method: "DELETE",
      signal,
      redirect: "error",
      headers: { accept: "application/json" },
    });
    await result.body?.cancel();
    if (!result.ok && result.status !== 404) throw upstreamFailure(result.status);
  }
}
