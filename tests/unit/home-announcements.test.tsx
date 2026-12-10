import React from "react";
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import en from "../../src/i18n/messages/en.json";
import HomeAnnouncements from "@/app/(dashboard)/home/HomeAnnouncements";

// The Kimi row is time-boxed by app version; the gate is exercised by its own test, so pin it
// here to keep this suite about the layout and the per-row dismissal.
vi.mock("../../src/app/(dashboard)/dashboard/kimiSponsorBannerGate", () => ({
  shouldShowKimiSponsorBanner: () => true,
}));

const KIMI_KEY = "omniroute-kimi-sponsor-banner-dismissed-v2";
const CHEAPER_INFERENCE_KEY = "omniroute-cheaperinference-sponsor-banner-dismissed-v1";
const VSCODE_KEY = "omniroute-vscode-copilot-banner-dismissed-v1";

function renderAnnouncements() {
  return render(
    <NextIntlClientProvider locale="en" messages={en}>
      <HomeAnnouncements />
    </NextIntlClientProvider>
  );
}

describe("HomeAnnouncements", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("renders the three announcements as rows of one list", () => {
    renderAnnouncements();

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText(en.kimiSponsorBanner.foundingFriendTitle)).toBeInTheDocument();
    expect(screen.getByText(en.cheaperInferenceSponsorBanner.title)).toBeInTheDocument();
    expect(screen.getByText(en.vscodeCopilotBanner.title)).toBeInTheDocument();

    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }
  });

  it("keeps a row dismissed after a reload (persisted storage key)", () => {
    localStorage.setItem(CHEAPER_INFERENCE_KEY, "true");

    renderAnnouncements();

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByText(en.cheaperInferenceSponsorBanner.title)).not.toBeInTheDocument();
  });

  it("dismisses one row without touching the others and persists the choice", () => {
    renderAnnouncements();

    fireEvent.click(
      screen.getByRole("button", {
        name: `${en.vscodeCopilotBanner.dismissAriaLabel}: ${en.vscodeCopilotBanner.title}`,
      })
    );

    expect(localStorage.getItem(VSCODE_KEY)).toBe("true");
    expect(screen.queryByText(en.vscodeCopilotBanner.title)).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText(en.kimiSponsorBanner.foundingFriendTitle)).toBeInTheDocument();
    expect(screen.getByText(en.cheaperInferenceSponsorBanner.title)).toBeInTheDocument();
  });

  it("renders nothing once every row is dismissed", () => {
    localStorage.setItem(KIMI_KEY, "true");
    localStorage.setItem(CHEAPER_INFERENCE_KEY, "true");
    localStorage.setItem(VSCODE_KEY, "true");

    const { container } = renderAnnouncements();

    expect(container).toBeEmptyDOMElement();
  });
});
