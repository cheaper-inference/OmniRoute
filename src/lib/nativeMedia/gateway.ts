import { createHash, randomUUID } from "node:crypto";
import type { FileHandle } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import {
  checkMediaRoute,
  integrity,
  MediaError,
  upstreamFailure,
  type NativeRoute,
  type MediaFile,
} from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import {
  dispatchMedia,
  type NativePart,
} from "@omniroute/open-sse/handlers/chatCore/nativeMedia.ts";
import * as log from "@/sse/utils/logger";
import { checkedTransport } from "@omniroute/open-sse/handlers/chatCore/nativeMediaTransport.ts";
import { MediaEvidence, type DiagnosticApproval } from "./evidence";
import { MediaAdmission, type CheckInput, type Decision } from "./admission";
import { requireMain, type MediaIntent } from "./intent";
import { MediaLifetime } from "./lifetime";
import { stageOriginal, originalBytes, verifyDuplicate } from "./staging";

type SelectionInput = {
  model: string;
  sessionId: string;
  promptId: string;
  question: string;
  files: MediaFile[];
  decision: Decision;
};
type ResolveRoute = (request: Request, model: string, pinned?: string) => Promise<NativeRoute>;
type Selection = {
  id: string;
  correlationId: string;
  owner: string;
  sessionId: string;
  promptId: string;
  questionHash: string;
  model: string;
  files: MediaFile[];
  handles: Map<number, FileHandle>;
  lifetime: MediaLifetime;
  verdict: ReturnType<typeof checkMediaRoute>;
  target: NativeRoute["target"];
  abort: AbortController;
  phase: "open" | "writing" | "sealing" | "sealed" | "active" | "continuation";
  pin: string | null;
  parts: NativePart[];
  deletions: Array<() => Promise<void>>;
  toolIds: string[];
};
const sha = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
const TTL = 5 * 60_000;
function missing(): never {
  throw new MediaError(
    "unavailable",
    "Media is missing, expired or already in use. Select the files again.",
    404
  );
}

function checkTurnBinding(
  entry: Selection,
  sessionId: string,
  promptId: string,
  intent: MediaIntent
) {
  if (
    entry.sessionId !== sessionId ||
    entry.promptId !== promptId ||
    entry.questionHash !== sha(intent.question) ||
    intent.count !== entry.files.length ||
    entry.phase !== (intent.continuation ? "continuation" : "sealed")
  )
    missing();
  if (
    intent.continuation &&
    !isDeepStrictEqual([...(intent.toolIds ?? [])].sort(), [...entry.toolIds].sort())
  )
    missing();
}

export class MediaGateway {
  private readonly entries = new Map<string, Selection>();
  // Keep only a bounded hash of the turn identity after dispatch. Duplicate
  // hooks cannot repeat an inference whose outcome is uncertain.
  private readonly dispatched = new Map<string, number>();
  private readonly admission = new MediaAdmission();
  private readonly evidence = new MediaEvidence();

  async diagnose(owner: string, request: Request, model: string, approval: DiagnosticApproval) {
    return this.evidence.diagnose(owner, request.signal, approval, () =>
      this.resolve(request, model)
    );
  }

  private async current(owner: string, request: Request, input: CheckInput, pin?: string) {
    const raw = await this.resolve(request, input.model, pin);
    return this.evidence.resolve(owner, raw, input.files);
  }
  constructor(readonly resolve: ResolveRoute) {}

  async check(owner: string, request: Request, input: CheckInput) {
    return this.admission.check(owner, request, input, await this.current(owner, request, input));
  }

