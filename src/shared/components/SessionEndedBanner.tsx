"use client";

import { useInsertionEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import { buttonVariants } from "@omniroute/ui-kit/button";
import Icon from "./Icon";

const LOGIN_STATE = "/api/settings/require-login";

/** The first-run wizard opens without a session. */
const isFirstRunWizard = (path: string | null) => !!path?.endsWith("/dashboard/onboarding");

/** Calls `onRefused` each time the management guard refuses a request for lack of a session. */
function watchRefusals(onRefused: () => void): () => void {
  const originalFetch = globalThis.fetch;
  const watchedFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const response = await originalFetch(input, init);
    // The question about the login state is not a page's request, and must not ask itself again.
    if (response.status === 401 && !String(input).endsWith(LOGIN_STATE)) {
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
    const response = await fetch(LOGIN_STATE, { cache: "no-store" });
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

  const inWizard = isFirstRunWizard(usePathname());
  // The wizard can sign the person in, so the notice waits for a new refusal after it.
  if (ended && inWizard) setEnded(false);

  // An insertion effect, so that the first requests of the page are watched too.
  useInsertionEffect(() => {
    let lastAnswer = false;
    let asked = 0;
    let answered = 0;
    let checking = false;
    let refusedAgain = false;

    const ask = async () => {
      const order = ++asked;
      const answer = await askWhetherSessionEnded();
      // A later question may have been answered first. This answer is then out of date.
      if (answer === null || order < answered) return;
      answered = order;
      lastAnswer = answer;
      setEnded(answer);
    };

    const stopWatching = watchRefusals(async () => {
      if (isFirstRunWizard(window.location.pathname)) return;
      // One question at a time. The session may have ended after the one under way was answered.
      refusedAgain = true;
      if (checking) return;
      checking = true;
      while (refusedAgain) {
        refusedAgain = false;
        await ask();
      }
      checking = false;
    });

    // The person may sign in again on another tab and come back to this one.
    const checkAgain = () => {
      if (lastAnswer || checking) void ask();
    };
    window.addEventListener("focus", checkAgain);
    return () => {
      stopWatching();
      window.removeEventListener("focus", checkAgain);
    };
  }, []);

  if (!ended || inWizard) return null;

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
