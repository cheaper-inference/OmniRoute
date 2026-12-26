import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import EditConnectionModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";

// A Vibe plan key passes the Studio probe and then spends api_budget. The
// server answers with the warning; the dialog has to put it on screen, and only
// for the providers whose warning was written to be read there.

const PLAN_WARNING = "This key is a Mistral Vibe plan key.";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderEdit(provider: string) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      if (String(input).includes("/api/providers/validate")) {
        return Response.json({ valid: true, warning: PLAN_WARNING });
      }
      return Response.json({});
    })
  );
  render(
    <EditConnectionModal
      isOpen
      providerId={provider}
      connection={{ id: `conn-${provider}`, name: provider, provider, authType: "apikey" }}
      onSave={vi.fn(async () => undefined)}
      onClose={vi.fn()}
    />
  );
  const keyInput = document.body.querySelector<HTMLInputElement>('input[type="password"]');
  expect(keyInput).toBeTruthy();
  fireEvent.change(keyInput!, { target: { value: "mstrl-test-key" } });
}

it("shows the Vibe plan warning the Mistral validation returns", async () => {
  renderEdit("mistral");
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /^check$/i }));
  });
  expect(await screen.findByText(PLAN_WARNING)).toBeTruthy();
});

it("keeps a warning that was not written for the dialog off screen", async () => {
  renderEdit("openai");
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /^check$/i }));
  });
  expect(screen.queryByText(PLAN_WARNING)).toBeNull();
});
