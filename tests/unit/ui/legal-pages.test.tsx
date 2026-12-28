import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it } from "vitest";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import messages from "@/i18n/messages/en.json";

const { legal } = messages;

for (const [Page, title] of [
  [PrivacyPage, legal.privacyPolicy],
  [TermsPage, legal.termsOfService],
] as const) {
  it(`renders the shared navigation and update date for ${title}`, () => {
    const view = render(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={{ legal }}>
        <Page />
      </NextIntlClientProvider>
    );
    expect(view.getByRole("heading", { level: 1 }).textContent).toBe(title);
    expect(view.getByRole("main").textContent).toContain(legal.policyLastUpdatedDate);
    expect(view.getByRole("link", { name: legal.backToHome }).getAttribute("href")).toBe("/");
    const repo = view.getByRole("link", { name: legal.githubRepository });
    expect(repo.getAttribute("href")).toBe("https://github.com/cheaper-inference/OmniRoute");
    expect(repo.getAttribute("rel")).toBe("noopener noreferrer");
  });
}
