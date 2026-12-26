"use client";

import Icon from "@/shared/components/Icon";
import { OmniRouteLockup } from "@/shared/components/OmniRouteLogo";

import { useTranslations } from "next-intl";

import { useState, useEffect, useSyncExternalStore } from "react";
// Direct module imports, not the "@/shared/components" barrel: the barrel
// re-exports Sidebar/Header/composites (and transitively the whole dashboard
// shell) which would otherwise ship in the /login page chunks.
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Input from "@/shared/components/Input";
import { Spinner } from "@/shared/components/Loading";
import { Alert } from "@omniroute/ui-kit/alert";
import { useRouter } from "next/navigation";
import { withBasePath } from "@/shared/utils/basePath";
import { fetchLoginState } from "./loginState";
import { oidcLoginErrorKey } from "./oidcLoginError";
import { readLoginError, signInWithPasskey } from "./passkeyLogin";
import { PasskeySignIn } from "./PasskeySignIn";

// The OIDC callback opens this page with a full load, so its code never changes under it.
const subscribeNever = () => () => {};

export default function LoginPage() {
  const t = useTranslations("auth");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasPassword, setHasPassword] = useState<boolean | null>(null);
  const [setupComplete, setSetupComplete] = useState<boolean | null>(null);
  const [oidcEnabled, setOidcEnabled] = useState<boolean | null>(null);
  const [oidcDisablePasswordLogin, setOidcDisablePasswordLogin] = useState<boolean | null>(null);
  // Missing flags keep today's password form. The passkey button waits for an explicit true.
  const [passwordLoginAllowed, setPasswordLoginAllowed] = useState(true);
  const [passkeyAvailable, setPasskeyAvailable] = useState(false);
  const oidcErrorKey = useSyncExternalStore(
    subscribeNever,
    () => oidcLoginErrorKey(window.location.search),
    () => null
  );
  const [mounted, setMounted] = useState(false);
  // Opt-in TOTP: set when the password step answers `mfaRequired`.
  const [mfaStep, setMfaStep] = useState(false);
  const [mfaCode, setMfaCode] = useState("");
  const [nodeVersion, setNodeVersion] = useState(null);
  const [nodeCompatible, setNodeCompatible] = useState(true);
  const [serverStarting, setServerStarting] = useState(false);
  const [passwordStateUnknown, setPasswordStateUnknown] = useState(false);
  // Each "Try again" starts a new round of requests.
  const [checkRound, setCheckRound] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    const leaving = new AbortController();
    async function checkAuth() {
      const { state: data, gaveUp } = await fetchLoginState(leaving.signal, () =>
        setServerStarting(true)
      );
      if (leaving.signal.aborted) return;

      if (data) {
        if (data.nodeVersion) setNodeVersion(data.nodeVersion);
        if (data.nodeCompatible === false) setNodeCompatible(false);
        if (data.authenticated === true || data.requireLogin === false) {
          window.location.href = withBasePath("/dashboard");
          return;
        }
        setHasPassword(!!data.hasPassword);
        setSetupComplete(!!data.setupComplete);
        setOidcEnabled(!!data.oidcEnabled);
        setOidcDisablePasswordLogin(!!data.oidcDisablePasswordLogin);
        setPasswordLoginAllowed(data.passwordLoginAllowed !== false);
        setPasskeyAvailable(data.passkeyAvailable === true);
        setPasswordStateUnknown(data.settingsUnavailable === true);
      } else {
        setHasPassword(true);
        setSetupComplete(true);
        setOidcEnabled(false);
        setOidcDisablePasswordLogin(false);
        setPasswordStateUnknown(gaveUp);
      }
    }
    checkAuth();
    return () => leaving.abort();
  }, [router, checkRound]);

  const askServerAgain = () => {
    setPasswordStateUnknown(false);
    setHasPassword(null);
    setCheckRound((round) => round + 1);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      // The server answers now, so the notice above the form is out of date.
      if (res.status < 500) setPasswordStateUnknown(false);

      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data?.mfaRequired) {
          setMfaCode("");
          setMfaStep(true);
          return;
        }
        sessionStorage.setItem("omniroute_login_time", String(Date.now()));
        // An unfinished setup, such as a fresh install still on the well-known default password
        // (CHANGEME), lands in the first-run wizard instead of an empty dashboard.
        window.location.href = withBasePath(
          setupComplete === false ? "/dashboard/onboarding" : "/dashboard"
        );
      } else {
        const data = await res.json();
        // (#521) If no password is set, redirect to onboarding instead of showing an error
        if (data.needsSetup) {
          window.location.href = withBasePath("/dashboard/onboarding");
          return;
        }
        setError(readLoginError(data, t("invalidPassword")));
      }
    } catch (err) {
      setError(t("errorOccurredRetry"));
    } finally {
      setLoading(false);
    }
  };

  const handlePasskeyLogin = () =>
    void signInWithPasskey({
      text: { unavailable: t("passkeyUnavailable"), cancelled: t("passkeyCancelled") },
      setLoading,
      setError,
      onMfa: () => {
        setMfaCode("");
        setMfaStep(true);
      },
      onSuccess: () => {
        sessionStorage.setItem("omniroute_login_time", String(Date.now()));
        window.location.href = withBasePath("/dashboard");
      },
    });

  const handleMfaVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/mfa/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: mfaCode }),
      });

      if (res.ok) {
        sessionStorage.setItem("omniroute_login_time", String(Date.now()));
        window.location.href = withBasePath("/dashboard");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (data?.mfaExpired) {
        // The pending sign-in expired (5 min): start over from the password.
        setMfaStep(false);
        setPassword("");
      }
      setError(data?.error?.message || t("errorOccurredRetry"));
    } catch {
      setError(t("errorOccurredRetry"));
    } finally {
      setLoading(false);
    }
  };

  const nodeWarningBanner =
    !nodeCompatible && nodeVersion ? (
      <div className="w-full max-w-lg mx-auto mb-6 animate-in fade-in slide-in-from-top-2 duration-500">
        {/* The Node warning is a permanent banner: nothing on this page can resolve it. */}
        <Alert
          variant="critical"
          dismissible={false}
          icon={<Icon name="error" size={20} />}
          title={t("nodeIncompatibleTitle")}
          description={
            <>
              <p className="mb-3">{t("nodeIncompatibleDesc", { version: nodeVersion })}</p>
              <div className="rounded-control border border-border bg-bg-subtle px-4 py-3 font-mono text-sm">
                <div className="mb-1 flex items-center gap-2 text-text-muted">
                  <Icon name="terminal" size={14} />
                  <span className="text-xs">{t("nodeIncompatibleFixLabel")}</span>
                </div>
                <code className="text-text-main">nvm install 22 && nvm use 22</code>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-text-muted">
                <Icon name="info" size={14} />
                {t("nodeIncompatibleHint")}
              </p>
            </>
          }
        />
      </div>
    ) : null;
  const oidcErrorAlert =
    oidcErrorKey && !mfaStep ? (
      <Alert
        variant="critical"
        dismissible={false}
        className="mb-5"
        icon={<Icon name="error" size={20} />}
        description={t(oidcErrorKey)}
      />
    ) : null;
  const waitingText = serverStarting ? t("serverStarting") : t("loading");
  // One element for every screen below: brand-pages-static.test.ts allows one lockup per file.
  const brandLockup = <OmniRouteLockup />;

  if (
    hasPassword === null ||
    setupComplete === null ||
    oidcEnabled === null ||
    (oidcEnabled && oidcDisablePasswordLogin === null)
  ) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        {nodeWarningBanner}
        <div className="flex flex-col items-center gap-3">
          <Spinner size="lg" label={waitingText} />
          <span className="text-sm text-text-muted" aria-hidden="true">
            {waitingText}
          </span>
        </div>
      </div>
    );
  }

  if (!hasPassword && !setupComplete) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        {nodeWarningBanner}
        <div
          className={`w-full max-w-md transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="flex justify-center mb-8">{brandLockup}</div>
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-card bg-bg-subtle border border-border mb-6">
              <Icon name="rocket_launch" size={40} className="text-text-muted" />
            </div>
            <h1 className="ci-heading text-3xl">{t("welcome")}</h1>
            <p className="text-text-muted mt-2">{t("configureInstance")}</p>
          </div>

          {oidcErrorAlert}
          <Card padding="lg">
            <div className="text-center">
              <p className="text-text-muted leading-relaxed mb-6">{t("runOnboardingWizard")}</p>
              <Button
                variant="primary"
                className="w-full h-11 text-sm"
                onClick={() => router.push("/dashboard/onboarding")}
              >
                {t("startOnboarding")}
              </Button>
            </div>
          </Card>

          <p className="text-center text-xs text-text-muted mt-8">
            OmniRoute — {t("unifiedProxy")}
          </p>
        </div>
      </div>
    );
  }

  if (!hasPassword && setupComplete) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        {nodeWarningBanner}
        <div
          className={`w-full max-w-md transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="flex justify-center mb-8">{brandLockup}</div>
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-card bg-warning-bg border border-border mb-6">
              <Icon name="shield_person" size={40} className="text-warning" />
            </div>
            <h1 className="ci-heading text-3xl">{t("secureYourInstance")}</h1>
            <p className="text-text-muted mt-2">{t("passwordNotEnabled")}</p>
          </div>

          {oidcErrorAlert}
          <Card padding="lg">
            <div className="text-center">
              <p className="text-text-muted leading-relaxed mb-6">{t("setPasswordDescription")}</p>
              <Button
                variant="primary"
                className="w-full h-11 text-sm"
                onClick={() => router.push("/dashboard/onboarding")}
              >
                {t("configurePassword")}
              </Button>
            </div>
          </Card>

          <p className="text-center text-xs text-text-muted mt-8">
            OmniRoute — {t("unifiedAiApiProxy")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {nodeWarningBanner && (
        <div className="flex justify-center pt-6 px-6">{nodeWarningBanner}</div>
      )}
      <div className="flex-1 flex">
        <div className="flex-1 flex items-center justify-center p-6">
          <div
            className={`w-full max-w-sm transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Card padding="lg">
              <div className="mb-8">
                <div className="mb-8">{brandLockup}</div>
                <h1 className="ci-heading text-2xl">{t("signIn")}</h1>
                <p className="text-text-muted mt-1.5">
                  {mfaStep
                    ? t("mfaPrompt")
                    : oidcEnabled && oidcDisablePasswordLogin
                      ? t("continueWithOidc")
                      : t("enterPassword")}
                </p>
              </div>

              {oidcErrorAlert}
              {passwordStateUnknown && !mfaStep && (
                <Alert
                  role="alert"
                  variant="warning"
                  dismissible={false}
                  className="mb-5"
                  icon={<Icon name="warning" size={20} />}
                  description={t("passwordStateUnknown")}
                  actions={
                    <Button type="button" variant="secondary" size="sm" onClick={askServerAgain}>
                      {t("tryAgain")}
                    </Button>
                  }
                />
              )}

              {mfaStep ? (
                <form onSubmit={handleMfaVerify} className="space-y-5 w-full">
                  <Input
                    type="text"
                    inputMode="text"
                    autoComplete="one-time-code"
                    label={t("mfaCodeLabel")}
                    placeholder={t("mfaCodePlaceholder")}
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    required
                    autoFocus
                    maxLength={64}
                    inputClassName="tracking-widest"
                    error={error || undefined}
                    hint={t("mfaBackupCodeHint")}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full h-11 text-sm"
                    loading={loading}
                  >
                    {t("continue")}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full h-11 text-sm"
                    onClick={() => {
                      setMfaStep(false);
                      setMfaCode("");
                      setError("");
                    }}
                  >
                    {t("backToLogin")}
                  </Button>
                </form>
              ) : oidcEnabled && oidcDisablePasswordLogin ? (
                <div className="space-y-4">
                  <Button
                    type="button"
                    variant="primary"
                    icon="login"
                    className="w-full h-11 text-sm"
                    onClick={() => (window.location.href = withBasePath("/api/auth/oidc/login"))}
                  >
                    {t("continueWithOidc")}
                  </Button>
                </div>
              ) : (
                <>
                  {passwordLoginAllowed ? (
                    <form onSubmit={handleLogin} className="space-y-5 w-full">
                      <Input
                        type="password"
                        label={t("password")}
                        placeholder={t("enterPassword")}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoFocus
                        error={error || undefined}
                        hint={t("defaultPasswordHint")}
                      />

                      <Button
                        type="submit"
                        variant="primary"
                        className="w-full h-11 text-sm"
                        loading={loading}
                      >
                        {t("continue")}
                      </Button>
                    </form>
                  ) : (
                    <p className="text-sm text-text-muted">{t("passwordLoginDisabledRemote")}</p>
                  )}

                  <PasskeySignIn
                    available={passkeyAvailable}
                    passwordAllowed={passwordLoginAllowed}
                    loading={loading}
                    onSignIn={handlePasskeyLogin}
                    t={t}
                  />

                  {oidcEnabled && (
                    <div className="mt-4">
                      <Button
                        type="button"
                        variant="secondary"
                        icon="login"
                        className="w-full h-11 text-sm"
                        onClick={() =>
                          (window.location.href = withBasePath("/api/auth/oidc/login"))
                        }
                      >
                        {t("continueWithOidc")}
                      </Button>
                    </div>
                  )}
                </>
              )}

              {!oidcEnabled && (
                <div className="mt-6 pt-6 border-t border-border">
                  <a
                    href="/forgot-password"
                    className="text-sm text-text-muted hover:text-primary transition-colors"
                  >
                    {t("forgotPassword")}
                  </a>
                </div>
              )}
            </Card>
          </div>
        </div>

        <div className="hidden lg:flex lg:w-1/2 bg-bg-subtle border-l border-border items-center justify-center p-12">
          <div
            className={`max-w-md transition-all duration-700 delay-200 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="space-y-8">
              <div>
                <h2 className="ci-heading text-2xl mb-3">{t("unifiedAiApiProxy")}</h2>
                <p className="text-text-muted leading-relaxed">{t("unifiedAiApiProxyDesc")}</p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: "swap_horiz",
                    title: t("featureMultiProviderTitle"),
                    desc: t("featureMultiProviderDesc"),
                  },
                  {
                    icon: "speed",
                    title: t("featureLoadBalancingTitle"),
                    desc: t("featureLoadBalancingDesc"),
                  },
                  {
                    icon: "analytics",
                    title: t("featureUsageTrackingTitle"),
                    desc: t("featureUsageTrackingDesc"),
                  },
                ].map((item) => (
                  <div
                    key={item.icon}
                    className="flex items-start gap-4 p-4 rounded-card bg-surface border border-border"
                  >
                    <div className="w-10 h-10 rounded-control bg-bg-subtle flex items-center justify-center flex-shrink-0">
                      <Icon name={item.icon} size={20} className="text-text-muted" />
                    </div>
                    <div>
                      <h3 className="text-text-main">{item.title}</h3>
                      <p className="text-sm text-text-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
