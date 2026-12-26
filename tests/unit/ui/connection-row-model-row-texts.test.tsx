// @vitest-environment jsdom
//
// The account and custom model rows of a provider page showed names of translation keys
// ("Token Expired Badge", "Weekly Short") and two texts written in the code.
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ConnectionRow from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionRow";
import CustomModelsSection from "@/app/(dashboard)/dashboard/providers/[id]/components/CustomModelsSection";

// Every string of the real en.json, marked as another language would replace it. A text that
// keeps its mark comes from the catalog; a text without it is written in the code.
vi.mock("next-intl", async () => {
  const { createTranslator } = await import("use-intl/core");
  const { default: en } = await import("@/i18n/messages/en.json");
  const mark = (node: unknown): unknown =>
    typeof node === "string"
      ? `[xx] ${node}`
      : Array.isArray(node)
        ? node.map(mark)
        : Object.fromEntries(Object.entries(node as object).map(([k, v]) => [k, mark(v)]));
  const messages = mark(en) as Record<string, unknown>;
  const cache = new Map<string, unknown>();
  return {
    useLocale: () => "en",
    useTranslations: (namespace = "") => {
      if (!cache.has(namespace)) {
        cache.set(
          namespace,
          createTranslator({
            locale: "en",
            messages,
            namespace,
            onError: () => {},
            getMessageFallback: ({ key }) => key,
          })
        );
      }
      return cache.get(namespace);
    },
  };
});
vi.mock("@/store/emailPrivacyStore", () => ({
  default: (select: (state: { emailsVisible: boolean }) => unknown) =>
    select({ emailsVisible: true }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderRow(connection: Record<string, unknown>, extra: Record<string, unknown> = {}) {
  const noop = () => {};
  const props = {
    isOAuth: true,
    isFirst: true,
    isLast: true,
    onMoveUp: noop,
    onMoveDown: noop,
    onToggleActive: noop,
    onToggleRateLimit: noop,
    onRetest: noop,
    onEdit: noop,
    onDelete: noop,
    onRefreshToken: noop,
    connection: { id: "c1", isActive: true, priority: 1, ...connection },
    ...extra,
  } as unknown as React.ComponentProps<typeof ConnectionRow>;
  return render(<ConnectionRow {...props} />).container;
}

const at = (minutes: number) => new Date(Date.now() + minutes * 60_000).toISOString();

it("says that the token of an expired account has expired", () => {
  renderRow({ provider: "antigravity", testStatus: "expired", tokenExpiresAt: at(-60) });
  const badge = screen.getByText("[xx] Token expired");
  expect(badge.closest("[title]")?.getAttribute("title")).toMatch(/^\[xx\] The token has/);
});

it("says in how many minutes a token expires, and names the refresh action", () => {
  const row = renderRow({
    provider: "antigravity",
    testStatus: "active",
    tokenExpiresAt: at(10.5),
  });
  expect(row.querySelector('[title="[xx] The token expires in 10 minutes."]')).toBeTruthy();
  expect(screen.getByRole("button", { name: "[xx] Token" })).toBeTruthy();
});

it("names the weekly quota switch of a Codex account", () => {
  const row = renderRow({ provider: "codex", testStatus: "active" }, { isCodex: true });
  expect(row.textContent).toContain("[xx] Weekly [xx] O");
  expect(row.textContent).not.toContain("Weekly Short");
});

it("takes the badges and the API format label of custom models from the catalog", async () => {
  const model = { id: "m1", name: "m1", supportedEndpoints: ["images", "audio", "video"] };
  vi.stubGlobal("fetch", async () => Response.json({ models: [model], modelCompatOverrides: [] }));
  render(<CustomModelsSection providerId="openai" providerAlias="openai" onCopy={() => {}} />);
  // On the endpoint checkbox of the add form and, once the model is loaded, on the badge of its row.
  await waitFor(() => expect(screen.getAllByText("[xx] Images")).toHaveLength(2), {
    timeout: 10_000,
  });
  // The same two, and the format list of the add form.
  expect(screen.getAllByText("[xx] Video")).toHaveLength(3);
  expect(screen.getByText("[xx] Audio")).toBeTruthy();
  expect(screen.getByLabelText("[xx] Music")).toBeTruthy();
  expect(screen.getByLabelText("[xx] API format")).toBeTruthy();
});
