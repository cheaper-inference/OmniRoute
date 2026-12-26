"use client";

import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import { OAUTH_CALLBACK_STORAGE_KEY } from "@/shared/utils/oauthCallbackStorage";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

/**
 * OAuth Callback Page
 *
 * Reads URL params via window.location.search (not useSearchParams) to avoid
 * the Next.js Suspense boundary requirement, which can delay hydration in popup
 * windows that navigate back from a cross-origin OAuth page (e.g. Google).
 * Sends the callback data back via three methods in order of reliability:
 *   1. postMessage to window.opener (may be null after COOP cross-origin nav)
 *   2. BroadcastChannel (same-origin, works across browsing context groups)
 *   3. localStorage storage event (works across browsing context groups)
 */
export default function CallbackPage() {
  const [status, setStatus] = useState<"processing" | "success" | "done" | "manual">("processing");
  const [currentUrl] = useState(() => (typeof window === "undefined" ? "" : window.location.href));
  const t = useTranslations("auth");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let code = params.get("code");
    const state = params.get("state");
    const error = params.get("error");
    const errorDescription = params.get("error_description");

    // Zed native-app sign-in: the redirect carries user_id + access_token and no
    // ?code= — the FULL URL is the exchange payload (zed-hosted's exchangeToken
    // parses and RSA-decrypts it server-side). Rewritten here from `/` by the
    // root page handler so the waiting OAuth modal receives it via the same
    // postMessage/BroadcastChannel/localStorage relay as every other provider.
    const zedAccessToken = params.get("access_token") || params.get("accessToken");
    if (!code && zedAccessToken && (params.get("user_id") || params.get("userId"))) {
      code = window.location.href;
    }

    // No `fullUrl`: the URL carries the same code/state the relay already sends, no consumer
    // reads that field, and it would persist the full redirect (including Zed's access token
    // when `code` is the URL) in the localStorage fallback.
    const callbackData = {
      code,
      state,
      error,
      errorDescription,
    };

    let sent = false;
    let openerSameOrigin = false;
    const queueStatusUpdate = (nextStatus: "processing" | "success" | "done" | "manual") => {
      queueMicrotask(() => setStatus(nextStatus));
    };

    if (window.opener) {
      try {
        openerSameOrigin = window.opener.location.origin === window.location.origin;
      } catch {
        openerSameOrigin = false;
      }
    }

    // Method 1: postMessage to opener (popup mode).
    // May be null when Google OAuth's COOP header severs the opener reference.
    //
    // Only relay {code, state} to a known-trusted target origin. A wildcard "*"
    // here would leak the OAuth code/state to a hostile opener — e.g. a page
    // that opened this callback URL in a popup to phish the code. The browser
    // delivers postMessage only when the opener's origin matches `targetOrigin`,
    // so iterating over an allowlist lets the same-origin parent and Codex's
    // fixed loopback helper receive it while silently dropping it for any other
    // origin. Methods 2 (BroadcastChannel) and 3 (localStorage) cover the
    // same-origin fallback when the opener was severed by COOP.
    const trustedTargetOrigins = [
      window.location.origin, // Same origin (dashboard popup mode).
      // Loopback hostname variants of the same port: the dashboard may be open
      // on 127.0.0.1:PORT while Zed's redirect (or vice versa) lands on
      // localhost:PORT — both names are the operator's own machine, so the
      // callback may be delivered to either. Same rationale as the 1455 entries.
      ...(window.location.port
        ? [`http://localhost:${window.location.port}`, `http://127.0.0.1:${window.location.port}`]
        : []),
      "http://localhost:1455", // Codex helper (fixed loopback port).
      "http://127.0.0.1:1455", // Same Codex helper, IPv4 literal form.
    ];
    if (window.opener) {
      for (const origin of trustedTargetOrigins) {
        try {
          window.opener.postMessage({ type: "oauth_callback", data: callbackData }, origin);
          sent = true;
        } catch (e) {
          console.log("postMessage failed:", e);
        }
      }
    }

    // Method 2: BroadcastChannel — works across browsing context groups for same origin.
    try {
      const channel = new BroadcastChannel("oauth_callback");
      channel.postMessage(callbackData);
      channel.close();
      sent = true;
    } catch (e) {
      console.log("BroadcastChannel failed:", e);
    }

    // Method 3: localStorage — triggers storage event in all same-origin windows,
    // regardless of browsing context group isolation from COOP. Skip it after a direct
    // channel succeeded: the code/state are credential-bearing, and a stale entry would
    // otherwise linger when no receiver removes it.
    if (!sent) {
      try {
        localStorage.setItem(
          OAUTH_CALLBACK_STORAGE_KEY,
          JSON.stringify({ ...callbackData, timestamp: Date.now() })
        );
        sent = true;
      } catch (e) {
        console.log("localStorage failed:", e);
      }
    }

    if (sent && (code || error)) {
      if (window.opener && openerSameOrigin) {
        queueStatusUpdate("success");
        setTimeout(() => {
          window.close();
          // If close is prevented (browser policy), fall through to manual close prompt.
          setTimeout(() => setStatus("done"), 500);
        }, 1500);
      } else {
        // Opened as a tab, opener severed by COOP, or remote dashboard using a
        // loopback/tunnel callback. Keep the full URL visible as a manual fallback
        // in case the opener cannot receive the cross-origin postMessage.
        queueStatusUpdate("manual");
      }
    } else {
      // No code/error in URL or all send methods failed — show URL for manual copy.
      // Batch the URL and status update so they render together (React 18 auto-batching).
      queueStatusUpdate("manual");
    }
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <Card padding="lg" className="w-full max-w-md text-center">
        {status === "processing" && (
          <>
            <div className="size-16 mx-auto mb-4 rounded-full bg-bg-subtle flex items-center justify-center">
              <Spinner size="lg" label={t("processing")} className="text-text-muted" />
            </div>
            <h1 className="ci-heading text-xl mb-2">{t("processing")}</h1>
            <p className="text-text-muted">{t("pleaseWait")}</p>
          </>
        )}

        {(status === "success" || status === "done") && (
          <>
            <div className="size-16 mx-auto mb-4 rounded-full bg-success-bg flex items-center justify-center">
              <Icon name="check_circle" size={30} className="text-success" />
            </div>
            <h1 className="ci-heading text-xl mb-2">{t("authSuccess")}</h1>
            <p className="text-text-muted">
              {status === "success" ? t("windowWillClose") : t("closeTabNow")}
            </p>
          </>
        )}

        {status === "manual" && (
          <>
            <div className="size-16 mx-auto mb-4 rounded-full bg-warning-bg flex items-center justify-center">
              <Icon name="info" size={30} className="text-warning" />
            </div>
            <h1 className="ci-heading text-xl mb-2">{t("copyUrl")}</h1>
            <p className="text-text-muted mb-4">{t("copyUrlManual")}</p>
            <div className="bg-bg-subtle border border-border rounded-lg p-3 text-left">
              <code className="text-xs break-all">{currentUrl}</code>
            </div>
          </>
        )}
      </Card>
    </main>
  );
}
