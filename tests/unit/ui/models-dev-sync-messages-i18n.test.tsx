// @vitest-environment jsdom
//
// The answers of Settings > AI > Model Database (sync result, saved, network error, "5m ago")
// were written in the code, so they stayed in English in every language.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, it, vi } from "vitest";
import ModelsDevSyncTab from "@/app/(dashboard)/dashboard/settings/components/ModelsDevSyncTab";
import en from "@/i18n/messages/en.json";

// The setup file replaces next-intl with an English-only copy; the messages below matter here.
vi.unmock("next-intl");

// Every string of the real en.json, marked as another language would replace it. A text that
// keeps its mark comes from the catalog; a text without it is written in the code.
const mark = (node: unknown): unknown =>
  typeof node === "string"
    ? `[xx] ${node}`
    : Array.isArray(node)
      ? node.map(mark)
      : Object.fromEntries(Object.entries(node as object).map(([k, v]) => [k, mark(v)]));
const messages = { settings: mark(en.settings), common: mark(en.common) } as Record<string, never>;

type Answer = () => Promise<Response>;
const json =
  (body: unknown, status = 200): Answer =>
  async () =>
    new Response(JSON.stringify(body), { status });
const offline: Answer = async () => {
  throw new TypeError("Failed to fetch");
};

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

/** Renders the tab in German; each argument replaces the answer to one of its requests. */
async function open({
  load = json({ modelsDevSyncEnabled: true, modelsDevSyncInterval: 86_400_000 }),
  sync = json({}),
  save = json({}),
  lastSync = null as string | null,
} = {}) {
  const status = json({ lastSync, providerCount: 0, modelCount: 0, capabilityCount: 0 });
  vi.stubGlobal("fetch", (url: string, init?: RequestInit) => {
    if (init?.method === "POST") return sync();
    if (init?.method === "PATCH") return save();
    return url.includes("models-dev") ? status() : load();
  });
  render(
    <NextIntlClientProvider locale="de" timeZone="UTC" messages={messages}>
      <ModelsDevSyncTab />
    </NextIntlClientProvider>
  );
  return screen.findByRole("button", { name: "[xx] Sync Now" });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each<[string, Answer, string]>([
  [
    "result",
    json({ success: true, modelCount: 4321, capabilityCount: 1234 }),
    "[xx] Synced 4.321 pricing entries, 1.234 capabilities",
  ],
  ["refusal", json({}, 500), "[xx] Sync failed"],
  ["network error", offline, "[xx] Network error"],
])("translates the %s of a sync", async (_name, sync, text) => {
  fireEvent.click(await open({ sync }));
  await screen.findByText(text);
});

it.each<[string, Answer, string]>([
  ["saved", json({}), "[xx] Settings saved successfully"],
  ["network error", offline, "[xx] Network error"],
])("translates %s for the switch and for the interval", async (_name, save, text) => {
  await open({ save });
  fireEvent.click(screen.getByRole("switch"));
  await screen.findByText(text);
  cleanup();

  await open({ save });
  fireEvent.mouseUp(screen.getByRole("slider"));
  await screen.findByText(text);
});

it("translates the error of a failed load", async () => {
  await open({ load: offline });
  await screen.findByText("[xx] Failed to load settings");
});

it.each([
  [5, "[xx] Last sync: [xx] 5m ago"],
  [180, "[xx] Last sync: [xx] 3h ago"],
])("translates a last sync of %i minutes ago", async (minutes, text) => {
  await open({ lastSync: minutesAgo(minutes) });
  await screen.findByText(text);
});
