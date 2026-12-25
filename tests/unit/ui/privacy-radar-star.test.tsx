import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it } from "vitest";
import PrivacyPage from "@/app/privacy/page";
import messages from "@/i18n/messages/en.json";

// The three Radar star items the owner approved for the privacy policy (FC5-FINAL, 15/12/2026:
// _tasks research/2026-12-15-politica-paragrafo-estrela-versao-final.md, sha256 5e2dbb0a77aab237),
// in the Markdown they were approved in. The page must show them word for word.
const APPROVED = {
  sent: "- **Radar star unlock (only if you choose to unlock).** Radar may ask for a GitHub star on the OmniRoute repository before it sends the live feeds. If you choose to unlock, OmniRoute asks you to authorize it on github.com; it requests no extra permissions (no OAuth scopes), so the authorization only gives read access to public information. OmniRoute sends that authorization to radar.omniroute.online once to check your star. Our server uses it to ask GitHub for your account ID, your username and whether you starred the repository, and then discards it: our software does not store or log it. If you starred, our server returns a signed pass that contains your GitHub account ID and username, the repository, and the times it was issued and expires. A pass is valid for 30 days. Our server keeps no copy of it. Your OmniRoute sends the pass in a request header with each Radar feed request, and our software does not record it. Our hosting provider, Vercel, keeps standard request logs (request method, path, query parameters, status code, time, user agent and region) for up to 1 day; neither the authorization nor the pass is part of those logs. Vercel may also process your IP address to deliver and protect the service, under its own privacy policy. GitHub processes the authorization under its own privacy statement.",
  stored:
    "- **Radar star unlock**, only if you unlocked: your GitHub username, the pass, and the GitHub authorization, so OmniRoute can renew the pass about 7 days before it expires without asking you again. The pass and the authorization are encrypted the same way as provider credentials.",
  forget:
    "- Turning Radar off, or running `omniroute radar star --forget`, deletes the username, the pass and the GitHub authorization from your machine. To revoke the authorization on GitHub as well, remove it in your GitHub settings under Applications.",
};

const plain = (markdown: string) => markdown.replace(/^- /, "").replace(/\*\*|`/g, "");

function renderPage() {
  return render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={{ legal: messages.legal }}>
      <PrivacyPage />
    </NextIntlClientProvider>
  );
}

it("shows the approved Radar star items word for word", () => {
  const { container } = renderPage();
  const blocks = [...container.querySelectorAll("li, p")].map((el) => el.textContent);
  for (const markdown of Object.values(APPROVED)) {
    expect(blocks).toContain(plain(markdown));
  }
});

it("keeps the item labels bold and the forget command as code", () => {
  const { container } = renderPage();
  const bold = [...container.querySelectorAll("strong")].map((el) => el.textContent);
  expect(bold).toEqual(
    expect.arrayContaining([
      "Radar star unlock (only if you choose to unlock).",
      "Radar star unlock",
    ])
  );
  const code = [...container.querySelectorAll("code")].map((el) => el.textContent);
  expect(code).toContain("omniroute radar star --forget");
});

it("publishes no unconfirmed placeholder", () => {
  const { container } = renderPage();
  expect(container.textContent).not.toMatch(/A CONFIRMAR|[{}]/);
});
