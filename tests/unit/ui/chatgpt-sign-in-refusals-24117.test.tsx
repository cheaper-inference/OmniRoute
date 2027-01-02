// @vitest-environment jsdom
// @vitest-environment-options {"url": "http://192.168.0.50:20128/dashboard/providers/chatgpt"}
import "@testing-library/jest-dom/vitest";
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ChatGptOAuthModal from "@/shared/components/ChatGptOAuthModal";

vi.mock("next-intl", async () => {
  const { createTranslator } = await import("use-intl/core");
  const { default: messages } = await import("@/i18n/messages/en.json");
  const t = createTranslator({ locale: "en", messages, namespace: "chatgptSignIn" });
  return { useTranslations: () => t };
});
vi.mock("@/shared/components/Modal", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// The dialog starts its server attempt from a timer; a busy runner needs longer than the 1 s default.
const READY = { timeout: 10_000 };

async function refusedWith(status: number, error: Record<string, unknown>) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ error }, { status }))
  );
  render(<ChatGptOAuthModal isOpen onClose={vi.fn()} onSuccess={vi.fn()} />);
  return screen.findByRole("alert", {}, READY);
}

it("names the local address when the dashboard is open over plain HTTP", async () => {
  const alert = await refusedWith(403, { message: "refused", code: "origin_rejected" });
  expect(alert).toHaveTextContent("open http://localhost:20128.");
  expect(alert).toHaveTextContent("open the dashboard over HTTPS or through an SSH tunnel");
});

it("points to the login setting when there is no dashboard session", async () => {
  const alert = await refusedWith(401, { message: "Authentication required" });
  expect(alert).toHaveTextContent("Settings → Security");
  // Skipping the password in the first setup turns the login off and leaves none to sign in with.
  expect(alert).toHaveTextContent("set a password if you have none");
});

it("names the variable to set when encryption is off", async () => {
  const alert = await refusedWith(503, { message: "refused", code: "encryption_disabled" });
  expect(alert).toHaveTextContent("STORAGE_ENCRYPTION_KEY");
});

it("shows the message of the server for any other failure", async () => {
  const alert = await refusedWith(503, { message: "Unable to start. Try again shortly." });
  expect(alert).toHaveTextContent("Unable to start. Try again shortly.");
});
