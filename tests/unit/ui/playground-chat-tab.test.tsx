// @vitest-environment jsdom
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// ── Mocks ─────────────────────────────────────────────────────────────────────

// next-intl: no local mock — falls through to the real-EN-text default mock in
// tests/_setup/vitestUiPolyfills.ts. Every check below (button text "Send"/
// "Regenerate", "Start a conversation" empty state) already expects real production
// copy, which the previous `(key) => key` mock never rendered.

vi.mock("@/lib/playground/types", () => ({
  getModelPricing: () => null,
}));

vi.mock("@/lib/playground/streamMetrics", () => ({
  computeMetrics: (_args: unknown) => ({
    ttftMs: 100,
    totalMs: 500,
    tokensIn: 10,
    tokensOut: 20,
    tps: 40,
    costUsd: 0.001,
  }),
}));

vi.mock("remark-gfm", () => ({ default: () => {} }));
vi.mock("react-markdown", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="markdown-content">{children}</div>
  ),
}));

// ── Setup ──────────────────────────────────────────────────────────────────────

// jsdom does not implement scrollIntoView — mock it globally
if (typeof Element.prototype.scrollIntoView === "undefined") {
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    value: () => {},
    writable: true,
    configurable: true,
  });
}

// ── Helpers ────────────────────────────────────────────────────────────────────

/**
 * Set value on a controlled React textarea/input and fire React synthetic events.
 * React 19 requires using the native prototype setter + dispatching events.
 */
