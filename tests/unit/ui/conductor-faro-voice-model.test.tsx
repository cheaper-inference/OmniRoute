// @vitest-environment jsdom
/**
 * #23852: OpenAI retires every /v1/audio/speech model on 2027-01-06, so the Conductor chat has no
 * default TTS model. It asks for one, never calls the speech route without it, and shows why a
 * saved model failed.
 */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

import FaroChat from "@/app/(dashboard)/dashboard/conductor/FaroChat";

const TTS_KEY = "conductor.ttsModel";
const STT_KEY = "conductor.sttModel";

class FakeRecorder {
  state = "inactive";
  mimeType = "audio/webm";
  ondataavailable: ((e: { data: Blob }) => void) | null = null;
  onstop: (() => void) | null = null;
  start() {
    this.state = "recording";
  }
  stop() {
    this.state = "inactive";
    this.ondataavailable?.({ data: new Blob(["x"]) });
    this.onstop?.();
  }
}

let speechResponse: () => Response;
const fetchMock = vi.fn(async (url: string) => {
  if (url === "/api/v1/audio/transcriptions") return Response.json({ text: "status" });
  if (url === "/api/conductor/ask") return Response.json({ text: "all green" });
  return speechResponse();
});
const speechCalls = () => fetchMock.mock.calls.filter(([url]) => url === "/api/v1/audio/speech");

beforeEach(() => {
  localStorage.clear();
  fetchMock.mockClear();
  speechResponse = () => Response.json({ error: { message: "model retired" } }, { status: 404 });
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("MediaRecorder", FakeRecorder);
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: { getUserMedia: async () => ({ getTracks: () => [] }) },
  });
  Element.prototype.scrollTo = vi.fn() as never;
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function renderChat() {
  render(<FaroChat />);
  await act(async () => {});
}

async function talk() {
  const mic = screen.getByText("voiceIdle").closest("button")!;
  await act(async () => {
    fireEvent.mouseDown(mic);
  });
  await act(async () => {
    fireEvent.mouseUp(mic);
  });
  await screen.findByText("all green");
}

describe("Conductor chat voice model", () => {
  it("starts without a TTS model and asks for one only when answers are spoken", async () => {
    await renderChat();
    expect(screen.getByLabelText("TTS")).toHaveValue("");
    expect(screen.queryByText("ttsModelRequired")).toBeNull();
    fireEvent.click(screen.getByLabelText("speakAnswers"));
    expect(screen.getByText("ttsModelRequired")).toBeVisible();
    fireEvent.change(screen.getByLabelText("TTS"), { target: { value: "acme/voice" } });
    expect(screen.queryByText("ttsModelRequired")).toBeNull();
    expect(localStorage.getItem(TTS_KEY)).toBe("acme/voice");
  });

  it("answers in text and does not call the speech route without a TTS model", async () => {
    await renderChat();
    fireEvent.click(screen.getByLabelText("speakAnswers"));
    await talk();
    expect(speechCalls()).toHaveLength(0);
    expect(screen.getByText("ttsModelRequired")).toBeVisible();
  });

  it("keeps a saved TTS model and explains the failure once the provider rejects it", async () => {
    localStorage.setItem(TTS_KEY, "openai/tts-1");
    await renderChat();
    expect(screen.getByLabelText("TTS")).toHaveValue("openai/tts-1");
    fireEvent.click(screen.getByLabelText("speakAnswers"));
    await talk();
    await waitFor(() => expect(speechCalls()).toHaveLength(1));
    const init = (speechCalls()[0] as unknown as [string, RequestInit])[1];
    expect(JSON.parse(String(init.body)).model).toBe("openai/tts-1");
    expect(await screen.findByText("ttsFailed: model retired")).toBeVisible();
  });

  it("shows the plain failure text when the provider gives no reason", async () => {
    localStorage.setItem(TTS_KEY, "openai/tts-1");
    speechResponse = () => new Response("nope", { status: 502 });
    await renderChat();
    fireEvent.click(screen.getByLabelText("speakAnswers"));
    await talk();
    expect(await screen.findByText("ttsFailed")).toBeVisible();
  });

  it("transcribes with OpenAI's current model unless the person saved another one", async () => {
    await renderChat();
    expect(screen.getByLabelText("STT")).toHaveValue("openai/gpt-transcribe");
    await talk();
    const call = fetchMock.mock.calls.find(([url]) => url === "/api/v1/audio/transcriptions");
    const init = (call as unknown as [string, RequestInit])[1];
    expect((init.body as FormData).get("model")).toBe("openai/gpt-transcribe");

    cleanup();
    localStorage.setItem(STT_KEY, "openai/whisper-1");
    await renderChat();
    expect(screen.getByLabelText("STT")).toHaveValue("openai/whisper-1");
  });

  it("saves the STT model without saving a TTS model", async () => {
    await renderChat();
    fireEvent.change(screen.getByLabelText("STT"), { target: { value: "acme/listen" } });
    expect(localStorage.getItem(STT_KEY)).toBe("acme/listen");
    expect(localStorage.getItem(TTS_KEY)).toBeNull();
  });
});
