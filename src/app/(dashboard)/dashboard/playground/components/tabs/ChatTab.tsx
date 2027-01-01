"use client";

import Textarea from "@/shared/components/Textarea";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Icon from "@/shared/components/Icon";
import Notice from "@/shared/components/Notice";
import { Spinner } from "@/shared/components/Loading";

// src/app/(dashboard)/dashboard/playground/components/tabs/ChatTab.tsx

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import MarkdownMessage from "../MarkdownMessage";
import TokenCostCounter from "../TokenCostCounter";
import ImageResultsInline, {
  extractPlaygroundImageResults,
  type PlaygroundImageResult,
} from "../ImageResultsInline";
import { useStreamMetrics } from "../../hooks/useStreamMetrics";
import { getModelPricing } from "@/lib/playground/types";
import type { ConfigState } from "../StudioConfigPane";
import {
  PLAYGROUND_IMAGE_STREAM_HEADER,
  restorePlaygroundImageResponse,
} from "@/shared/utils/playgroundImageStream";
import type { StreamMetrics } from "@/shared/schemas/playground";
import { trackCodexUsage, readProfile, dispatchPower } from "@/shared/reasoning/codexPower";
import { CodexUsageLine, readPower } from "@/shared/components/CodexPowerControls";
import { buildReasoningRequestFields, isPersistentActiveStatus } from "../reasoningControlUtils";
import {
  cancelPlaygroundPersistentTask,
  handlePersistentJsonResponse,
  isPersistentEnabledForConfig,
  stopPersistentTaskPolling,
  type PersistentTaskState,
} from "./chatTabPersistent";
import {
  buildNativeCodexPlaygroundRequest,
  buildNonChatRequestBody,
  formatNonChatResponse,
  isChatCompletionsEndpoint,
  isNativeCodexPlaygroundModel,
  lastUserContent,
  readStreamError,
  resolveChatTabRequestPath,
} from "./chatTabEndpointRequest";

interface Message {
  role: "system" | "user" | "assistant";
  content: string;
  images?: PlaygroundImageResult[];
  metrics?: StreamMetrics;
}

interface ChatTabProps {
  configState: ConfigState;
  onMetricsUpdate?: (metrics: StreamMetrics) => void;
}

function chatPricing(model: string) {
  return readProfile(model) ? undefined : (getModelPricing(model) ?? undefined);
}

function PersistentTaskStatusBar({
  task,
  formatStatus,
  cancelLabel,
  onCancel,
}: {
  task: PersistentTaskState | null;
  formatStatus: (status: string) => string;
  cancelLabel: string;
  onCancel: () => void;
}) {
  if (!task) return null;
  const active = isPersistentActiveStatus(task.status);
  return (
    <div className="flex items-center gap-2 ml-2">
      <Badge size="sm" variant={active ? "warning" : "info"}>
        {formatStatus(task.status)}
      </Badge>
      {active && (
        <Button variant="destructive-ghost" size="sm" onClick={onCancel} className="text-xs">
          {cancelLabel}
        </Button>
      )}
    </div>
  );
}

/**
 * ChatTab — refactor of ChatPlayground.tsx with:
 * - System prompt from the config pane (configState.systemPrompt)
 * - Markdown rendering via MarkdownMessage (F1)
 * - Token/cost per message via useStreamMetrics (F5)
 * - Regenerate button
 */
