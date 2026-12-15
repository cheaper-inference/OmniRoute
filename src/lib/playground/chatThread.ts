import type { ConfigState } from "@/app/(dashboard)/dashboard/playground/components/StudioConfigPane";
import type { StreamMetrics } from "@/shared/schemas/playground";
import type { PlaygroundImageResult } from "@/app/(dashboard)/dashboard/playground/components/ImageResultsInline";

export interface ChatScope {
  ownerId: string;
  accountId: string;
  connectionId: string;
  provider: string;
  projectId: string;
  profileId: string;
  context: string;
}

export type Delivery =
  | "unsent"
  | "sending"
  | "acknowledged"
  | "waiting"
  | "applied"
  | "failed"
  | "unknown"
  | "denied"
  | "stopped";
export interface FollowUp {
  id: string;
  threadId: string;
  sequence: number;
  author: "user";
  revision: number;
  createdAt: number;
  status: Delivery;
  text: string;
  scope: ChatScope;
  attachmentIds: string[];
}
export interface ChatMessage {
  id: string;
  role: "system" | "user" | "assistant";
  content: string;
  images?: PlaygroundImageResult[];
  metrics?: StreamMetrics;
  delivery?: Delivery;
}

export interface ChatSnapshot {
  id: string;
  messages: ChatMessage[];
  draft: string;
  queue: FollowUp[];
  nextSequence: number;
  suspended: boolean;
  loading: boolean;
  error: string | null;
  responseStatus: number | null;
  responseDuration: number | null;
  pendingReply?: string;
  selection?: ChatScope;
  selectedName?: string;
  libraryBound?: boolean;
  editing?: { id: string; text: string };
}

// These are local events only. No message content, identities, filenames or HTTP errors.
function deliveryLog(level: "debug" | "info" | "warn" | "error", status: Delivery) {
  console[level](
    new Date().toISOString(),
    level === "warn" ? "WARNING" : level.toUpperCase(),
    "Playground delivery",
    status
  );
}

// Capabilities may load after a saved chat. Compare the effective request, not the shape of the catalog response.
export function queueConfiguration(config: ConfigState) {
  const { params, reasoning } = config;
  const effort =
    reasoning?.show && reasoning.effortOptions.includes(params.effort) ? params.effort : "";
  const thinking = !!(reasoning?.show && params.thinking);
  const extra = config as ConfigState & { power?: { revision?: string } | null; pinned?: boolean };
  return JSON.stringify([
    config.model,
    config.endpoint,
    config.provider,
    config.baseUrl,
    config.systemPrompt,
    Object.entries(params)
      .filter(([, value]) => value !== undefined)
      .sort(([a], [b]) => a.localeCompare(b)),
    effort,
    thinking,
    extra.power?.revision,
    !!extra.pinned,
  ]);
}
export function canDispatch(entry: FollowUp, scope: ChatScope, available: boolean) {
  return (
    available &&
    entry.attachmentIds.length === 0 &&
    !!scope.ownerId &&
    !!scope.connectionId &&
    !!scope.accountId &&
    entry.scope.ownerId === scope.ownerId &&
    entry.scope.accountId === scope.accountId &&
    entry.scope.provider === scope.provider &&
    entry.scope.connectionId === scope.connectionId &&
    entry.scope.profileId === scope.profileId &&
    entry.scope.projectId === scope.projectId &&
    entry.scope.context === scope.context
  );
}

// The studio owns one store per thread. A tab may unmount while its fetch is still running.
// Claim synchronously before awaiting preflight, and accept results only from the current owner.
function initialState(initial?: Partial<ChatSnapshot>) {
  const state: ChatSnapshot = {
    id: crypto.randomUUID(),
    messages: [],
    draft: "",
    queue: [],
    nextSequence: 1,
    suspended: false,
    error: null,
    responseStatus: null,
    responseDuration: null,
    ...initial,
    loading: false,
  };
  if (
    initial?.loading ||
    state.queue.some((item) => item.status === "sending" || item.status === "acknowledged")
  ) {
    state.suspended = true;
    state.queue = state.queue.map((item) =>
      item.status === "sending" || item.status === "acknowledged"
        ? { ...item, status: "unknown" }
        : item
    );
  }
  if (state.queue.length) {
    state.suspended = true;
    for (const item of state.queue)
      state.nextSequence = Math.max(state.nextSequence, item.sequence + 1);
  }
  return state;
}

