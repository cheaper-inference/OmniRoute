// @vitest-environment jsdom
//
// #24953 — Pressing Enter to confirm an IME composition (CJK input) must not
// submit messages/prompts prematurely in Provider Playground (LlmChatCard),
// Playground ChatTab, or Playground BuildWizard.
import React, { useState } from "react";
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ConfigState } from "@/app/(dashboard)/dashboard/playground/components/StudioConfigPane";
import { DEFAULT_PARAMS } from "@/app/(dashboard)/dashboard/playground/components/ParamSliders";
import { useToolsBuilder } from "@/app/(dashboard)/dashboard/playground/hooks/useToolsBuilder";
import { useStructuredOutput } from "@/app/(dashboard)/dashboard/playground/hooks/useStructuredOutput";

vi.mock("@/app/(dashboard)/dashboard/providers/hooks/useApiKey", () => ({
  useApiKey: () => ({ keys: [], apiKey: "", setApiKey: () => {}, loading: false }),
}));

vi.mock("@/app/(dashboard)/dashboard/providers/hooks/useProviderModels", () => ({
  useProviderModels: () => ({
    models: [{ id: "m1" }],
    loading: false,
    error: null,
    retry: () => {},
  }),
}));

vi.mock("@/lib/playground/types", () => ({
  getModelPricing: () => null,
}));

vi.mock("@/lib/playground/streamMetrics", () => ({
  computeMetrics: () => ({
    ttftMs: 50,
    totalMs: 100,
    tokensIn: 5,
    tokensOut: 5,
    tps: 50,
    costUsd: 0,
  }),
}));

vi.mock("remark-gfm", () => ({ default: () => {} }));
vi.mock("react-markdown", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="markdown-content">{children}</div>
  ),
}));

if (typeof Element.prototype.scrollIntoView === "undefined") {
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    value: () => {},
    writable: true,
    configurable: true,
  });
}

const { LlmChatCard } =
  await import("@/app/(dashboard)/dashboard/media-providers/components/LlmChatCard");
const { default: ChatTab } =
  await import("@/app/(dashboard)/dashboard/playground/components/tabs/ChatTab");
const { default: BuildWizard } =
  await import("@/app/(dashboard)/dashboard/playground/components/tabs/build/BuildWizard");

function buildSseResponse(content: string): Response {
  const encoder = new TextEncoder();
  const payload =
    `data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n` + "data: [DONE]\n\n";
  return new Response(
    new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(payload));
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
}

function makeChatConfig(): ConfigState {
  return {
    endpoint: "chat.completions",
    baseUrl: "http://localhost:20128",
    model: "openai/gpt-4o",
    systemPrompt: "",
    params: { ...DEFAULT_PARAMS },
  };
}

function BuildWizardHarness({ onRun }: { onRun: () => void }) {
  const toolsBuilder = useToolsBuilder();
  const structuredOutput = useStructuredOutput();
  const [prompt, setPrompt] = useState("");
  return (
    <BuildWizard
      toolsBuilder={toolsBuilder}
      structuredOutput={structuredOutput}
      running={false}
      onRun={onRun}
      prompt={prompt}
      setPrompt={setPrompt}
      result={null}
    />
  );
}

function openBuildWizardStep3(container: HTMLElement): HTMLTextAreaElement {
  for (let i = 0; i < 2; i++) {
    const nextBtn = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Next")
    );
    expect(nextBtn).toBeTruthy();
    fireEvent.click(nextBtn as HTMLButtonElement);
  }
  const textarea = container.querySelector("textarea");
  expect(textarea).toBeTruthy();
  return textarea as HTMLTextAreaElement;
}

