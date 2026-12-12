import { useEffect, useLayoutEffect } from "react";
import { useTranslations } from "next-intl";
import {
  canDispatch,
  queueConfiguration,
  type ChatScope,
  type ChatMessage,
  type ChatSnapshot,
  type ChatThread,
  type Delivery,
  type FollowUp,
} from "@/lib/playground/chatThread";
import { accountAvailable } from "@/lib/playground/queueScope";
import type { ConfigState } from "../components/StudioConfigPane";
import { isChatCompletionsEndpoint } from "../components/tabs/chatTabEndpointRequest";

type Dispatch = (
  messages: ChatMessage[],
  controller: AbortController,
  selection?: ChatScope,
  appendIndex?: number
) => Promise<Delivery>;

type RequestContext = {
  thread: ChatThread;
  config: ConfigState;
  selected?: ChatScope;
  send: Dispatch;
  review: string;
  unknown: string;
};
async function preflight(
  thread: ChatThread,
  config: ConfigState,
  selected: ChatScope | undefined,
  item: FollowUp | undefined,
  signal: AbortSignal,
  originalContext: string
) {
  if (!selected) return !item;
  const available = await accountAvailable(selected, signal).catch(() => false);
  const effective = { ...selected, context: thread.context() };
  return (
    available &&
    !signal.aborted &&
    thread.getSnapshot().selection === selected &&
    thread.context() === originalContext &&
    Number.isSafeInteger(config.params.max_tokens) &&
    config.params.max_tokens > 0 &&
    (!item || canDispatch(item, effective, available))
  );
}
function requestMessages(
  current: ChatSnapshot,
  id: string,
  item?: FollowUp,
  regenerate?: number
): ChatMessage[] {
  return regenerate === undefined
    ? [
        ...current.messages,
        { id, role: "user", content: item?.text ?? current.draft, delivery: "sending" },
      ]
    : current.messages.slice(0, regenerate);
}
function assignDraft(thread: ChatThread, requested: string, restore = false) {
  const { draft } = thread.getSnapshot();
  if (restore && !draft) thread.update({ draft: requested });
  if (!restore && draft === requested) thread.update({ draft: "" });
}
async function dispatch(
  { thread, config, selected, send, review, unknown }: RequestContext,
  item?: FollowUp,
  regenerate?: number
) {
  const current = thread.getSnapshot();
  if (current.loading) return;
  const originalContext = thread.context();
  const id = item?.id ?? crypto.randomUUID();
  const controller = thread.begin(id);
  if (!controller) return;
  const signal = controller.signal;
  let outcome: Delivery = "unknown";
  try {
    if (!(await preflight(thread, config, selected, item, signal, originalContext))) {
      thread.update({ error: review });
      outcome = "unsent";
      return;
    }
    const messages = requestMessages(current, id, item, regenerate);
    const direct = !item && regenerate === undefined;
    if (direct) assignDraft(thread, current.draft);
    outcome = await send(messages, controller, selected, regenerate);
    if (direct && outcome === "failed") assignDraft(thread, current.draft, true);
  } catch {
    thread.update({ error: unknown });
  } finally {
    thread.finish(id, signal.aborted && outcome !== "unsent" ? "stopped" : outcome);
  }
}

export function useFollowUps(
  thread: ChatThread,
  state: ChatSnapshot,
  config: ConfigState,
  send: Dispatch
) {
  const t = useTranslations("playground.followUps");
  const { loading, queue, selection, suspended } = state;
  const alias = config.model.split("/")[0];
  const provider = alias === "cx" ? "codex" : alias;
  const supported =
    isChatCompletionsEndpoint(config.endpoint) &&
    config.model.includes("/") &&
    provider !== "cgpt-codex" &&
    provider !== "chatgpt-web-codex";
  const selected = supported && selection?.provider === provider ? selection : undefined;
  const context = queueConfiguration(config);
  useLayoutEffect(() => {
    thread.observeConfiguration(context);
  }, [thread, context]);

  const request = { thread, config, selected, send, review: t("review"), unknown: t("unknown") };
  const ready = !!config.model && (!selection || !!selected);
  const head = queue[0];
  useEffect(() => {
    if (!loading && !suspended && head?.status === "unsent") {
      if (!selected || !config.model) thread.update({ suspended: true, error: t("review") });
      else void dispatch(request, head);
    }
  });

  function enqueue() {
    const current = thread.getSnapshot();
    if (!current.draft.trim() || !selected) return;
    thread.enqueue(current.draft, { ...selected, context: thread.context() });
    thread.update({ draft: "" });
  }
  function sendNow() {
    const current = thread.getSnapshot();
    if (current.loading || current.queue.length || !current.draft.trim()) return;
    thread.update({ suspended: false });
    if (ready) void dispatch(request);
  }
  function resume() {
    if (loading || state.editing || !head || head.status !== "unsent") return;
    thread.update({ suspended: false });
  }
  function regenerate(index: number) {
    if (loading || queue.length || index < 0) return;
    thread.update({ suspended: false });
    if (ready) void dispatch(request, undefined, index);
  }
  return { provider, supported, selected, sendNow, enqueue, resume, regenerate };
}
