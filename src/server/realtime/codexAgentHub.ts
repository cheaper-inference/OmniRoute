import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

import { z } from "zod";

import { getProcessStore } from "../../shared/utils/processSingleton.ts";
import type { CodexLiveControlGrant } from "./codexLivePolicy.ts";

export const CODEX_AGENT_HANDLE_PATTERN = /^[A-Za-z0-9_-]{43}$/;
const MAX_ACTIVE_CALLS = 64;
const MAX_DELEGATIONS = 32;
const MAX_CONTROLLER_MESSAGES = 256;
const MAX_TEXT_BYTES = 16_384;
const MAX_CALL_BYTES = 256 * 1024;
const CALL_TIMEOUT_MS = 60 * 60_000;
const ATTACH_TIMEOUT_MS = 30_000;
const DELEGATION_TIMEOUT_MS = 120_000;

const nonBlank = (value: string) => value.trim().length > 0;
const requestIdSchema = z.string().min(1).max(256).refine(nonBlank);
const textSchema = z
  .string()
  .min(1)
  .max(MAX_TEXT_BYTES)
  .refine(nonBlank)
  .refine((value) => Buffer.byteLength(value) <= MAX_TEXT_BYTES);
const delegationSchema = z.strictObject({ request_id: requestIdSchema, task: textSchema });
const clientEventSchema = z.discriminatedUnion("type", [
  z.strictObject({
    type: z.literal("session.context.append"),
    text: textSchema,
    channel: z.enum(["speakable", "commentary"]).optional(),
  }),
  z.strictObject({
    type: z.literal("delegation.result"),
    request_id: requestIdSchema,
    text: textSchema,
  }),
  z.strictObject({ type: z.literal("session.close") }),
]);

export type CodexAgentProviderEndCode = "provider_closed" | "provider_failed" | "provider_timeout";
type EndCode =
  | CodexAgentProviderEndCode
  | "call_closed"
  | "call_expired"
  | "call_limit"
  | "controller_timeout"
  | "delegation_timeout"
  | "delegation_limit"
  | "policy_denied"
  | "provider_protocol_error";
type ErrorCode =
  | Exclude<EndCode, "call_closed" | "provider_closed">
  | "invalid_message"
  | "provider_unavailable"
  | "provider_busy"
  | "unknown_delegation"
  | "delegation_result_conflict";

type Delegation = z.infer<typeof delegationSchema>;
type DelegationResult = { request_id: string; text: string };

export type CodexAgentServerEvent =
  | { type: "controller.registered" | "provider.ready" | "provider.unavailable" | "agent.ready" }
  | ({ type: "delegation.created" } & Delegation)
  | { type: "delegation.ack"; request_id: string }
  | { type: "error"; code: ErrorCode };

interface Controller {
  send(event: CodexAgentServerEvent): void;
  close(code: number): void;
}

interface Provider {
  appendContext(text: string, channel?: "speakable" | "commentary"): void | Promise<void>;
  sendResult(result: DelegationResult): void | Promise<void>;
  close(): void;
}

interface PendingDelegation {
  request: Delegation;
  deliveredTo?: Controller;
  result?: { digest: string; completion: Promise<void> };
  timer: NodeJS.Timeout;
}

const digest = (value: string) => createHash("sha256").update(value).digest("base64url");

function deadline(action: () => void, delay: number): NodeJS.Timeout {
  return setTimeout(action, delay).unref();
}

function closeCode(code: EndCode): number {
  switch (code) {
    case "provider_closed":
    case "call_closed":
      return 1000;
    case "policy_denied":
    case "call_limit":
    case "delegation_limit":
      return 1008;
    default:
      return 1011;
  }
}

/** State and delivery for one audio call, on the same server process as signaling. */
export class CodexAgentCall {
  private provider?: Provider;
  private controller?: Controller;
  private providerState: "connecting" | "ready" | "unavailable" = "connecting";
  private readonly callTimer: NodeJS.Timeout;
  private providerTimer: NodeJS.Timeout | undefined;
  private controllerTimer: NodeJS.Timeout | undefined;
  private pending?: PendingDelegation;
  private queuedDelegation?: PendingDelegation;
  private writing = false;
  private readonly completed = new Map<string, { task: string; result: string }>();
  private ended = false;
  private messages = 0;
  private bytes = 0;

  constructor(
    readonly handle: string,
    readonly model: string,
    readonly grant: CodexLiveControlGrant,
    private readonly forget: () => void
  ) {
    this.callTimer = deadline(() => this.end("call_expired"), CALL_TIMEOUT_MS);
    this.providerTimer = deadline(() => this.end("provider_timeout"), ATTACH_TIMEOUT_MS);
    this.controllerTimer = deadline(() => this.end("controller_timeout"), ATTACH_TIMEOUT_MS);
  }

