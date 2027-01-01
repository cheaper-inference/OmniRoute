"use client";

import Icon from "@/shared/components/Icon";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import {
  runCodexDeviceFlow,
  CodexDeviceFlowError,
  type CodexUserCode,
} from "@/lib/oauth/codexDeviceFlow";

type Status = "validating" | "ready" | "starting" | "awaiting" | "saving" | "success" | "error";

/**
 * Drives the public Codex device flow entirely in the visitor's browser
 * (auth.openai.com blocks datacenter IPs but allows CORS), then posts the final
 * tokens back to the ticket-gated completion endpoint for persistence.
 */
export default function CodexConnectClient({ token }: { token: string }) {
  const t = useTranslations("auth");
  const tc = useTranslations("common");
  const [status, setStatus] = useState<Status>("validating");
  const [error, setError] = useState<string | null>(null);
  const [userCode, setUserCode] = useState<CodexUserCode | null>(null);
  const { copied, copy } = useCopyToClipboard();
  const abortRef = useRef<AbortController | null>(null);

  // Validate the link on load so we can show "ready" vs "expired" before starting.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/codex/connect/${token}`);
        if (cancelled) return;
        if (res.ok) {
          setStatus("ready");
        } else {
          const data = await res.json().catch(() => ({}));
          setError(extractApiErrorMessage(data, t("codexLinkInvalidOrExpired")));
          setStatus("error");
        }
      } catch {
        if (!cancelled) {
          setError(t("codexValidationServerError"));
          setStatus("error");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, t]);

  // Abort any in-flight device flow if the visitor leaves.
  useEffect(() => () => abortRef.current?.abort(), []);

  const start = useCallback(async () => {
    setError(null);
    setUserCode(null);
    setStatus("starting");

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const tokens = await runCodexDeviceFlow({
        signal: controller.signal,
        onUserCode: (uc) => {
          setUserCode(uc);
          setStatus("awaiting");
        },
      });

      setStatus("saving");
      const res = await fetch(`/api/codex/connect/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tokens),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.success) {
        setStatus("success");
      } else {
        setError(extractApiErrorMessage(data, t("codexSaveConnectionError")));
        setStatus("error");
      }
    } catch (err) {
      if (err instanceof CodexDeviceFlowError) {
        setError(
          err.code === "device_disabled"
            ? t("codexDeviceLoginDisabled")
            : err.code === "timeout"
              ? t("codexAuthorizationTimedOut")
              : err.code === "aborted"
                ? t("authenticationCancelled")
                : err.message
        );
      } else {
        setError(t("unexpectedAuthenticationError"));
      }
      setStatus("error");
    }
  }, [token, t]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-bg px-4 py-10">
      <Card padding="lg" className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-bg-subtle text-text-muted">
            <Icon name="key" size={28} />
          </div>
          <h1 className="ci-heading text-lg">{t("connectOpenAiCodexTitle")}</h1>
          <p className="mt-1 text-sm text-text-muted">{t("codexConnectDescription")}</p>
        </div>

        {status === "validating" && (
          <p className="text-center text-sm text-text-muted">{t("validatingCodexLink")}</p>
        )}

        {status === "ready" && (
          <div className="text-center">
            <p className="mb-4 text-sm text-text-muted">{t("codexGenerateCodeDescription")}</p>
            <Button onClick={start} icon="login" className="w-full">
              {t("startCodexFlow")}
            </Button>
          </div>
        )}

        {status === "starting" && (
          <p className="text-center text-sm text-text-muted">{t("requestingOpenAiCode")}</p>
        )}

        {status === "awaiting" && userCode && (
          <div className="space-y-4">
            <p className="text-sm text-text-muted">{t("codexVerificationInstructions")}</p>

            <div className="rounded-lg border border-border bg-bg-subtle p-3">
              <p className="mb-1 text-xs text-text-muted">{t("yourCode")}</p>
              <div className="flex items-center justify-between gap-2">
                <code className="text-lg font-semibold tracking-widest text-text-main">
                  {userCode.userCode}
                </code>
                <Button
                  size="sm"
                  variant="secondary"
                  icon="content_copy"
                  onClick={() => copy(userCode.userCode, "code")}
                >
                  {copied === "code" ? tc("copied") : tc("copy")}
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                className="flex-1"
                icon="open_in_new"
                onClick={() => window.open(userCode.verificationUri, "_blank", "noopener")}
              >
                {t("openVerificationPage")}
              </Button>
              <Button
                variant="secondary"
                icon="link"
                onClick={() => copy(userCode.verificationUri, "url")}
              >
                {copied === "url" ? tc("copied") : t("copyUrlShort")}
              </Button>
            </div>

            <p className="text-center text-xs text-text-muted">{t("waitingForAuthorization")}</p>
          </div>
        )}

        {status === "saving" && (
          <p className="text-center text-sm text-text-muted">{t("savingConnection")}</p>
        )}

        {status === "success" && (
          <div className="text-center">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-success-bg text-success">
              <Icon name="check_circle" size={26} />
            </div>
            <p className="font-medium text-text-main">{t("codexConnected")}</p>
            <p className="mt-1 text-sm text-text-muted">{t("codexConnectionRegistered")}</p>
          </div>
        )}

        {status === "error" && (
          <div className="text-center">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-error-bg text-error">
              <Icon name="error" size={26} />
            </div>
            <p className="mb-4 text-sm text-text-muted">{error}</p>
            <Button variant="secondary" icon="refresh" onClick={start} className="w-full">
              {t("tryAgain")}
            </Button>
          </div>
        )}
      </Card>
    </main>
  );
}
