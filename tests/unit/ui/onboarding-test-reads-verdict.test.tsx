// @vitest-environment jsdom
// The connection test answers HTTP 200 whenever it ran, including when the probe failed
// (`valid: false`) or could not verify the credential (`skipped: true`). The wizard's test step
// read only the HTTP status, so it showed "Connection successful" for a rejected or untested key.
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/shared/hooks", () => ({
  useDisplayBaseUrl: () => "https://api.example.com",
}));

const { default: OnboardingWizard } =
  await import("../../../src/app/(dashboard)/dashboard/onboarding/page");

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

function jsonResponse(body: unknown): Response {
  return { ok: true, status: 200, json: async () => body } as Response;
}

/**
 * Stub `fetch`: an unfinished setup, one stored connection, and `testBody` as the
 * HTTP 200 answer of its connection test.
 */
function stubFetch(testBody: Record<string, unknown>): void {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = (init?.method ?? "GET").toUpperCase();
      if (url === "/api/settings" && method === "GET") {
        return jsonResponse({ setupComplete: false });
      }
      if (url === "/api/providers" && method === "GET") {
        return jsonResponse({ connections: [{ id: "conn-1" }] });
      }
      if (url === "/api/providers/conn-1/test" && method === "POST") {
        return jsonResponse(testBody);
      }
      throw new Error(`Unexpected request: ${method} ${url}`);
    })
  );
}

async function waitForText(text: string): Promise<void> {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    if (container.textContent?.includes(text)) return;
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
  throw new Error(`Timed out waiting for text: ${text}`);
}

async function clickButton(label: string): Promise<void> {
  const button = Array.from(container.querySelectorAll("button")).find(
    (candidate) => candidate.textContent?.trim() === label
  );
  if (!button) throw new Error(`Button not found: ${label}`);
  await act(async () => {
    button.click();
  });
}

/** Walk the wizard to its test step and run the connection test. */
async function runConnectionTest(): Promise<void> {
  await act(async () => {
    root.render(<OnboardingWizard />);
  });
  await waitForText("getStarted");
  await clickButton("getStarted");
  await clickButton("skip");
  await clickButton("skip");
  await clickButton("skip");
  await waitForText("runTest");
  await clickButton("runTest");
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it("reports success when the probe verified the credential", async () => {
  stubFetch({ valid: true, error: null });
  await runConnectionTest();
  await waitForText("connectionSuccessful");
  expect(container.textContent).toContain("continue");
});

it("reports the failure when the probe rejected the credential", async () => {
  stubFetch({ valid: false, error: "Invalid API key" });
  await runConnectionTest();
  await waitForText("Invalid API key");
  expect(container.textContent).not.toContain("connectionSuccessful");
});

it("does not report success when the probe could not verify the credential", async () => {
  stubFetch({ valid: false, skipped: true, error: "Provider test not supported" });
  await runConnectionTest();
  await waitForText("Provider test not supported");
  expect(container.textContent).not.toContain("connectionSuccessful");
});