  private checkReplay(key: string) {
    const now = Date.now();
    for (const [seen, expiry] of this.dispatched) {
      if (expiry > now) break;
      this.dispatched.delete(seen);
    }
    if (this.dispatched.has(key) || this.dispatched.size >= 4096) missing();
  }
  async prepare(owner: string, request: Request, input: SelectionInput) {
    const { model, sessionId, promptId, files } = input;
    const route = await this.current(owner, request, input);
    const key = sha(JSON.stringify([owner, sessionId, promptId]));
    this.checkReplay(key);
    const verdict = checkMediaRoute(route, files);
    this.admission.verify({ owner, request, input, route, verdict }, input.decision);
    const questionHash = sha(input.question);
    request.signal.throwIfAborted();
    let reserved = 0;
    for (const entry of this.entries.values()) {
      reserved += entry.files.reduce((size, file) => size + file.size, 0);
      if (entry.owner !== owner || entry.sessionId !== sessionId || entry.promptId !== promptId)
        continue;
      if (!["open", "sealed"].includes(entry.phase)) missing();
      if (
        entry.pin !== request.headers.get("x-omniroute-connection") ||
        entry.model !== model ||
        questionHash !== entry.questionHash ||
        !isDeepStrictEqual(files, entry.files) ||
        !isDeepStrictEqual(verdict, entry.verdict) ||
        !isDeepStrictEqual(route.target, entry.target)
      )
        integrity();
      return { selectionId: entry.id, expiresAt: entry.lifetime.expiresAt, ...verdict };
    }
    if (
      this.entries.size >= 64 ||
      reserved + files.reduce((size, file) => size + file.size, 0) > 512 * 1024 * 1024
    )
      throw new MediaError("unavailable", "Temporary media storage is full. Retry later.", 507);
    const id = randomUUID();
    const lifetime = new MediaLifetime(() => void this.release(owner, id));
    const expiresAt = lifetime.expiresAt;
    const entry: Selection = {
      id,
      owner,
      model,
      sessionId,
      promptId,
      questionHash,
      correlationId: randomUUID(),
      lifetime,
      files: structuredClone(files),
      target: structuredClone(route.target),
      verdict: structuredClone(verdict),
      handles: new Map(),
      pin: request.headers.get("x-omniroute-connection"),
      phase: "open",
      abort: new AbortController(),
      parts: [],
      deletions: [],
      toolIds: [],
    };
    this.entries.set(id, entry);
    log.debug("NATIVE_MEDIA", "Prepared original media", {
      correlationId: entry.correlationId,
      count: files.length,
    });
    return { selectionId: id, expiresAt, ...verdict };
  }

  private get(owner: string, id: string) {
    const entry = this.entries.get(id);
    if (!entry || entry.owner !== owner || Date.now() >= entry.lifetime.expiresAt) missing();
    return entry;
  }

  private async verify(entry: Selection, request: Request) {
    if (entry.pin !== request.headers.get("x-omniroute-connection")) integrity();
    request.signal.throwIfAborted();
    const route = this.evidence.resolve(
      entry.owner,
      await this.resolve(request, entry.model, entry.target.connectionId),
      entry.files
    );
    request.signal.throwIfAborted();
    const verdict = checkMediaRoute(route, entry.files);
    if (
      !isDeepStrictEqual(entry.target, route.target) ||
      !isDeepStrictEqual(entry.verdict, verdict)
    )
      integrity();
    this.get(entry.owner, entry.id);
    return route;
  }

  async stage(owner: string, id: string, index: number, request: Request) {
    const entry = this.get(owner, id);
    const file = entry.files[index];
    if (!file || (entry.phase !== "open" && entry.phase !== "sealed")) missing();
    const previous = entry.phase;
    const duplicate = entry.handles.has(index);
    entry.phase = "writing";
    entry.lifetime.enter("staging");
    const signal = AbortSignal.any([
      entry.abort.signal,
      request.signal,
      AbortSignal.timeout(120_000),
    ]);
    try {
      signal.throwIfAborted();
      await this.verify(entry, request);
      signal.throwIfAborted();
      if (duplicate) {
        await verifyDuplicate(request, index, file, signal);
        return;
      }
      const handle = await stageOriginal(
        request,
        index,
        file,
        entry.verdict.limits.maxDurationSeconds,
        signal
      );
      if (signal.aborted) await handle.close();
      else entry.handles.set(index, handle);
      signal.throwIfAborted();
      entry.phase = previous;
      log.info("NATIVE_MEDIA", "Verified original media", {
        correlationId: entry.correlationId,
        index,
        bytes: file.size,
      });
    } catch (error) {
      if (!duplicate) await this.release(owner, id);
      if (error instanceof MediaError) throw error;
      if (error instanceof Error && "code" in error && error.code === "ENOSPC")
        throw new MediaError("unavailable", "Temporary storage is full. Retry later.", 507);
      throw new MediaError("unavailable", "Upload interrupted. Select the files again.", 503);
    } finally {
      if (duplicate) entry.phase = previous;
    }
  }

