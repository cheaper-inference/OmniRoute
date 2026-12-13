"use client";

import { useSyncExternalStore } from "react";
import Button from "@/shared/components/Button";

function subscribeSecureContext(): () => void {
  return () => {};
}

function secureContextSnapshot(): boolean {
  return window.isSecureContext === true;
}

function secureContextServerSnapshot(): boolean {
  return false;
}

/** The passkey button under the password form; WebAuthn needs a secure context. */
export function PasskeySignIn(props: {
  available: boolean;
  passwordAllowed: boolean;
  loading: boolean;
  onSignIn: () => void;
  t: (key: string) => string;
}) {
  const { available, passwordAllowed, loading, onSignIn, t } = props;
  const secureContext = useSyncExternalStore(
    subscribeSecureContext,
    secureContextSnapshot,
    secureContextServerSnapshot
  );
  if (!available) return null;
  if (!secureContext)
    return <p className="mt-4 text-sm text-text-muted">{t("passkeyNeedsHttps")}</p>;
  return (
    <div className="mt-4">
      <Button
        type="button"
        variant={passwordAllowed ? "secondary" : "primary"}
        icon="passkey"
        className="w-full h-11 text-sm"
        loading={loading}
        onClick={onSignIn}
      >
        {t("signInWithPasskey")}
      </Button>
      {!passwordAllowed ? (
        <p className="mt-3 text-xs text-text-muted">{t("passkeyOnlyHint")}</p>
      ) : null}
    </div>
  );
}
