import { setImmediate } from "node:timers/promises";
import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useTranslateSession } from "@/app/(dashboard)/dashboard/translator/hooks/useTranslateSession";

afterEach(() => vi.unstubAllGlobals());

it.each([
  { target: "openai", pipelinePath: "direct", translationSteps: 1 },
  { target: "gemini", pipelinePath: "hub-and-spoke", translationSteps: 2 },
] as const)(
  "sends the selected Claude source format when targeting $target",
  async ({ target, pipelinePath, translationSteps }) => {
    const openaiBody = { messages: [{ role: "user", content: "Hello" }] };
    const geminiBody = { contents: [{ role: "user", parts: [{ text: "Hello" }] }] };
    const fetchMock = vi.fn<typeof fetch>();
    fetchMock.mockResolvedValueOnce(Response.json({ success: true, format: "openai" }));
    fetchMock.mockResolvedValueOnce(Response.json({ success: true, result: openaiBody }));
    if (translationSteps === 2) {
      fetchMock.mockResolvedValueOnce(Response.json({ success: true, result: geminiBody }));
    }
    fetchMock.mockResolvedValueOnce(new Response(null));
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(useTranslateSession);
    await act(async () => {
      await result.current.run({
        source: "claude",
        target,
        provider: target,
        inputText: JSON.stringify({ ...openaiBody, max_tokens: 100 }),
        mode: "send",
      });
    });

    expect(result.current.result).toMatchObject({ status: "ok", pipelinePath });
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/translator/send",
      expect.objectContaining({ method: "POST" })
    );
    const requestBody = fetchMock.mock.lastCall?.[1]?.body;
    expect(JSON.parse(String(requestBody))).toEqual({
      provider: target,
      sourceFormat: "claude",
      body: target === "gemini" ? geminiBody : openaiBody,
    });
  }
);

it("keeps the response preview when stream cleanup rejects", async () => {
  const preview = "x".repeat(500);
  const stream = new ReadableStream<Uint8Array>(
    {
      start(controller) {
        controller.enqueue(new TextEncoder().encode(preview));
      },
      pull(controller) {
        controller.error(new Error("Connection closed during drain"));
      },
    },
    { highWaterMark: 0 }
  );
  const response = new Response(stream);
  const fetchMock = vi.fn<typeof fetch>();
  fetchMock.mockResolvedValueOnce(Response.json({ success: true, format: "openai" }));
  fetchMock.mockResolvedValueOnce(response);
  vi.stubGlobal("fetch", fetchMock);

  const { result } = renderHook(useTranslateSession);
  const onUnhandled = vi.fn<(reason: unknown) => void>();
  process.on("unhandledRejection", onUnhandled);
  try {
    await act(async () => {
      await result.current.run({
        source: "openai",
        target: "openai",
        provider: "openai",
        inputText: "Hello",
        mode: "send",
      });
    });
    await setImmediate();
    expect(onUnhandled).not.toHaveBeenCalled();
  } finally {
    process.off("unhandledRejection", onUnhandled);
  }
  expect(result.current.result).toMatchObject({ status: "ok", responsePreview: preview });
  expect(stream.locked).toBe(false);
});

it("KEA-10222: keeps the request the run translated after a failed send", async () => {
  // Free text is wrapped as a user message, detection fails, and the send fails: the result still
  // carries the request as translated (parsed body, selected source) for "see translated JSON".
  const geminiBody = { contents: [{ role: "user", parts: [{ text: "hello" }] }] };
  const fetchMock = vi.fn<typeof fetch>();
  fetchMock.mockResolvedValueOnce(Response.json({ success: false }));
  fetchMock.mockResolvedValueOnce(Response.json({ success: true, result: geminiBody }));
  fetchMock.mockResolvedValueOnce(
    Response.json({ error: "No active connection found for provider: gemini" }, { status: 400 })
  );
  vi.stubGlobal("fetch", fetchMock);

  const { result } = renderHook(useTranslateSession);
  await act(async () => {
    await result.current.run({
      source: "openai",
      target: "gemini",
      provider: "gemini",
      inputText: "hello",
      mode: "send",
    });
  });

  expect(result.current.result).toMatchObject({
    status: "error",
    detected: null,
    translatedJson: JSON.stringify(geminiBody, null, 2),
    request: {
      source: "openai",
      json: JSON.stringify({ messages: [{ role: "user", content: "hello" }] }, null, 2),
    },
  });
});
