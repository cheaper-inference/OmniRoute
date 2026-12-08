"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LOCALES, LOCALE_ALIASES, LOCALE_COOKIE } from "@/i18n/config";
import { detectBrowserLocale } from "@/i18n/detectBrowserLocale";
import { persistLocale, readStoredLocale } from "@/shared/lib/persistLocale";

function readLocaleCookie(): string | undefined {
  const prefix = `${LOCALE_COOKIE}=`;
  return document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(prefix))
    ?.slice(prefix.length);
}

/**
 * Restores the saved language when the locale cookie is missing or stale.
 * Detects the browser language when neither source has a preference.
 * Mounted once in the root layout so the cookie and server translations can
 * follow the browser preference after hydration.
 */
export function LocaleAutoDetect() {
  const router = useRouter();

  useEffect(() => {
    if (typeof navigator === "undefined") return;

    const cookieLocale = readLocaleCookie();
    const storedLocale = readStoredLocale();
    if (cookieLocale !== undefined && (!storedLocale || storedLocale === cookieLocale)) return;

    const locale =
      storedLocale ??
      detectBrowserLocale(navigator.languages ?? [navigator.language], LOCALES, LOCALE_ALIASES);
    if (!locale) return;

    const renderedLocale = document.documentElement.lang;
    persistLocale(locale);
    // Refresh only when the server rendered a different language. Refreshing
    // on every first visit can interrupt interactions and cause a visible flash.
    if (renderedLocale === locale) return;
    router.refresh();
    // Locale reconciliation runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