  get isActive(): boolean {
    return !this.ended;
  }

  attachProvider(provider: Provider): boolean {
    if (this.provider) return false;
    if (this.ended) {
      provider.close();
      return false;
    }
    this.provider = provider;
    this.emitReadiness();
    this.deliverDelegation();
    return true;
  }

  attachController(controller: Controller) {
    if (this.ended || this.controller) return null;
    this.controller = controller;
    clearTimeout(this.controllerTimer);
    this.emit({ type: "controller.registered" });
    this.emitReadiness();
    this.deliverDelegation();
    return {
      submit: (value: unknown) => this.submit(controller, value),
      disconnect: () => this.disconnect(controller),
    };
  }

  markProviderReady(): void {
    if (this.ended || this.providerState === "ready") return;
    this.providerState = "ready";
    clearTimeout(this.providerTimer);
    this.emitReadiness();
    this.deliverDelegation();
  }

  markProviderUnavailable(): void {
    if (this.ended || this.providerState === "unavailable") return;
    if (this.writing) {
      this.end("provider_failed");
      return;
    }
    if (this.providerState === "ready") {
      this.providerTimer = deadline(() => this.end("provider_timeout"), ATTACH_TIMEOUT_MS);
    }
    this.providerState = "unavailable";
    this.emitReadiness();
  }

  requestDelegation(value: Delegation): void {
    if (this.ended) return;
    const parsed = delegationSchema.safeParse(value);
    if (!parsed.success) {
      this.end("provider_protocol_error");
      return;
    }
    const request = parsed.data;
    const completed = this.completed.get(request.request_id);
    if (completed) {
      if (completed.task !== digest(request.task)) this.end("provider_protocol_error");
      return;
    }
    const known = [this.pending, this.queuedDelegation].find(
      (delegation) => delegation?.request.request_id === request.request_id
    );
    if (known) {
      if (known.request.task !== request.task) this.end("provider_protocol_error");
      return;
    }
    const outstanding = Number(Boolean(this.pending)) + Number(Boolean(this.queuedDelegation));
    if (
      this.completed.size + outstanding >= MAX_DELEGATIONS ||
      this.queuedDelegation ||
      (this.pending && !this.pending.result)
    ) {
      this.end("delegation_limit");
      return;
    }
    if (!this.charge(request.request_id, request.task)) return;
    const delegation = {
      request,
      timer: deadline(() => this.end("delegation_timeout"), DELEGATION_TIMEOUT_MS),
    };
    // A provider can receive the result and send the next delegation before our
    // local socket write callback runs. Hold that one request until the write settles.
    if (this.pending) this.queuedDelegation = delegation;
    else this.pending = delegation;
    this.deliverDelegation();
  }

  providerEnded(reason: CodexAgentProviderEndCode): void {
    // The adapter already owns termination and any remaining audio-call tracking.
    this.provider = undefined;
    this.end(reason);
  }

  end(reason: EndCode): void {
    if (this.ended) return;
    this.ended = true;
    this.forget();
    clearTimeout(this.callTimer);
    clearTimeout(this.providerTimer);
    clearTimeout(this.controllerTimer);
    clearTimeout(this.pending?.timer);
    clearTimeout(this.queuedDelegation?.timer);
    this.pending = undefined;
    this.queuedDelegation = undefined;
    this.completed.clear();

    if (reason !== "call_closed" && reason !== "provider_closed") {
      this.emit({ type: "error", code: reason });
    }
    const controller = this.controller;
    const provider = this.provider;
    this.controller = undefined;
    this.provider = undefined;
    try {
      controller?.close(closeCode(reason));
    } finally {
      provider?.close();
    }
  }

  private emitReadiness(): void {
    if (this.readyProvider()) {
      this.emit({ type: "provider.ready" });
      this.emit({ type: "agent.ready" });
    } else if (this.providerState === "unavailable") {
      this.emit({ type: "provider.unavailable" });
    }
  }

  private deliverDelegation(): void {
    const { pending, controller } = this;
    if (
      !pending ||
      pending.result ||
      !controller ||
      pending.deliveredTo === controller ||
      !this.readyProvider()
    ) {
      return;
    }
    if (this.emit({ type: "delegation.created", ...pending.request }))
      pending.deliveredTo = controller;
  }

  private emit(event: CodexAgentServerEvent): boolean {
    const { controller } = this;
    if (!controller) return false;
    try {
      controller.send(event);
      return true;
    } catch {
      this.disconnect(controller);
      controller.close(1011);
      return false;
    }
  }

