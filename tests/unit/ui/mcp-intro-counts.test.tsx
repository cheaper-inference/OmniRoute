// @vitest-environment jsdom
//
// The MCP page told every user "37 tools across 13 scopes", two numbers typed into the page.
// They now come from /api/mcp/status, and the sentence waits until they are known.
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";

vi.mock("@/app/(dashboard)/dashboard/endpoint/components/MCPDashboard", () => ({
  default: () => <div data-testid="mcp-dashboard" />,
}));

const { default: McpPage } = await import("../../../src/app/(dashboard)/dashboard/mcp/page");

type StatusReply = { ok: boolean; json: () => Promise<Record<string, unknown>> };

/** Renders the page with one promise per /api/mcp/status call; the last one repeats. */
async function renderWithStatus(...replies: Array<Promise<StatusReply>>) {
  let calls = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn((input: string) =>
      String(input) === "/api/mcp/status"
        ? replies[Math.min(calls++, replies.length - 1)]
        : Promise.resolve({ ok: true, json: async () => ({ mcpEnabled: true }) })
    )
  );
  await act(async () => {
    render(<McpPage />);
  });
}

function reply(body: Record<string, unknown>, ok = true): Promise<StatusReply> {
  return Promise.resolve({ ok, json: async () => body });
}

const COUNTS = { online: true, inventory: { tools: 321, scopes: 45 } };
const SENTENCE = /321 tools across 45 scopes, 3 transports/;

/** The paragraph above the numbered steps, or null when the page leaves it out. */
function introLine(): Element | null {
  const before = document.querySelector("ol")?.previousElementSibling ?? null;
  return before?.tagName === "P" ? before : null;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("MCP page intro", () => {
  it("shows the tool and scope counts the server reports", async () => {
    await renderWithStatus(reply(COUNTS));
    expect(screen.getByText(SENTENCE)).toBeTruthy();
  });

  it("keeps an empty line while the answer is on its way", async () => {
    const slow = Promise.withResolvers<StatusReply>();
    await renderWithStatus(slow.promise);
    expect(introLine()?.textContent).toBe("");
    expect(introLine()?.className).toContain("min-h-5");

    await act(async () => slow.resolve(await reply(COUNTS)));
    expect(introLine()?.textContent).toMatch(SENTENCE);
  });

  it.each([
    ["the request is refused", () => reply({}, false)],
    ["the request fails", () => Promise.reject(new Error("offline"))],
    ["the answer has no counts", () => reply({ online: true })],
  ])("leaves the line out when %s", async (_name, answer) => {
    await renderWithStatus(answer());
    expect(introLine()).toBeNull();
  });

  it("keeps the counts when a later refresh is refused", async () => {
    vi.useFakeTimers();
    await renderWithStatus(reply(COUNTS), reply({}, false));
    await act(async () => vi.advanceTimersByTimeAsync(30_000));
    expect(screen.getByText(SENTENCE)).toBeTruthy();
  });
});
