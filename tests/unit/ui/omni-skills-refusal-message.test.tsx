// @vitest-environment jsdom
/**
 * Skills page: what it shows when the server refuses an install or a marketplace call.
 *
 * The route guard answers with `{ error: { code, message, correlation_id } }`, while the skills
 * routes answer with `{ error: "text" }`, or `{ message, details }` for an invalid manifest.
 * The page used to render `error` as it came; React throws on an object, so the whole page went
 * down with it.
 */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import { OmniSkillsPageClient } from "../../../src/app/(dashboard)/dashboard/omni-skills/OmniSkillsPageClient";
import { __resetLocalOnlyRejectionsForTests } from "../../../src/shared/utils/localOnlyAccess";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/dashboard/omni-skills",
  useSearchParams: () => new URLSearchParams(),
}));

const t = messages.skills;

const LOCAL_ONLY = {
  error: {
    code: "LOCAL_ONLY",
    message: "This endpoint requires localhost access",
    correlation_id: "6c647901-a490-407e-81c7-38aa1e73f8b4",
  },
};
const SESSION_EXPIRED = {
  error: {
    code: "AUTH_001",
    message: "Authentication required",
    correlation_id: "834e23f5-8928-4056-b733-e302c558375b",
  },
};

type Answer = { status: number; body: unknown };

/** Answers each request with the entry whose path matches; every other call gets an empty 200. */
function stubFetch(answers: Record<string, Answer>) {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (input) => {
      const path = String(input).split("?")[0];
      const { status, body } = answers[path] ?? { status: 200, body: {} };
      return new Response(JSON.stringify(body), { status });
    })
  );
}

async function renderPage() {
  await act(async () => {
    render(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
        <OmniSkillsPageClient />
      </NextIntlClientProvider>
    );
  });
  await act(async () => {});
}

const click = (element: HTMLElement) => act(async () => void fireEvent.click(element));

async function installManifest() {
  await click(screen.getByRole("button", { name: t.installSkillButton }));
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.change(dialog.getByRole("textbox"), { target: { value: '{"name":"summarize"}' } });
  await click(dialog.getByRole("button", { name: t.installSkillButton }));
}

async function searchMarketplace() {
  fireEvent.click(screen.getByRole("tab", { name: t.marketplaceTab }));
  await click(screen.getByRole("button", { name: t.searchMarketplace }));
}

function expectPageStillUp() {
  expect(screen.getByRole("tab", { name: t.skillsTab, hidden: true })).toBeTruthy();
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  __resetLocalOnlyRejectionsForTests();
});

describe("Install from manifest", () => {
  const cases: Array<[name: string, answer: Answer, shown: string]> = [
    ["the guard's local-only refusal", { status: 403, body: LOCAL_ONLY }, LOCAL_ONLY.error.message],
    ["an error sent as text", { status: 500, body: { error: "disk is full" } }, "disk is full"],
    [
      "an invalid manifest",
      { status: 400, body: { message: "Invalid request", details: [] } },
      "Invalid request",
    ],
    ["an answer with no message", { status: 500, body: {} }, t.installError],
  ];

  it.each(cases)("shows the message of %s", async (_name, answer, shown) => {
    stubFetch({ "/api/skills/install": answer });
    await renderPage();
    await installManifest();

    expect(screen.getByText(shown)).toBeTruthy();
    expectPageStillUp();
  });
});

describe.each([
  {
    provider: "skillsmp",
    searchPath: "/api/skills/marketplace",
    installPath: "/api/skills/marketplace/install",
    found: { skills: [{ name: "summarize", description: "Summarizes text" }] },
  },
  {
    provider: "skillssh",
    searchPath: "/api/skills/skillssh",
    installPath: "/api/skills/skillssh/install",
    found: { skills: [{ id: "a", skillId: "a", name: "summarize", installs: 3, source: "x/y" }] },
  },
])("Marketplace ($provider)", ({ provider, searchPath, installPath, found }) => {
  const settings = { status: 200, body: { skillsProvider: provider } };
  const refused = { status: 401, body: SESSION_EXPIRED };
  const refusedInstalls: Array<[name: string, answer: Answer, shown: string]> = [
    ["the route guard", refused, SESSION_EXPIRED.error.message],
    ["an error sent as text", { status: 500, body: { error: "disk is full" } }, "disk is full"],
    [
      "a failed validation",
      { status: 400, body: { message: "Invalid request", details: [] } },
      "Invalid request",
    ],
  ];

  it("shows the message when the search is refused", async () => {
    stubFetch({ "/api/settings": settings, [searchPath]: refused });
    await renderPage();
    await searchMarketplace();

    expect(screen.getByText(SESSION_EXPIRED.error.message)).toBeTruthy();
    expectPageStillUp();
  });

  it.each(refusedInstalls)("shows the message of %s on install", async (_name, answer, shown) => {
    stubFetch({
      "/api/settings": settings,
      [searchPath]: { status: 200, body: found },
      [installPath]: answer,
    });
    await renderPage();
    await searchMarketplace();
    const card = screen.getByRole("heading", { name: "summarize" }).parentElement!.parentElement!;
    await click(within(card).getByRole("button", { name: t.installSkillButton }));

    expect(screen.getByText(shown)).toBeTruthy();
    expectPageStillUp();
  });
});
