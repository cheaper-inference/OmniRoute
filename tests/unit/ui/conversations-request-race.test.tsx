import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ConversationsPage from "@/app/(dashboard)/dashboard/conversations/page";

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));
vi.mock("@/shared/components/RequestLoggerDetail", () => ({
  default: () => null,
}));
vi.mock("@/store/emailPrivacyStore", () => ({
  default: () => ({ emailsVisible: false }),
}));

const rows = ["first-session", "second-session"].map((id) => ({
  id,
  turnCount: 2,
  firstSeenAt: "2026-12-01T12:00:00.000Z",
  lastSeenAt: "2026-12-01T12:00:00.000Z",
  lastCallLogId: null,
  lastModel: "test-model",
  lastProvider: null,
  lastStatus: 200,
  isActive: false,
  activeCallLogId: null,
  isGenuineContinuation: false,
  isStalled: false,
}));
let container: HTMLDivElement;
let root: Root;
let pages: Map<string, (response: Response) => void>;

function response(text: string, hasMore = false, seq = 2) {
  return Response.json({
    nodes: [
      {
        seq,
        id: text,
        parentId: null,
        role: "user",
        textPreview: text,
        blockKind: "text",
        toolName: null,
        firstSeenAt: "2026-12-01T12:00:00.000Z",
      },
    ],
    hasMore,
  });
}

async function click(element: HTMLElement) {
  await act(async () => element.click());
}

async function openFirstAndNavigateToSecond() {
  await click(container.querySelector("tbody tr")!);
  await click(document.querySelector<HTMLButtonElement>('button[aria-label="nextConversation"]')!);
}

async function complete(url: string, text: string, hasMore = false, seq = 2) {
  const settle = pages.get(url);
  expect(settle).toBeDefined();
  await act(async () => settle!(response(text, hasMore, seq)));
}

function dialogText() {
  return document.querySelector('[role="dialog"]')?.textContent ?? "";
}

const firstPage = "/api/conversations/first-session/tree?limit=20";
const secondPage = "/api/conversations/second-session/tree?limit=20";

describe("conversation transcript request ownership", () => {
  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    pages = new Map();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      }
    );
    vi.stubGlobal(
      "fetch",
      vi.fn((input: string) => {
        if (input.includes("/tree?")) {
          // Deliberately settle even after the request aborts: results may have
          // already arrived when the user navigates.
          return new Promise<Response>((resolve) => pages.set(input, resolve));
        }
        if (input.startsWith("/api/conversations?")) {
          return Promise.resolve(Response.json({ conversations: rows, total: rows.length }));
        }
        return Promise.resolve(Response.json({}));
      })
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => root.render(<ConversationsPage />));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("keeps showing the selected transcript after an earlier open resolves late", async () => {
    await openFirstAndNavigateToSecond();
    await complete(secondPage, "Second transcript");
    expect(dialogText()).toContain("Second transcript");

    await complete(firstPage, "First transcript", true);
    expect(dialogText()).toContain("Second transcript");
    expect(dialogText()).not.toContain("First transcript");
    expect(dialogText()).not.toContain("Load more");
  });

  it("does not clear the selected conversation's spinner when an old request finishes", async () => {
    await openFirstAndNavigateToSecond();
    await complete(firstPage, "First transcript");

    expect(dialogText()).toContain("Loading…");
    expect(dialogText()).not.toContain("First transcript");
    await complete(secondPage, "Second transcript");
    expect(dialogText()).toContain("Second transcript");
  });

  it("does not prepend older turns from the conversation the user left", async () => {
    await click(container.querySelector("tbody tr")!);
    await complete(firstPage, "First transcript", true);
    const loadMore = Array.from(document.querySelectorAll("button")).find(
      (button) => button.textContent === "Load more"
    );
    await click(loadMore!);
    await click(
      document.querySelector<HTMLButtonElement>('button[aria-label="nextConversation"]')!
    );
    await complete(secondPage, "Second transcript", true);
    await complete(
      "/api/conversations/first-session/tree?limit=20&beforeSeq=2",
      "Older first turn"
    );
    expect(dialogText()).toContain("Second transcript");
    expect(dialogText()).not.toContain("Older first turn");
    expect(dialogText()).toContain("Load more");
  });

  it("keeps the newest opening of a row and polls that transcript for new turns", async () => {
    await openFirstAndNavigateToSecond();
    const previousOpening = pages.get(firstPage);
    expect(previousOpening).toBeDefined();
    await click(
      document.querySelector<HTMLButtonElement>('button[aria-label="prevConversation"]')!
    );
    await complete(firstPage, "Reopened transcript");

    await act(async () => previousOpening!(response("Stale opening")));
    expect(dialogText()).toContain("Reopened transcript");
    expect(dialogText()).not.toContain("Stale opening");

    await act(async () => vi.advanceTimersByTimeAsync(5_000));
    await complete("/api/conversations/first-session/tree?afterSeq=2", "New turn", false, 3);
    expect(dialogText()).toContain("Reopened transcript");
    expect(dialogText()).toContain("New turn");
  });
});
