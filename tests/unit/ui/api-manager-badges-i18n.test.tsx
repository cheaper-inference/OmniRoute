import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import ApiManagerPageClient from "@/app/(dashboard)/dashboard/api-manager/ApiManagerPageClient";
import en from "@/i18n/messages/en.json";
import { createDefaultKeyTemplatePolicy } from "@/shared/types/keyTemplates";

// The real next-intl, so the page reads the catalog of the provider below.
vi.mock("next-intl", async (importOriginal) => await importOriginal());

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// A stand-in for a translated catalog: every apiManager text is wrapped in « ».
const translated = {
  ...en,
  compliance: {},
  apiManager: Object.fromEntries(
    Object.entries(en.apiManager).map(([key, value]) => [
      key,
      typeof value === "string" ? `«${value}»` : value,
    ])
  ),
};

const restrictedKey = {
  id: "limited-key",
  name: "limited-key",
  key: "sk-test-masked",
  createdAt: "2026-01-01T00:00:00.000Z",
  allowedConnections: ["connection-1", "connection-2"],
  allowedCombos: ["combo-1", "combo-2"],
  autoResolve: true,
  scopes: ["manage", "policy:bypass-provider-quota"],
  isBanned: true,
  expiresAt: "2026-01-02T00:00:00.000Z",
};

const policy = createDefaultKeyTemplatePolicy();
const template = {
  id: "limited-template",
  name: "Limited template",
  description: "",
  revision: 1,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
  policy: { ...policy, key: { ...policy.key, scopes: ["manage"], isBanned: true } },
};

it("takes the API key badges and the costs link from the message catalog", async () => {
  const routes: Record<string, unknown> = {
    "/api/keys": { keys: [restrictedKey] },
    "/api/key-templates": { templates: [template] },
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => Response.json(routes[url] ?? {}))
  );
  render(
    <NextIntlClientProvider locale="en" messages={translated} timeZone="UTC">
      <ApiManagerPageClient />
    </NextIntlClientProvider>
  );

  const row = (await screen.findByText("limited-key")).closest("tr")!;
  const badges = [
    "2 connections",
    "2 combos",
    "Auto-Resolve",
    "Bypass provider quota cutoffs",
    "Manage",
    "Banned",
    "Expired",
  ];
  expect.soft(badges.filter((badge) => !row.textContent?.includes(`«${badge}»`))).toEqual([]);
  const costsLink = row.querySelector('a[href^="/dashboard/costs"]');
  expect.soft(costsLink?.getAttribute("title")).toBe("«View costs for limited-key»");
  expect.soft(costsLink?.getAttribute("aria-label")).toBe("«View costs for limited-key»");

  const card = await screen.findByTestId("template-card-limited-template");
  expect.soft(card.textContent).toContain("«Manage»");
  expect.soft(card.textContent).toContain("«Banned»");
});
