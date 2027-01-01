"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import CodePreview from "@/shared/components/CodePreview";
import { ChoiceCard } from "@omniroute/ui-kit/onboarding-patterns";
import { RadioGroup } from "@omniroute/ui-kit/radio-group";
import {
  FIRST_RUN_SIDEBAR_PRESET,
  SIDEBAR_SETTINGS_UPDATED_EVENT,
  buildSidebarPresetPatch,
  isSidebarUncustomized,
} from "@/shared/constants/sidebarVisibility";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Checkbox from "@/shared/components/Checkbox";
import Icon from "@/shared/components/Icon";
import Input from "@/shared/components/Input";
import { Spinner } from "@/shared/components/Loading";
import { cn } from "@/shared/utils/cn";
import { useDisplayBaseUrl } from "@/shared/hooks";
import { DEFAULT_PLACEHOLDER_PASSWORD } from "@/shared/constants/insecureDefaultPasswords";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import { FreeProviderOnboardingCard } from "./steps/FreeProviderOnboardingCard";
import { TierTour } from "./steps/TierTour";

const STEP_IDS = ["welcome", "tiers", "security", "provider", "test", "done"];
const STEP_ICONS = ["waving_hand", "layers", "lock", "dns", "play_circle", "check_circle"];

type CommonProvider = {
  id: string;
  name: string;
  color: string;
  /** What a custom address looks like. A provider without one is added at its own address. */
  urlExample?: string;
};

const COMMON_PROVIDERS: CommonProvider[] = [
  { id: "openai", name: "OpenAI", color: "#10A37F", urlExample: "https://api.openai.com/v1" },
  {
    id: "anthropic",
    name: "Anthropic",
    color: "#D97757",
    urlExample: "https://api.anthropic.com/v1/messages",
  },
  { id: "gemini", name: "Google AI", color: "#4285F4" },
  { id: "openrouter", name: "OpenRouter", color: "#6B21A8" },
  { id: "groq", name: "Groq", color: "#F55036", urlExample: "https://api.groq.com/openai/v1" },
  { id: "mistral", name: "Mistral", color: "#FF7000", urlExample: "https://api.mistral.ai/v1" },
];

/**
 * First-run setup wizard (welcome, tiers, security, provider, test, done).
 *
 * The Security step offers to set the management password only while none exists; when one is
 * already configured (an earlier, unfinished run of the wizard, or this run), it confirms that and
 * continues without writing login settings (#19211).
 *
 * @returns the wizard page
 */
