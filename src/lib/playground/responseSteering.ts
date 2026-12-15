import { z } from "zod";
import { canDispatch, type ChatScope, type ChatThread, type FollowUp } from "./chatThread";

export interface VerifiedSteering {
  scope: ChatScope;
  model: string;
  transport: "responses-websocket";
  supported: boolean;
}

type Pending = {
  item: FollowUp;
  origin: string;
  signal: AbortSignal;
  selection?: ChatScope;
  timeout: ReturnType<typeof setTimeout>;
  steerId?: string;
  successor?: string;
  accepted: boolean;
  finished: boolean;
};
const id = z.string().regex(/^\S{1,256}$/);
const error = z.object({ code: z.string().optional() }).nullish();
const links = {
  previous_response_id: id.nullish(),
  parent_response_id: id.optional(),
  response_id: id.optional(),
  continuation_response_id: id.optional(),
  continuation_id: id.optional(),
  steer_id: id.optional(),
};
const schema = z.object({
  type: z.string(),
  ...links,
  response: z
    .object({
      id,
      ...links,
      status: z.string().optional(),
      incomplete_details: z.object({ reason: z.string().optional() }).nullish(),
      error,
    })
    .optional(),
  steer: z.object({ id, ...links, error }).optional(),
  error,
});
type SteeringFrame = z.infer<typeof schema>;
function steeringFrame(event: MessageEvent): SteeringFrame | undefined {
  if (typeof event.data !== "string") return;
  try {
    return schema.safeParse(JSON.parse(event.data)).data;
  } catch {
    return;
  }
}
const terminals = new Set([
  "response.completed",
  "response.incomplete",
  "response.failed",
  "response.error",
  "response.cancelled",
  "response.canceled",
  "response.done",
]);
function completed({ type, response, error }: SteeringFrame) {
  return (
    (type === "response.completed" || type === "response.done") &&
    (response?.status === undefined || response.status === "completed") &&
    !response?.incomplete_details &&
    !response?.error &&
    !error
  );
}
function steered({ type, response, error }: SteeringFrame) {
  return (
    type === "response.incomplete" &&
    (response?.status === undefined || response.status === "incomplete") &&
    response?.incomplete_details?.reason === "steered" &&
    !response.error &&
    !error
  );
}
function matches(expected: string, ...ids: Array<string | null | undefined>) {
  return ids.every((value) => value === undefined || value === expected);
}

// The same identities can appear on the event or its nested payloads.
// A short acknowledgement is valid on a socket with a single active steer.
// If explicit references are present, every one of them must agree.
function references(frame: SteeringFrame) {
  const parents: Array<string | null | undefined> = [frame.steer?.response_id];
  const successors: Array<string | undefined> = [];
  const steers = [frame.steer?.id];
  for (const row of [frame, frame.steer, frame.response]) {
    if (!row) continue;
    parents.push(row.previous_response_id, row.parent_response_id);
    successors.push(row.continuation_response_id, row.continuation_id);
    steers.push(row.steer_id);
  }
  return { parents, successors, steers };
}

function linkSuccessor(frame: SteeringFrame, pending: Pending, next: string) {
  const { parents, successors, steers } = references(frame);
  const explicit = steers.find((value) => value !== undefined);
  const linked =
    next === pending.successor ||
    parents.includes(pending.origin) ||
    (explicit && explicit === pending.steerId);
  if (!linked) return "other";
  if (
    !matches(pending.origin, ...parents) ||
    !matches(
      next,
      pending.successor,
      frame.response_id,
      frame.response?.response_id,
      ...successors
    ) ||
    (explicit && !matches(explicit, pending.steerId, ...steers))
  )
    return "conflict";
  pending.steerId ??= explicit;
  pending.successor = next;
  return "linked";
}

function linkAcknowledgement(frame: SteeringFrame, pending: Pending, steerId: string) {
  const { parents, successors, steers } = references(frame);
  const next = successors.find((value) => value !== undefined);
  if (
    !matches(
      pending.origin,
      frame.response_id,
      frame.response?.id,
      frame.response?.response_id,
      ...parents
    ) ||
    !matches(steerId, pending.steerId, ...steers) ||
    next === pending.origin ||
    (next && !matches(next, pending.successor, ...successors))
  )
    return false;
  pending.steerId = steerId;
  pending.successor ??= next;
  return true;
}

