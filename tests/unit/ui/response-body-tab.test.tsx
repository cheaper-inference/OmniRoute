// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { ResponseBodyTab } from "../../../src/app/(dashboard)/dashboard/tools/traffic-inspector/components/tabs/ResponseBodyTab";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components/JsonTree", () => ({
  default: ({ value }: { value: unknown }) => <code>{JSON.stringify(value)}</code>,
}));

afterEach(() => vi.unstubAllGlobals());

async function renderBody(body: string) {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  const root = createRoot(container);
  await act(async () => {
    root.render(
      <ResponseBodyTab
        request={{
          id: "demo",
          source: "custom-host",
          timestamp: "2026-01-01T00:00:00Z",
          method: "GET",
          host: "example.invalid",
          path: "/",
          requestHeaders: {},
          requestBody: null,
          requestSize: 0,
          responseHeaders: {},
          responseBody: body,
          responseSize: body.length,
          status: "in-flight",
        }}
      />
    );
  });
  return { container, unmount: () => act(() => root.unmount()) };
}

it.each([
  ["false", "pre"],
  ["0", "pre"],
  ["invalid", "pre"],
  ['{"ok":true}', "code"],
])("renders %s with the original viewer", async (body, tag) => {
  const { container, unmount } = await renderBody(body);
  try {
    expect(container.querySelector(tag)?.textContent).toBe(body);
  } finally {
    unmount();
  }
});

it("toggles raw event visibility while streaming", async () => {
  const body = ["one", "two"]
    .map((content) => "data: " + JSON.stringify({ choices: [{ delta: { content } }] }) + "\n\n")
    .join("");
  const { container, unmount } = await renderBody(body);
  try {
    expect(container.textContent).toContain("streaming");
    expect(container.textContent).toContain("rawEvents");
    expect(container.textContent).not.toContain('"content":"two"');
    const button = container.querySelector("button")!;
    await act(async () => {
      button.click();
    });
    expect(container.textContent).toContain("mergedView");
    expect(container.textContent).toContain('"content":"two"');
    await act(async () => {
      button.click();
    });
    expect(container.textContent).toContain("rawEvents");
    expect(container.textContent).not.toContain('"content":"two"');
  } finally {
    unmount();
  }
});
