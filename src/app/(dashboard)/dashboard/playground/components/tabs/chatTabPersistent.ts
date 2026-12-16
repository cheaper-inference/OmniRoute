/**
 * Client-side helpers for opt-in Persistent background execution inside Playground `ChatTab`.
 * Keeps `ChatTab.tsx` concise and modular.
 */
import {
  buildReasoningRequestFields,
  extractPersistentOutputText,
  isPersistentActiveStatus,
} from "../reasoningControlUtils";
import type { ConfigState } from "../StudioConfigPane";

export interface PersistentTaskState {
  id: string;
  status: string;
}

export function isPersistentEnabledForConfig(configState: ConfigState): boolean {
  return Boolean(configState.params.persistent && configState.reasoning?.supportsPersistent);
}

/** Build either an ordinary streaming `/v1/chat/completions` body or a non-blocking Persistent `/v1/responses` body. */
export function buildChatTabBodyWithPersistent(
  configState: ConfigState,
  apiMessages: Array<{ role: string; content: string }>,
  baseBody: Record<string, unknown>
): Record<string, unknown> {
  const p = configState.params;
  const reasoningFields = buildReasoningRequestFields(
    { effort: p.effort, thinking: p.thinking, persistent: p.persistent },
    configState.reasoning ?? { show: false, effortOptions: [] }
  );
  if (reasoningFields.persistent_mode !== true) {
    Object.assign(baseBody, reasoningFields);
    return baseBody;
  }
  return {
    model: configState.model,
    input: apiMessages,
    stream: false,
    ...reasoningFields,
  };
}

/** Parse an initial JSON response for a background Persistent turn and start bounded polling if active. */
export async function handlePersistentJsonResponse(params: {
  res: Response;
  startTime: number;
  onText: (text: string) => void;
  onTaskState: (task: PersistentTaskState) => void;
  onComplete: (durationMs: number) => void;
  pollRef: { current: ReturnType<typeof setInterval> | null };
}): Promise<boolean> {
  const ct = params.res.headers.get("content-type") || "";
  if (!ct.includes("application/json")) return false;

  const data = (await params.res.json().catch(() => null)) as Record<string, unknown> | null;
  const responseId = typeof data?.id === "string" ? data.id : "";
  const status = typeof data?.status === "string" ? data.status : "completed";
  params.onText(extractPersistentOutputText(data) || `[${status}]`);
  if (responseId) params.onTaskState({ id: responseId, status });

  if (!responseId || !isPersistentActiveStatus(status)) {
    params.onComplete(Date.now() - params.startTime);
    return true;
  }

  params.pollRef.current = setInterval(() => {
    void pollOncePersistentTask(responseId, status, params);
  }, 2000);
  return true;
}

async function pollOncePersistentTask(
  responseId: string,
  fallbackStatus: string,
  params: {
    startTime: number;
    onText: (text: string) => void;
    onTaskState: (task: PersistentTaskState) => void;
    onComplete: (durationMs: number) => void;
    pollRef: { current: ReturnType<typeof setInterval> | null };
  }
): Promise<void> {
  try {
    const res = await fetch(`/api/v1/responses/${encodeURIComponent(responseId)}`);
    if (!res.ok) {
      stopPersistentTaskPolling(params.pollRef);
      params.onComplete(Date.now() - params.startTime);
      return;
    }
    const polled = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    const nextStatus = typeof polled?.status === "string" ? polled.status : fallbackStatus;
    params.onTaskState({ id: responseId, status: nextStatus });
    const text = extractPersistentOutputText(polled);
    if (text) params.onText(text);
    if (!isPersistentActiveStatus(nextStatus)) {
      stopPersistentTaskPolling(params.pollRef);
      params.onComplete(Date.now() - params.startTime);
    }
  } catch {
    stopPersistentTaskPolling(params.pollRef);
    params.onComplete(Date.now() - params.startTime);
  }
}

export function stopPersistentTaskPolling(pollRef: {
  current: ReturnType<typeof setInterval> | null;
}): void {
  if (!pollRef.current) return;
  clearInterval(pollRef.current);
  pollRef.current = null;
}

export async function cancelPlaygroundPersistentTask(task: PersistentTaskState): Promise<string> {
  try {
    const res = await fetch(`/api/v1/responses/${encodeURIComponent(task.id)}/cancel`, {
      method: "POST",
    });
    const data = (await res.json().catch(() => null)) as { status?: string } | null;
    return typeof data?.status === "string" ? data.status : "cancelled";
  } catch {
    return "cancelled";
  }
}
