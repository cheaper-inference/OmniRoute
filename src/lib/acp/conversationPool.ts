import type { ChildProcess } from "node:child_process";
import { z } from "zod";
import { logger } from "../../../open-sse/utils/logger";
import type { AcpManager, AcpPromptResult, NativeAcpSessionOptions } from "./manager";
import {
  AcpConversationError,
  conversationKey,
  prepareConversationRequest,
  type AcpConversationIdentity,
  type AcpConversationPromptRequest,
  type AcpConversationPromptResult,
} from "./conversationConfig";

export {
  AcpConversationError,
  type AcpConversationErrorCode,
  type AcpConversationIdentity,
  type AcpConversationPromptRequest,
  type AcpConversationPromptResult,
} from "./conversationConfig";

export interface AcpConversationPoolOptions {
  maxSessions?: number;
  idleTtlMs?: number;
}

type ManagerPort = Pick<AcpManager, "spawn" | "getSession" | "sendPromptResult" | "kill">;
type PreparedRequest = ReturnType<typeof prepareConversationRequest>;
type NativeResult = Extract<AcpPromptResult, { backendMode: "acp" }>;
type Observers = Pick<NativeAcpSessionOptions, "onToolUpdate" | "onUsageUpdate">;
type Entry = {
  key: string;
  configuration: string;
  sessionId: string;
  child?: ChildProcess;
  busy: boolean;
  idleAt: number;
  idleTimer?: ReturnType<typeof setTimeout>;
  observers?: Observers;
  last?: { turnId: string; requestDigest: string; result: NativeResult };
};

const optionsSchema = z
  .object({
    maxSessions: z.number().int().min(1).max(128).default(16),
    idleTtlMs: z.number().int().min(1).max(86_400_000).default(300_000),
  })
  .strict();
const log = logger("ACP_CONVERSATIONS");
const logContext = (severity: "INFO" | "WARNING" | "ERROR" | "DEBUG") => ({
  timestamp: new Date().toISOString(),
  severity,
});

/**
 * Retain isolated official sessions, with at most twice maxSessions conversation-owned children.
 * Retiring workers consume a separate allowance; mandatory cancellation never waits for a slot.
 */
export class AcpConversationPool {
  private readonly entries = new Map<string, Entry>();
  private readonly sessionKeys = new Map<string, string>();
  private readonly retiring = new Map<string, ChildProcess>();
  private readonly maxSessions: number;
  private readonly idleTtlMs: number;

  constructor(
    private readonly manager: ManagerPort,
    options: AcpConversationPoolOptions = {}
  ) {
    const parsed = optionsSchema.safeParse(options);
    if (!parsed.success) throw new TypeError("ACP conversation pool limits are invalid");
    this.maxSessions = parsed.data.maxSessions;
    this.idleTtlMs = parsed.data.idleTtlMs;
  }

  async sendPrompt(input: AcpConversationPromptRequest): Promise<AcpConversationPromptResult> {
    const request = prepareConversationRequest(input);
    if (request.signal?.aborted) throw new AcpConversationError("ACP_CONVERSATION_CANCELLED");
    let entry = this.liveEntry(request.key);
    const reused = Boolean(entry);
    if (entry) {
      const replay = this.checkContinuation(entry, request);
      if (replay) return replay;
    } else {
      if (request.previousTurnId !== null)
        throw new AcpConversationError("ACP_CONVERSATION_RESET_REQUIRED");
      this.makeRoom();
      entry = this.spawnEntry(request);
    }
    clearTimeout(entry.idleTimer);
    entry.busy = true;
    entry.observers = {
      onToolUpdate: request.nativeOptions.onToolUpdate,
      onUsageUpdate: request.nativeOptions.onUsageUpdate,
    };
    const abort = () => this.remove(entry);
    request.signal?.addEventListener("abort", abort, { once: true });
    try {
      const result = await this.manager.sendPromptResult(
        entry.sessionId,
        request.prompt,
        request.timeoutMs
      );
      if (result.backendMode !== "acp" || this.entries.get(entry.key) !== entry)
        throw new AcpConversationError("ACP_CONVERSATION_FAILED");
      if (result.stopReason === "cancelled") this.remove(entry);
      else
        entry.last = {
          turnId: request.turnId,
          requestDigest: request.requestDigest,
          result: structuredClone(result),
        };
      return this.result(entry, request.turnId, result, reused, false);
    } catch {
      this.remove(entry);
      if (request.signal?.aborted) {
        log.info("Cancelled conversation worker was retired", logContext("INFO"));
        throw new AcpConversationError("ACP_CONVERSATION_CANCELLED");
      }
      log.error("Conversation worker failed and was retired", logContext("ERROR"));
      throw new AcpConversationError("ACP_CONVERSATION_FAILED");
    } finally {
      request.signal?.removeEventListener("abort", abort);
      entry.observers = undefined;
      entry.busy = false;
      if (this.entries.get(entry.key) === entry) this.startIdleTimer(entry);
    }
  }

  /** Reset only an idle conversation; active work is cancelled through the owning manager. */
  reset(identity: AcpConversationIdentity): boolean {
    const entry = this.entries.get(conversationKey(identity));
    if (!entry) return false;
    if (this.isBusy(entry)) throw new AcpConversationError("ACP_CONVERSATION_BUSY");
    this.remove(entry);
    log.info("Conversation explicitly reset", logContext("INFO"));
    return true;
  }

  /** The manager calls this before process removal, including external cancellation and exit. */
  forgetSession(sessionId: string): void {
    const key = this.sessionKeys.get(sessionId);
    if (!key) return;
    const entry = this.entries.get(key);
    this.sessionKeys.delete(sessionId);
    if (!entry || entry.sessionId !== sessionId) return;
    clearTimeout(entry.idleTimer);
    entry.observers = undefined;
    entry.last = undefined;
    this.entries.delete(key);
    this.trackRetiring(entry);
  }

