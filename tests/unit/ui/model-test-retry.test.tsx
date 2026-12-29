import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { createTranslator } from "use-intl/core";
import { afterEach, describe, expect, it, vi } from "vitest";

import ModelRow from "@/app/(dashboard)/dashboard/providers/[id]/components/ModelRow";
import PassthroughModelRow from "@/app/(dashboard)/dashboard/providers/[id]/components/PassthroughModelRow";
import { useModelVisibilityHandlers } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useModelVisibilityHandlers";
import messages from "@/i18n/messages/en.json";
import type { NotificationStore } from "@/store/notificationStore";

const provider = "openai";
const modelId = "gpt-4o";
const fullModel = `${provider}/${modelId}`;
const model = { id: modelId, name: "GPT-4o" };
const t = createTranslator({
  locale: "en",
  messages: messages.providers as Record<string, unknown>,
});

const notify = {
  notifications: [],
  addNotification: vi.fn(),
  removeNotification: vi.fn(),
  clearAll: vi.fn(),
  success: vi.fn(),
  error: vi.fn(),
  warning: vi.fn(),
  info: vi.fn(),
} satisfies NotificationStore;

const noop = () => {};
const noopAsync = async () => {};
const mountPoints: Array<{ root: ReturnType<typeof createRoot>; element: HTMLDivElement }> = [];

function mountRow(kind: "catalog" | "passthrough", onToggleHidden: () => Promise<void>) {
  function TestRow() {
    const handler = useModelVisibilityHandlers({
      providerId: provider,
      providerStorageAlias: provider,
      modelAliases: {},
      customMap: new Map(),
      fetchProviderModelMeta: noopAsync,
      fetchAliases: noopAsync,
      notify,
      requestConfirm: async () => true,
      t,
      selectedConnection: { id: "conn-1", provider },
      providerNode: null,
    });
    const props = {
      provider,
      fullModel,
      t,
      onCopy: noop,
      onToggleHidden,
      onTestModel: handler.onTestModel,
      testStatus: handler.modelTestStatus[modelId],
      testingModel: handler.testingModelId === modelId,
      effectiveModelNormalize: () => false,
      effectiveModelPreserveDeveloper: () => false,
      saveModelCompatFlags: noop,
      getUpstreamHeadersRecord: () => ({}),
    };

    return kind === "catalog" ? (
      <ModelRow model={model} {...props} />
    ) : (
      <PassthroughModelRow modelId={modelId} {...props} />
    );
  }

  const element = document.createElement("div");
  document.body.appendChild(element);
  const root = createRoot(element);
  mountPoints.push({ root, element });
  act(() => root.render(<TestRow />));
  return element;
}

afterEach(() => {
  for (const { root, element } of mountPoints.splice(0)) {
    act(() => root.unmount());
    element.remove();
  }
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe.each(["catalog", "passthrough"] as const)("%s model row", (kind) => {
  it("offers a playable retry after failure while keeping Blacklist separate", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const firstProbe = Promise.withResolvers<Response>();
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockReturnValueOnce(firstProbe.promise)
      .mockResolvedValueOnce(Response.json({ status: "ok", latencyMs: 8 }));
    vi.stubGlobal("fetch", fetchMock);
    const onToggleHidden = vi.fn(noopAsync);
    const row = mountRow(kind, onToggleHidden);
    const getButton = (label: string) =>
      row.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
    const request = {
      method: "POST",
      body: JSON.stringify({ providerId: provider, modelId: fullModel, connectionId: "conn-1" }),
    };

    act(() => getButton(t("testModel"))?.click());
    const testing = getButton(t("testingModel"));
    expect(testing?.getAttribute("aria-disabled")).toBe("true");
    act(() => testing?.click());
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      firstProbe.resolve(
        Response.json({ status: "error", error: "Model temporarily unavailable" }, { status: 503 })
      );
    });
    expect(notify.error).toHaveBeenCalledWith("Model temporarily unavailable");
    const blacklist = Array.from(row.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === t("blacklistModel")
    );
    expect(blacklist).toBeDefined();
    expect(onToggleHidden).not.toHaveBeenCalled();

    const retry = getButton(t("testModel"));
    expect(retry).toBeInstanceOf(HTMLButtonElement);
    expect(retry?.disabled).toBe(false);
    expect(retry?.querySelector('[data-icon="play_circle"]')).toBeInstanceOf(Element);
    await act(async () => retry?.click());

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      "/api/models/test",
      expect.objectContaining(request)
    );
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      "/api/models/test",
      expect.objectContaining(request)
    );
    const success = getButton("OK");
    expect(success).toBeInstanceOf(HTMLButtonElement);
    expect(success?.querySelector('[data-icon="check_circle"]')).toBeInstanceOf(Element);
    expect(onToggleHidden).not.toHaveBeenCalled();
  });
});
