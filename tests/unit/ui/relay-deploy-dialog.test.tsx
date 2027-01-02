// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Deno from "@/app/(dashboard)/dashboard/settings/components/proxy/DenoRelayModal";
import Vercel from "@/app/(dashboard)/dashboard/settings/components/proxy/VercelRelayModal";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

for (const [provider, Dialog] of [
  ["deno", Deno],
  ["vercel", Vercel],
] as const) {
  it(provider + " keeps its labels and fields and dismisses on cancel", () => {
    const onClose = vi.fn();
    render(<Dialog isOpen onClose={onClose} onDeployed={vi.fn()} />);
    for (const suffix of ["ModalTitle", "Warning", "FreeTierNote", "Deploy"]) {
      expect(screen.getByText(provider + "Relay" + suffix)).toBeTruthy();
    }
    expect(document.getElementById(provider + "-project-name")).toBeTruthy();
    expect(Boolean(document.getElementById("deno-org-domain"))).toBe(provider === "deno");
    fireEvent.click(screen.getByText("cancel"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
}
