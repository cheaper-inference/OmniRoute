import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import OpenRouterRoutingCard from "@/app/(dashboard)/dashboard/providers/[id]/components/OpenRouterRoutingCard";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("loads the policy and saves operator precision and media exceptions together", async () => {
  const fetchMock = vi.fn(async (_input: string, init?: RequestInit) =>
    init?.method === "PUT"
      ? Response.json({})
      : Response.json({ zdr: true, quantizations: ["bf16"] })
  );
  vi.stubGlobal("fetch", fetchMock);
  render(<OpenRouterRoutingCard />);

  await waitFor(() => expect(screen.getByRole("checkbox", { name: "bf16" })).toBeTruthy());
  fireEvent.click(screen.getByRole("checkbox", { name: "allowVideoWithoutZdr" }));
  fireEvent.click(screen.getByRole("button", { name: "save" }));

  await waitFor(() => expect(screen.getByRole("status").textContent).toBe("saved"));
  expect(fetchMock).toHaveBeenLastCalledWith("/api/settings/openrouter-routing", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ zdr: true, quantizations: ["bf16"], allowVideoWithoutZdr: true }),
  });
});
