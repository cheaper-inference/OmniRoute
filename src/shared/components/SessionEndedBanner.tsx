"use client";

import { useEffect, useInsertionEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import { buttonVariants } from "@omniroute/ui-kit/button";
import Icon from "./Icon";

/** Calls `onRefused` each time the management guard refuses a request for lack of a session. */
function watchRefusals(onRefused: () => void): () => void {
  const originalFetch = globalThis.fetch;
  const watchedFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const response = await originalFetch(input, init);
    if (response.status === 401) {
      // A copy, because the page still reads the body to show its own message.
      void response
        .clone()
        .json()
        .then((body) => body?.error?.code === "AUTH_001" && onRefused())
        .catch(() => {});
    }
    return response;
  }) as typeof fetch;
  globalThis.fetch = watchedFetch;
  return () => {
    if (globalThis.fetch === watchedFetch) globalThis.fetch = originalFetch;
  };
}

/** `null` when the server did not say. */
async function askWhetherSessionEnded(): Promise<boolean | null> {
  try {
    const response = await fetch("/api/settings/require-login", { cache: "no-store" });
    const state = await response.json();
    if (typeof state.authenticated !== "boolean" || state.settingsUnavailable) return null;
    // A new install has neither, and opens the dashboard on this machine without a session.
    const canSignIn = state.hasPassword || state.oidcEnabled;
    return state.requireLogin && canSignIn && !state.authenticated;
  } catch {
    return null;
  }
}

/**
 * Says once, at the top of the dashboard, that the login session ended while the page was open.
 * The page stays as it is, so the person can still copy what they typed.
 *
 * A refusal alone does not prove it: with the login turned off, or before the first password is set,
 * some routes still refuse a visitor who never signed in. The login state decides.
 */
export default function SessionEndedBanner() {
  const [ended, setEnded] = useState(false);
  const t = useTranslations("common");

  // An insertion effect, so that the first requests of the page are watched too.
  useInsertionEffect(() => {
    let asking = false;
    return watchRefusals(async () => {
      // The first-run wizard opens without a session.
      if (asking || window.location.pathname.endsWith("/dashboard/onboarding")) return;
      asking = true;
      const answer = await askWhetherSessionEnded();
      asking = false;
      if (answer !== null) setEnded(answer);
    });
  }, []);

  // The person may sign in again on another tab and come back to this one.
  useEffect(() => {
    if (!ended) return;
    const checkAgain = async () => {
      if ((await askWhetherSessionEnded()) === false) setEnded(false);
    };
    window.addEventListener("focus", checkAgain);
    return () => window.removeEventListener("focus", checkAgain);
  }, [ended]);

  if (!ended) return null;

  // The same strip as MaintenanceBanner. It cannot be dismissed: nothing works until the login.
  return (
    <Alert
      variant="warning"
      layout="inline"
      icon={<Icon name="warning" size={16} />}
      description={t("sessionEnded")}
      actions={
        <Link href="/login" className={buttonVariants({ size: "sm" })}>
          {t("signInAgain")}
        </Link>
      }
      dismissible={false}
      className="rounded-none border-x-0 border-t-0"
    />
  );
}