export default function OnboardingWizard() {
  const router = useRouter();
  const t = useTranslations("onboarding");
  const tc = useTranslations("common");
  const baseUrl = useDisplayBaseUrl();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const apiEndpoint = `${baseUrl}/api/v1`;

  // Security step state
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [skipSecurity, setSkipSecurity] = useState(false);
  // #19211: a password set on an earlier, unfinished run of the wizard. The step then only
  // confirms it; replacing it needs the current password, which Settings asks for.
  const [passwordAlreadySet, setPasswordAlreadySet] = useState(false);
  // The password in force is the well-known default password (CHANGEME): the step asks for
  // a real one instead of confirming it, proving the current password with the placeholder.
  const [passwordIsDefault, setPasswordIsDefault] = useState(false);

  // #14296: fresh Docker/NAT-forwarded installs (peer isn't 127.0.0.1) hit a
  // 401 on the bootstrap writes below until the operator supplies the
  // one-shot token the server printed to its log.
  const [bootstrapToken, setBootstrapToken] = useState("");
  const [needsBootstrapToken, setNeedsBootstrapToken] = useState(false);

  // Provider step state
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [providerUrl, setProviderUrl] = useState("");
  const [providerKey, setProviderKey] = useState("");
  const [providerName, setProviderName] = useState("");
  // The connection added in this run. The test step tests it, not whichever is listed first.
  const [addedConnectionId, setAddedConnectionId] = useState("");

  // Test step state
  const [testStatus, setTestStatus] = useState("idle"); // idle, testing, success, error
  const [testMessage, setTestMessage] = useState("");

  // Check if setup is already complete
  useEffect(() => {
    /**
     * Redirect to the dashboard when setup is already complete; otherwise learn whether a
     * management password already exists (fail-safe or failed reads keep the password form).
     * @returns resolves once loading can end
     */
    const checkSetup = async () => {
      try {
        const res = await fetch("/api/settings");
        if (res.ok) {
          const settings = await res.json();
          if (settings.setupComplete) {
            router.replace("/dashboard");
            return;
          }
        }
      } catch {
        // Continue with setup
      }
      try {
        const res = await fetch("/api/settings/require-login");
        if (res.ok) {
          const loginSettings = await res.json();
          // One-way: a password set earlier in this run must not be "unset" by a later read.
          // A failed server read answers hasPassword:true as a fail-safe; that is not a password.
          if (loginSettings?.hasPassword === true && loginSettings?.settingsUnavailable !== true) {
            if (loginSettings?.passwordIsDefault === true) setPasswordIsDefault(true);
            else setPasswordAlreadySet(true);
          }
        }
      } catch {
        // Unknown: keep the password form, as before
      }
      setLoading(false);
    };
    checkSetup();
  }, [router]);

  const STEPS = STEP_IDS.map((id, i) => ({
    id,
    title: t(id === "done" ? "ready" : id),
    icon: STEP_ICONS[i],
  }));

  const currentStep = STEPS[step];
  const urlExample = COMMON_PROVIDERS.find((p) => p.id === selectedProvider)?.urlExample;
  const isLastStep = step === STEPS.length - 1;

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const [errorMessage, setErrorMessage] = useState("");

  // #14296: attach the operator-supplied bootstrap token when we have one —
  // required only for a non-loopback (e.g. Docker/NAT-forwarded) caller
  // completing a fresh install; a no-op header on every other install.
  const bootstrapHeaders = (base: Record<string, string> = {}) =>
    bootstrapToken ? { ...base, "x-omniroute-bootstrap-token": bootstrapToken } : base;

  // Returns true when the caller should stop (a bootstrap-token prompt was
  // shown), false when the response was a "real" failure to report normally.
  const handleBootstrapAuthFailure = (res: Response): boolean => {
    if (res.status === 401 && !bootstrapToken) {
      setNeedsBootstrapToken(true);
      setErrorMessage(t("bootstrapTokenHelp"));
      return true;
    }
    return false;
  };

  /**
   * Security step submit: set the first management password and sign in, or, when skipping,
   * turn the login requirement off. Marks the password as set once the write succeeds.
   * @returns resolves after the step advanced or an error message was shown
   */
  const handleSetPassword = async () => {
    setErrorMessage("");
    if (skipSecurity) {
      // (#574) Explicitly disable requireLogin when skipping password setup
      try {
        const res = await fetch("/api/settings/require-login", {
          method: "POST",
          headers: bootstrapHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({ requireLogin: false }),
        });
        if (!res.ok) {
          if (!handleBootstrapAuthFailure(res)) setErrorMessage(t("failedSetPassword"));
          return;
        }
      } catch {
        setErrorMessage(t("connectionError"));
        return;
      }
      handleNext();
      return;
    }
    if (password !== confirmPassword) return;
    try {
      const res = await fetch("/api/settings/require-login", {
        method: "POST",
        headers: bootstrapHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          requireLogin: true,
          password,
          // Replacing the placeholder from a dashboard session still has to prove the current
          // password; the server verifies it against the stored hash like any other change.
          ...(passwordIsDefault ? { currentPassword: DEFAULT_PLACEHOLDER_PASSWORD } : {}),
        }),
      });
      if (!res.ok) {
        if (handleBootstrapAuthFailure(res)) return;
        const data = await res.json().catch(() => ({}));
        setErrorMessage(extractApiErrorMessage(data, t("failedSetPassword")));
        return;
      }
      // The password exists from here on: going Back must not offer to set it again (#19211).
      setPasswordAlreadySet(true);
      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!loginRes.ok) {
        const data = await loginRes.json().catch(() => ({}));
        setErrorMessage(extractApiErrorMessage(data, t("connectionError")));
        return;
      }
      handleNext();
    } catch {
      setErrorMessage(t("connectionError"));
    }
  };

  const handleAddProvider = async () => {
    if (!selectedProvider || !providerKey) return;
    setErrorMessage("");
    try {
      const provider = COMMON_PROVIDERS.find((p) => p.id === selectedProvider);
      const baseUrl = providerUrl.trim();
      const res = await fetch("/api/providers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: selectedProvider,
          name: providerName || provider?.name || selectedProvider,
          apiKey: providerKey,
          isActive: true,
          ...(baseUrl ? { providerSpecificData: { baseUrl } } : {}),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(extractApiErrorMessage(data, t("failedAddProvider")));
        return;
      }
      const created = await res.json().catch(() => ({}));
      setAddedConnectionId(created.connection?.id ?? "");
      // A result from before this add is about another connection.
      setTestStatus("idle");
      handleNext();
    } catch {
      setErrorMessage(t("connectionError"));
    }
  };

  const handleTestProvider = async () => {
    setTestStatus("testing");
    setTestMessage(t("testingConnection"));
    try {
      const res = await fetch("/api/providers");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      // Nothing added here (the step was skipped): test the first stored connection.
      const connectionId = addedConnectionId || data.connections?.[0]?.id;
      if (!connectionId) {
        setTestStatus("error");
        setTestMessage(t("noProviderFound"));
        return;
      }
      const testRes = await fetch(`/api/providers/${connectionId}/test`, { method: "POST" });
      const result = await testRes.json().catch(() => ({}));
      // The test answers 200 whenever it ran: a rejected key comes back as valid:false, and a
      // probe that could not check the key as skipped:true. Only a verified key is a success.
      if (testRes.ok && result.valid === true) {
        setTestStatus("success");
        setTestMessage(t("connectionSuccessful"));
      } else {
        setTestStatus("error");
        setTestMessage(extractApiErrorMessage(result, t("testFailed")));
      }
    } catch {
      setTestStatus("error");
      setTestMessage(t("couldNotTest"));
    }
  };

  const handleFinish = async () => {
    setErrorMessage("");
    try {
      // (#574) If no password was set during wizard, disable requireLogin
      // to prevent the user from being locked out on the login page
      const settings = await fetch("/api/settings/require-login")
        .then((r) => r.json())
        .catch(() => ({}));
      if (!settings.hasPassword) {
        const requireLoginRes = await fetch("/api/settings/require-login", {
          method: "POST",
          headers: bootstrapHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({ requireLogin: false }),
        });
        // #14296: this write used to be fire-and-forget, so a 401 from a
        // Docker/NAT-forwarded install silently left requireLogin untouched
        // and the wizard sailed on to setupComplete/dashboard anyway,
        // reproducing the reported redirect loop. Surface it instead.
        if (!requireLoginRes.ok && handleBootstrapAuthFailure(requireLoginRes)) return;
      }

      // A fresh install starts on the short Essentials sidebar instead of every entry. Only an
      // untouched sidebar is switched; the footer toggle brings the full menu back in one click.
      const currentSettings = await fetch("/api/settings")
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
      const sidebarPatch = isSidebarUncustomized(currentSettings)
        ? buildSidebarPresetPatch(FIRST_RUN_SIDEBAR_PRESET)
        : null;

      const patchRes = await fetch("/api/settings", {
        method: "PATCH",
        headers: bootstrapHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ ...(sidebarPatch ?? {}), setupComplete: true }),
      });
      if (!patchRes.ok) {
        if (handleBootstrapAuthFailure(patchRes)) return;
        setErrorMessage(t("connectionError"));
        return;
      }
      // The sidebar stays mounted across this client navigation: tell it the layout changed.
      if (sidebarPatch) {
        window.dispatchEvent(
          new CustomEvent(SIDEBAR_SETTINGS_UPDATED_EVENT, { detail: sidebarPatch })
        );
      }
    } catch {
      setErrorMessage(t("connectionError"));
      return;
    }
    router.push("/dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner label={tc("loading")} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Progress Indicator */}
        {/* Narrow below sm: 6 dots + 5 connectors must fit 390 px (F4). */}
        <ol
          aria-label={t("stepProgress")}
          className="flex items-center justify-center gap-1 sm:gap-2 mb-8"
        >
          {STEPS.map((s, i) => (
            <li
              key={s.id}
              className="flex items-center gap-1 sm:gap-2"
              aria-current={i === step ? "step" : undefined}
            >
              <span
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                  i < step
                    ? "bg-success-bg text-success"
                    : i === step
                      ? "bg-primary/20 text-primary ring-2 ring-primary/40"
                      : "bg-surface-2 text-text-muted"
                )}
              >
                {i < step ? <Icon name="check" size={16} /> : i + 1}
                <span className="sr-only">{s.title}</span>
              </span>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-3 sm:w-8 h-0.5 rounded-full transition-colors",
                    i < step ? "bg-success/40" : "bg-border"
                  )}
                />
              )}
            </li>
          ))}
        </ol>

        {/* Card */}
        <Card padding="lg" className="shadow-xl">
          {/* Step Header */}
          <div className="text-center mb-6">
            <Icon
              name={currentStep.icon}
              size={48}
              className={cn(
                "mx-auto mb-3 block",
                currentStep.id === "done" ? "text-success" : "text-primary"
              )}
            />
            {/* The step title is the page heading (the wizard has no PageHeader). */}
            <h1 className="text-2xl text-text-main">{currentStep.title}</h1>
            {currentStep.id === "tiers" && (
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-muted text-balance">
                {t("tier.subtitle")}
              </p>
            )}
          </div>

          {/* #14296: fresh-install bootstrap token prompt + generic errors —
              rendered above the step content so it applies regardless of
              which step's write actually failed (security step or the
              Finish/Skip-wizard buttons). */}
          {errorMessage && (
            <Alert
              variant="warning"
              className="mb-4"
              dismissLabel={tc("close")}
              onDismiss={() => setErrorMessage("")}
            >
              <p className="text-sm">{errorMessage}</p>
              {needsBootstrapToken && (
                <div className="mt-3 space-y-2">
                  <Input
                    type="text"
                    placeholder={t("bootstrapTokenLabel")}
                    aria-label={t("bootstrapTokenLabel")}
                    value={bootstrapToken}
                    onChange={(e) => setBootstrapToken(e.target.value)}
                  />
                  <Button
                    variant="primary"
                    onClick={isLastStep ? handleFinish : handleSetPassword}
                    disabled={!bootstrapToken}
                  >
                    {t("retry")}
                  </Button>
                </div>
              )}
            </Alert>
          )}

          {/* Step Content */}
          <div className="min-h-[200px]">
            {/* Welcome */}
            {currentStep.id === "welcome" && (
              <div className="text-center space-y-4">
                <p className="text-text-muted">{t("welcomeDesc")}</p>
                <div className="mt-6 grid grid-cols-3 gap-3 items-stretch">
                  {[
                    { icon: "swap_horiz", label: t("multiProvider") },
                    { icon: "monitoring", label: t("usageTracking") },
                    { icon: "shield", label: t("apiKeyMgmt") },
                  ].map((f) => (
                    <div
                      key={f.icon}
                      className="h-full bg-surface-2 rounded-xl p-3 text-center border border-border"
                    >
                      <div className="flex h-full flex-col items-center justify-center">
                        <Icon name={f.icon} size={24} className="text-primary mb-1 block" />
                        <span className="text-xs text-text-muted">{f.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tiers */}
            {currentStep.id === "tiers" && <TierTour />}

            {/* Security */}
            {currentStep.id === "security" && passwordAlreadySet && (
              <div className="space-y-4">
                <p className="text-sm text-text-muted text-center">{t("securityDesc")}</p>
                <p
                  role="status"
                  className="rounded-lg border border-success/30 bg-success-bg p-3 text-center text-sm text-success"
                >
                  {t("passwordAlreadySet")}
                </p>
              </div>
            )}
            {currentStep.id === "security" && !passwordAlreadySet && (
              <div className="space-y-4">
                <p className="text-sm text-text-muted text-center">{t("securityDesc")}</p>
                {passwordIsDefault && (
                  <p
                    role="status"
                    className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-center text-sm text-warning"
                  >
                    {t("passwordIsDefaultNotice")}
                  </p>
                )}
                <Checkbox
                  label={t("skipPassword")}
                  checked={skipSecurity}
                  onChange={(e) => setSkipSecurity(e.target.checked)}
                />
                {skipSecurity && (
                  <p className="text-xs text-warning text-center animate-in fade-in duration-200">
                    {t("securityDescSkipWarning")}
                  </p>
                )}
                {!skipSecurity && (
                  <div className="space-y-3">
                    {/* Caps Lock warning comes from the Input adapter (common.capsLockOn). */}
                    <Input
                      type="password"
                      placeholder={t("enterPassword")}
                      aria-label={t("enterPassword")}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <Input
                      type="password"
                      placeholder={t("confirmPasswordPlaceholder")}
                      aria-label={t("confirmPasswordPlaceholder")}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      error={
                        password && confirmPassword && password !== confirmPassword
                          ? t("passwordsMismatch")
                          : undefined
                      }
                    />
                  </div>
                )}
              </div>
            )}

            {/* Provider */}
            {currentStep.id === "provider" && (
              <div className="space-y-4">
                <p className="text-sm text-text-muted text-center">{t("providerDesc")}</p>
                {skipSecurity && (
                  <p
                    role="status"
                    className="rounded-lg border border-warning/30 bg-warning-bg p-3 text-center text-sm text-warning animate-in fade-in duration-200"
                  >
                    {t("providerRequiresPassword")}
                  </p>
                )}
                {!skipSecurity && <FreeProviderOnboardingCard />}
                {!skipSecurity && (
                  <div className="flex items-center gap-3 text-2xs text-text-muted">
                    <span className="h-px flex-1 bg-border" />
                    <span>{t("freeProviders.orUseApiKey")}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                )}
                {!skipSecurity && (
                  <RadioGroup
                    aria-label={t("providerDesc")}
                    value={selectedProvider ?? ""}
                    onValueChange={(id) => {
                      const provider = COMMON_PROVIDERS.find((p) => p.id === id);
                      setSelectedProvider(id);
                      setProviderUrl("");
                      if (provider) setProviderName(provider.name);
                    }}
                    className="[&_.ci-radio-group__items]:grid-cols-2 sm:[&_.ci-radio-group__items]:grid-cols-3 [&_.ci-radio-group__items]:gap-2"
                  >
                    {COMMON_PROVIDERS.map((p) => (
                      <ChoiceCard
                        key={p.id}
                        value={p.id}
                        title={p.name}
                        tone="accent"
                        className="text-xs"
                      />
                    ))}
                  </RadioGroup>
                )}
                {!skipSecurity && selectedProvider && (
                  <div className="space-y-3 mt-4">
                    <Input
                      type="password"
                      placeholder={t("apiKeyRequired")}
                      aria-label={t("apiKeyRequired")}
                      value={providerKey}
                      onChange={(e) => setProviderKey(e.target.value)}
                    />
                    {urlExample && (
                      <Input
                        type="text"
                        placeholder={t("customUrlOptional")}
                        aria-label={t("customUrlOptional")}
                        hint={urlExample}
                        value={providerUrl}
                        onChange={(e) => setProviderUrl(e.target.value)}
                      />
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Test */}
            {currentStep.id === "test" && (
              <div className="text-center space-y-4">
                <p className="text-sm text-text-muted">{t("testDesc")}</p>
                {testStatus === "idle" && (
                  <Button variant="primary" onClick={handleTestProvider}>
                    {t("runTest")}
                  </Button>
                )}
                {testStatus === "testing" && (
                  <div
                    role="status"
                    className="flex items-center justify-center gap-2 text-text-muted"
                  >
                    <Spinner decorative size="sm" />
                    <span className="text-sm">{testMessage}</span>
                  </div>
                )}
                {testStatus === "success" && (
                  <div className="flex items-center justify-center gap-2 text-success">
                    <Icon name="check_circle" size={20} />
                    <span className="text-sm">{testMessage}</span>
                  </div>
                )}
                {testStatus === "error" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2 text-warning">
                      <Icon name="warning" size={20} />
                      <span className="text-sm">{testMessage}</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={handleTestProvider}>
                      {t("retry")}
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Done */}
            {currentStep.id === "done" && (
              <div className="text-center space-y-4">
                <p className="text-text-muted">{t("doneDesc")}</p>
                <CodePreview
                  variant="surface"
                  filename={t("yourEndpoint")}
                  language=""
                  code={apiEndpoint}
                  copyLabel={tc("copy")}
                  copiedLabel={tc("copied")}
                  className="text-left"
                />
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <div>
              {step > 0 && !isLastStep && (
                <Button variant="ghost" onClick={handleBack}>
                  {tc("back")}
                </Button>
              )}
            </div>
            <div className="flex items-center gap-3">
              {!isLastStep && step > 0 && (
                <Button variant="ghost" onClick={handleNext}>
                  {t("skip")}
                </Button>
              )}
              {currentStep.id === "welcome" && (
                <Button variant="primary" onClick={handleNext}>
                  {t("getStarted")}
                </Button>
              )}
              {currentStep.id === "tiers" && (
                <Button variant="primary" onClick={handleNext}>
                  {t("continue")}
                </Button>
              )}
              {currentStep.id === "security" && passwordAlreadySet && (
                <Button variant="primary" onClick={handleNext}>
                  {t("continue")}
                </Button>
              )}
              {currentStep.id === "security" && !passwordAlreadySet && (
                <Button
                  variant="primary"
                  onClick={handleSetPassword}
                  disabled={!skipSecurity && (!password || password !== confirmPassword)}
                >
                  {skipSecurity ? t("skipAndContinue") : t("setPassword")}
                </Button>
              )}
              {currentStep.id === "provider" && !skipSecurity ? (
                <Button
                  variant="primary"
                  onClick={handleAddProvider}
                  disabled={!selectedProvider || !providerKey}
                >
                  {t("addProvider")}
                </Button>
              ) : null}
              {currentStep.id === "test" && (
                <Button variant="primary" onClick={handleNext}>
                  {testStatus === "success" ? t("continue") : t("skip")}
                </Button>
              )}
              {isLastStep && (
                <Button variant="primary" onClick={handleFinish}>
                  {t("goToDashboard")}
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Skip Wizard */}
        {!isLastStep && (
          <div className="text-center mt-4">
            <Button variant="ghost" size="sm" className="text-text-muted" onClick={handleFinish}>
              {t("skipWizard")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
