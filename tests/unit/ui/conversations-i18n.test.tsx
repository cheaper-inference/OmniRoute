import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import ConversationsPage from "@/app/(dashboard)/dashboard/conversations/page";
import en from "@/i18n/messages/en.json";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));
// The real next-intl, so the page reads the catalog of the provider below.
vi.mock("next-intl", async (importOriginal) => await importOriginal());
vi.mock("@/shared/components/RequestLoggerDetail", () => ({ default: () => null }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const wrap = (messages: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(messages).map(([key, value]) => [
      key,
      typeof value === "string" ? `«${value}»` : value,
    ])
  );
// A stand-in for a translated catalog: every text is wrapped in « ».
const translated = {
  ...en,
  compliance: {},
  common: wrap(en.common),
  conversations: wrap(en.conversations),
};

const row = {
  id: "first-session",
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
};
const turn = {
  seq: 2,
  id: "turn-1",
  parentId: null,
  role: "user",
  textPreview: "Stored turn",
  blockKind: "text",
  toolName: null,
  firstSeenAt: "2026-12-01T12:00:00.000Z",
};

function renderPage(conversations: unknown[], tree: Promise<Response>) {
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) => {
      if (url.includes("/tree?")) return tree;
      if (url.startsWith("/api/conversations?")) {
        return Promise.resolve(Response.json({ conversations, total: conversations.length }));
      }
      return Promise.resolve(Response.json({}));
    })
  );
  render(
    <NextIntlClientProvider locale="en" messages={translated} timeZone="UTC">
      <ConversationsPage />
    </NextIntlClientProvider>
  );
}

it("shows the empty list text of the message catalog", async () => {
  renderPage([], new Promise(() => {}));
  await vi.waitFor(() =>
    expect(document.body.textContent).toContain("«No multi-turn conversations yet.»")
  );
});

it("shows the turn count, loading and load-more texts of the message catalog", async () => {
  let resolveTree: (response: Response) => void = () => {};
  renderPage([row], new Promise((resolve) => (resolveTree = resolve)));

  const [model] = await screen.findAllByText("test-model", { selector: "td" });
  expect.soft(document.body.textContent).toContain("«2 conversation turns»");
  fireEvent.click(model.closest("tr")!);
  const dialog = await screen.findByRole("dialog");
  expect.soft(dialog.textContent).toContain(`«${en.common.loading}»`);

  resolveTree(Response.json({ nodes: [turn], hasMore: true }));
  await vi.waitFor(() => expect(dialog.textContent).toContain("Stored turn"));
  expect.soft(dialog.textContent).toContain(`«${en.common.loadMore}»`);
});