  async commit(owner: string, id: string, request: Request) {
    const entry = this.get(owner, id);
    if (entry.phase !== "open" && entry.phase !== "sealed") missing();
    entry.phase = "sealing";
    try {
      if (entry.handles.size !== entry.files.length) missing();
      await this.verify(entry, request);
      entry.phase = "sealed";
      entry.lifetime.enter("staging");
    } catch (error) {
      await this.release(owner, id);
      throw error;
    }
  }

  async release(owner: string, id: string) {
    const entry = this.entries.get(id);
    if (!entry || entry.owner !== owner) return;
    this.entries.delete(id);
    entry.abort.abort();
    const results = await Promise.allSettled([
      ...Array.from(entry.handles.values(), (handle) => handle.close()),
      ...entry.deletions.map((fn) => fn()),
    ]);
    try {
      entry.lifetime.close();
    } catch {
      log.warn("NATIVE_MEDIA", "Could not release desktop activity", {
        correlationId: entry.correlationId,
      });
    }
    if (results.some((r) => r.status === "rejected"))
      log.warn("NATIVE_MEDIA", "Temporary object cleanup failed", {
        correlationId: entry.correlationId,
      });
  }

  async claim(owner: string, request: Request, model: string, intent: MediaIntent) {
    const { sessionId, promptId } = requireMain(request);
    const entry = this.get(owner, intent.selectionId);
    checkTurnBinding(entry, sessionId, promptId, intent);
    entry.phase = "active";
    entry.lifetime.enter("active");
    const release = () => this.release(owner, entry.id);
    let started = false;
    try {
      if (model !== entry.model) integrity();
      await this.verify(entry, request);
    } catch (error) {
      await release();
      throw error;
    }
    return {
      cancelIfIdle: () => (started ? Promise.resolve() : release()),
      dispatch: async (body: Record<string, unknown>, signal: AbortSignal) => {
        if (started) missing();
        started = true;
        try {
          const selected = await this.verify(entry, request);
          const route = checkedTransport(selected, entry.files, async () => {
            await this.verify(entry, request);
          });
          const abort = AbortSignal.any([signal, request.signal, entry.abort.signal]);
          abort.throwIfAborted();
          return await dispatchMedia({
            route,
            body,
            signal: abort,
            beginSend: () => {
              if (intent.continuation) return;
              const key = sha(JSON.stringify([owner, sessionId, promptId]));
              this.checkReplay(key);
              this.dispatched.set(key, Date.now() + TTL);
            },
            index: intent.index,
            question: intent.question,
            owner,
            files: entry.files,
            parts: entry.parts,
            toolIds: entry.toolIds,
            bytes: (index) => originalBytes(entry.handles.get(index)!, entry.files[index], abort),
            own: async (remove) => {
              if (entry.abort.signal.aborted) {
                await remove();
                missing();
              }
              entry.deletions.push(remove);
            },
            finish: async (ids) => {
              log.info("NATIVE_MEDIA", "Original media outcome", {
                correlationId: entry.correlationId,
                ...route.delivery?.outcome,
              });
              if (!ids.length || abort.aborted) return release();
              entry.toolIds = ids;
              entry.phase = "continuation";
              entry.lifetime.enter("continuation");
            },
          });
        } catch (error) {
          await release();
          if (error instanceof MediaError) throw error;
          throw upstreamFailure(signal.aborted ? 504 : 502);
        }
      },
    };
  }
}
