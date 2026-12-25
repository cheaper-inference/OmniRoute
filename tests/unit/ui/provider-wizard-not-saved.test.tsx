// @vitest-environment jsdom
// A refused key or a failed save showed "Provider saved with warnings" and took the form away,
// although nothing had been saved.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
// No key exists in this fake catalog, so the wizard shows its built-in English texts.
vi.mock("next-intl", () => {
  const t = Object.assign((key: string) => key, { has: () => false });
  return { useTranslations: () => t };
});
vi.mock("@/shared/components/ProviderIcon", () => ({ default: () => null }));
vi.mock("@/shared/components/ProviderTosNotice", () => ({ default: () => null }));
// The real controls; the sign-in dialog is a button that reports success.
vi.mock("@/shared/components", async () => {
  const [badge, button, card, input, select, notice, iconChip] = await Promise.all([
    import("@/shared/components/Badge"),
    import("@/shared/components/Button"),
    import("@/shared/components/Card"),
    import("@/shared/components/Input"),
    import("@/shared/components/Select"),
    import("@/shared/components/Notice"),
    import("@/shared/components/IconChip"),
  ]);
  return {
    Badge: badge.default,
    Button: button.default,
    Card: card.default,
    Input: input.default,
    Select: select.default,
    Notice: notice.default,
    IconChip: iconChip.default,
    CursorAuthModal: () => null,
    KiroOAuthWrapper: () => null,
    OAuthModal: ({ isOpen, onSuccess }: { isOpen: boolean; onSuccess: () => void }) =>
      isOpen ? <button onClick={onSuccess}>sign-in-done</button> : null,
  };
});

const { default: Wizard } =
  await import("@/app/(dashboard)/dashboard/providers/components/onboarding/ProviderOnboardingWizard");

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** `refused` names the POST that answers 400. Every other request succeeds with no data. */
function openWizard(refused?: string) {
  const posts: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (url, init) => {
      if (init?.method !== "POST") return Response.json({ connections: [] });
      posts.push(String(url));
      return String(url) === refused
        ? Response.json({ error: "test reason" }, { status: 400 })
        : Response.json({ valid: true });
    })
  );
  render(<Wizard />);
  return posts;
}

function click(name: RegExp) {
  fireEvent.click(screen.getByRole("button", { name }));
}

/** Narrow the provider list with its search box, then take the first card with this name. */
function pick(name: string) {
  fireEvent.change(screen.getByRole("textbox"), { target: { value: name } });
  fireEvent.click(screen.getAllByRole("button", { name: new RegExp(name) })[0]);
}

it("keeps the form and says the provider was not saved when the key is refused", async () => {
  const posts = openWizard("/api/providers/validate");
  click(/API-key provider/);
  pick("OpenAI");
  const key = screen.getByLabelText("API key") as HTMLInputElement;
  fireEvent.change(key, { target: { value: "sk-test-0000" } });
  click(/Validate, save and test/);

  expect((await screen.findByText(/Provider not saved/)).textContent).toContain("test reason");
  expect(screen.queryByText("Provider saved with warnings")).toBeNull();
  expect((screen.getByLabelText("API key") as HTMLInputElement).value).toBe("sk-test-0000");
  expect(posts).toEqual(["/api/providers/validate"]);
});

it("keeps the custom provider form when the provider cannot be created", async () => {
  openWizard("/api/provider-nodes");
  click(/Custom compatible provider/);
  fireEvent.change(screen.getByLabelText("Display name"), { target: { value: "Local test" } });
  fireEvent.change(screen.getByLabelText("Provider prefix"), { target: { value: "local-test" } });
  fireEvent.change(screen.getByLabelText("API key"), { target: { value: "sk-test-0000" } });
  click(/Create, save and test/);

  expect((await screen.findByText(/Provider not saved/)).textContent).toContain("test reason");
  expect((screen.getByLabelText("Provider prefix") as HTMLInputElement).value).toBe("local-test");
});

it("does not offer the custom form again once the custom provider was created", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (url, init) => {
      if (init?.method !== "POST") return Response.json({ connections: [] });
      return String(url) === "/api/provider-nodes"
        ? Response.json({ node: { id: "openai-compatible-chat-test", name: "Local test" } })
        : Response.json({ error: "test reason" }, { status: 400 });
    })
  );
  render(<Wizard />);
  click(/Custom compatible provider/);
  fireEvent.change(screen.getByLabelText("Display name"), { target: { value: "Local test" } });
  fireEvent.change(screen.getByLabelText("Provider prefix"), { target: { value: "local-test" } });
  fireEvent.change(screen.getByLabelText("API key"), { target: { value: "sk-test-0000" } });
  click(/Create, save and test/);

  expect(await screen.findByText("test reason")).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Create, save and test/ })).toBeNull();
});

it("does not report a saved provider when the sign-in left no connection", async () => {
  openWizard();
  click(/OAuth provider/);
  pick("Claude Code");
  click(/Start OAuth flow/);
  fireEvent.click(await screen.findByRole("button", { name: "sign-in-done" }));

  expect((await screen.findByText(/Provider not saved/)).textContent).toContain(
    "no provider connection was found"
  );
  expect(screen.queryByText("Provider saved with warnings")).toBeNull();
});

it("still reports a saved connection whose test cannot run as saved", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (url, init) => {
      if (init?.method !== "POST") return Response.json({ connections: [] });
      if (String(url) === "/api/providers") {
        return Response.json({ connection: { id: "conn-1", provider: "openai" } });
      }
      return String(url).endsWith("/test")
        ? Response.json({ error: "test reason" }, { status: 500 })
        : Response.json({ valid: true });
    })
  );
  render(<Wizard />);
  click(/API-key provider/);
  pick("OpenAI");
  fireEvent.change(screen.getByLabelText("API key"), { target: { value: "sk-test-0000" } });
  click(/Validate, save and test/);

  expect(await screen.findByText("Provider saved with warnings")).toBeTruthy();
});
