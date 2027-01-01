"use client";

// global-error replaces the root layout and does not inherit its global styles, fonts or
// theme (Next.js docs): the kit lockup and button need the stylesheet imported here, and the
// theme and palette are applied below from the same `theme` store the layout's pre-hydration
// script reads.
import "./globals.css";
import { NextIntlClientProvider, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
// Kit button straight from its module (no <Icon>/iconMap): this chunk ships on every page.
import { Button, buttonVariants } from "@omniroute/ui-kit/button";
import { DEFAULT_LOCALE, LOCALES, LOCALE_COOKIE } from "@/i18n/config";
import { OmniRouteLockup } from "@/shared/components/OmniRouteLogo";
import {
  DEFAULT_APPEARANCE_PALETTE,
  EDITIONS_APPEARANCE_VALUE,
  normalizeAppearancePalette,
  type AppearancePalette,
} from "@/shared/constants/appearancePalette";

/**
 * Global Error Page — FASE-04 Error Handling
 *
 * Root-level error boundary for unrecoverable errors.
 * This is the last resort — catches errors that the per-page
 * error.js boundaries don't handle.
 *
 * NOTE: this module must never statically import a full locale catalog
 * (`@/i18n/messages/en.json` is ~770 KB). Next.js includes the root
 * global-error chunk in the initial HTML of EVERY page, so a static import
 * ships the whole English catalog on every route. Only the handful of
 * `publicSystem.globalError` strings are needed up front — they live below
 * as `FALLBACK_EN_GLOBAL_ERROR` and are kept in sync with en.json by
 * `tests/unit/global-error-messages.test.ts`. Non-default locales load via
 * the dynamic import in the effect below (async chunk, fetched only when a
 * global error actually renders). Those generated chunks contain only the
 * error-boundary strings, so full catalogs stay outside the client graph.
 */

const FALLBACK_EN_GLOBAL_ERROR = {
  title: "Something went wrong",
  description: "An unexpected error occurred. This has been logged and our team will investigate.",
  detailsAriaLabel: "Error details",
  retryAriaLabel: "Retry loading the page",
  tryAgain: "Try Again",
  statusAriaLabel: "Open system status",
  systemStatus: "System Status",
} as const;

const FALLBACK_EN_MESSAGES = {
  publicSystem: { globalError: { ...FALLBACK_EN_GLOBAL_ERROR } },
};

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

function getCookieLocale() {
  const cookie = document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${LOCALE_COOKIE}=`));
  const locale = cookie?.slice(`${LOCALE_COOKIE}=`.length) || DEFAULT_LOCALE;
  return LOCALES.includes(locale) ? locale : DEFAULT_LOCALE;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Same resolution as THEME_BOOT_SCRIPT (persisted store → system; palette → Editions). */
function getStoredAppearance(): { dark: boolean; palette: AppearancePalette } {
  try {
    const stored = localStorage.getItem("theme");
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    const state = isRecord(parsed) && isRecord(parsed.state) ? parsed.state : undefined;
    const theme = state?.theme || "system";
    return {
      dark:
        theme === "dark" ||
        (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches),
      palette: normalizeAppearancePalette(state?.palette),
    };
  } catch {
    return { dark: false, palette: DEFAULT_APPEARANCE_PALETTE };
  }
}

function buildGlobalErrorMessages(localeMessages: Record<string, unknown>) {
  const publicSystem = localeMessages.publicSystem;
  const globalError = isRecord(publicSystem) ? publicSystem.globalError : undefined;
  const translated = isRecord(globalError)
    ? Object.fromEntries(
        Object.entries(globalError).filter(
          ([, value]) => typeof value === "string" && !value.startsWith("__MISSING__:")
        )
      )
    : {};

  return {
    publicSystem: {
      globalError: {
        ...FALLBACK_EN_GLOBAL_ERROR,
        ...translated,
      },
    },
  };
}

function GlobalErrorContent({ error, reset }: GlobalErrorProps) {
  const t = useTranslations("publicSystem");

  return (
    <main
      role="alert"
      aria-live="assertive"
      className="flex w-full max-w-lg flex-col items-center"
      aria-labelledby="global-error-title"
    >
      <div className="mb-6 flex justify-center">
        <OmniRouteLockup />
      </div>
      <h1 id="global-error-title" className="ci-heading mb-2 text-2xl">
        {t("globalError.title")}
      </h1>
      <p className="mb-6 max-w-[400px] text-[15px] leading-relaxed text-text-muted">
        {t("globalError.description")}
      </p>
      {process.env.NODE_ENV === "development" && error?.message && (
        <pre
          className="mb-6 max-w-[600px] overflow-auto rounded-lg border border-error/30 bg-error-bg p-4 text-left text-xs text-error"
          aria-label={t("globalError.detailsAriaLabel")}
        >
          {error.message}
        </pre>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={reset} aria-label={t("globalError.retryAriaLabel")}>
          {t("globalError.tryAgain")}
        </Button>
        <a
          href="/status"
          className={buttonVariants({ variant: "outline", size: "lg" })}
          aria-label={t("globalError.statusAriaLabel")}
        >
          {t("globalError.systemStatus")}
        </a>
      </div>
    </main>
  );
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  const [locale, setLocale] = useState<string>(DEFAULT_LOCALE);
  const [messages, setMessages] = useState<Record<string, unknown>>(FALLBACK_EN_MESSAGES);
  const [dark, setDark] = useState(false);
  const [palette, setPalette] = useState<AppearancePalette>(DEFAULT_APPEARANCE_PALETTE);

  useEffect(() => {
    void (async () => {
      await Promise.resolve();
      const appearance = getStoredAppearance();
      setDark(appearance.dark);
      setPalette(appearance.palette);
      const nextLocale = getCookieLocale();
      setLocale(nextLocale);
      if (nextLocale === DEFAULT_LOCALE) return;
      try {
        const mod: unknown = await import(`../i18n/global-error-messages/${nextLocale}.json`);
        if (isRecord(mod) && isRecord(mod.default)) {
          setMessages(buildGlobalErrorMessages(mod.default));
        }
      } catch {
        setMessages(FALLBACK_EN_MESSAGES);
      }
    })();
  }, []);

  return (
    <html
      lang={locale}
      className={dark ? "ci-theme ci-scrollbars dark" : "ci-theme ci-scrollbars"}
      data-theme={dark ? "dark" : "light"}
      data-ci-appearance={palette === "classic" ? undefined : EDITIONS_APPEARANCE_VALUE}
      style={{ colorScheme: dark ? "dark" : "light" }}
      suppressHydrationWarning
    >
      <body className="m-0 flex min-h-screen flex-col items-center justify-center bg-bg p-6 text-center font-sans text-text-main antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <GlobalErrorContent error={error} reset={reset} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