describe("IME composition Enter guard (#24953)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("LlmChatCard", () => {
    function setupLlmChatCard() {
      const fetchMock = vi.fn<typeof fetch>(async () => buildSseResponse("reply"));
      vi.stubGlobal("fetch", fetchMock);
      const rendered = render(<LlmChatCard providerId="prov" />);
      const textarea = rendered.container.querySelector("textarea") as HTMLTextAreaElement;
      expect(textarea).toBeTruthy();
      return { container: rendered.container, fetchMock, textarea };
    }

    it("does not submit or preventDefault on Enter with isComposing: true", () => {
      const { fetchMock, textarea } = setupLlmChatCard();
      fireEvent.change(textarea, { target: { value: "你好" } });

      const notPrevented = fireEvent.keyDown(textarea, { key: "Enter", isComposing: true });

      expect(notPrevented).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("你好");
    });

    it("does not submit or preventDefault on Enter with keyCode: 229", () => {
      const { fetchMock, textarea } = setupLlmChatCard();
      fireEvent.change(textarea, { target: { value: "こんにちは" } });

      const notPrevented = fireEvent.keyDown(textarea, { key: "Enter", keyCode: 229 });

      expect(notPrevented).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("こんにちは");
    });

    it("blocks Enter between compositionstart and compositionend, then submits after compositionend", async () => {
      const { container, fetchMock, textarea } = setupLlmChatCard();
      fireEvent.change(textarea, { target: { value: "中文輸入" } });

      fireEvent.compositionStart(textarea);
      const duringComposition = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(duringComposition).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("中文輸入");

      fireEvent.compositionEnd(textarea);
      const afterComposition = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(afterComposition).toBe(false);
      await waitFor(() => {
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(container.textContent).toContain("reply");
      });
      expect(textarea.value).toBe("");
    });

    it("submits on plain Enter and does not submit on Shift+Enter", async () => {
      const { container, fetchMock, textarea } = setupLlmChatCard();
      fireEvent.change(textarea, { target: { value: "hello" } });

      const shiftEnterNotPrevented = fireEvent.keyDown(textarea, { key: "Enter", shiftKey: true });
      expect(shiftEnterNotPrevented).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("hello");

      const plainEnterNotPrevented = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(plainEnterNotPrevented).toBe(false);
      await waitFor(() => {
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(container.textContent).toContain("reply");
      });
      expect(textarea.value).toBe("");
    });
  });

  describe("ChatTab", () => {
    function setupChatTab() {
      const fetchMock = vi.fn<typeof fetch>(async () => buildSseResponse("reply"));
      vi.stubGlobal("fetch", fetchMock);
      const rendered = render(<ChatTab configState={makeChatConfig()} />);
      const textarea = rendered.container.querySelector("textarea") as HTMLTextAreaElement;
      expect(textarea).toBeTruthy();
      return { container: rendered.container, fetchMock, textarea };
    }

    it("does not submit or preventDefault on Enter with isComposing: true", () => {
      const { fetchMock, textarea } = setupChatTab();
      fireEvent.change(textarea, { target: { value: "你好" } });

      const notPrevented = fireEvent.keyDown(textarea, { key: "Enter", isComposing: true });

      expect(notPrevented).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("你好");
    });

    it("does not submit or preventDefault on Enter with keyCode: 229", () => {
      const { fetchMock, textarea } = setupChatTab();
      fireEvent.change(textarea, { target: { value: "안녕하세요" } });

      const notPrevented = fireEvent.keyDown(textarea, { key: "Enter", keyCode: 229 });

      expect(notPrevented).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("안녕하세요");
    });

    it("blocks Enter between compositionstart and compositionend, then submits after compositionend", async () => {
      const { container, fetchMock, textarea } = setupChatTab();
      fireEvent.change(textarea, { target: { value: "測試訊息" } });

      fireEvent.compositionStart(textarea);
      const duringComposition = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(duringComposition).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("測試訊息");

      fireEvent.compositionEnd(textarea);
      const afterComposition = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(afterComposition).toBe(false);
      await waitFor(() => {
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(container.textContent).toContain("reply");
      });
      expect(textarea.value).toBe("");
    });

    it("submits on plain Enter and does not submit on Shift+Enter", async () => {
      const { container, fetchMock, textarea } = setupChatTab();
      fireEvent.change(textarea, { target: { value: "hello" } });

      const shiftEnterNotPrevented = fireEvent.keyDown(textarea, { key: "Enter", shiftKey: true });
      expect(shiftEnterNotPrevented).toBe(true);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(textarea.value).toBe("hello");

      const plainEnterNotPrevented = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(plainEnterNotPrevented).toBe(false);
      await waitFor(() => {
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(container.textContent).toContain("reply");
      });
      expect(textarea.value).toBe("");
    });
  });

  describe("BuildWizard", () => {
    function setupBuildWizard() {
      const onRun = vi.fn();
      const rendered = render(<BuildWizardHarness onRun={onRun} />);
      const textarea = openBuildWizardStep3(rendered.container);
      return { onRun, textarea };
    }

    it("does not run or preventDefault on Enter with isComposing: true", () => {
      const { onRun, textarea } = setupBuildWizard();
      fireEvent.change(textarea, { target: { value: "你好" } });

      const notPrevented = fireEvent.keyDown(textarea, { key: "Enter", isComposing: true });

      expect(notPrevented).toBe(true);
      expect(onRun).not.toHaveBeenCalled();
      expect(textarea.value).toBe("你好");
    });

    it("does not run or preventDefault on Enter with keyCode: 229", () => {
      const { onRun, textarea } = setupBuildWizard();
      fireEvent.change(textarea, { target: { value: "日本語" } });

      const notPrevented = fireEvent.keyDown(textarea, { key: "Enter", keyCode: 229 });

      expect(notPrevented).toBe(true);
      expect(onRun).not.toHaveBeenCalled();
      expect(textarea.value).toBe("日本語");
    });

    it("blocks Enter between compositionstart and compositionend, then runs after compositionend", () => {
      const { onRun, textarea } = setupBuildWizard();
      fireEvent.change(textarea, { target: { value: "執行工具" } });

      fireEvent.compositionStart(textarea);
      const duringComposition = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(duringComposition).toBe(true);
      expect(onRun).not.toHaveBeenCalled();
      expect(textarea.value).toBe("執行工具");

      fireEvent.compositionEnd(textarea);
      const afterComposition = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(afterComposition).toBe(false);
      expect(onRun).toHaveBeenCalledTimes(1);
    });

    it("runs on plain Enter and does not run on Shift+Enter", () => {
      const { onRun, textarea } = setupBuildWizard();
      fireEvent.change(textarea, { target: { value: "run prompt" } });

      const shiftEnterNotPrevented = fireEvent.keyDown(textarea, { key: "Enter", shiftKey: true });
      expect(shiftEnterNotPrevented).toBe(true);
      expect(onRun).not.toHaveBeenCalled();
      expect(textarea.value).toBe("run prompt");

      const plainEnterNotPrevented = fireEvent.keyDown(textarea, { key: "Enter" });
      expect(plainEnterNotPrevented).toBe(false);
      expect(onRun).toHaveBeenCalledTimes(1);
    });
  });
});