const owners = new WeakMap<WebSocket, SteeringListener>();
class SteeringListener {
  private open = new Set<string>();
  private pending?: Pending;
  private closed = new Set<string>();
  private settled = new Set<string>();
  constructor(
    private socket: WebSocket,
    private thread: ChatThread,
    private evidence: VerifiedSteering
  ) {
    if (owners.has(socket) || !evidence.supported || evidence.transport !== "responses-websocket")
      return;
    owners.set(socket, this);
    socket.addEventListener("message", this.receive);
    socket.addEventListener("close", this.stop);
    socket.addEventListener("error", this.stop);
  }
  private finish(status: "failed" | "denied" | "unknown" | "applied", code?: string) {
    if (!this.pending) return;
    const {
      item: { id, text },
      timeout,
      signal,
      steerId,
    } = this.pending;
    this.pending = undefined;
    clearTimeout(timeout);
    signal.removeEventListener("abort", this.stop);
    if (steerId) this.settled.add(steerId);
    const { messages } = this.thread.getSnapshot();
    if (status === "applied" && !messages.some((m) => m.id === id)) {
      this.thread.update({
        messages: [...messages, { id, role: "user", content: text, delivery: status }],
      });
    }
    if (code) this.thread.update({ error: code });
    this.thread.finish(id, status);
  }
  private segment(frame: SteeringFrame) {
    const id = frame.response?.id;
    if (!id || this.closed.has(id)) return;
    const created = frame.type === "response.created";
    if (created) this.open.add(id);
    else if (terminals.has(frame.type)) {
      this.closed.add(id);
      this.open.delete(id);
    } else return;
    const pending = this.pending;
    if (!pending) return;
    if (id === pending.origin) {
      if (!created && !completed(frame) && !steered(frame)) this.finish("unknown");
      return;
    }
    const link = linkSuccessor(frame, pending, id);
    if (link === "other") return;
    if (link === "conflict") return this.finish("unknown");
    if (!created) {
      if (!completed(frame)) return this.finish("unknown");
      pending.finished = true;
    }
  }
  private unavailable(frame: SteeringFrame, pending: Pending) {
    if (
      frame.error?.code === "steering_unavailable" &&
      !pending.steerId &&
      matches(pending.origin, frame.response_id, ...references(frame).parents)
    )
      this.finish("failed", "steering_unavailable");
  }
  private acknowledgement(frame: SteeringFrame, pending: Pending) {
    const { type, error, steer } = frame;
    if (type === "error") return this.unavailable(frame, pending);
    if (!steer || this.settled.has(steer.id) || !linkAcknowledgement(frame, pending, steer.id))
      return;
    if (type === "response.steer.failed") return this.reject(frame);
    if (error || steer.error) return this.finish("unknown");
    pending.accepted ||= type === "response.steer.accepted";
    const waiting = type === "response.steer.pending" && !pending.finished;
    if (waiting || this.thread.getSnapshot().queue[0]?.status !== "waiting")
      this.thread.mark(pending.item.id, waiting ? "waiting" : "acknowledged");
  }
  private reject({ error, steer }: SteeringFrame) {
    const raw = error?.code ?? steer?.error?.code;
    const code = typeof raw === "string" && /^[a-z_]{1,64}$/.test(raw) ? raw : "steering_failed";
    this.finish(/denied|policy|forbidden/.test(code) ? "denied" : "failed", code);
  }
  private receive = (event: MessageEvent) => {
    if (event.currentTarget && event.currentTarget !== this.socket) return;
    if (this.pending && !this.current(this.pending)) return this.stop();
    const frame = steeringFrame(event);
    if (!frame) return;
    if (
      this.pending &&
      [
        "response.steer.accepted",
        "response.steer.pending",
        "response.steer.failed",
        "error",
      ].includes(frame.type)
    )
      this.acknowledgement(frame, this.pending);
    else this.segment(frame);
    if (this.pending?.finished && this.pending.accepted) this.finish("applied");
  };
  stop = () => {
    if (owners.get(this.socket) !== this) return;
    owners.delete(this.socket);
    this.open.clear();
    this.socket.removeEventListener("message", this.receive);
    this.socket.removeEventListener("close", this.stop);
    this.socket.removeEventListener("error", this.stop);
    this.finish("unknown");
  };
  private inScope(item: FollowUp, selection?: ChatScope) {
    const current = selection ?? this.evidence.scope;
    const context = this.thread.context() || current.context;
    return (
      canDispatch(item, { ...current, context }, true) &&
      canDispatch(item, this.evidence.scope, true)
    );
  }
  private current({ item, selection, signal }: Pending) {
    const state = this.thread.getSnapshot();
    return (
      !signal.aborted &&
      state.loading &&
      state.id === item.threadId &&
      state.queue[0]?.id === item.id &&
      state.selection === selection &&
      this.inScope(item, selection)
    );
  }
  private liveResponse() {
    if (
      this.open.size !== 1 ||
      this.pending ||
      this.socket.readyState !== 1 ||
      owners.get(this.socket) !== this ||
      !this.evidence.supported ||
      this.evidence.transport !== "responses-websocket" ||
      !this.evidence.model.trim()
    )
      return;
    return this.open.values().next().value;
  }
  steer(item: FollowUp, current: ChatScope) {
    const { socket, thread } = this;
    const { selection, queue } = thread.getSnapshot();
    const live = this.liveResponse();
    if (
      !live ||
      !item.text.trim() ||
      !this.inScope(item, selection) ||
      !canDispatch(item, current, true) ||
      queue[0] !== item
    )
      return false;
    const controller = thread.begin(item.id);
    if (!controller) return false;
    const { signal } = controller;
    if (signal.aborted || thread.getSnapshot().selection !== selection) {
      thread.finish(item.id, "unsent");
      return false;
    }
    const timeout = setTimeout(this.stop, 120_000);
    this.pending = {
      origin: live,
      item,
      accepted: false,
      finished: false,
      selection,
      signal,
      timeout,
    };
    signal.addEventListener("abort", this.stop, { once: true });
    try {
      socket.send(
        JSON.stringify({ type: "response.steer", previous_response_id: live, input: item.text })
      );
      return true;
    } catch {
      this.stop();
      return false;
    }
  }
}
// Client adapter for an already authenticated socket. HTTP callers never install this.
// It neither opens a connection nor starts responses or returns tool results.
export function observeSteering(socket: WebSocket, thread: ChatThread, evidence: VerifiedSteering) {
  return new SteeringListener(socket, thread, evidence);
}
