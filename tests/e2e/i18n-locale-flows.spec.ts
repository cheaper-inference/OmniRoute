import fs from "node:fs";
import path from "node:path";
import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { gotoDashboardRoute } from "./helpers/dashboardAuth";

// KEA-10562: the onboarding wizard and the error pages, walked in a language other than English —
// a Latin one (pt-BR), a right-to-left one (ar) and a CJK one (zh-CN). Each expectation reads the
// locale's own catalog, so a retranslation never breaks the spec; what it proves is that the
// server picks the language from the cookie, sets lang/dir, and renders that catalog's text with
// no English fallback, `__MISSING__:` marker or raw key.

const LOCALES = [
  { code: "pt-BR", dir: "ltr", kind: "Latin" },
  { code: "ar", dir: "rtl", kind: "RTL" },
  { code: "zh-CN", dir: "ltr", kind: "CJK" },
] as const;

type Locale = (typeof LOCALES)[number];
type Catalog = Record<string, unknown>;

const MESSAGES_DIR = path.join(process.cwd(), "src", "i18n", "messages");
const loadCatalog = (code: string): Catalog =>
  JSON.parse(fs.readFileSync(path.join(MESSAGES_DIR, `${code}.json`), "utf8"));
const EN = loadCatalog("en");

function lookup(catalog: Catalog, dottedKey: string): unknown {
  return dottedKey
    .split(".")
    .reduce<unknown>((node, key) => (node as Record<string, unknown> | undefined)?.[key], catalog);
}

/** The locale's text for a key; fails if the catalog has no translation of its own for it. */
function localized(code: string, dottedKey: string): string {
  const value = lookup(loadCatalog(code), dottedKey);
  const english = lookup(EN, dottedKey);
  expect(typeof value, `${code} has ${dottedKey}`).toBe("string");
  expect(value, `${code} translates ${dottedKey}`).not.toBe(english);
  return value as string;
}

/**
 * Chooses the language the way the language selector does (src/shared/lib/persistLocale.ts): the
 * `NEXT_LOCALE` cookie the server reads, plus the localStorage copy that LocaleAutoDetect trusts
 * over the cookie. With the cookie alone, a visit made before (the English login) leaves "en" in
 * localStorage and the page switches back to English on load.
 */
async function useLocale(context: BrowserContext, code: string) {
  const baseURL = test.info().project.use.baseURL;
  if (!baseURL) throw new Error("playwright.config.ts sets use.baseURL");
  await context.addCookies([{ name: "NEXT_LOCALE", value: code, url: baseURL }]);
  await context.addInitScript((value) => {
    try {
      window.localStorage.setItem("NEXT_LOCALE", value);
    } catch {
      // about:blank and sandboxed frames have no storage; the app origin does.
    }
  }, code);
}

async function expectLocaleDocument(page: Page, locale: Locale) {
  await expect(page.locator("html")).toHaveAttribute("lang", locale.code);
  await expect(page.locator("html")).toHaveAttribute("dir", locale.dir);
}

async function expectNoLeakedKeys(page: Page) {
  const text = await page.locator("body").innerText();
  expect(text).not.toContain("__MISSING__");
  expect(text).not.toMatch(/\b(?:publicSystem|onboarding|common)\.[A-Za-z0-9]+/);
}

test.describe("Locale flows outside English (KEA-10562)", () => {
  for (const locale of LOCALES) {
    test(`${locale.code} (${locale.kind}): status and not-found pages render in the locale`, async ({
      page,
      context,
    }) => {
      await useLocale(context, locale.code);

      await page.goto("/500");
      await expectLocaleDocument(page, locale);
      await expect(
        page.getByRole("heading", {
          name: localized(locale.code, "publicSystem.statusPages.500.title"),
          exact: true,
        })
      ).toBeVisible();
      await expect(page.locator('a[href="/dashboard/health"]').first()).toContainText(
        localized(locale.code, "publicSystem.statusPages.500.primaryAction")
      );
      await expectNoLeakedKeys(page);

      await page.goto("/route-that-does-not-exist");
      await expectLocaleDocument(page, locale);
      await expect(
        page.getByRole("heading", {
          name: localized(locale.code, "publicSystem.notFound.title"),
          exact: true,
        })
      ).toBeVisible();
      await expectNoLeakedKeys(page);
    });

    test(`${locale.code} (${locale.kind}): onboarding welcome step renders in the locale`, async ({
      page,
      context,
    }) => {
      // Log in first, in English: the helper finds the wizard's skip button by its English name.
      await gotoDashboardRoute(page, "/dashboard");
      await useLocale(context, locale.code);
      // An earlier spec may have finished setup; the wizard redirects away when setupComplete.
      await page.route("**/api/settings", async (route) => {
        const response = await route.fetch();
        const settings = await response.json();
        await route.fulfill({ response, json: { ...settings, setupComplete: false } });
      });

      await page.goto("/dashboard/onboarding");
      await expectLocaleDocument(page, locale);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: localized(locale.code, "onboarding.welcome"),
          exact: true,
        })
      ).toBeVisible();
      await expect(
        page.getByText(localized(locale.code, "onboarding.welcomeDesc"), { exact: true })
      ).toBeVisible();
      await expect(
        page.getByRole("button", {
          name: localized(locale.code, "onboarding.skipWizard"),
          exact: true,
        })
      ).toBeVisible();
      await expectNoLeakedKeys(page);
    });
  }
});