  private disconnect(controller: Controller): void {
    if (this.controller !== controller) return;
    this.controller = undefined;
    if (this.pending?.deliveredTo === controller) this.pending.deliveredTo = undefined;
    if (!this.ended) {
      this.controllerTimer = deadline(() => this.end("controller_timeout"), ATTACH_TIMEOUT_MS);
    }
  }

  private readyProvider(): Provider | undefined {
    return this.providerState === "ready" ? this.provider : undefined;
  }

  private charge(...values: string[]): boolean {
    this.bytes += values.reduce((total, value) => total + Buffer.byteLength(value), 0);
    if (this.bytes <= MAX_CALL_BYTES) return true;
    this.end("call_limit");
    return false;
  }

  private async submit(controller: Controller, value: unknown): Promise<void> {
    if (this.ended || this.controller !== controller) return;
    if (++this.messages > MAX_CONTROLLER_MESSAGES) {
      this.end("call_limit");
      return;
    }
    const parsed = clientEventSchema.safeParse(value);
    if (!parsed.success) {
      this.emit({ type: "error", code: "invalid_message" });
      return;
    }
    const event = parsed.data;
    if (event.type === "session.close") {
      this.end("call_closed");
    } else if (event.type === "delegation.result") {
      await this.submitResult(event);
    } else {
      const provider = this.readyProvider();
      if (!provider) this.emit({ type: "error", code: "provider_unavailable" });
      else if (this.writing) this.emit({ type: "error", code: "provider_busy" });
      else if (this.charge(event.text))
        await this.writeProvider(() => provider.appendContext(event.text, event.channel));
    }
  }

  private async submitResult({ request_id, text }: DelegationResult): Promise<void> {
    const result = digest(text);
    const previous = this.completed.get(request_id);
    if (previous) {
      this.emit(
        previous.result === result
          ? { type: "delegation.ack", request_id }
          : { type: "error", code: "delegation_result_conflict" }
      );
      return;
    }
    const { pending } = this;
    if (!pending || pending.request.request_id !== request_id) {
      this.emit({ type: "error", code: "unknown_delegation" });
      return;
    }
    if (pending.result) {
      if (pending.result.digest === result) await pending.result.completion;
      else this.emit({ type: "error", code: "delegation_result_conflict" });
      return;
    }
    const provider = this.readyProvider();
    if (!provider) {
      this.emit({ type: "error", code: "provider_unavailable" });
      return;
    }
    if (this.writing) {
      this.emit({ type: "error", code: "provider_busy" });
      return;
    }
    if (!this.charge(text)) return;

    // Record the in-flight result before any asynchronous callback can observe it.
    const completion = this.writeProvider(() => provider.sendResult({ request_id, text })).then(
      (written) => {
        if (!written || this.ended) return;
        clearTimeout(pending.timer);
        this.pending = this.queuedDelegation;
        this.queuedDelegation = undefined;
        this.completed.set(request_id, { task: digest(pending.request.task), result });
        this.emit({ type: "delegation.ack", request_id });
        this.deliverDelegation();
      }
    );
    pending.result = { digest: result, completion };
    await completion;
  }

  private async writeProvider(action: () => void | Promise<void>): Promise<boolean> {
    this.writing = true;
    try {
      // Defer invocation until an in-flight result has installed its marker.
      await Promise.resolve();
      if (this.ended) return false;
      await action();
      return !this.ended;
    } catch {
      this.end("provider_failed");
      return false;
    } finally {
      this.writing = false;
    }
  }
}

export function createCodexAgentHub() {
  const secret = randomBytes(32);
  const ownerDigest = (key: string) => createHmac("sha256", secret).update(key).digest();
  const calls = new Map<string, { owner: Buffer; call: CodexAgentCall }>();

  return {
    create(
      ownerBearer: string,
      model: string,
      grant: CodexLiveControlGrant
    ): CodexAgentCall | null {
      if (!ownerBearer || calls.size >= MAX_ACTIVE_CALLS) return null;
      let handle: string;
      do handle = randomBytes(32).toString("base64url");
      while (calls.has(handle));
      const call = new CodexAgentCall(handle, model, grant, () => calls.delete(handle));
      calls.set(handle, { owner: ownerDigest(ownerBearer), call });
      return call;
    },
    authenticate(handle: string, ownerBearer: string): CodexAgentCall | null {
      if (!CODEX_AGENT_HANDLE_PATTERN.test(handle) || !ownerBearer) return null;
      const entry = calls.get(handle);
      return entry && timingSafeEqual(entry.owner, ownerDigest(ownerBearer)) ? entry.call : null;
    },
    closeAll(): void {
      for (const { call } of calls.values()) call.end("call_closed");
    },
  };
}

export function getCodexAgentHub() {
  return getProcessStore("codex-agent-hub", createCodexAgentHub);
}
