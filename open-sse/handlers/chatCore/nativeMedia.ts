import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { CodexExecutor } from "../../executors/codex.ts";
import { FORMATS } from "../../translator/formats.ts";
import { initTranslators, translateRequest } from "../../translator/index.ts";
import { finalizeTranslatedRequest } from "./translatedRequestFinalize.ts";
import {
  AUDIO_PREFIX,
  isVerified,
  removalConfirmed,
  integrity,
  upstreamFailure,
  type MediaFile,
  type NativeRoute,
} from "./nativeMediaContract.ts";
import { mediaResponse } from "./nativeMediaResponse.ts";

export type { NativeRoute } from "./nativeMediaContract.ts";
export type NativePart =
  | { type: "input_audio"; audio_url: string }
  | { type: "input_audio"; file_id: string }
  | { type: "input_video_reference"; file_id: string; execution: "server" };
export type MediaDispatch = {
  route: NativeRoute;
  body: Record<string, unknown>;
  signal: AbortSignal;
  owner: string;
  index: number;
  question: string;
  toolIds: string[];
  files: MediaFile[];
  parts: NativePart[];
  bytes: (index: number) => AsyncIterable<Buffer>;
  own: (remove: () => Promise<void>) => Promise<void>;
  beginSend: () => void;
  finish: (toolIds: string[]) => Promise<void>;
};

async function uploadOriginal(ctx: MediaDispatch, index: number) {
  const { route, files, signal } = ctx;
  const { connector } = route;
  if (!connector) integrity();
  const { mime, size } = files[index];
  if (mime === "audio/mpeg" && !isVerified(route.operations.audioFile)) {
    const chunks = [];
    for await (const chunk of ctx.bytes(index)) chunks.push(chunk);
    ctx.parts.push({
      type: "input_audio",
      audio_url: AUDIO_PREFIX + Buffer.concat(chunks).toString("base64"),
    });
    return;
  }
  let complete = false;
  async function* stream() {
    yield* ctx.bytes(index);
    complete = true;
  }
  const uploaded = await connector.upload({ mime, size }, stream(), signal);
  if (
    !uploaded.id ||
    uploaded.connectionId !== route.target.connectionId ||
    ctx.parts.some((part) => "file_id" in part && part.file_id === uploaded.id)
  )
    integrity();
  if (connector.remove)
    await ctx.own(async () => {
      const outcome = await connector.remove!(uploaded.id, AbortSignal.timeout(5000));
      if (!removalConfirmed(outcome)) throw upstreamFailure();
    });
  if (!complete || uploaded.mime !== mime) integrity();
  ctx.parts.push(
    mime === "audio/mpeg"
      ? { type: "input_audio", file_id: uploaded.id }
      : { type: "input_video_reference", execution: "server", file_id: uploaded.id }
  );
}

function checkedMessages({ body, index, question, toolIds }: MediaDispatch) {
  if (
    !Array.isArray(body.messages) ||
    body.input ||
    body.previous_response_id ||
    body.messages[index]?.role !== "user" ||
    body.messages[index].content !== question
  )
    integrity();
  if (toolIds.length) {
    const last = body.messages.at(-1);
    if (
      last?.role !== "user" ||
      !Array.isArray(last.content) ||
      !isDeepStrictEqual(
        last.content.map((p: { tool_use_id?: string }) => p.tool_use_id).sort(),
        [...toolIds].sort()
      )
    )
      integrity();
  }
  return body.messages;
}

