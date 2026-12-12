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
  steerId?: string;
  successor?: string;
  finished: boolean;
};
type SteeringFrame = {
  type: string;
  response?: { id?: unknown; previous_response_id?: unknown };
  steer?: { id?: unknown; error?: { code?: unknown } };
  error?: { code?: unknown };
};
function validId(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 256;
}
function steeringFrame(event: MessageEvent): SteeringFrame | undefined {
  if (typeof event.data !== "string") return;
  try {
    const frame: unknown = JSON.parse(event.data);
    if (frame && typeof frame === "object" && "type" in frame && typeof frame.type === "string")
      return frame as SteeringFrame;
  } catch {
    return;
  }
}
const terminals = new Set([
  "response.completed",
  "response.incomplete",
  "response.failed",
  "response.done",
]);
class SteeringListener {
  private live?: string;
  private pending?: Pending;
  private closed = new Set<string>();
  constructor(
    private socket: WebSocket,
    private thread: ChatThread,
    private evidence: VerifiedSteering
  ) {
    socket.addEventListener("message", this.receive);
    socket.addEventListener("close", this.stop);
  }
  private finish(status: "failed" | "denied" | "unknown" | "applied", code?: string) {
    if (!this.pending) return;
    const { id, text } = this.pending.item;
    this.pending = undefined;
    const { messages } = this.thread.getSnapshot();
    if (status === "applied" && !messages.some((m) => m.id === id)) {
      this.thread.update({
        messages: [...messages, { id, role: "user", content: text, delivery: status }],
      });
    }
    if (code) this.thread.update({ error: code });
    this.thread.finish(id, status);
  }
  private segment({ type, response }: SteeringFrame) {
    const id = response?.id;
    if (!validId(id)) return;
    const pending = this.pending;
    if (type === "response.created" && !this.closed.has(id)) {
      this.live = id;
      if (pending && id !== pending.origin && response?.previous_response_id === pending.origin)
        pending.successor = id;
    }
    if (!terminals.has(type)) return;
    this.closed.add(id);
    if (this.live === id) this.live = undefined;
    if (pending?.successor === id && ["response.completed", "response.done"].includes(type))
      pending.finished = true;
  }
  private acknowledgement({ type, error, steer }: SteeringFrame, pending: Pending) {
    if (type === "error" && error?.code === "steering_unavailable") {
      this.finish("failed", "steering_unavailable");
      return;
    }
    const id = steer?.id;
    if (!validId(id) || (pending.steerId && pending.steerId !== id)) return;
    if (type === "response.steer.failed") return this.reject({ type, error, steer });
    this.accept(type, pending, id);
  }
  private reject({ error, steer }: SteeringFrame) {
    const raw = error?.code ?? steer?.error?.code;
    const code = typeof raw === "string" && /^[a-z_]{1,64}$/.test(raw) ? raw : "steering_failed";
    this.finish(/denied|policy|forbidden/.test(code) ? "denied" : "failed", code);
  }
  private accept(type: string, pending: Pending, id: string) {
    if (type !== "response.steer.accepted" && type !== "response.steer.pending") return;
    pending.steerId = id;
    const waiting = type === "response.steer.pending" && !pending.successor;
    if (waiting || this.thread.getSnapshot().queue[0]?.status !== "waiting") {
      this.thread.mark(pending.item.id, waiting ? "waiting" : "acknowledged");
    }
  }
  private receive = (event: MessageEvent) => {
    const frame = steeringFrame(event);
    if (!frame) return;
    this.segment(frame);
    if (this.pending) this.acknowledgement(frame, this.pending);
    if (this.pending?.finished && this.pending.steerId) this.finish("applied");
  };
  stop = () => {
    this.finish("unknown");
    this.live = undefined;
    this.socket.removeEventListener("message", this.receive);
    this.socket.removeEventListener("close", this.stop);
  };
  steer(item: FollowUp, current: ChatScope) {
    const { socket, evidence, live, thread } = this;
    if (
      !live ||
      this.pending ||
      !item.text.trim() ||
      socket.readyState !== 1 ||
      !evidence.supported ||
      evidence.transport !== "responses-websocket" ||
      !evidence.model ||
      !canDispatch(item, evidence.scope, true) ||
      !canDispatch(item, current, true) ||
      thread.getSnapshot().queue[0] !== item ||
      !thread.begin(item.id)
    )
      return false;
    this.pending = { origin: live, item, finished: false };
    try {
      socket.send(
        JSON.stringify({ type: "response.steer", previous_response_id: live, input: item.text })
      );
      return true;
    } catch {
      this.finish("unknown");
      return false;
    }
  }
}
// Client adapter for an already authenticated socket. HTTP callers never install this.
// It neither opens a connection nor starts responses or returns tool results.
export function observeSteering(socket: WebSocket, thread: ChatThread, evidence: VerifiedSteering) {
  return new SteeringListener(socket, thread, evidence);
}