export class ChatThread {
  private state: ChatSnapshot;
  private active: { id: string; controller: AbortController; prior: ChatSnapshot } | null = null;
  private draftRevision = 0;
  private revision = "";
  private configuration = "";
  private restored?: { configuration: string; revision: string };
  private listeners = new Set<() => void>();
  constructor(initial?: Partial<ChatSnapshot>) {
    this.state = initialState(initial);
  }
  getSnapshot = () => this.state;
  context = () => this.revision;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  update = (changes: Partial<ChatSnapshot>) => {
    if (changes.draft !== undefined && changes.draft !== this.state.draft) this.draftRevision++;
    this.state = { ...this.state, ...changes };
    for (const listener of this.listeners) listener();
  };
  takeDraft(requested: string) {
    if (requested !== this.state.draft) return;
    this.update({ draft: "" });
    const revision = this.draftRevision;
    return () => {
      if (revision === this.draftRevision) this.update({ draft: requested });
    };
  }
  mark = (id: string, status: Delivery) => {
    if (this.active?.id !== id) return;
    this.update({
      queue: this.state.queue.map((item) => (item.id === id ? { ...item, status } : item)),
      messages: this.state.messages.map((m) => (m.id === id ? { ...m, delivery: status } : m)),
    });
  };
  finish(id: string, status: Delivery) {
    if (this.active?.id !== id) return;
    const { prior } = this.active;
    this.active = null;
    const complete = status === "applied";
    const remove = complete || status === "stopped";
    // A rejected queue entry remains editable. Do not replay it from the transcript too.
    const rejected =
      !remove && this.state.queue.some((item) => item.id === id) && status === "failed";
    const messages = this.state.messages
      .filter((m) => !rejected || m.id !== id)
      .map((m, i, all) =>
        m.id === id ||
        (!complete &&
          (m.id === this.state.pendingReply || all[i - 1]?.id === id) &&
          m.role === "assistant")
          ? { ...m, delivery: status }
          : m
      );
    this.update({
      // A local rejection can follow an optimistic placeholder, including on
      // regeneration. Keep edits, later queue entries and their grants intact.
      ...(status === "unsent"
        ? {
            messages: prior.messages,
            pendingReply: prior.pendingReply,
            responseStatus: prior.responseStatus,
            responseDuration: prior.responseDuration,
          }
        : { messages, pendingReply: undefined }),
      queue: remove
        ? this.state.queue.filter((item) => item.id !== id)
        : this.state.queue.map((item) => (item.id === id ? { ...item, status } : item)),
      suspended: !complete || this.state.suspended,
      loading: false,
    });
    deliveryLog(complete ? "info" : status === "unknown" ? "error" : "warn", status);
  }
  // The serialized configuration stays in memory, never inside a queue record.
  observeConfiguration(next: string, restoring = false) {
    if (this.configuration !== next) {
      this.configuration = next;
      this.revision =
        this.restored?.configuration === next ? this.restored.revision : crypto.randomUUID();
      if (restoring) this.restored = { configuration: next, revision: this.revision };
    }
  }
  enqueue(text: string, scope: ChatScope, attachmentIds: string[] = []) {
    const next: FollowUp = {
      id: crypto.randomUUID(),
      threadId: this.state.id,
      sequence: this.state.nextSequence,
      author: "user",
      revision: 1,
      createdAt: Date.now(),
      status: "unsent",
      text,
      scope: { ...scope },
      // Only opaque local grant IDs are permitted. Never keep paths or inline file data.
      attachmentIds: attachmentIds.map((id) => (/^[0-9a-f-]{36}$/i.test(id) ? id : "unavailable")),
    };
    this.update({ queue: [...this.state.queue, next], nextSequence: this.state.nextSequence + 1 });
    return next;
  }
  edit(id: string, text: string) {
    if (!text.trim()) return;
    this.update({
      editing: undefined,
      queue: this.state.queue.map((item) =>
        item.id === id && (item.status === "unsent" || item.status === "failed")
          ? {
              ...item,
              text,
              revision: item.revision + 1,
              status: "unsent",
              scope: { ...item.scope, context: this.context() },
            }
          : item
      ),
    });
  }
  move(id: string, offset: -1 | 1) {
    const queue = [...this.state.queue];
    const from = queue.findIndex((item) => item.id === id);
    const to = from + offset;
    if (queue[from]?.status !== "unsent" || queue[to]?.status !== "unsent") return;
    [queue[to], queue[from]] = [queue[from], queue[to]];
    this.update({ queue });
  }
  withdraw(id: string) {
    if (this.active?.id !== id)
      this.update({
        editing: this.state.editing?.id === id ? undefined : this.state.editing,
        queue: this.state.queue.filter((item) => item.id !== id),
      });
  }
  begin(id: string) {
    if (this.active || this.state.suspended || this.state.editing) return null;
    const head = this.state.queue[0];
    if (head && (head.id !== id || head.status !== "unsent" || head.threadId !== this.state.id))
      return null;
    const controller = new AbortController();
    this.active = { id, controller, prior: this.state };
    this.update({
      loading: true,
      error: null,
      responseStatus: null,
      responseDuration: null,
      queue: this.state.queue.map((item) =>
        item.id === id ? { ...item, status: "sending" } : item
      ),
    });
    deliveryLog("debug", "sending");
    return controller;
  }
  clear() {
    if (this.state.loading || this.state.queue.length) return;
    this.update({
      messages: [],
      error: null,
      responseStatus: null,
      responseDuration: null,
      suspended: false,
      ...(this.state.libraryBound ? {} : { selection: undefined, selectedName: undefined }),
      id: crypto.randomUUID(),
    });
  }
  stop() {
    if (!this.active) return;
    this.active.controller.abort();
    this.update({ suspended: true });
  }
}
export function createChatThread(initial?: Partial<ChatSnapshot>) {
  return new ChatThread(initial);
}

export function hasPendingWork(state: ChatSnapshot) {
  return !!(
    state.loading ||
    state.queue.length ||
    state.draft ||
    state.messages.at(-1)?.delivery === "waiting"
  );
}
