// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import RequestTimeline from "@/shared/components/RequestTimeline";
import type { TimelineLog } from "@/shared/components/RequestTimeline.utils";

const replace = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));
vi.mock("@/shared/components/RequestLoggerDetail", () => ({
  default: ({
    log,
    detail,
    onClose,
  }: {
    log: TimelineLog;
    detail: unknown;
    onClose: () => void;
  }) => (
    <section>
      <output data-testid="detail">{JSON.stringify({ log, detail })}</output>
      <button onClick={onClose}>Close detail</button>
    </section>
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("forwards the full deep-linked detail separately from the normalized timeline row", async () => {
  const payload = {
    timestamp: "2025-01-01T12:00:00Z",
    provider: "example",
    response: { messages: ["answer"] },
  };
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    }
  );
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => Response.json(url === "/api/logs/example" ? payload : {}))
  );
  render(<RequestTimeline initialSelectedId="example" />);
  const output = await screen.findByTestId("detail");
  expect(JSON.parse(output.textContent ?? "")).toMatchObject({
    log: { id: "example", status: 0, provider: "example", tokens: { in: 0, out: 0 } },
    detail: payload,
  });
  fireEvent.click(screen.getByText("Close detail"));
  expect(screen.queryByTestId("detail")).toBeNull();
  expect(replace).toHaveBeenLastCalledWith(window.location.pathname);
});