export default function ChatTab({ configState, onMetricsUpdate }: ChatTabProps) {
  const t = useTranslations("playground");
  const powerText = useTranslations("codexPower");
  const streamMetrics = useStreamMetrics(chatPricing(configState.model));

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseDuration, setResponseDuration] = useState<number | null>(null);
  const [activePersistentTask, setActivePersistentTask] = useState<PersistentTaskState | null>(
    null
  );
  const persistentPollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const nativeCodexThreadRef = useRef<string>(crypto.randomUUID());
  const composingRef = useRef(false);

  useEffect(() => {
    return () => stopPersistentTaskPolling(persistentPollRef);
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Build the messages array for the API, prepending system prompt
  function buildApiMessages(
    chatMessages: Message[]
  ): Array<{ role: Message["role"]; content: string }> {
    const out: Array<{ role: Message["role"]; content: string }> = [];
    if (configState.systemPrompt.trim()) {
      out.push({ role: "system", content: configState.systemPrompt });
    }
    out.push(
      ...chatMessages
        .filter(
          (m) =>
            m.role !== "system" &&
            !(m.role === "assistant" && m.images?.length && !m.content.trim())
        )
        .map((m) => ({
          role: m.role,
          content: m.content,
        }))
    );
    return out;
  }

  const handleCancelPersistentTask = async () => {
    const task = activePersistentTask;
    if (!task) return;
    stopPersistentTaskPolling(persistentPollRef);
    const nextStatus = await cancelPlaygroundPersistentTask(task);
    setActivePersistentTask({ id: task.id, status: nextStatus });
    setLoading(false);
  };

  // Build the request body from configState + messages
  function buildRequestBody(chatMessages: Message[]): Record<string, unknown> {
    const p = configState.params;
    const reasoningFields = buildReasoningRequestFields(
      { effort: p.effort, thinking: p.thinking, persistent: p.persistent },
      configState.reasoning ?? { show: false, effortOptions: [] }
    );
    if (reasoningFields.persistent_mode === true) {
      return {
        model: configState.model,
        input: buildApiMessages(chatMessages),
        stream: false,
        ...reasoningFields,
      };
    }

    const body: Record<string, unknown> = {
      model: configState.model,
      messages: buildApiMessages(chatMessages),
      stream: true,
    };

    if (p.temperature !== 1.0) body.temperature = p.temperature;
    if (p.max_tokens !== 1024) body.max_tokens = p.max_tokens;
    if (p.top_p !== 1.0) body.top_p = p.top_p;
    if (p.presence_penalty !== 0) body.presence_penalty = p.presence_penalty;
    if (p.frequency_penalty !== 0) body.frequency_penalty = p.frequency_penalty;
    if (p.seed !== null) body.seed = p.seed;
    if (p.stop.trim()) body.stop = p.stop;
    if (p.jsonMode) body.response_format = { type: "json_object" };

    // #6241: fold the canonical effort / thinking params onto the body.
    Object.assign(body, reasoningFields);

    return body;
  }

  const doSend = async (chatMessages: Message[], appendIndex?: number) => {
    if (!configState.model) {
      setError(t("setModelInConfigFirst"));
      return;
    }

    stopPersistentTaskPolling(persistentPollRef);
    setActivePersistentTask(null);
    setLoading(true);
    setError(null);
    setResponseStatus(null);

    const controller = new AbortController();
    abortRef.current = controller;
    const startTime = Date.now();

    const targetIndex = appendIndex ?? chatMessages.length;

    try {
      const fetchHeaders: Record<string, string> = { "Content-Type": "application/json" };
      const chatEndpoint = isChatCompletionsEndpoint(configState.endpoint);
      const nativeBridge = isNativeCodexPlaygroundModel(configState.model);
      const imageEndpoint = configState.endpoint === "images" && !nativeBridge;
      const persistentEnabled = isPersistentEnabledForConfig(configState);
      const nativeCodexTurnId = nativeBridge ? crypto.randomUUID() : "";
      if (nativeBridge) fetchHeaders.Originator = "codex_omniroute_playground";
      if (imageEndpoint) fetchHeaders[PLAYGROUND_IMAGE_STREAM_HEADER] = "1";
      const requestBody = nativeBridge
        ? {
            ...buildNativeCodexPlaygroundRequest({
              model: configState.model,
              messages: buildApiMessages(chatMessages),
              threadId: nativeCodexThreadRef.current,
              turnId: nativeCodexTurnId,
              maxOutputTokens: configState.params.max_tokens,
            }),
            ...(persistentEnabled ? { persistent_mode: true, background: true } : {}),
          }
        : chatEndpoint
          ? buildRequestBody(chatMessages)
          : buildNonChatRequestBody(
              configState.endpoint,
              lastUserContent(chatMessages),
              configState.model
            );

      const choice = readProfile(configState.model);
      const responses = !!choice && configState.endpoint === "responses";
      const requested = choice?.speed || configState.params.codexSpeed || "";
      const connectionId = fetchHeaders["X-OmniRoute-Connection"] || configState.chatConnectionId;
      if (connectionId) fetchHeaders["X-OmniRoute-Connection"] = connectionId;
      if (choice && (chatEndpoint || responses)) {
        const literal = configState.power?.literal;
        const effort = (!literal && choice.effort) || configState.params.effort || "";
        if (effort || requested || configState.power?.live) {
          try {
            const fresh = await readPower(configState.model, controller.signal, connectionId);
            controller.signal.throwIfAborted();
            if (!fresh || fresh.live === false || fresh.revision !== configState.power?.revision)
              throw Error(powerText("stale"));
            dispatchPower(fresh, effort, requested);
            fetchHeaders["X-OmniRoute-Power-Revision"] = fresh.revision;
          } catch {
            setError(controller.signal.aborted ? t("requestCancelled") : powerText("stale"));
            setLoading(false);
            return "unsent" as const;
          }
        }
        delete requestBody.effort;
        delete requestBody.thinking;
        if (responses) {
          delete requestBody.query;
          requestBody.input = buildApiMessages(chatMessages);
          requestBody.stream = true;
          requestBody.max_output_tokens = configState.params.max_tokens;
          if (effort && (!choice.effort || literal)) requestBody.reasoning = { effort };
        } else {
          requestBody.stream_options = { include_usage: true };
          if (effort && (!choice.effort || literal)) requestBody.reasoning_effort = effort;
        }
        if (requested && !choice.speed) requestBody.service_tier = requested;
      }
      const usage = choice
        ? trackCodexUsage(
            configState.model,
            requested,
            String(requestBody.service_tier ?? choice.speed),
            startTime,
            configState.power?.plan,
            {
              resolvedModel: configState.power?.resolvedModel,
              sentModel: String(requestBody.model),
            }
          )
        : null;
      const saveUsage = (index: number) => {
        if (!usage?.hasUsage()) return;
        const metrics = { ...streamMetrics.metrics, costUsd: null, codexUsage: usage.result() };
        setMessages((prev) =>
          prev.map((message, i) => (i === index ? { ...message, metrics } : message))
        );
      };

      // Publish only after all local checks have succeeded.
      streamMetrics.start();
      if (appendIndex === undefined) setInput((draft) => (draft === input ? "" : draft));
      setMessages([...chatMessages, { role: "assistant", content: "" }]);
      let res = await fetch(
        nativeBridge || persistentEnabled
          ? "/api/v1/responses"
          : resolveChatTabRequestPath(configState.endpoint),
        {
          method: "POST",
          headers: fetchHeaders,
          body: JSON.stringify(requestBody),
          signal: controller.signal,
        }
      );
      const nativeCodex = nativeBridge || responses || persistentEnabled;
      if (imageEndpoint) {
        res = await restorePlaygroundImageResponse(res, controller.signal);
      }

      setResponseStatus(res.status);

      if (res.status === 409 && res.headers.get("x-omniroute-power-rejected") === "1") {
        setError(powerText("stale"));
        setMessages(() => messages);
        if (appendIndex === undefined) setInput((draft) => draft || input);
        setLoading(false);
        streamMetrics.reset();
        return "unsent" as const;
      }
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        usage?.ingest(errData);
        saveUsage(targetIndex - 1);
        const errMsg: string =
          (errData as { error?: { message?: string } }).error?.message ||
          t("httpError", { status: res.status });
        setError(errMsg);
        setMessages((prev) => prev.slice(0, targetIndex));
        setLoading(false);
        setResponseDuration(Date.now() - startTime);
        streamMetrics.reset();
        return;
      }

      if (
        persistentEnabled &&
        (await handlePersistentJsonResponse({
          res,
          startTime,
          pollRef: persistentPollRef,
          onTaskState: setActivePersistentTask,
          onText: (text) =>
            setMessages((prev) => {
              const next = [...prev];
              const idx = appendIndex !== undefined ? appendIndex : next.length - 1;
              if (next[idx]) next[idx] = { ...next[idx], content: text };
              return next;
            }),
          onComplete: (dur) => {
            setResponseDuration(dur);
            setLoading(false);
            streamMetrics.reset();
          },
        }))
      ) {
        return;
      }

      if (!chatEndpoint && !nativeCodex) {
        const rawText = await res.text();
        let images: PlaygroundImageResult[] = [];
        if (configState.endpoint === "images") {
          try {
            images = extractPlaygroundImageResults(JSON.parse(rawText));
          } catch {
            // Preserve the raw response below when the image payload is not valid JSON.
          }
        }
        setMessages((prev) => {
          const next = [...prev];
          const idx = appendIndex !== undefined ? appendIndex : next.length - 1;
          next[idx] = {
            ...next[idx],
            content: images.length > 0 ? "" : formatNonChatResponse(rawText),
            images: images.length > 0 ? images : undefined,
          };
          return next;
        });
        setResponseDuration(Date.now() - startTime);
        setLoading(false);
        streamMetrics.reset();
        return;
      }

      let firstChunk = true;
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let assistantResponse = "";
      let usageData: { prompt_tokens?: number; completion_tokens?: number } | undefined;
      // KEA-9392: a turn that fails after the response is committed to 200 reports the failure
      // as a `data:` frame. Keep the first one; it is shown once the stream ends.
      let streamError: { message: string | null } | null = null;
      // A network chunk can end mid-line: keep the tail until its newline arrives, or a frame
      // split across two reads (an error body is the longest one) is never parsed.
      let buffered = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (!done && firstChunk) {
            streamMetrics.onFirstChunk();
            firstChunk = false;
          }

          buffered += done ? decoder.decode() : decoder.decode(value, { stream: true });
          const lines = buffered.split("\n");
          buffered = done ? "" : (lines.pop() ?? "");

          for (const rawLine of lines) {
            const line = rawLine.trimEnd();
            if (line === "data: [DONE]") continue;
            if (line.startsWith("data: ")) {
              try {
                const parsed = JSON.parse(line.slice(6)) as {
                  type?: string;
                  delta?: string;
                  choices?: Array<{ delta?: { content?: string } }>;
                  usage?: { prompt_tokens?: number; completion_tokens?: number };
                  response?: {
                    usage?: { input_tokens?: number; output_tokens?: number };
                  };
                };
                streamError ??= readStreamError(parsed);
                const delta = nativeCodex
                  ? parsed.type === "response.output_text.delta"
                    ? (parsed.delta ?? "")
                    : ""
                  : (parsed.choices?.[0]?.delta?.content ?? "");
                if (delta) {
                  assistantResponse += delta;
                  streamMetrics.onChunk(1);
                  setMessages((prev) => {
                    const next = [...prev];
                    const idx = appendIndex !== undefined ? appendIndex : next.length - 1;
                    next[idx] = { ...next[idx], content: assistantResponse };
                    return next;
                  });
                }
                usage?.ingest(parsed);
                if (parsed.usage) {
                  usageData = parsed.usage;
                } else if (nativeCodex && parsed.response?.usage) {
                  usageData = {
                    prompt_tokens: parsed.response.usage.input_tokens,
                    completion_tokens: parsed.response.usage.output_tokens,
                  };
                }
              } catch {
                // ignore lines that are not JSON (SSE comments are skipped above)
              }
            }
          }
          if (done) break;
        }
      }

      if (streamError || !assistantResponse)
        saveUsage(assistantResponse ? targetIndex : targetIndex - 1);

      // KEA-9392: never end a turn silently. An in-band failure, or a stream that closed
      // without any content, is reported; an answer that never started is removed so no empty
      // bubble is left (what already streamed is kept, as on Stop).
      if (streamError || !assistantResponse) {
        setError(streamError ? (streamError.message ?? t("streamFailed")) : t("emptyResponse"));
        if (!assistantResponse) setMessages((prev) => prev.slice(0, targetIndex));
        setResponseDuration(Date.now() - startTime);
        setLoading(false);
        streamMetrics.reset();
        return;
      }

      const metricsSnapshot = streamMetrics.finish(usageData);
      const messageMetrics = usage?.hasUsage()
        ? { ...metricsSnapshot, costUsd: null, codexUsage: usage.result() }
        : metricsSnapshot;

      // Attach metrics to the assistant message
      setMessages((prev) => {
        const next = [...prev];
        const idx = appendIndex !== undefined ? appendIndex : next.length - 1;
        next[idx] = { ...next[idx], metrics: messageMetrics };
        return next;
      });

      onMetricsUpdate?.(messageMetrics);
    } catch (err: unknown) {
      const e = err as { name?: string; message?: string };
      if (e.name === "AbortError") {
        setError(t("requestCancelled"));
      } else {
        setError(e.message ?? t("networkError"));
      }
      streamMetrics.reset();
    }

    setResponseDuration(Date.now() - startTime);
    setLoading(false);
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMessage: Message = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    await doSend(newMessages);
  };

  const handleRegenerate = async () => {
    if (loading) return;
    // Find last assistant message index
    let lastAssistantIdx = -1;
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === "assistant") {
        lastAssistantIdx = i;
        break;
      }
    }
    if (lastAssistantIdx === -1) return;

    // Messages up to (not including) the last assistant message
    const contextMessages = messages.slice(0, lastAssistantIdx);
    await doSend(contextMessages, lastAssistantIdx);
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleClear = () => {
    nativeCodexThreadRef.current = crypto.randomUUID();
    setMessages([]);
    setError(null);
    setResponseStatus(null);
    setResponseDuration(null);
    streamMetrics.reset();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      if (composingRef.current || e.nativeEvent.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      void handleSend();
    }
  };

  const hasAssistantMessage = messages.some((m) => m.role === "assistant");

  return (
    <div className="flex flex-col h-full">
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-bg-alt text-xs text-text-muted">
        <div className="flex items-center gap-2">
          <Icon name="chat" size={16} />
          <span className="font-medium">{t("tabChat")}</span>
          {responseStatus !== null && (
            <Badge size="sm" variant={responseStatus < 400 ? "success" : "error"}>
              {responseStatus}
            </Badge>
          )}
          {responseDuration !== null && <span>{responseDuration}ms</span>}
          <PersistentTaskStatusBar
            task={activePersistentTask}
            formatStatus={(status) => t("persistentModeStatus", { status })}
            cancelLabel={t("persistentModeCancel")}
            onCancel={() => void handleCancelPersistentTask()}
          />
        </div>
        <div className="flex items-center gap-2">
          {hasAssistantMessage && !loading && (
            <Button
              variant="ghost"
              size="sm"
              icon="refresh"
              onClick={() => void handleRegenerate()}
              tone="muted"
              className="text-xs"
              title={t("regenerateLastResponse")}
            >
              {t("regenerate")}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleClear}
            className="text-text-muted hover:text-error"
            title={t("clearChat")}
            aria-label={t("clearChat")}
            icon="delete"
          />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && !loading && (
          <div className="flex items-center justify-center h-full text-text-muted text-sm">
            <div className="text-center space-y-2">
              <Icon name="chat" size={48} className="text-text-muted/30" />
              <p>{t("startConversation")}</p>
              {!configState.model && (
                <p className="text-warning text-xs">{t("setModelInConfigFirst")}</p>
              )}
            </div>
          </div>
        )}

        {messages.map((msg, i) => {
          if (msg.role === "system") return null;
          return (
            <div
              key={i}
              className={`flex flex-col max-w-[85%] ${
                msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              <span className="ci-eyebrow mb-1 px-1" data-size="3xs">
                {t(`role.${msg.role}`)}
              </span>
              <div
                className={`px-4 py-2.5 rounded-2xl text-sm ${
                  msg.role === "user"
                    ? "bg-primary text-accent-foreground rounded-tr-sm"
                    : "bg-bg-alt border border-border text-text-main rounded-tl-sm"
                }`}
              >
                {msg.images?.length ? (
                  <ImageResultsInline images={msg.images} />
                ) : msg.role === "assistant" ? (
                  <MarkdownMessage content={msg.content} />
                ) : (
                  <span className="whitespace-pre-wrap">{msg.content}</span>
                )}
              </div>
              {/* Token/cost per message */}
              {msg.metrics && (
                <div className="mt-1 px-1">
                  <TokenCostCounter
                    tokensIn={msg.metrics.tokensIn}
                    tokensOut={msg.metrics.tokensOut}
                    costUsd={msg.metrics.costUsd}
                  />
                  <CodexUsageLine metrics={msg.metrics} />
                </div>
              )}
            </div>
          );
        })}

        {/* Loading indicator */}
        {loading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex flex-col max-w-[85%] mr-auto items-start">
            <span className="ci-eyebrow mb-1 px-1" data-size="3xs">
              {t("role.assistant")}
            </span>
            <div
              role="status"
              className="px-4 py-2 rounded-2xl text-sm bg-bg-alt border border-border rounded-tl-sm text-text-muted flex items-center gap-2"
            >
              <Spinner decorative size="sm" />
              {t("generating")}
            </div>
          </div>
        )}

        {error && <Notice variant="critical">{error}</Notice>}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-3 border-t border-border bg-bg-alt flex gap-2 shrink-0">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onKeyDown={handleKeyDown}
          placeholder={t("typeMessageWithShortcut")}
          rows={1}
          disabled={loading}
          aria-label={t("typeMessageWithShortcut")}
          className="text-sm resize-y flex-1"
        />
        {loading ? (
          <Button
            variant="outline"
            icon="stop"
            onClick={handleCancel}
            className="shrink-0 self-end"
          >
            {t("stop")}
          </Button>
        ) : (
          <Button
            icon="send"
            onClick={() => void handleSend()}
            disabled={!input.trim()}
            className="shrink-0 self-end"
          >
            {t("send")}
          </Button>
        )}
      </div>
    </div>
  );
}
