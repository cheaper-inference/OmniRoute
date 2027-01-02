// @vitest-environment jsdom
/**
 * The server records a ban reason only from a signed-in session, and refuses the whole save when a
 * reason comes without one. With the dashboard login turned off nobody is signed in, so the editor
 * must not offer the field: choosing a reason would keep the ban itself from being saved.
 */
import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import messages from "../../../src/i18n/messages/en.json";
import { chooseKitSelectValue } from "../../helpers/kitSelect";
import ApiKeyAccessEditorClient from "../../../src/app/(dashboard)/dashboard/api-manager/[id]/access/ApiKeyAccessEditorClient";

vi.unmock("next-intl");
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next/link", () => ({ default: "a" }));

const key = { id: "fixture-key", name: "Fixture", key: "omni-tes****5678", isActive: true };
let saves: Array<Record<string, unknown>> = [];

async function openEditorAndBan(authenticated: boolean) {
  saves = [];
  let stored: Record<string, unknown> = { ...key, isBanned: false };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith("/api/settings/require-login")) {
        return Response.json({ authenticated, requireLogin: authenticated });
      }
      if (url.includes("/api/keys/") && init?.method === "PATCH") {
        const body = JSON.parse(String(init.body)) as Record<string, unknown>;
        saves.push(body);
        if ("banReason" in body && !authenticated) {
          return Response.json({ error: { message: "Authentication required" } }, { status: 401 });
        }
        stored = { ...stored, isBanned: body.isBanned };
        return Response.json({ message: "ok" });
      }
      if (url.includes("/api/keys/")) return Response.json(stored);
      if (url.includes("/v1/models")) return Response.json({ data: [] });
      return Response.json({});
    })
  );
  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <ApiKeyAccessEditorClient apiKeyId={key.id} />
    </NextIntlClientProvider>
  );
  fireEvent.click(await screen.findByRole("switch", { name: messages.apiManager.bannedStatus }));
}

const reasonField = () => screen.queryByLabelText(messages.apiManager.banReasonLabel);
const save = () => fireEvent.click(screen.getByRole("button", { name: /save changes/i }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("saves the ban without offering a reason when nobody is signed in", async () => {
  await openEditorAndBan(false);
  await act(async () => {});

  expect(reasonField()).toBeNull();
  save();

  await waitFor(() => expect(saves).toHaveLength(1));
  expect(saves[0].isBanned).toBe(true);
  expect("banReason" in saves[0]).toBe(false);
});

it("offers the reason in a signed-in session and sends the one chosen", async () => {
  await openEditorAndBan(true);

  await waitFor(() => expect(reasonField()).not.toBeNull());
  chooseKitSelectValue(reasonField()!, "compromised_key");
  save();

  await waitFor(() => expect(saves).toHaveLength(1));
  expect(saves[0]).toMatchObject({ isBanned: true, banReason: "compromised_key" });
});
