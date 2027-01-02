"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Input, Modal } from "@/shared/components";
import { Spinner } from "@/shared/components/Loading";

type LoginState = { status: string; error?: string; loggedIn?: boolean };

const POLL_MS = 2_000;

async function request(connectionId: string, method: string, body?: object) {
  const response = await fetch(`/api/providers/${encodeURIComponent(connectionId)}/quota-login`, {
    method,
    cache: "no-store",
    ...(body
      ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error?.message || `HTTP ${response.status}`);
  return data;
}

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** One login: its address while it runs, and how it went. */
function useQuotaLogin(connectionId: string, onLogin?: () => void) {
  const [authUrl, setAuthUrl] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [login, setLogin] = useState<LoginState | null>(null);
  const isWaiting = login?.status === "waiting" || login?.status === "working";

  function show(next: LoginState) {
    setLogin(next);
    if (next.status !== "done") return;
    setIsOpen(false);
    onLogin?.();
  }

  async function start() {
    // Opened before the request: a browser blocks a tab that no click opens.
    const tab = window.open("", "_blank");
    setLogin({ status: "waiting" });
    try {
      const { authUrl: url } = await request(connectionId, "POST", {});
      setAuthUrl(url);
      setIsOpen(true);
      if (tab) {
        tab.opener = null;
        tab.location.href = url;
      }
    } catch (error) {
      tab?.close();
      setLogin({ status: "failed", error: messageOf(error) });
    }
  }

  async function complete(callbackUrl: string) {
    setLogin({ status: "working" });
    try {
      show(await request(connectionId, "POST", { callbackUrl }));
    } catch (error) {
      // The login still waits, so another address can be tried.
      setLogin({ status: "waiting", error: messageOf(error) });
    }
  }

  const onAnswer = useEffectEvent(show);

  // The login page stays open in its tab, so a closed window here does not end the login.
  useEffect(() => {
    if (!authUrl || !isWaiting) return;
    let isCurrent = true;
    const timer = setInterval(async () => {
      const next = await request(connectionId, "GET").catch(() => null);
      if (isCurrent && next && next.status !== "waiting") onAnswer(next);
    }, POLL_MS);
    return () => {
      isCurrent = false;
      clearInterval(timer);
    };
  }, [authUrl, isWaiting, connectionId]);

  return { authUrl, isOpen, login, isWaiting, start, complete, close: () => setIsOpen(false) };
}

/** Takes the address that the browser of another machine could not open. */
function AddressForm({ onComplete }: { onComplete: (address: string) => void }) {
  const t = useTranslations("providers.quotaLogin");
  const [address, setAddress] = useState("");
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        onComplete(address);
      }}
    >
      <Input
        label={t("address")}
        hint={t("addressHint")}
        value={address}
        onChange={(event) => setAddress(event.target.value)}
        placeholder="http://127.0.0.1:12345/oauth/callback?code=..."
        autoComplete="off"
        spellCheck={false}
      />
      <Button type="submit" size="sm" disabled={!address.trim()} className="self-start">
        {t("complete")}
      </Button>
    </form>
  );
}

/** The browser login that lets OmniRoute read the quota of one Token Plan connection. */
export function TokenPlanQuotaLogin({
  connectionId,
  onLogin,
}: {
  connectionId: string;
  /** Called after a login, to read the quota again. */
  onLogin?: () => void;
}) {
  const t = useTranslations("providers.quotaLogin");
  const { authUrl, isOpen, login, isWaiting, start, complete, close } = useQuotaLogin(
    connectionId,
    onLogin
  );
  const alert = login?.error && (
    <p role="alert" className="text-xs text-error">
      {login.error}
    </p>
  );
  const waiting = isWaiting && (
    <p role="status" className="flex items-center gap-2 text-xs text-text-muted">
      <Spinner decorative size="xs" />
      {t("waiting")}
    </p>
  );

  return (
    <>
      <Button size="sm" variant="outline" icon="login" className="text-xs" onClick={start}>
        {t("start")}
      </Button>
      {login?.status === "done" && (
        <span role="status" className="text-xs text-success">
          {t("done")}
        </span>
      )}
      {!isOpen && waiting}
      {!isOpen && alert}
      <Modal isOpen={isOpen} onClose={close} title={t("title")} size="sm">
        <div className="flex flex-col gap-4 text-sm">
          <p>{t("intro")}</p>
          <a
            href={authUrl}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-2"
          >
            {t("open")}
          </a>
          {waiting}
          {alert}
          {isWaiting ? (
            <AddressForm onComplete={complete} />
          ) : (
            <Button size="sm" className="self-start" onClick={start}>
              {t("start")}
            </Button>
          )}
        </div>
      </Modal>
    </>
  );
}

/** The login beside the message of a connection whose quota cannot be read. */
export function TokenPlanQuotaPrompt(props: {
  providerId: string;
  connectionId?: string;
  message: string | null;
  onLogin?: () => void;
}) {
  const { providerId, connectionId, message, onLogin } = props;
  if (!message || !connectionId || providerId !== "qwen-cloud-token-plan") return null;
  return <TokenPlanQuotaLogin connectionId={connectionId} onLogin={onLogin} />;
}

/** The login in the connection settings, where it can also be ended. */
export function TokenPlanQuotaLoginSetting({ connectionId }: { connectionId?: string }) {
  const t = useTranslations("providers.quotaLogin");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const [reads, setReads] = useState(0);

  useEffect(() => {
    if (!connectionId) return;
    let isCurrent = true;
    request(connectionId, "GET").then(
      ({ loggedIn }) => isCurrent && setIsLoggedIn(loggedIn === true),
      (reason) => isCurrent && setError(messageOf(reason))
    );
    return () => {
      isCurrent = false;
    };
  }, [connectionId, reads]);

  async function end() {
    setError("");
    try {
      await request(connectionId!, "DELETE");
      setIsLoggedIn(false);
    } catch (reason) {
      setError(messageOf(reason));
    }
  }

  function readAgain() {
    setError("");
    setReads(reads + 1);
  }

  if (!connectionId) return <p className="text-xs text-text-muted">{t("saveFirst")}</p>;
  const alert = error && (
    <p role="alert" className="text-xs text-error">
      {error}
    </p>
  );
  // A status that could not be read is not a missing login.
  if (isLoggedIn === null) {
    if (!alert) return <Spinner size="xs" />;
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm">{t("unread")}</span>
        {alert}
        <Button size="sm" variant="outline" icon="refresh" className="text-xs" onClick={readAgain}>
          {t("retry")}
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm">{t(isLoggedIn ? "loggedIn" : "loggedOut")}</span>
      {isLoggedIn ? (
        <Button size="sm" variant="outline" icon="logout" className="text-xs" onClick={end}>
          {t("end")}
        </Button>
      ) : (
        <TokenPlanQuotaLogin connectionId={connectionId} onLogin={() => setIsLoggedIn(true)} />
      )}
      {alert}
    </div>
  );
}