async function translateTurn(ctx: MediaDispatch) {
  const { body, index, route } = ctx;
  const { provider, model, connectionId } = route.target;
  const checked = checkedMessages(ctx);
  // A one-use text sentinel survives the normal Claude -> Chat -> Responses translations.
  // Only the original user block can supply it, even with repeated questions and tool results.
  const anchor = randomUUID();
  const messages = checked.map((m, i) => (i === index ? { role: "user", content: anchor } : m));
  const sourceFormat = FORMATS.CLAUDE,
    targetFormat = FORMATS.OPENAI_RESPONSES;
  const credentials = { connectionId };
  initTranslators();
  const translatedBody = translateRequest(
    sourceFormat,
    targetFormat,
    model,
    { ...body, messages },
    true,
    credentials,
    provider,
    null,
    { videoTranscriptSensitive: true, signatureNamespace: connectionId }
  );
  const finalized = finalizeTranslatedRequest({
    translatedBody,
    body,
    provider,
    alias: "cx",
    effectiveModel: model,
    sourceFormat,
    targetFormat,
    isClaudePassthrough: false,
    credentials,
    previousResponseIdMode: "strip",
  });
  // Media and hosted tools are server-owned. Insert them after the ordinary Codex
  // filters, without widening the passthrough allowlist for client-controlled JSON.
  const wire = route.connector?.transform
    ? await route.connector.transform(finalized.translatedBody, ctx.owner, ctx.signal)
    : new CodexExecutor().transformRequest(model, finalized.translatedBody, true, credentials);
  if (
    !Array.isArray(wire.input) ||
    wire.model !== model ||
    wire.store !== false ||
    wire.stream !== true
  )
    integrity();
  const matches = wire.input.filter(
    (item) =>
      item?.role === "user" &&
      (item.content === anchor ||
        (item.content?.length === 1 &&
          item.content[0]?.text === anchor &&
          item.content[0]?.type === "input_text"))
  );
  if (matches.length !== 1) integrity();
  const position = wire.input.indexOf(matches[0]);
  delete wire.prompt_cache_key;
  return { wire, position, anchor, toolNameMap: finalized.toolNameMap };
}

const reader = { type: "video_read", execution: "server" };
export function validateMediaPayload(
  serialized: string,
  model: string,
  index: number,
  parts: NativePart[],
  question: string
) {
  const wire = JSON.parse(serialized);
  const item = wire.input?.[index];
  if (
    wire.model !== model ||
    item?.role !== "user" ||
    wire.stream !== true ||
    wire.store !== false ||
    !isDeepStrictEqual(item.content, [...parts, { type: "input_text", text: question }])
  )
    integrity();
  const tools = wire.tools ?? [];
  const hosted = tools.filter((t: { type: string }) => t.type === "video_read");
  if (
    !isDeepStrictEqual(
      hosted,
      parts.some((p) => p.type === "input_video_reference") ? [reader] : []
    )
  )
    integrity();
  if (tools.some((t: { name: string }) => t.name === "video_read")) integrity();
  const media = wire.input.flatMap((message: { content?: unknown }) =>
    Array.isArray(message.content)
      ? message.content.filter(
          (p) => p?.type === "input_audio" || p?.type === "input_video_reference"
        )
      : []
  );
  if (!isDeepStrictEqual(media, parts)) integrity();
}

export async function dispatchMedia(ctx: MediaDispatch) {
  const { route, signal, files, parts, question } = ctx;
  if (!route.connector) integrity();
  const { wire, position, anchor, toolNameMap } = await translateTurn(ctx);
  if (!parts.length)
    for (let i = 0; i < files.length; i++) {
      signal.throwIfAborted();
      await uploadOriginal(ctx, i);
    }
  if (parts.length !== files.length || !Array.isArray(wire.input)) integrity();
  wire.input[position].content = [...parts, { type: "input_text", text: question }];
  if (parts.some((p) => p.type === "input_video_reference")) {
    wire.tools = [...(Array.isArray(wire.tools) ? wire.tools : []), reader];
  }
  const serialized = JSON.stringify(wire);
  if (serialized.includes(anchor)) integrity();
  validateMediaPayload(serialized, route.target.model, position, parts, question);
  signal.throwIfAborted();
  const startTime = Date.now();
  ctx.beginSend();
  const result = await route.connector.send(serialized, signal);
  if (
    !result.ok ||
    !result.body ||
    !result.headers.get("content-type")?.includes("text/event-stream")
  ) {
    await result.body?.cancel();
    throw upstreamFailure(result.ok ? 502 : result.status);
  }
  return mediaResponse(ctx, result.body, toolNameMap, startTime, wire);
}