function setInputValue(el: HTMLTextAreaElement | HTMLInputElement, value: string): void {
  const nativeSetter =
    el instanceof HTMLTextAreaElement
      ? Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set
      : Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
  nativeSetter?.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

const { DEFAULT_PARAMS } =
  await import("../../../src/app/(dashboard)/dashboard/playground/components/ParamSliders");
const { default: ChatTab } =
  await import("../../../src/app/(dashboard)/dashboard/playground/components/tabs/ChatTab");

function makeConfig(
  systemPrompt = "You are a helpful assistant.",
  endpoint: "chat.completions" | "images" | "responses" = "chat.completions"
) {
  return {
    endpoint,
    baseUrl: "http://localhost:20128",
    model: "openai/gpt-4o",
    systemPrompt,
    params: { ...DEFAULT_PARAMS },
  };
}

function buildImageResultResponse(status: number, body: string): Response {
  const payload = JSON.stringify({
    status,
    body,
    headers: { "content-type": "application/json" },
  });
  return new Response(
    new ReadableStream({
      start(controller) {
        controller.enqueue(
          new TextEncoder().encode(
            `: keepalive\n\nevent: playground.image.result\ndata: ${payload}\n\n`
          )
        );
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
}

function buildSseResponse(content: string) {
  const encoder = new TextEncoder();
  const chunks = [
    `data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`,
    "data: [DONE]\n\n",
  ];
  let idx = 0;
  const stream = new ReadableStream({
    pull(controller) {
      if (idx < chunks.length) {
        controller.enqueue(encoder.encode(chunks[idx++]));
      } else {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
}

/** A 200 event-stream made of the given raw SSE frames, one network chunk each. */
function buildRawSseResponse(frames: string[]) {
  const encoder = new TextEncoder();
  let idx = 0;
  const stream = new ReadableStream({
    pull(controller) {
      if (idx < frames.length) {
        controller.enqueue(encoder.encode(frames[idx++]));
      } else {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
}

const KEEPALIVE_FRAME =
  'data: {"id":"chatcmpl-keepalive","object":"chat.completion.chunk","created":0,"model":"keepalive","choices":[]}\n\n';

async function sendMessage(el: HTMLDivElement, text: string): Promise<void> {
  const textarea = el.querySelector("textarea") as HTMLTextAreaElement;
  act(() => {
    setInputValue(textarea, text);
  });
  const sendBtn = Array.from(el.querySelectorAll("button")).find((b) =>
    b.textContent?.includes("Send")
  ) as HTMLButtonElement | undefined;
  await act(async () => {
    sendBtn?.click();
  });
}

const containers: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

function renderChatTab(
  config = makeConfig(),
  onMetricsUpdate?: (m: unknown) => void
): HTMLDivElement {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => {
    root.render(<ChatTab configState={config} onMetricsUpdate={onMetricsUpdate} />);
  });
  containers.push({ root, el });
  return el;
}

async function waitFor(fn: () => boolean, timeout = 3000): Promise<void> {
  const start = Date.now();
  while (!fn()) {
    if (Date.now() - start > timeout) throw new Error("waitFor timed out");
    await new Promise((r) => setTimeout(r, 20));
  }
}

// ── Tests ──────────────────────────────────────────────────────────────────────

describe("ChatTab", () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    for (const { root, el } of containers.splice(0)) {
      act(() => root.unmount());
      el.remove();
    }
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("renders the chat input and send button", () => {
    const el = renderChatTab();
    const textarea = el.querySelector("textarea");
    const sendBtn = el.querySelector("button");
    expect(textarea).toBeTruthy();
    expect(sendBtn).toBeTruthy();
  });

  it("shows empty state message when no messages", () => {
    const el = renderChatTab();
    expect(el.textContent).toContain("Start a conversation");
  });

  it("warns when no model is configured", () => {
    const config = makeConfig();
    config.model = "";
    const el = renderChatTab(config);
    expect(el.textContent).toContain("model");
  });

  it("sends message and renders assistant response with markdown", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(buildSseResponse("Hello from assistant!"));

    const el = renderChatTab();
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;

    act(() => {
      setInputValue(textarea, "Hello!");
    });

    // Find and click send button
    const sendBtn = Array.from(el.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Send")
    ) as HTMLButtonElement | undefined;

    await act(async () => {
      sendBtn?.click();
    });

    await waitFor(() => el.querySelector("[data-testid='markdown-content']") !== null);

    const markdown = el.querySelector("[data-testid='markdown-content']");
    expect(markdown).toBeTruthy();

    fetchSpy.mockRestore();
  });

  it("opts image requests into the bounded stream and restores the JSON body", async () => {
    let capturedHeaders: Record<string, string> | undefined;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (_url, init) => {
      capturedHeaders = init?.headers as Record<string, string>;
      return buildImageResultResponse(
        200,
        JSON.stringify({ data: [{ url: "https://cdn.example.com/chat-image.png" }] })
      );
    });
    const config = makeConfig("You are a helpful assistant.", "images");
    config.model = "openai/gpt-image-2";
    const el = renderChatTab(config);
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;
    act(() => setInputValue(textarea, "Draw a lighthouse"));
    const sendBtn = Array.from(el.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("Send")
    );

    await act(async () => sendBtn?.click());
    // #16006 renders image results inline as <img>, not as JSON text.
    await waitFor(() => el.querySelector("img") !== null);

    expect((el.querySelector("img") as HTMLImageElement).getAttribute("src")).toBe(
      "https://cdn.example.com/chat-image.png"
    );
    expect(capturedHeaders?.["X-OmniRoute-Playground-Stream"]).toBe("1");
    expect(el.textContent).not.toContain("playground.image.result");
    fetchSpy.mockRestore();
  });

  it("uses the restored image status for existing error handling", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        buildImageResultResponse(
          422,
          JSON.stringify({ error: { message: "Image prompt was rejected" } })
        )
      );
    const config = makeConfig("You are a helpful assistant.", "images");
    config.model = "openai/gpt-image-2";
    const el = renderChatTab(config);
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;
    act(() => setInputValue(textarea, "Rejected prompt"));
    const sendBtn = Array.from(el.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("Send")
    );

    await act(async () => sendBtn?.click());
    await waitFor(() => el.textContent?.includes("Image prompt was rejected") === true);

    expect(el.textContent).toContain("Image prompt was rejected");
    fetchSpy.mockRestore();
  });

  it.each(["stale", "tier", "abort"])(
    "keeps the draft editable after a Power preflight (%s)",
    async (reason) => {
      const model = "cx/gpt-6.3-astra";
      const preview = {
        model,
        revision: "one",
        live: true,
        efforts: ["max"],
        speeds: ["priority"],
      };
      const config = {
        ...makeConfig(),
        model,
        power: preview,
        params: { ...DEFAULT_PARAMS, codexSpeed: "priority" },
      };
      const spy = vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
        if (reason === "abort") throw new DOMException("Aborted", "AbortError");
        return Response.json({
          ...preview,
          revision: reason === "stale" ? "two" : "one",
          speeds: [],
        });
      });
      const el = renderChatTab(config);
      await sendMessage(el, "  Original draft  ");
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy.mock.calls[0][0]).toContain("codex-power");
      expect(el.querySelector("textarea")?.value).toBe("  Original draft  ");
      expect(el.textContent).toContain("Start a conversation");
      expect(el.querySelectorAll("[data-chat-entry], .ci-eyebrow")).toHaveLength(0);
    }
  );

  it("rolls back a pinned turn if the server rejects the revision after a wait", async () => {
    const model = "cx/gpt-6.3-astra";
    const power = { model, revision: "one", live: true, efforts: ["max"], speeds: [] };
    const config = {
      ...makeConfig(),
      model,
      power,
      chatConnectionId: "connection-a",
      params: { ...DEFAULT_PARAMS, effort: "max" },
    };
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json(power))
      .mockResolvedValueOnce(
        new Response(null, { status: 409, headers: { "X-OmniRoute-Power-Rejected": "1" } })
      );
    const el = renderChatTab(config);
    await sendMessage(el, "  Original draft  ");
    expect(spy).toHaveBeenCalledTimes(2);
    for (const [, init] of spy.mock.calls) {
      expect(new Headers(init?.headers).get("X-OmniRoute-Connection")).toBe("connection-a");
    }
    expect(new Headers(spy.mock.calls[1][1]?.headers).get("X-OmniRoute-Power-Revision")).toBe(
      "one"
    );
    expect(el.querySelector("textarea")?.value).toBe("  Original draft  ");
    expect(el.textContent).toContain("Start a conversation");
    expect(el.querySelectorAll("[data-chat-entry], .ci-eyebrow")).toHaveLength(0);
  });

  it("shows provider usage on a failed nested response once and keeps the reported model", async () => {
    const terminal =
      'data: {"type":"response.failed","response":{"id":"r1","model":"gpt-6.2-sol","error":{"message":"Interrupted"},"service_tier":"default","usage":{"cost_usd":0.04,"input_tokens":10000,"input_tokens_details":{"cached_tokens":8000},"output_tokens":500}}}\n\n';
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(buildRawSseResponse([terminal, terminal]));
    const el = renderChatTab({ ...makeConfig(), model: "cx/gpt-6.3-astra", endpoint: "responses" });
    await sendMessage(el, "Failed request");
    expect(el.textContent).toContain("Interrupted");
    expect(el.textContent).toContain("gpt-6.2-sol");
    expect(el.textContent?.split("Estimated credits 0.245")).toHaveLength(2);
    expect(el.textContent).toContain("$0.04");
    expect(el.textContent).not.toContain("$0.0392");
  });

  it.each(["stale preview", "marked rejection"])(
    "preserves the previous answer on regeneration after %s",
    async (reason) => {
      const model = "cx/gpt-6.3-astra";
      const preview = { model, revision: "one", efforts: ["max"], speeds: [] };
      const config = {
        ...makeConfig(),
        model,
        power: preview,
        params: { ...DEFAULT_PARAMS, effort: "max" },
      };
      const spy = vi
        .spyOn(globalThis, "fetch")
        .mockResolvedValueOnce(Response.json(preview))
        .mockResolvedValueOnce(buildSseResponse("Prior answer"))
        .mockResolvedValueOnce(
          Response.json(reason === "stale preview" ? { ...preview, revision: "two" } : preview)
        )
        .mockResolvedValueOnce(
          new Response(null, { status: 409, headers: { "X-OmniRoute-Power-Rejected": "1" } })
        );
      const el = renderChatTab(config);
      await sendMessage(el, "Check status");
      await waitFor(() => !!el.textContent?.includes("Prior answer"));
      const regenerate = Array.from(el.querySelectorAll("button")).find(
        (b) =>
          b.getAttribute("aria-label")?.includes("Regenerate") ||
          b.textContent?.includes("Regenerate") ||
          b.title.includes("Regenerate")
      );
      expect(regenerate).toBeTruthy();
      await act(async () => regenerate?.click());
      expect(spy).toHaveBeenCalledTimes(reason === "stale preview" ? 3 : 4);
      expect(el.textContent).toContain("Prior answer");
      spy.mockRestore();
    }
  );

  it("publishes one Sol receipt when the requested model was Astra", async () => {
    const receive = vi.fn();
    const model = "cx/gpt-6.3-astra";
    const power = { model, revision: "one", live: true, efforts: ["max"], speeds: ["default"] };
    const config = {
      ...makeConfig(),
      model,
      power,
      chatConnectionId: "choice",
      params: { ...DEFAULT_PARAMS, effort: "max" },
    };
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json(power))
      .mockResolvedValueOnce(
        buildRawSseResponse([
          'data: {"choices":[{"delta":{"content":"Applied"},"finish_reason":"stop"}],"model":"gpt-6.2-sol","service_tier":"default","usage":{"prompt_tokens":10000,"prompt_tokens_details":{"cached_tokens":8000},"completion_tokens":500}}\n\n',
          "data: [DONE]\n\n",
        ])
      );
    const el = renderChatTab(config, receive);
    await sendMessage(el, "Check status");
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(new Headers(fetch.mock.calls[1][1]?.headers).get("X-OmniRoute-Power-Revision")).toBe(
      "one"
    );
    expect(receive).toHaveBeenCalledOnce();
    expect(receive).toHaveBeenCalledWith(
      expect.objectContaining({
        costUsd: null,
        codexUsage: expect.objectContaining({
          reportedModel: "gpt-6.2-sol",
          credits: 0.245,
          mismatch: true,
          apiEquivalent: null,
        }),
      })
    );
    const answers = el.querySelectorAll("[data-testid='markdown-content']");
    expect(answers).toHaveLength(1);
    expect(answers[0].textContent).toBe("Applied");
  });

  it("keeps the actual reported tier and estimate with the Codex Responses answer", async () => {
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        buildRawSseResponse([
          'data: {"type":"response.output_text.delta","delta":"First turn"}\n\n',
          'data: {"type":"response.completed","response":{"model":"gpt-6.3-astra","service_tier":"default","usage":{"input_tokens":10000,"input_tokens_details":{"cached_tokens":8000},"output_tokens":500}}}\n\n',
        ])
      );
    const el = renderChatTab({ ...makeConfig(), model: "cx/gpt-6.3-astra", endpoint: "responses" });
    await sendMessage(el, "Respond");
    await waitFor(() => !!el.textContent?.includes("First turn"));
    expect(el.textContent).toContain("Estimated credits 0.98");
    expect(el.textContent).toContain("Provider reported default");
    expect(el.textContent).toContain("$0.0392");
    expect(spy.mock.calls[0][0]).toBe("/api/v1/responses");
    const sent = JSON.parse(String(spy.mock.calls[0][1]?.body));
    expect(sent.model).toBe("cx/gpt-6.3-astra");
    expect(sent.reasoning).toBeUndefined();
    expect(sent.service_tier).toBeUndefined();
    spy.mockRestore();
  });

  it("uses native Responses protocol for ChatGPT Web Codex models", async () => {
    let capturedUrl = "";
    let capturedInit: RequestInit | undefined;
    const encoder = new TextEncoder();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
      capturedUrl = String(url);
      capturedInit = init;
      return new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "response.output_text.delta", delta: "Native response" })}\n\n`
              )
            );
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "response.completed", response: { usage: { input_tokens: 2, output_tokens: 3 } } })}\n\n`
              )
            );
            controller.close();
          },
        }),
        { status: 200, headers: { "content-type": "text/event-stream" } }
      );
    });
    const config = makeConfig();
    config.model = "cgpt-codex/luna";
    const el = renderChatTab(config);
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;
    act(() => setInputValue(textarea, "Test native Codex"));
    const sendBtn = Array.from(el.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("Send")
    );

    await act(async () => sendBtn?.click());
    await waitFor(() => el.textContent?.includes("Native response") === true);

    expect(capturedUrl).toBe("/api/v1/responses");
    expect((capturedInit?.headers as Record<string, string>).Originator).toBe(
      "codex_omniroute_playground"
    );
    const body = JSON.parse(String(capturedInit?.body)) as Record<string, any>;
    expect(body.model).toBe("cgpt-codex/luna");
    expect(body.input.at(-1).internal_chat_message_metadata_passthrough.turn_id).toBeTruthy();
    const turn = JSON.parse(body.client_metadata["x-codex-turn-metadata"]);
    expect(turn.thread_id).toBeTruthy();
    expect(turn.turn_id).toBe(body.input.at(-1).internal_chat_message_metadata_passthrough.turn_id);
    fetchSpy.mockRestore();
  });

  it("keeps native Codex Responses traffic out of the image stream protocol", async () => {
    let capturedHeaders: Record<string, string> | undefined;
    const encoder = new TextEncoder();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (_url, init) => {
      capturedHeaders = init?.headers as Record<string, string>;
      return new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "response.output_text.delta", delta: "Native image model response" })}\n\n`
              )
            );
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          },
        }),
        { status: 200, headers: { "content-type": "text/event-stream" } }
      );
    });
    const config = makeConfig("You are a helpful assistant.", "images");
    config.model = "cgpt-codex/luna";
    const el = renderChatTab(config);
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;
    act(() => setInputValue(textarea, "Use the native route"));
    const sendBtn = Array.from(el.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("Send")
    );

    await act(async () => sendBtn?.click());
    await waitFor(() => el.textContent?.includes("Native image model response") === true);

    expect(capturedHeaders?.["X-OmniRoute-Playground-Stream"]).toBeUndefined();
    fetchSpy.mockRestore();
  });

  it("sends system prompt from config pane in the request", async () => {
    const config = makeConfig("Be concise and helpful.");
    let capturedBody: string | null = null;

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (_, init) => {
      capturedBody = (init as RequestInit)?.body as string;
      return buildSseResponse("Response");
    });

    const el = renderChatTab(config);
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;

    act(() => {
      setInputValue(textarea, "Test message");
    });

    const sendBtn = Array.from(el.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Send")
    ) as HTMLButtonElement | undefined;

    await act(async () => {
      sendBtn?.click();
    });

    await waitFor(() => capturedBody !== null);

    expect(capturedBody).toContain("Be concise and helpful.");
    expect(capturedBody).toContain("system");

    fetchSpy.mockRestore();
  });

  it("calls onMetricsUpdate after stream completes", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(buildSseResponse("Some response text"));
    const onMetricsUpdate = vi.fn();

    const el = renderChatTab(makeConfig(), onMetricsUpdate);
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;

    act(() => {
      setInputValue(textarea, "Hello");
    });

    const sendBtn = Array.from(el.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Send")
    ) as HTMLButtonElement | undefined;

    await act(async () => {
      sendBtn?.click();
    });

    await waitFor(() => onMetricsUpdate.mock.calls.length > 0, 3000);
    expect(onMetricsUpdate).toHaveBeenCalled();

    fetchSpy.mockRestore();
  });

  it("shows regenerate button after first response", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(buildSseResponse("Assistant response"));

    const el = renderChatTab();
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;

    act(() => {
      setInputValue(textarea, "Generate something");
    });

    const sendBtn = Array.from(el.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Send")
    ) as HTMLButtonElement | undefined;

    await act(async () => {
      sendBtn?.click();
    });

    await waitFor(() => el.querySelector("[data-testid='markdown-content']") !== null);

    const regenBtn = Array.from(el.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Regenerate")
    );
    expect(regenBtn).toBeTruthy();

    fetchSpy.mockRestore();
  });

  it("regenerate dispatches a new fetch request", async () => {
    let fetchCount = 0;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
      fetchCount++;
      return buildSseResponse("Response");
    });

    const el = renderChatTab();
    const textarea = el.querySelector("textarea") as HTMLTextAreaElement;

    act(() => {
      setInputValue(textarea, "Hello");
    });

    const sendBtn = Array.from(el.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Send")
    ) as HTMLButtonElement | undefined;

    await act(async () => {
      sendBtn?.click();
    });

    await waitFor(() => el.querySelector("[data-testid='markdown-content']") !== null);

    const countBefore = fetchCount;

    const regenBtn = Array.from(el.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Regenerate")
    ) as HTMLButtonElement | undefined;

    await act(async () => {
      regenBtn?.click();
    });

    await waitFor(() => fetchCount > countBefore);
    expect(fetchCount).toBeGreaterThan(countBefore);

    fetchSpy.mockRestore();
  });
  // ── KEA-9392: a failure that arrives inside a 200 stream must be shown ───────────────────

  it("shows the error a 200 stream carries in-band instead of ending silently (KEA-9392)", async () => {
    // What /v1/chat/completions sends when the handler fails after the keepalive threshold:
    // HTTP 200, keepalive frames, then the sanitized error body as a `data:` frame.
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      buildRawSseResponse([
        KEEPALIVE_FRAME,
        KEEPALIVE_FRAME,
        `data: ${JSON.stringify({
          error: {
            message: "No active credentials for provider: demo",
            type: "server_error",
            code: "service_unavailable",
          },
        })}\n\n`,
      ])
    );

    const el = renderChatTab();
    await sendMessage(el, "hi");

    await waitFor(
      () => el.textContent?.includes("No active credentials for provider: demo") === true
    );
    await waitFor(() => !el.textContent?.includes("Generating"));
    // The user's message stays; no empty assistant bubble is left behind.
    expect(el.textContent).toContain("hi");
    expect(el.querySelector("[data-testid='markdown-content']")).toBeNull();
    expect(
      Array.from(el.querySelectorAll("button")).some((b) => b.textContent?.includes("Regenerate"))
    ).toBe(false);
  });

  it("reads an error frame that is split across network chunks (KEA-9392)", async () => {
    const frame = `data: ${JSON.stringify({ error: { message: "Provider demo is unavailable" } })}\n\n`;
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      buildRawSseResponse([KEEPALIVE_FRAME, frame.slice(0, 25), frame.slice(25)])
    );

    const el = renderChatTab();
    await sendMessage(el, "hi");

    await waitFor(() => el.textContent?.includes("Provider demo is unavailable") === true);
  });

  it("says so when the stream ends without any content or error (KEA-9392)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      buildRawSseResponse([KEEPALIVE_FRAME, "data: [DONE]\n\n"])
    );

    const el = renderChatTab();
    await sendMessage(el, "hi");

    await waitFor(() => el.textContent?.includes("The model returned an empty response") === true);
    expect(el.querySelector("[data-testid='markdown-content']")).toBeNull();
  });

  it("keeps the partial reply and shows the error when the stream fails midway (KEA-9392)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      buildRawSseResponse([
        `data: ${JSON.stringify({ choices: [{ delta: { content: "Partial answer" } }] })}\n\n`,
        `data: ${JSON.stringify({ error: { message: "upstream died" } })}\n\ndata: [DONE]\n\n`,
      ])
    );

    const el = renderChatTab();
    await sendMessage(el, "hi");

    await waitFor(() => el.textContent?.includes("upstream died") === true);
    expect(el.querySelector("[data-testid='markdown-content']")?.textContent).toBe(
      "Partial answer"
    );
  });

  it("falls back to a generic message when the in-band error has no text (KEA-9392)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      buildRawSseResponse([KEEPALIVE_FRAME, 'data: {"error":{}}\n\n'])
    );

    const el = renderChatTab();
    await sendMessage(el, "hi");

    await waitFor(
      () => el.textContent?.includes("The provider returned an error before replying") === true
    );
  });
});
