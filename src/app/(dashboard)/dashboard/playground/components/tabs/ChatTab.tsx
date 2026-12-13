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
import { buildReasoningRequestFields } from "../reasoningControlUtils";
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

const AUTO_SCROLL_FOLLOW_THRESHOLD_PX = 48;

type SentinelPosition = "in-view" | "above" | "below";

function findScrollParent(el: HTMLElement | null): HTMLElement | null {
  let current = el?.parentElement ?? null;
  while (current && current !== document.body && current !== document.documentElement) {
    const { overflowY } = window.getComputedStyle(current);
    if (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") {
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

function getScrollTop(scrollParent: HTMLElement | null): number {
  return scrollParent ? scrollParent.scrollTop : window.scrollY;
}

function getSentinelPosition(
  sentinel: HTMLElement,
  scrollParent: HTMLElement | null
): SentinelPosition {
  const rect = sentinel.getBoundingClientRect();
  const bounds = scrollParent
    ? scrollParent.getBoundingClientRect()
    : { top: 0, bottom: window.innerHeight };

  if (rect.bottom < bounds.top) {
    return "above";
  }
  if (rect.top > bounds.bottom + AUTO_SCROLL_FOLLOW_THRESHOLD_PX) {
    return "below";
  }
  return "in-view";
}

function isFocusOutsideChat(chatRoot: HTMLElement | null): boolean {
  const active = document.activeElement;
  if (!active || active === document.body || active === document.documentElement) {
    return false;
  }
  return chatRoot ? !chatRoot.contains(active) : false;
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
  const pricing = getModelPricing(configState.model);
  const streamMetrics = useStreamMetrics(pricing ?? undefined);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseDuration, setResponseDuration] = useState<number | null>(null);
  const chatRootRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollParentRef = useRef<HTMLElement | null>(null);
  const isFollowingRef = useRef(true);
  const abortRef = useRef<AbortController | null>(null);
  const nativeCodexThreadRef = useRef<string>(crypto.randomUUID());

  // Track whether the user is still following the bottom of the conversation in the
  // outer scroll container (pausing auto-scroll when scrolled up or into the config pane).
  useEffect(() => {
    const sentinel = messagesEndRef.current;
    if (!sentinel) return;
    const scrollParent = findScrollParent(sentinel);
    scrollParentRef.current = scrollParent;
    let lastScrollTop = getScrollTop(scrollParent);

    const handleScroll = () => {
      const currentScrollTop = getScrollTop(scrollParent);
      const delta = currentScrollTop - lastScrollTop;
      lastScrollTop = currentScrollTop;

      const currentSentinel = messagesEndRef.current;
      if (!currentSentinel) return;
      const position = getSentinelPosition(currentSentinel, scrollParent);
      if (position === "in-view") {
        isFollowingRef.current = true;
      } else if (position === "above" || delta <= 0) {
        isFollowingRef.current = false;
      }
    };

    const target: EventTarget = scrollParent ?? window;
    target.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll to bottom on new messages only while the user is following the conversation.
  useEffect(() => {
    if (messages.length === 0) return;
    const sentinel = messagesEndRef.current;
    if (!sentinel) return;
    const scrollParent = scrollParentRef.current ?? findScrollParent(sentinel);
    if (isFocusOutsideChat(chatRootRef.current)) {
      if (getSentinelPosition(sentinel, scrollParent) !== "in-view") {
        isFollowingRef.current = false;
      }
      return;
    }
    if (!isFollowingRef.current) return;
    sentinel.scrollIntoView({ behavior: "smooth", block: "nearest" });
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

  // Build the request body from configState + messages
  function buildRequestBody(chatMessages: Message[]): Record<string, unknown> {
    const body: Record<string, unknown> = {
      model: configState.model,
      messages: buildApiMessages(chatMessages),
      stream: true,
    };

    const p = configState.params;
    if (p.temperature !== 1.0) body.temperature = p.temperature;
    if (p.max_tokens !== 1024) body.max_tokens = p.max_tokens;
    if (p.top_p !== 1.0) body.top_p = p.top_p;
    if (p.presence_penalty !== 0) body.presence_penalty = p.presence_penalty;
    if (p.frequency_penalty !== 0) body.frequency_penalty = p.frequency_penalty;
    if (p.seed !== null) body.seed = p.seed;
    if (p.stop.trim()) body.stop = p.stop;
    if (p.jsonMode) body.response_format = { type: "json_object" };

    // #6241: fold the canonical effort / thinking params onto the body — gated to models that
    // support thinking (via the resolved reasoning spec) and to valid effort tiers.
    Object.assign(
      body,
      buildReasoningRequestFields(
        { effort: p.effort, thinking: p.thinking },
        configState.reasoning ?? { show: false, effortOptions: [] }
      )
    );

    return body;
  }

  const doSend = async (chatMessages: Message[], appendIndex?: number) => {
    if (!configState.model) {
      setError(t("setModelInConfigFirst"));
      return;
    }

    setLoading(true);
    setError(null);
    setResponseStatus(null);

    const controller = new AbortController();
    abortRef.current = controller;
    const startTime = Date.now();

    streamMetrics.start();

    // If regenerating, replace the last assistant message; otherwise append
    const targetIndex = appendIndex ?? chatMessages.length;
    setMessages((prev) => {
      const next = [...prev];
      if (appendIndex !== undefined && next[appendIndex]?.role === "assistant") {
        next[appendIndex] = { role: "assistant", content: "" };
      } else {
        next.push({ role: "assistant", content: "" });
      }
      return next;
    });

    try {
      const fetchHeaders: Record<string, string> = { "Content-Type": "application/json" };
      const chatEndpoint = isChatCompletionsEndpoint(configState.endpoint);
      const nativeCodex = isNativeCodexPlaygroundModel(configState.model);
      const imageEndpoint = configState.endpoint === "images" && !nativeCodex;
      const nativeCodexTurnId = nativeCodex ? crypto.randomUUID() : "";
      if (nativeCodex) fetchHeaders.Originator = "codex_omniroute_playground";
      if (imageEndpoint) fetchHeaders[PLAYGROUND_IMAGE_STREAM_HEADER] = "1";
      const requestBody = nativeCodex
        ? buildNativeCodexPlaygroundRequest({
            model: configState.model,
            messages: buildApiMessages(chatMessages),
            threadId: nativeCodexThreadRef.current,
            turnId: nativeCodexTurnId,
            maxOutputTokens: configState.params.max_tokens,
          })
        : chatEndpoint
          ? buildRequestBody(chatMessages)
          : buildNonChatRequestBody(
              configState.endpoint,
              lastUserContent(chatMessages),
              configState.model
            );

      let res = await fetch(
        nativeCodex ? "/api/v1/responses" : resolveChatTabRequestPath(configState.endpoint),
        {
          method: "POST",
          headers: fetchHeaders,
          body: JSON.stringify(requestBody),
          signal: controller.signal,
        }
      );
      if (imageEndpoint) {
        res = await restorePlaygroundImageResponse(res, controller.signal);
      }

      setResponseStatus(res.status);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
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

      streamMetrics.finish(usageData);
      // metrics state will update asynchronously; snapshot from refs via computeMetrics directly
      const metricsSnapshot = streamMetrics.metrics;

      // Attach metrics to the assistant message
      setMessages((prev) => {
        const next = [...prev];
        const idx = appendIndex !== undefined ? appendIndex : next.length - 1;
        next[idx] = { ...next[idx], metrics: metricsSnapshot };
        return next;
      });

      onMetricsUpdate?.(metricsSnapshot);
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
    isFollowingRef.current = true;
    const userMessage: Message = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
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

    isFollowingRef.current = true;
    // Messages up to (not including) the last assistant message
    const contextMessages = messages.slice(0, lastAssistantIdx);
    await doSend(contextMessages, lastAssistantIdx);
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleClear = () => {
    nativeCodexThreadRef.current = crypto.randomUUID();
    isFollowingRef.current = true;
    setMessages([]);
    setError(null);
    setResponseStatus(null);
    setResponseDuration(null);
    streamMetrics.reset();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const hasAssistantMessage = messages.some((m) => m.role === "assistant");

  return (
    <div ref={chatRootRef} className="flex flex-1 flex-col">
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
      <div className="flex-1 p-4 flex flex-col gap-4">
        {messages.length === 0 && !loading && (
          <div className="flex flex-1 items-center justify-center text-text-muted text-sm">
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
              {msg.role === "assistant" && msg.metrics && (
                <div className="mt-1 px-1">
                  <TokenCostCounter
                    tokensIn={msg.metrics.tokensIn}
                    tokensOut={msg.metrics.tokensOut}
                    costUsd={msg.metrics.costUsd}
                  />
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