  clear(): void {
    for (const entry of [...this.entries.values()]) this.remove(entry);
  }

  /** Manual prompt APIs must not mutate a retained conversation outside its parent check. */
  ownsSession(sessionId: string): boolean {
    return this.sessionKeys.has(sessionId);
  }

  private isBusy(entry: Entry): boolean {
    return entry.busy || Boolean(this.manager.getSession(entry.sessionId)?.activePrompt);
  }

  private liveEntry(key: string): Entry | undefined {
    const entry = this.entries.get(key);
    if (!entry) return undefined;
    const session = this.manager.getSession(entry.sessionId);
    if (
      !session?.alive ||
      session.stopping ||
      (!this.isBusy(entry) && Date.now() - entry.idleAt >= this.idleTtlMs)
    ) {
      this.remove(entry);
      return undefined;
    }
    return entry;
  }

  private checkContinuation(
    entry: Entry,
    request: PreparedRequest
  ): AcpConversationPromptResult | null {
    if (this.isBusy(entry)) throw new AcpConversationError("ACP_CONVERSATION_BUSY");
    if (entry.configuration !== request.configuration)
      throw new AcpConversationError("ACP_CONVERSATION_RESET_REQUIRED");
    if (entry.last?.turnId === request.turnId) {
      if (entry.last.requestDigest !== request.requestDigest)
        throw new AcpConversationError("ACP_CONVERSATION_REPLAY_CONFLICT");
      log.debug("Returned the completed conversation turn without execution", logContext("DEBUG"));
      return this.result(entry, request.turnId, entry.last.result, true, true);
    }
    if (!entry.last || request.previousTurnId !== entry.last.turnId)
      throw new AcpConversationError("ACP_CONVERSATION_RESET_REQUIRED");
    return null;
  }

  private spawnEntry(request: PreparedRequest): Entry {
    const entry: Entry = {
      key: request.key,
      configuration: request.configuration,
      sessionId: "",
      busy: true,
      idleAt: Date.now(),
    };
    const dispatch = <K extends keyof Observers>(
      name: K,
      update: Parameters<NonNullable<Observers[K]>>[0]
    ) => {
      if (!entry.busy || this.entries.get(entry.key) !== entry) return;
      try {
        const observer = entry.observers?.[name] as ((value: typeof update) => void) | undefined;
        observer?.(update);
      } catch {
        log.warn("Conversation observation callback failed", logContext("WARNING"));
      }
    };
    let session;
    try {
      session = this.manager.spawn(request.agentId, request.spawnOptions, {
        httpMcpServers: request.nativeOptions.httpMcpServers,
        onToolUpdate: (update) => dispatch("onToolUpdate", update),
        onUsageUpdate: (update) => dispatch("onUsageUpdate", update),
      });
    } catch {
      throw new AcpConversationError("ACP_CONVERSATION_FAILED");
    }
    entry.sessionId = session.id;
    entry.child = session.process;
    if (session.backendMode !== "acp") {
      this.trackRetiring(entry);
      this.manager.kill(session.id);
      throw new AcpConversationError("ACP_CONVERSATION_UNSUPPORTED_AGENT");
    }
    this.entries.set(entry.key, entry);
    this.sessionKeys.set(entry.sessionId, entry.key);
    log.debug("Created an isolated conversation worker", logContext("DEBUG"));
    return entry;
  }

  private makeRoom(): void {
    this.checkRetirementCapacity();
    for (const key of this.entries.keys()) this.liveEntry(key);
    this.checkRetirementCapacity();
    if (this.entries.size < this.maxSessions) return;
    const oldest = [...this.entries.values()]
      .filter((entry) => !this.isBusy(entry))
      .sort((a, b) => a.idleAt - b.idleAt)[0];
    if (!oldest) throw new AcpConversationError("ACP_CONVERSATION_CAPACITY");
    this.remove(oldest);
    log.debug("Retired the oldest idle conversation worker for capacity", logContext("DEBUG"));
  }

  private checkRetirementCapacity(): void {
    if (this.retiring.size >= this.maxSessions)
      throw new AcpConversationError("ACP_CONVERSATION_CAPACITY");
  }

  /** Process removal is not process exit; keep the reservation through SIGTERM escalation. */
  private trackRetiring(entry: Entry): void {
    const child = entry.child;
    if (
      !child?.pid ||
      child.exitCode !== null ||
      child.signalCode !== null ||
      this.retiring.has(entry.sessionId)
    )
      return;
    this.retiring.set(entry.sessionId, child);
    child.once("exit", () => this.retiring.delete(entry.sessionId));
  }

  private startIdleTimer(entry: Entry): void {
    clearTimeout(entry.idleTimer);
    entry.idleAt = Date.now();
    entry.idleTimer = setTimeout(() => {
      if (this.entries.get(entry.key) !== entry) return;
      if (this.isBusy(entry)) this.startIdleTimer(entry);
      else {
        this.remove(entry);
        log.debug("Retired an expired idle conversation worker", logContext("DEBUG"));
      }
    }, this.idleTtlMs);
    entry.idleTimer.unref();
  }

  private remove(entry: Entry): void {
    this.forgetSession(entry.sessionId);
    this.manager.kill(entry.sessionId);
  }

  private result(
    entry: Entry,
    turnId: string,
    result: NativeResult,
    reused: boolean,
    replayed: boolean
  ): AcpConversationPromptResult {
    return { ...structuredClone(result), sessionId: entry.sessionId, turnId, reused, replayed };
  }
}
