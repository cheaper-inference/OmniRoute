// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const RequestLoggerDetail = (await import("@/shared/components/RequestLoggerDetail"))
  .RequestLoggerDetailPanel;

const baseLog = {
  id: "artifact-size",
  timestamp: "2026-12-29T12:00:00.000Z",
  status: 200,
  model: "test-model",
  provider: "openai",
  duration: 4_000,
  tokens: { in: 10, out: 5 },
};
const noop = () => {};
let container: HTMLElement;
let root: Root;

async function renderDetail(
  log: Record<string, unknown>,
  detail: Record<string, unknown> | null = null
) {
  await act(async () => {
    root.render(
      <RequestLoggerDetail
        log={log}
        detail={detail}
        loading={false}
        debugEnabled={false}
        onClose={noop}
        onCopy={async () => true}
        onPrevious={undefined}
        onNext={undefined}
        relatedLogs={[log]}
        onSelectRelated={noop}
      />
    );
  });
}

/** The value under a label of the metadata grid. */
function metadata(label: string) {
  return [...container.querySelectorAll("div")].find((el) => el.textContent === label)
    ?.parentElement?.lastElementChild?.textContent;
}

beforeAll(() => vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true));
afterAll(() => vi.unstubAllGlobals());

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("artifact size in the request detail", () => {
  it("shows the size stored with the log", async () => {
    await renderDetail({ ...baseLog, artifactSizeBytes: 4_708_845 });
    expect(metadata("Artifact Size")).toBe("4.5 MB");
  });

  it("prefers the size of the loaded detail", async () => {
    await renderDetail({ ...baseLog, artifactSizeBytes: 512 }, { artifactSizeBytes: 1_536 });
    expect(metadata("Artifact Size")).toBe("1.5 KB");
  });

  it("leaves the card out when the log has no stored artifact", async () => {
    await renderDetail({ ...baseLog, artifactSizeBytes: null });
    expect(metadata("Artifact Size")).toBeUndefined();
  });
});
