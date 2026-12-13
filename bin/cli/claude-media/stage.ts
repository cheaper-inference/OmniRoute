import { parseOmniMediaArgs } from "./args.mjs";
import { describe, openOriginal } from "./source.ts";
import {
  checked,
  connectionHeaders,
  checkLimits,
  exchange,
  gatewayUrl,
  invocation,
  limitText,
  log,
  MediaError,
  prepared,
  receipt,
  type RequestFn,
  type Descriptor,
} from "./protocol.ts";

type Context = {
  url: string;
  token: string;
  model: string;
  customHeaders?: string;
  request?: RequestFn;
  signal?: AbortSignal;
};

type Original = Awaited<ReturnType<typeof openOriginal>>;
type Send = (body: object, headers?: Record<string, string>, index?: number) => Promise<unknown>;
async function uploadOriginals(
  originals: Original[],
  files: Descriptor[],
  selectionId: string,
  expiresAt: number,
  send: Send
) {
  const validate = (result: unknown) => {
    if (receipt.parse(result).selectionId !== selectionId)
      throw new MediaError("native_media_integrity_failed");
  };
  for (const [i, original] of originals.entries()) {
    if (Date.now() >= expiresAt) throw new MediaError("native_media_unavailable", i);
    validate(
      await send(
        await original.upload(),
        {
          "content-type": files[i].mime,
          "content-length": String(files[i].size),
          "x-omni-selection-id": selectionId,
          "x-omni-file-index": String(i),
        },
        i
      )
    );
    if (!original.sent()) throw new MediaError("native_media_integrity_failed", i);
  }
  for (const original of originals) await original.verify();
  validate(await send({ action: "commit", selectionId }));
}

function requireInvocation(input: unknown, token: string, model: string) {
  const event = invocation.safeParse(input);
  if (!event.success || !token?.trim() || token === "omniroute-no-auth" || !model?.trim())
    throw new MediaError("native_media_client_incompatible");
  return event.data;
}

function expansionReply(
  limits: ReturnType<typeof checkLimits>,
  count: number,
  selectionId: string
) {
  log("INFO", "committed", count);
  return {
    systemMessage: limitText(limits),
    hookSpecificOutput: {
      hookEventName: "UserPromptExpansion",
      additionalContext: `[[omni-media:v1 count=${count} selection=${selectionId}]]`,
    },
  };
}

export async function stageTurn(
  input: unknown,
  {
    url,
    token,
    model,
    customHeaders,
    request = fetch,
    signal = AbortSignal.timeout(105000),
  }: Context
) {
  const {
    cwd,
    command_args,
    session_id: sessionId,
    prompt_id: promptId,
  } = requireInvocation(input, token, model);
  const endpoint = gatewayUrl(url) + "/v1/native-media";
  const pinned = connectionHeaders(customHeaders);
  const originals: Original[] = [];
  let selectionId: string | undefined;
  let committed = false;
  try {
    const { paths, question } = parseOmniMediaArgs(command_args);
    const sources = await Promise.all(paths.map((path, i) => describe(cwd, path, i)));
    const files = sources.map((s) => s.descriptor);
    const context = { sessionId, promptId, model, question };
    const send = (body: object, headers?: Record<string, string>, index?: number) =>
      exchange(request, endpoint, token, signal, body, { ...pinned, ...headers }, index);
    checkLimits(files);
    log("DEBUG", "preflight", files.length);
    const gate = checked.safeParse(await send({ action: "check", ...context, files }));
    if (!gate.success) throw new MediaError("native_media_unverified");
    const preflight = gate.data;
    const { decision } = preflight;
    checkLimits(files, preflight);
    for (const source of sources) {
      if (Date.now() >= decision.validUntil) throw new MediaError("native_media_unverified");
      originals.push(await openOriginal(source, signal));
    }
    const durations = originals.map((o) => o.duration);
    checkLimits(files, preflight, durations);
    const answer = await send({
      action: "prepare",
      decision,
      ...context,
      files: files.map((f, i) => ({ ...f, sha256: originals[i].sha256 })),
    });
    selectionId = receipt.parse(answer).selectionId;
    const selection = prepared.parse(answer);
    const limits = checkLimits(files, selection, durations);
    await uploadOriginals(originals, files, selectionId, selection.expiresAt, send);
    signal.throwIfAborted();
    committed = true;
    return expansionReply(limits, files.length, selectionId);
  } catch (error) {
    if (error instanceof MediaError) throw error;
    throw new MediaError(
      error instanceof Error && error.message === "native_media_invalid"
        ? "native_media_invalid"
        : "native_media_unavailable"
    );
  } finally {
    await Promise.allSettled(originals.map((o) => o.handle.close()));
    if (selectionId && !committed) {
      log("WARNING", "releasing", originals.length);
      await exchange(
        request,
        endpoint,
        token,
        AbortSignal.timeout(3000),
        {
          action: "release",
          selectionId,
        },
        pinned
      ).catch(() => log("WARNING", "await_expiry"));
    }
  }
}
