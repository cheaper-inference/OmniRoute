// @vitest-environment jsdom
// The wizard's test step tested the first connection of the list. With an older connection in the
// list, the result was about that one and not about the provider the user had just added.
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/hooks", () => ({ useDisplayBaseUrl: () => "https://api.example.com" }));
vi.mock("@/app/(dashboard)/dashboard/onboarding/steps/FreeProviderOnboardingCard", () => ({
  FreeProviderOnboardingCard: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/onboarding/steps/TierTour", () => ({
  TierTour: () => null,
}));

const { default: OnboardingWizard } = await import("@/app/(dashboard)/dashboard/onboarding/page");

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** An unfinished setup with one older connection. Each add returns the next new connection. */
async function addOpenAi() {
  const tested: string[] = [];
  let added = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input);
      if (url === "/api/providers") {
        return init?.method === "POST"
          ? Response.json({ connection: { id: `conn-new-${++added}` } }, { status: 201 })
          : Response.json({ connections: [{ id: "conn-old" }, { id: "conn-new-1" }] });
      }
      if (url.endsWith("/test")) {
        tested.push(url);
        return Response.json({ valid: true });
      }
      return Response.json({ setupComplete: false });
    })
  );
  render(<OnboardingWizard />);
  fireEvent.click(await screen.findByRole("button", { name: "getStarted" }));
  fireEvent.click(screen.getByRole("button", { name: "continue" }));
  fireEvent.click(screen.getByRole("button", { name: "skip" }));
  fireEvent.click(screen.getByRole("radio", { name: /OpenAI/ }));
  fireEvent.change(screen.getByLabelText("apiKeyRequired"), {
    target: { value: "sk-test-0000" },
  });
  fireEvent.click(screen.getByRole("button", { name: "addProvider" }));
  return tested;
}

async function runTest() {
  fireEvent.click(await screen.findByRole("button", { name: "runTest" }));
  await waitFor(() => expect(screen.getByText("connectionSuccessful")).toBeTruthy());
}

it("tests the connection that was just added, not the first one in the list", async () => {
  const tested = await addOpenAi();
  await runTest();
  expect(tested).toEqual(["/api/providers/conn-new-1/test"]);
});

it("does not keep the earlier result for a connection added after going Back", async () => {
  const tested = await addOpenAi();
  await runTest();
  fireEvent.click(screen.getByRole("button", { name: "back" }));
  fireEvent.click(screen.getByRole("button", { name: "addProvider" }));
  await runTest();
  expect(tested).toEqual(["/api/providers/conn-new-1/test", "/api/providers/conn-new-2/test"]);
});
