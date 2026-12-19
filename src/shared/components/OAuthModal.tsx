"use client";

import { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo } from "react";
import Icon from "./Icon";
import {
  acceptsRelayedCallback,
  isCallbackStateAcceptable,
  MANUAL_CALLBACK_ONLY_PROVIDERS,
} from "./oauthCallbackState";
import { useTranslations } from "next-intl";
import { Tabs, TabsList, TabsTrigger } from "@omniroute/ui-kit/tabs";

import Modal from "./Modal";
import M365OAuthModal from "./M365OAuthModal";
import Button from "./Button";
import Input from "./Input";
import Textarea from "./Textarea";
import {
  OAuthDeviceCodePanel,
  OAuthLoopbackMismatchPanel,
  OAuthManualInputPanel,
} from "./OAuthModalPanels";
import { parseResponseBody, getErrorMessage } from "@/shared/utils/api";
import { isCredentialBlob, submitCredentialBlob } from "@/shared/components/oauthBlobSubmit";
import {
  looksLikeCodexSessionJson,
  parseCodexSessionJson,
} from "@/lib/oauth/utils/codexSessionImport";
import GheConfigStep from "@/shared/components/oauthModal/GheConfigStep";
import GitlabDuoSetupStep from "@/shared/components/oauthModal/GitlabDuoSetupStep";
import OAuthErrorStep from "@/shared/components/oauthModal/OAuthErrorStep";
import OAuthWaitingStep from "@/shared/components/oauthModal/OAuthWaitingStep";
import CopilotPolicyStep from "@/shared/components/oauthModal/CopilotPolicyStep";
import { getPasteTokenCopyKeys } from "@/shared/components/oauthModal/pasteTokenCopy";
import { isCodexPersonalAccessToken } from "@omniroute/open-sse/services/codexAccountHeaders.ts";
import { STENCIL_REDIRECT_URI } from "@omniroute/open-sse/config/stencilOAuth.ts";
import {
  isStencilAuthorizationCode,
  parseStencilCallback,
} from "@/lib/oauth/utils/stencilCallback";
import { parseGrokCliPasteToken } from "@/lib/oauth/utils/grokCliAuthJson";
import { buildGoogleLoopbackHint } from "@/lib/oauth/utils/googleLoopbackHint";
import { errorMessageFromBody } from "@/shared/utils/fetchError";
import {
  OAUTH_CALLBACK_STORAGE_KEY,
  readOAuthCallbackStorage,
} from "@/shared/utils/oauthCallbackStorage";
import {
  buildPkceLoopbackMismatchHint,
  type PkceLoopbackMismatchHint,
} from "@/lib/oauth/utils/pkceLoopbackWarning";

export { formatDeviceCodeRemaining } from "./OAuthModalPanels";

const GOOGLE_OAUTH_PROVIDERS = new Set(["antigravity", "agy"]);

/**
 * Providers whose OAuth server accepts only loopback redirects (any port, RFC 8252 §7.3).
 * On a remote install the browser lands on the operator's own loopback and the callback URL
 * is pasted back, as for the Google providers.
 */
const LOOPBACK_REDIRECT_PROVIDERS = new Set(["renderhour"]);

/** Providers that use a local callback server on a random port (PKCE browser flow). */
const PKCE_CALLBACK_SERVER_PROVIDERS = new Set(["codex", "xai-oauth", "grok-cli", "devin-desktop"]);

// grok-cli is wired into BOTH the device-code panel (its default, #7358) and
// the browser PKCE + import-token paths above/below (#7013) — the user picks
// via the "Device Code" / "Browser Login" / "JWT Token" tabs rendered further
// down. See the grokBrowserMode state and handleDeviceCodeMode/handleBrowserMode
// below for how the method choice is threaded into startOAuthFlow.
const DEVICE_CODE_PROVIDERS = new Set([
  "github",
  "kiro",
  "amazon-q",
  "kimi-coding",
  "kilocode",
  "megabrain",
  "codebuddy-cn",
  "freebuff",
  "codebuddy-intl",
  "ghe-copilot",
  "grok-cli",
  "muse-code",
  "workbuddy",
  "qwenwork",
  "qwenwork-enterprise",
  // MiniMax Code: the account service issues a device code the user confirms
  // in the browser; the credential lands in the local MiniMax Code profile.
  "minimax-code",
  "mistral-vibe",
]);

const TOKEN_PASTE_PROVIDERS = new Set([
  "devin-desktop",
  "devin-cli",
  "grok-cli",
  "claude",
  "antigravity",
  "agy",
  "mistral-vibe",
  "codex",
]);
const IMPORT_TOKEN_ONLY_PROVIDERS = new Set(["devin-cli"]);
// Devin Desktop opens on the key import (its long-standing default); browser sign-in is a tab.
const PASTE_FIRST_PROVIDERS = new Set([...IMPORT_TOKEN_ONLY_PROVIDERS, "devin-desktop", "claude"]);

// Manual-only providers open without an opener: the /callback page then keeps the URL on
// screen for the operator to copy instead of relaying it and closing (#20576).
function openManualAuthTab(provider: string, authUrl: string): void {
  if (provider === "stencil" || MANUAL_CALLBACK_ONLY_PROVIDERS.has(provider)) {
    window.open(authUrl, "oauth_auth", "noopener");
  } else {
    window.open(authUrl, "oauth_auth");
  }
}

// A manual-only attempt ignores relays, but /callback still left its code in localStorage:
// drop it so a modal opened later does not read it as its own relayed callback.
function discardUnusedRelayedCallback(provider: string): void {
  if (!MANUAL_CALLBACK_ONLY_PROVIDERS.has(provider)) return;
  try {
    localStorage.removeItem("oauth_callback");
  } catch {
    // localStorage may be unavailable
  }
}

// POST a bare Codex access token to the access-token-only import endpoint
// (#1290); shared by the bare-JWT and session-JSON paste branches (#6636).
async function submitCodexAccessToken(
  accessToken: string,
  name: string | undefined,
  setStep: (s: string) => void,
  onSuccess: (() => void) | undefined,
  fallbackErrorMessage: string
): Promise<void> {
  const res = await fetch("/api/oauth/codex/import-token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accessToken, name }),
  });
  const data = (await parseResponseBody(res)) as Record<string, unknown>;
  if (!res.ok) {
    throw new Error(getErrorMessage(data, res.status, fallbackErrorMessage));
  }
  setStep("success");
  onSuccess?.();
}

type OAuthModalProps = {
  isOpen: boolean;
  provider?: string;
  providerInfo?: { name?: string } | null;
  onSuccess?: () => void;
  onClose: () => void;
  idcConfig?: unknown;
  reauthConnection?: null | { id?: string };
};

type DevicePollResult =
  { status: "pending" | "slow_down" | "success" } | { status: "error"; message: string };

function positiveNumberOr(value: unknown, fallback: number): number {
  return Math.max(1, Number(value) || fallback);
}

async function pollDeviceCodeOnce(
  provider: string | undefined,
  payload: Record<string, unknown>,
  fallbackErrorMessage: string
): Promise<DevicePollResult> {
  try {
    const res = await fetch(`/api/oauth/${provider}/poll`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await parseResponseBody(res)) as Record<string, unknown>;

    if (data.success) return { status: "success" };
    if (data.error === "slow_down") return { status: "slow_down" };
    if (data.error && !data.pending) {
      return {
        status: "error",
        message: String(data.errorDescription || errorMessageFromBody(data, fallbackErrorMessage)),
      };
    }
    return { status: "pending" };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : fallbackErrorMessage,
    };
  }
}

/**
 * OAuth Modal Component
 * - Localhost: Auto callback via popup message
 * - Remote: Manual paste callback URL
 */
export default function OAuthModal(props: OAuthModalProps) {
  if (props.provider === "copilot-m365-web") {
    return props.isOpen ? (
      <M365OAuthModal
        key={props.reauthConnection?.id || "new"}
        connectionId={props.reauthConnection?.id}
        onClose={props.onClose}
        onSuccess={props.onSuccess}
      />
    ) : null;
  }
  return <LegacyOAuthModal {...props} />;
}

function LegacyOAuthModal({
  isOpen,
  provider,
  providerInfo,
  onSuccess,
  onClose,
  idcConfig,
  reauthConnection,
}: OAuthModalProps) {
  const t = useTranslations("oauthModal");
  const [step, setStep] = useState("waiting"); // waiting | input | success | error
  const [authData, setAuthData] = useState(null);
  const [callbackUrl, setCallbackUrl] = useState("");
  const [error, setError] = useState(null);
  const [isDeviceCode, setIsDeviceCode] = useState(false);
  const [deviceData, setDeviceData] = useState(null);
  const [gheUrl, setGheUrl] = useState("");
  const [enterpriseDomain, setEnterpriseDomain] = useState("");
  const [polling, setPolling] = useState(false);
  const [deviceCodeExpiresAt, setDeviceCodeExpiresAt] = useState<number | null>(null);
  // Wall-clock tick driving the device-code countdown; ticked by the interval
  // effect below and re-anchored whenever a device flow (re)starts.
  const [now, setNow] = useState(() => Date.now());
  // API-key paste mode for direct-token providers.
  const [showPasteToken, setShowPasteToken] = useState(PASTE_FIRST_PROVIDERS.has(provider));
  const [pasteToken, setPasteToken] = useState("");
  const [savingToken, setSavingToken] = useState(false);
  // grok-cli only (#7013 rework): device_code is the default method (matches
  // DEVICE_CODE_PROVIDERS); flipping this to true routes startOAuthFlow through
  // the browser PKCE / PKCE_CALLBACK_SERVER_PROVIDERS branch instead.
  const [grokBrowserMode, setGrokBrowserMode] = useState(false);
  // github only: gate the device-code flow behind the policy-ambiguous disclosure.
  // Flipped to true when the user clicks "I understand — Connect" in CopilotPolicyStep.
  const [copilotPolicyAcknowledged, setCopilotPolicyAcknowledged] = useState(false);
  // #8046 follow-up: structured diagnosis for the LAN-IP loopback mismatch, rendered
  // by its own step instead of as prose inside the generic red error step.
  const [loopbackHint, setLoopbackHint] = useState<PkceLoopbackMismatchHint | null>(null);

  const supportsTokenPaste = TOKEN_PASTE_PROVIDERS.has(provider);
  const importTokenOnly = IMPORT_TOKEN_ONLY_PROVIDERS.has(provider);
  const pasteCopyKeys = getPasteTokenCopyKeys(provider);
  const popupRef = useRef(null);
  const deviceFlowRunRef = useRef(0);
  const deviceVerificationUrl =
    deviceData?.verification_uri_complete || deviceData?.verification_uri || "";

  // Client-only runtime values
  const runtimeLocation = useMemo(() => {
    if (typeof window === "undefined") {
      return {
        isLocalhost: false,
        isTrueLocalhost: false,
        placeholderUrl: "/callback?code=...",
        loopbackLocation: { hostname: "", port: "", protocol: "http:" },
      };
    }

    const hostname = window.location.hostname;
    const isLocal =
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.startsWith("192.168.") ||
      hostname.startsWith("10.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(hostname);
    const isTrulyLocal = hostname === "localhost" || hostname === "127.0.0.1";

    return {
      isLocalhost: isLocal,
      isTrueLocalhost: isTrulyLocal,
      placeholderUrl: `${window.location.origin}/callback?code=...`,
      loopbackLocation: {
        hostname,
        port: window.location.port,
        protocol: window.location.protocol,
      },
    };
  }, []);

  const { isLocalhost, isTrueLocalhost, placeholderUrl, loopbackLocation } = runtimeLocation;
  const isStencil = provider === "stencil";
  // The callback page can relay between HTTP localhost and 127.0.0.1 on the same port.
  const stencilManual =
    isStencil &&
    (!isTrueLocalhost || loopbackLocation.protocol !== "http:" || !loopbackLocation.port);
  const callbackProcessedRef = useRef(false);
  const flowStartedRef = useRef(false);
  const browserFlowRunRef = useRef(0);

  const invalidateDeviceFlow = useCallback(() => {
    deviceFlowRunRef.current += 1;
    setPolling(false);
    setDeviceCodeExpiresAt(null);
  }, []);

  // Define all useCallback hooks BEFORE the useEffects that reference them

  // Exchange tokens
  const exchangeTokens = useCallback(
    async (code, state) => {
      if (!authData) return;
      const runId = browserFlowRunRef.current;
      try {
        if (!authData.redirectUri || !authData.codeVerifier) {
          throw new Error(t("errorSessionIncomplete"));
        }

        const normalizedState = typeof state === "string" && state.length > 0 ? state : undefined;

        const res = await fetch(`/api/oauth/${provider}/exchange`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            code,
            redirectUri: authData.redirectUri,
            connectionId: reauthConnection?.id,
            codeVerifier: authData.codeVerifier,
            ...(normalizedState ? { state: normalizedState } : {}),
          }),
        });

        const data = (await parseResponseBody(res)) as Record<string, unknown>;
        if (runId !== browserFlowRunRef.current) return;
        if (!res.ok) {
          const errorObject =
            typeof data.error === "object" && data.error !== null
              ? (data.error as Record<string, unknown>)
              : null;
          const errMsg = errorObject
            ? (errorObject.message as string) || JSON.stringify(errorObject)
            : data.error || t("errorExchangeFailed");
          const details = Array.isArray(errorObject?.details)
            ? (errorObject.details as Array<{ field?: string; message?: string }>)
                .map((detail) => {
                  if (!detail?.message) return null;
                  return detail.field ? `${detail.field}: ${detail.message}` : detail.message;
                })
                .filter(Boolean)
                .join("; ")
            : "";
          throw new Error(details ? `${errMsg} (${details})` : String(errMsg));
        }

        setStep("success");
        onSuccess?.();
      } catch (err) {
        if (runId !== browserFlowRunRef.current) return;
        // Provide actionable guidance for redirect_uri_mismatch on Google OAuth providers
        if (
          err.message?.toLowerCase().includes("redirect_uri_mismatch") &&
          GOOGLE_OAUTH_PROVIDERS.has(provider)
        ) {
          setError(t("errorGoogleRedirectMismatch"));
        } else {
          setError(err.message);
        }
        setStep("error");
      }
    },
    [authData, provider, onSuccess, reauthConnection, t]
  );

  // Save a raw API token directly (Devin Desktop / Devin CLI import-token path).
  // For grok-cli, require the full auth.json object so refresh_token is persisted (#7610).
  const handleSaveToken = useCallback(async () => {
    const raw = pasteToken.trim();
    if (!raw || !provider) return;
    setSavingToken(true);
    setError(null);
    try {
      let token: string | Record<string, unknown> = raw;
      if (provider === "grok-cli") {
        const parsed = parseGrokCliPasteToken(raw);
        if (parsed.ok === false) {
          setError(parsed.error);
          return;
        }
        token = parsed.token;
      }
      if (provider === "codex") {
        await submitCodexAccessToken(
          raw,
          undefined,
          setStep,
          onSuccess,
          t("errorImportAccessToken")
        );
        return;
      }
      // POST to /import-token. Grok accepts full auth.json; Devin accepts bare keys.
      const res = await fetch(`/api/oauth/${provider}/import-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          connectionId: reauthConnection?.id,
        }),
      });
      const data = (await parseResponseBody(res)) as Record<string, unknown>;
      if (!res.ok) {
        const errMsg = getErrorMessage(data, res.status, t("errorSaveFailed"));
        throw new Error(errMsg);
      }
      setStep("success");
      onSuccess?.();
    } catch (err) {
      // Show error inline inside the paste-token form (don't flip to error step)
      setError(err.message);
    } finally {
      setSavingToken(false);
    }
  }, [pasteToken, provider, onSuccess, reauthConnection, t]);

  // Poll for device code token
  const startPolling = useCallback(
    async (deviceCode, codeVerifier, interval, expiresIn, extraData) => {
      const runId = ++deviceFlowRunRef.current;
      const safeInterval = positiveNumberOr(interval, 5);
      const safeExpiresIn = positiveNumberOr(expiresIn, safeInterval * 60);
      const deadline = Date.now() + safeExpiresIn * 1000;
      let currentInterval = safeInterval;

      setPolling(true);
      setDeviceCodeExpiresAt(deadline);
      setNow(Date.now());

      while (Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, currentInterval * 1000));
        if (runId !== deviceFlowRunRef.current || Date.now() >= deadline) break;

        const result = await pollDeviceCodeOnce(
          provider,
          {
            deviceCode,
            connectionId: reauthConnection?.id,
            codeVerifier,
            extraData,
          },
          t("errorAuthorizationFailed")
        );
        if (runId !== deviceFlowRunRef.current) return;

        if (result.status === "success") {
          setStep("success");
          setPolling(false);
          setDeviceCodeExpiresAt(null);
          onSuccess?.();
          return;
        }

        if (result.status === "slow_down") {
          currentInterval = Math.min(currentInterval + 5, 30);
          continue;
        }

        if (result.status === "error") {
          setError(result.message);
          setStep("error");
          setPolling(false);
          setDeviceCodeExpiresAt(null);
          return;
        }
      }

      if (runId === deviceFlowRunRef.current) {
        setError(t("errorAuthorizationTimeout"));
        setStep("error");
        setPolling(false);
        setDeviceCodeExpiresAt(null);
      }
    },
    [provider, onSuccess, reauthConnection, t]
  );

  // Start OAuth flow. Options let method buttons select a branch synchronously
  // instead of reading a just-set state value through a stale closure.
  const startOAuthFlow = useCallback(
    async (opts?: {
      grokBrowser?: boolean;
      manualLoopback?: boolean;
      enterpriseDomain?: string;
    }) => {
      if (!provider) return;
      const runId = ++browserFlowRunRef.current;
      if (isStencil) {
        setAuthData(null);
        setCallbackUrl("");
        popupRef.current = null;
      }
      try {
        setError(null);

        const grokWantsBrowser = provider === "grok-cli" && (opts?.grokBrowser ?? grokBrowserMode);

        // Device code flow
        if (DEVICE_CODE_PROVIDERS.has(provider) && !grokWantsBrowser) {
          invalidateDeviceFlow();
          setIsDeviceCode(true);
          setDeviceData(null);
          setStep("waiting");

          // GitHub Copilot: show policy-ambiguous disclosure before requesting credentials.
          if (provider === "github" && !copilotPolicyAcknowledged) {
            setStep("copilot-policy");
            return;
          }

          // GHE Copilot needs the enterprise URL collected first (see ghe-config step)
          if (provider === "ghe-copilot" && !gheUrl.trim()) {
            setStep("ghe-config");
            return;
          }

          if (provider === "qwenwork-enterprise" && !opts?.enterpriseDomain) {
            setStep("qwenwork-domain");
            return;
          }

          const deviceCodeUrl = new URL(
            `/api/oauth/${provider}/device-code`,
            window.location.origin
          );
          if (
            (provider === "kiro" || provider === "amazon-q") &&
            idcConfig &&
            typeof idcConfig === "object"
          ) {
            const idc = idcConfig as { startUrl?: string; region?: string };
            if (typeof idc.startUrl === "string" && idc.startUrl.trim()) {
              deviceCodeUrl.searchParams.set("startUrl", idc.startUrl.trim());
            }
            if (typeof idc.region === "string" && idc.region.trim()) {
              deviceCodeUrl.searchParams.set("region", idc.region.trim());
            }
          }
          if (provider === "ghe-copilot" && gheUrl.trim()) {
            deviceCodeUrl.searchParams.set("gheUrl", gheUrl.trim());
          }

          if (provider === "qwenwork-enterprise") {
            deviceCodeUrl.searchParams.set("domain", opts.enterpriseDomain);
          }
          const res = await fetch(deviceCodeUrl.toString());
          const data = (await parseResponseBody(res)) as Record<string, unknown>;
          if (runId !== browserFlowRunRef.current) return;
          if (!res.ok) {
            const errMsg = getErrorMessage(data, res.status, t("errorRequestFailed"));
            throw new Error(errMsg);
          }

          setDeviceData(data);

          // Open verification URL
          const verifyUrl = data.verification_uri_complete || data.verification_uri;
          if (typeof verifyUrl === "string" && verifyUrl) {
            if (provider === "qwenwork-enterprise")
              window.open(verifyUrl, "_blank", "noopener,noreferrer");
            else window.open(verifyUrl, "oauth_verify");
          }

          // Start polling - pass extraData for Kiro (contains _clientId, _clientSecret).
          // _authMethod must be forwarded too: pollToken falls back to "builder-id" without it,
          // which makes postExchange skip the Q Developer profile lookup. An IdC connection then
          // gets persisted with no profileArn and every usage call returns 403.
          const extraData =
            provider === "kiro" || provider === "amazon-q"
              ? {
                  _clientId: data._clientId,
                  _clientSecret: data._clientSecret,
                  _region: data._region,
                  _authMethod: data._authMethod,
                }
              : provider === "ghe-copilot" && gheUrl.trim()
                ? { gheUrl: gheUrl.trim() }
                : null;
          startPolling(
            data.device_code,
            data.codeVerifier,
            data.interval || 5,
            data.expires_in,
            extraData
          );
          return;
        }

        let forceManual = stencilManual;

        // Claude Code and Cline OAuth flows can finish on provider-hosted pages that
        // show an auth code instead of redirecting back to OmniRoute.
        // Start directly in manual mode so users always have an input to paste code/url.
        // zed-hosted's native-app sign-in redirects the browser to a local
        // 127.0.0.1:<native_app_port> callback. On true localhost that port IS the
        // dashboard's own (buildAuthUrl reuses it), so the redirect lands on the
        // /callback relay and the popup flow auto-completes. Elsewhere (LAN/remote)
        // the port is unreachable — nothing can auto-close the popup, so always
        // show the manual paste-URL input.
        if (
          provider === "claude" ||
          provider === "cline" ||
          (provider === "zed-hosted" && !isTrueLocalhost)
        ) {
          forceManual = true;
        }

        // PKCE callback server providers (Codex and Grok Build):
        // On localhost, spin up a local callback server and poll for the result.
        // Each provider owns its registered loopback callback. A LAN IP warns (#8046).
        // On remote the server is unreachable — fall through to standard manual flow.
        if (PKCE_CALLBACK_SERVER_PROVIDERS.has(provider)) {
          if (isTrueLocalhost) {
            try {
              const serverRes = await fetch(`/api/oauth/${provider}/start-callback-server`);
              const serverData = (await parseResponseBody(serverRes)) as Record<string, unknown>;
              if (runId !== browserFlowRunRef.current) return;
              if (!serverRes.ok)
                throw new Error(
                  getErrorMessage(serverData, serverRes.status, t("errorCallbackServerFailed"))
                );

              if (typeof serverData.authUrl !== "string" || !serverData.authUrl) {
                throw new Error(errorMessageFromBody(serverData, t("errorBrowserUnavailable")));
              }
              setAuthData({ ...serverData, redirectUri: serverData.redirectUri });
              setStep("waiting");
              popupRef.current = window.open(serverData.authUrl, "oauth_auth");

              // If browser blocked the popup, switch to manual input step immediately
              if (!popupRef.current) {
                setStep("input");
              }

              setPolling(true);
              const maxAttempts = 150;
              for (let i = 0; i < maxAttempts; i++) {
                await new Promise((r) => setTimeout(r, 2000));
                if (runId !== browserFlowRunRef.current) return;

                const pollRes = await fetch(`/api/oauth/${provider}/poll-callback`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ connectionId: reauthConnection?.id }),
                });
                const pollData = (await parseResponseBody(pollRes)) as Record<string, unknown>;
                if (runId !== browserFlowRunRef.current) return;

                if (pollData.success) {
                  setStep("success");
                  setPolling(false);
                  onSuccess?.();
                  return;
                }

                if (pollData.error && !pollData.pending) {
                  throw new Error(
                    String(
                      pollData.errorDescription ||
                        errorMessageFromBody(pollData, t("errorAuthorizationFailed"))
                    )
                  );
                }
              }

              setPolling(false);
              throw new Error(t("errorAuthorizationTimeout"));
            } catch (pkceErr) {
              if (runId !== browserFlowRunRef.current) return;
              console.warn(
                `${provider} callback server failed, falling back to manual flow`,
                pkceErr
              );
              setPolling(false);
              forceManual = true;
            }
          } else if (isLocalhost && !opts?.manualLoopback) {
            setLoopbackHint(buildPkceLoopbackMismatchHint(provider, loopbackLocation));
            setStep("loopback-mismatch");
            return;
          }
          // Remote (non-LAN): fall through to standard auth code flow below
        }

        // Authorization code flow
        // Redirect URI strategy:
        // - Codex/OpenAI: always port 1455 (registered in OAuth app)
        // - Devin Desktop/CLI retain the legacy localhost callback path as a fallback
        // - Google OAuth providers (antigravity/agy): default to loopback so the
        //   bundled native/desktop credentials keep working. Prefer 127.0.0.1 over
        //   localhost for the Google native-app handoff; Google documents that localhost
        //   can run into local firewall/name-resolution edge cases. The authorize route
        //   upgrades this to the public callback when custom Google web credentials plus
        //   NEXT_PUBLIC_BASE_URL or OMNIROUTE_PUBLIC_BASE_URL are configured.
        // - Other providers on remote: use actual origin (supports PUBLIC_URL env var)
        // - Localhost: use localhost:port
        let redirectUri: string;
        if (provider === "codex" || provider === "openai") {
          redirectUri = "http://localhost:1455/auth/callback";
        } else if (provider === "xai-oauth" || provider === "grok-cli") {
          // Fixed native-app loopback callback, distinct ports so both can run concurrently (#7013).
          const grokBuildPort = provider === "xai-oauth" ? 56121 : 56122;
          redirectUri = `http://127.0.0.1:${grokBuildPort}/callback`;
        } else if (provider === "devin-desktop") {
          // Fixed loopback registered by the Devin CLI login (paste-URL fallback off-host).
          redirectUri = "http://127.0.0.1:59653/callback";
        } else if (provider === "devin-cli") {
          // Retained callback-path fallback for the retired browser flow.
          const port = window.location.port || "20128";
          redirectUri = `http://localhost:${port}/auth/callback`;
        } else if (GOOGLE_OAUTH_PROVIDERS.has(provider)) {
          // Google OAuth built-in credentials only accept loopback redirect URIs.
          // Even in remote deployments we use loopback — user copies the callback URL manually.
          const port = window.location.port || "20128";
          redirectUri = `http://127.0.0.1:${port}/callback`;
        } else if (isStencil) {
          redirectUri = stencilManual
            ? STENCIL_REDIRECT_URI
            : `http://127.0.0.1:${loopbackLocation.port}/callback`;
        } else if (LOOPBACK_REDIRECT_PROVIDERS.has(provider)) {
          // Same origin as the dashboard on localhost, so the /callback relay reaches it.
          const host = isTrueLocalhost ? window.location.hostname : "localhost";
          const port = window.location.port || "20128";
          redirectUri = `http://${host}:${port}/callback`;
        } else if (!isLocalhost) {
          // Behind reverse proxy: use actual origin (e.g., https://omniroute.example.com/callback)
          // Supports PUBLIC_URL env var override, or falls back to window.location.origin.
          const publicUrl = process.env.NEXT_PUBLIC_BASE_URL;
          const origin =
            publicUrl && publicUrl !== "http://localhost:20128"
              ? publicUrl.replace(/\/$/, "")
              : window.location.origin;
          redirectUri = `${origin}/callback`;
        } else {
          const port =
            window.location.port || (window.location.protocol === "https:" ? "443" : "80");
          redirectUri = `http://localhost:${port}/callback`;
        }

        const query = new URLSearchParams({ redirect_uri: redirectUri });
        if (isStencil && reauthConnection?.id) query.set("connectionId", reauthConnection.id);
        const res = await fetch(`/api/oauth/${provider}/authorize?${query}`);
        const data = (await parseResponseBody(res)) as Record<string, unknown>;
        if (runId !== browserFlowRunRef.current) return;
        if (!res.ok) {
          const errMsg = getErrorMessage(data, res.status, t("errorAuthorizationFailed"));
          throw new Error(errMsg);
        }

        if (typeof data.authUrl !== "string" || !data.authUrl) {
          throw new Error(errorMessageFromBody(data, t("errorBrowserUnavailable")));
        }

        if (isStencil) {
          if (
            data.redirectUri !== redirectUri ||
            typeof data.state !== "string" ||
            !data.state ||
            typeof data.codeVerifier !== "string" ||
            !data.codeVerifier
          )
            throw new Error(t("errorSessionIncomplete"));
          callbackProcessedRef.current = false;
        }
        setAuthData({ ...data, redirectUri: data.redirectUri || redirectUri });

        // For non-true-localhost (LAN IPs, remote) or manual fallback: use manual input mode (user pastes callback URL)
        if (!isTrueLocalhost || forceManual) {
          setStep("input");
          openManualAuthTab(provider, data.authUrl);
        } else {
          // Localhost: Open popup and wait for message
          setStep("waiting");
          popupRef.current = window.open(data.authUrl, "oauth_popup", "width=600,height=700");

          // Check if popup was blocked
          if (!popupRef.current) {
            setStep("input");
          }
        }
      } catch (err) {
        if (runId !== browserFlowRunRef.current) return;
        setError(err.message);
        setStep(provider === "qwenwork-enterprise" ? "qwenwork-domain" : "error");
      }
    },
    [
      provider,
      isLocalhost,
      isTrueLocalhost,
      isStencil,
      stencilManual,
      loopbackLocation,
      startPolling,
      onSuccess,
      reauthConnection,
      idcConfig,
      gheUrl,
      invalidateDeviceFlow,
      grokBrowserMode,
      copilotPolicyAcknowledged,
      t,
    ]
  );

  useEffect(() => {
    if (!deviceCodeExpiresAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [deviceCodeExpiresAt]);

  // Derived countdown (replaces the old mirrored deviceCodeSecondsRemaining
  // state): `now` is re-anchored when the device flow starts and ticked by the
  // interval effect above.
  const deviceCodeSecondsRemaining =
    deviceCodeExpiresAt == null ? null : Math.max(0, Math.ceil((deviceCodeExpiresAt - now) / 1000));

  // When the provider changes, reset the flow state during render (react.dev
  // "You Might Not Need an Effect") and invalidate any in-flight device flow
  // in a ref-only effect (refs must not be written during render).
  const [prevProvider, setPrevProvider] = useState(provider);
  if (provider !== prevProvider) {
    setPrevProvider(provider);
    setPolling(false);
    setDeviceCodeExpiresAt(null);
    setGrokBrowserMode(false);
  }

  useEffect(() => {
    deviceFlowRunRef.current += 1;
    flowStartedRef.current = false;
  }, [provider]);

  // Same split when the modal closes: state reset during render, ref
  // invalidation in a ref-only effect.
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setPolling(false);
      setDeviceCodeExpiresAt(null);
    }
  }

  useEffect(() => {
    if (!isOpen) {
      deviceFlowRunRef.current += 1;
      flowStartedRef.current = false;
    }
  }, [isOpen]);

  useEffect(
    () => () => {
      deviceFlowRunRef.current += 1;
    },
    []
  );

  // Reset state and start OAuth when modal opens. The synchronous state resets
  // moved from the old effect into this render-time adjustment (react.dev
  // "You Might Not Need an Effect"); the flow itself starts in the effect below.
  const [prevStartKey, setPrevStartKey] = useState<string | null>(null);
  const target = isStencil ? `stencil:${reauthConnection?.id ?? ""}` : provider;
  const startKey = isOpen && target ? String(target) : null;
  if (startKey !== prevStartKey) {
    setPrevStartKey(startKey);
    if (startKey) {
      setShowPasteToken(PASTE_FIRST_PROVIDERS.has(provider));
      setPasteToken("");
      setGrokBrowserMode(false);
      setAuthData(null);
      setCallbackUrl("");
      setError(null);
      setIsDeviceCode(false);
      setDeviceData(null);
      setPolling(false);
      setEnterpriseDomain("");
      // #8688: show GitLab Duo OAuth app / env setup before authorize error. Every other
      // provider restarts at "waiting", or a paste-first reopen would show the last success.
      setStep(provider === "gitlab-duo" ? "gitlab-duo-setup" : "waiting");
    }
  }

  // The modal can stay mounted across accounts. Retire the old browser flow
  // at commit, before a late authorization or exchange can update the next one.
  useLayoutEffect(() => {
    if (!startKey) return;
    return () => {
      browserFlowRunRef.current += 1;
      flowStartedRef.current = false;
      popupRef.current = null;
    };
  }, [startKey]);

  useEffect(() => {
    if (!isOpen || !provider || flowStartedRef.current) return;
    const startsInPasteMode = PASTE_FIRST_PROVIDERS.has(provider);
    const startsInGitlabDuoSetup = provider === "gitlab-duo";
    if (startsInGitlabDuoSetup) {
      // Auto-start is skipped — setStep("gitlab-duo-setup") already happened
      // in the render-time adjustment above (#8688).
      return;
    }
    flowStartedRef.current = true;
    const run = async () => {
      if (!startsInPasteMode) startOAuthFlow();
    };
    run();
  }, [isOpen, provider, startOAuthFlow]);

  // Listen for OAuth callback via multiple methods
  useEffect(() => {
    // A provider with no per-attempt binding (no state, no attempt key) never completes from a
    // relayed callback: the operator pastes the callback URL instead (#20576, #15688).
    if (!authData || !acceptsRelayedCallback(provider)) return;
    if (isStencil && (!isOpen || stencilManual)) return;
    if (!isStencil) callbackProcessedRef.current = false; // Stencil resets when issuing a new attempt.

    // Handler for callback data - only process once
    const handleCallback = async (data) => {
      if (callbackProcessedRef.current) return; // Already processed

      const { code, state, error: callbackError, errorDescription } = data ?? {};
      if (isStencil) {
        // A callback for a different tab must not cancel this attempt.
        if (state !== authData.state) return;
        if (callbackError || errorDescription) {
          callbackProcessedRef.current = true;
          setError(t("errorAuthorizationFailed"));
          setStep("error");
          return;
        }
        if (!isStencilAuthorizationCode(code)) return;
      }

      if (!isCallbackStateAcceptable(authData?.state, state)) {
        callbackProcessedRef.current = true;
        setError(t("errorStateMismatch"));
        setStep("error");
        return;
      }

      if (callbackError) {
        callbackProcessedRef.current = true;
        setError(errorDescription || callbackError);
        setStep("error");
        return;
      }

      if (code) {
        callbackProcessedRef.current = true;
        await exchangeTokens(code, state);
      }
    };

    // Method 1: postMessage from popup
    const handleMessage = (event) => {
      // Accept same-origin OR localhost with same port (remote access scenario:
      // dashboard at 192.168.x:port, callback redirects to localhost:port)
      const currentPort = window.location.port;
      let isLoopbackOrigin = false;
      let isLocalhostSamePort = false;
      try {
        const eventUrl = new URL(event.origin);
        isLoopbackOrigin = /^(localhost|127\.0\.0\.1|\[::1\]|::1)$/i.test(eventUrl.hostname);
        isLocalhostSamePort = isLoopbackOrigin && eventUrl.port === currentPort;
      } catch {
        // Ignore malformed origins.
      }

      if (isStencil && event.origin !== new URL(authData.redirectUri).origin) return;
      const payload = event.data?.data;
      const hasMatchingState = !!authData?.state && payload?.state === authData.state;
      const isGoogleLoopbackRelay =
        GOOGLE_OAUTH_PROVIDERS.has(provider) && isLoopbackOrigin && hasMatchingState;

      if (
        event.origin !== window.location.origin &&
        !isLocalhostSamePort &&
        !isGoogleLoopbackRelay
      ) {
        return;
      }
      if (event.data?.type === "oauth_callback") {
        handleCallback(payload);
      }
    };
    window.addEventListener("message", handleMessage);

    // Method 2: BroadcastChannel
    let channel;
    try {
      channel = new BroadcastChannel("oauth_callback");
      channel.onmessage = (event) => handleCallback(event.data);
    } catch (e) {
      console.log("BroadcastChannel not supported");
    }

    // Method 3: localStorage event
    const handleStorage = (event) => {
      if (event.key === OAUTH_CALLBACK_STORAGE_KEY && event.newValue) {
        try {
          const data = JSON.parse(event.newValue);
          handleCallback(data);
          localStorage.removeItem(OAUTH_CALLBACK_STORAGE_KEY);
        } catch (e) {
          // Malformed relay data is unusable; do not leave it behind for the next page load.
          localStorage.removeItem(OAUTH_CALLBACK_STORAGE_KEY);
          console.log("Failed to parse localStorage data");
        }
      }
    };
    window.addEventListener("storage", handleStorage);

    // Also check localStorage on mount (in case callback already happened). The helper
    // deletes malformed or expired entries instead of leaving the code/state in storage.
    try {
      const data = readOAuthCallbackStorage(localStorage);
      if (data) {
        handleCallback(data);
        localStorage.removeItem(OAUTH_CALLBACK_STORAGE_KEY);
      }
    } catch {
      // localStorage may be unavailable - ignore silently
    }

    return () => {
      window.removeEventListener("message", handleMessage);
      window.removeEventListener("storage", handleStorage);
      if (channel) channel.close();
    };
  }, [authData, exchangeTokens, isOpen, isStencil, provider, stencilManual, t]);

  // Fix #344: Detect when OAuth popup is closed without completing authorization
  // Some providers (like Qoder) redirect to their own chat UI instead of sending a callback,
  // leaving the modal stuck at "Waiting for Authorization" forever.
  useEffect(() => {
    if (!isOpen || step !== "waiting" || isDeviceCode || !popupRef.current) return;

    let closed = false;
    const popupClosedInterval = setInterval(() => {
      if (callbackProcessedRef.current) {
        clearInterval(popupClosedInterval);
        return;
      }
      try {
        if (popupRef.current?.closed) {
          closed = true;
          clearInterval(popupClosedInterval);
          // Popup was closed without completing OAuth — switch to manual input mode
          // so user can paste the callback URL from their browser address bar
          if (step === "waiting") {
            setStep("input");
          }
        }
      } catch {
        // Cross-origin access may throw — ignore
      }
    }, 1000);

    // Safety timeout: 5 minutes
    const safetyTimeout = setTimeout(
      () => {
        if (!callbackProcessedRef.current && step === "waiting") {
          clearInterval(popupClosedInterval);
          setStep("input");
        }
      },
      5 * 60 * 1000
    );

    return () => {
      clearInterval(popupClosedInterval);
      clearTimeout(safetyTimeout);
    };
  }, [step, isDeviceCode, isOpen, authData]);

  // Handle manual URL input
  const handleManualSubmit = async () => {
    try {
      setError(null);
      if (isStencil) {
        if (!authData) throw new Error(t("errorSessionNotInitialized"));
        if (callbackProcessedRef.current) return;
        const callback = parseStencilCallback(callbackUrl, authData.redirectUri, authData.state);
        if (!callback) {
          setError(t("errorAuthorizationFailed"));
          return;
        }
        callbackProcessedRef.current = true;
        setCallbackUrl("");
        await exchangeTokens(callback.code, callback.state);
        return;
      }
      if (isCredentialBlob(callbackUrl)) {
        await submitCredentialBlob(provider, callbackUrl, reauthConnection, setStep, onSuccess);
        return;
      }

      // Codex: a bare ChatGPT access token (JWT, no refresh token) pasted
      // directly instead of a callback URL/code — mirrors the grok-cli
      // raw-token paste pattern. Routed through the access-token-only import
      // endpoint (#1290) instead of the authorization-code exchange below.
      const pastedCodexToken = callbackUrl.trim();
      if (
        provider === "codex" &&
        (/^eyJ/.test(pastedCodexToken) || isCodexPersonalAccessToken(pastedCodexToken))
      ) {
        await submitCodexAccessToken(
          pastedCodexToken,
          undefined,
          setStep,
          onSuccess,
          t("errorImportAccessToken")
        );
        return;
      }

      // Codex: full session JSON from chatgpt.com/api/auth/session
      // (`{user, accessToken, expires}`), not just the bare token (#6636).
      if (provider === "codex" && looksLikeCodexSessionJson(callbackUrl)) {
        const result = parseCodexSessionJson(JSON.parse(callbackUrl.trim()));
        if (result.ok === false) {
          setError(result.error);
          return;
        }
        await submitCodexAccessToken(
          result.session.accessToken,
          result.session.email,
          setStep,
          onSuccess,
          t("errorImportAccessToken")
        );
        return;
      }

      if (!authData) {
        throw new Error(t("errorSessionNotInitialized"));
      }

      const input = callbackUrl.trim();

      // zed-hosted: the native-app callback (http://127.0.0.1:<port>/?user_id=...&access_token=...)
      // carries no ?code= param — the FULL pasted URL (or JSON/query blob) is the
      // payload. zed-hosted's exchangeToken parses user_id/access_token out of it
      // and RSA-decrypts the token with the private key held in codeVerifier, so
      // skip the generic code/state extraction below.
      if (provider === "zed-hosted") {
        await exchangeTokens(input, authData?.state || null);
        return;
      }

      let code = null;
      let state = authData?.state || null;
      let errorParam = null;
      let errorDescription = null;

      try {
        const url = new URL(input);
        code = url.searchParams.get("code");
        state = url.searchParams.get("state") || url.hash.replace(/^#/, "") || state;
        errorParam = url.searchParams.get("error");
        errorDescription = url.searchParams.get("error_description");
      } catch {
        // Claude Code remote auth may provide a raw "Authentication Code" like code#state.
        const [rawCode, rawState] = input.split("#", 2);
        code = rawCode || null;
        state = rawState || state;
      }

      if (errorParam) {
        throw new Error(errorDescription || errorParam);
      }

      discardUnusedRelayedCallback(provider);

      if (!code) {
        throw new Error(t("errorNoAuthorizationCode"));
      }

      await exchangeTokens(code, state);
    } catch (err) {
      setError(err.message);
      setStep("error");
    }
  };

  const handleClose = useCallback(() => {
    browserFlowRunRef.current += 1;
    invalidateDeviceFlow();
    onClose();
  }, [invalidateDeviceFlow, onClose]);

  const handlePasteMode = useCallback(() => {
    browserFlowRunRef.current += 1;
    invalidateDeviceFlow();
    setError(null);
    setShowPasteToken(true);
  }, [invalidateDeviceFlow]);

  const handleBrowserMode = useCallback(() => {
    setShowPasteToken(false);
    if (provider === "grok-cli") setGrokBrowserMode(true);
    startOAuthFlow(provider === "grok-cli" ? { grokBrowser: true } : undefined);
  }, [startOAuthFlow, provider]);

  // grok-cli only (#7013 rework): switch back to the device_code method
  // (the default) after the user previously chose Browser Login.
  const handleDeviceCodeMode = useCallback(() => {
    setShowPasteToken(false);
    setGrokBrowserMode(false);
    startOAuthFlow({ grokBrowser: false });
  }, [startOAuthFlow]);

  if (!provider || !providerInfo) return null;

  return (
    <Modal
      isOpen={isOpen}
      title={t("title", { providerName: providerInfo.name })}
      onClose={handleClose}
      size="lg"
    >
      <div className="flex flex-col gap-4">
        {/* Browser login with an optional token-import fallback. grok-cli adds a
            third "Device Code" tab since it keeps BOTH the device_code flow
            (#7358, default) and the browser PKCE login (#7013) alongside the
            paste-token import. */}
        {supportsTokenPaste && !importTokenOnly && step !== "success" && (
          <Tabs
            variant="underline"
            value={
              showPasteToken
                ? "paste"
                : provider === "grok-cli" && !grokBrowserMode
                  ? "device"
                  : "browser"
            }
          >
            <TabsList aria-label={t("title", { providerName: providerInfo.name })}>
              {provider === "grok-cli" && (
                <TabsTrigger
                  value="device"
                  aria-controls={undefined}
                  onClick={handleDeviceCodeMode}
                >
                  {t("tabDeviceCode")}
                </TabsTrigger>
              )}
              <TabsTrigger value="browser" aria-controls={undefined} onClick={handleBrowserMode}>
                {t("tabBrowserLogin")}
              </TabsTrigger>
              <TabsTrigger value="paste" aria-controls={undefined} onClick={handlePasteMode}>
                {t(pasteCopyKeys.tab)}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        )}

        {/* Paste-token form (Devin Desktop / Devin CLI / Grok auth.json / Claude setup-token) */}
        {supportsTokenPaste && showPasteToken && step !== "success" && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-text-muted">{t(pasteCopyKeys.description)}</p>
            {provider === "grok-cli" ? (
              <Textarea
                className="h-32 resize-none font-mono text-sm"
                value={pasteToken}
                onChange={(e) => setPasteToken(e.target.value)}
                placeholder={t("grokAuthJsonPlaceholder")}
                aria-label={t("grokAuthJsonLabel")}
              />
            ) : (
              <Input
                value={pasteToken}
                onChange={(e) => setPasteToken(e.target.value)}
                placeholder={t(pasteCopyKeys.placeholder)}
                type="password"
                label={t(provider === "codex" ? "codexPatTokenLabel" : "apiKeyTokenLabel")}
              />
            )}
            {error && <p className="text-sm text-error">{error}</p>}
            <div className="flex gap-2">
              <Button
                onClick={handleSaveToken}
                fullWidth
                disabled={!pasteToken.trim() || savingToken}
              >
                {savingToken ? t("saving") : t("saveConnection")}
              </Button>
              <Button onClick={handleClose} variant="ghost" fullWidth>
                {t("cancel")}
              </Button>
            </div>
          </div>
        )}

        {/* OAuth flow steps — hidden when paste-token mode is active */}
        {(!supportsTokenPaste || !showPasteToken) && (
          <>
            {/* GitHub Copilot: policy-ambiguous disclosure before device-code flow */}
            {provider === "github" && step === "copilot-policy" && (
              <CopilotPolicyStep
                startOAuthFlow={() => {
                  setCopilotPolicyAcknowledged(true);
                  void startOAuthFlow();
                }}
                onClose={handleClose}
              />
            )}

            {/* GHE Copilot: collect the GitHub Enterprise base URL before starting */}
            {provider === "ghe-copilot" && step === "ghe-config" && (
              <GheConfigStep
                gheUrl={gheUrl}
                setGheUrl={setGheUrl}
                error={error}
                setError={setError}
                startOAuthFlow={startOAuthFlow}
              />
            )}

            {provider === "qwenwork-enterprise" && step === "qwenwork-domain" && (
              <form
                className="flex flex-col gap-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  void startOAuthFlow({ enterpriseDomain: enterpriseDomain.trim() });
                }}
              >
                <Input
                  label={t("qwenworkEnterpriseDomain")}
                  placeholder="acme.vpc.qwenwork.cn"
                  value={enterpriseDomain}
                  onChange={(event) => setEnterpriseDomain(event.target.value)}
                  autoComplete="off"
                  required
                />
                <Button type="submit" fullWidth disabled={!enterpriseDomain.trim()}>
                  {t("connect")}
                </Button>
                {error && (
                  <p role="alert" className="text-sm text-error">
                    {error}
                  </p>
                )}
              </form>
            )}

            {provider === "gitlab-duo" && step === "gitlab-duo-setup" && (
              <GitlabDuoSetupStep onContinue={() => void startOAuthFlow()} onClose={handleClose} />
            )}

            {step === "waiting" && !isDeviceCode && (
              <OAuthWaitingStep
                waitingLabel={t("waiting")}
                completeAuthLabel={t("completeAuthInPopup")}
                popupClosedHint={t("popupClosedHint")}
                popupBlockedLabel={t("popupBlocked")}
                onManualInput={() => setStep("input")}
              />
            )}

            {/* Device Code Flow - Waiting */}
            {step === "waiting" && isDeviceCode && deviceData && (
              <OAuthDeviceCodePanel
                deviceData={deviceData}
                verificationUrl={deviceVerificationUrl}
                secondsRemaining={deviceCodeSecondsRemaining}
                polling={polling}
              />
            )}

            {/* Manual Input Step */}
            {isStencil && step === "input" && error && (
              <p role="alert" className="text-sm text-error">
                {error}
              </p>
            )}
            {step === "input" && !isDeviceCode && (
              <OAuthManualInputPanel
                provider={provider}
                isGoogleOAuth={GOOGLE_OAUTH_PROVIDERS.has(provider)}
                isTrueLocalhost={isTrueLocalhost && !stencilManual}
                googleHint={
                  GOOGLE_OAUTH_PROVIDERS.has(provider)
                    ? buildGoogleLoopbackHint(provider, loopbackLocation)
                    : null
                }
                authUrl={typeof authData?.authUrl === "string" ? authData.authUrl : ""}
                callbackUrl={callbackUrl}
                placeholderUrl={
                  isStencil && authData
                    ? `${authData.redirectUri}?code=...&state=...`
                    : placeholderUrl
                }
                canSubmit={Boolean(
                  callbackUrl && (authData || (!isStencil && isCredentialBlob(callbackUrl)))
                )}
                onCallbackUrlChange={setCallbackUrl}
                onSubmit={handleManualSubmit}
                onClose={handleClose}
              />
            )}
          </>
        )}

        {/* Success Step — shown for both OAuth and paste-token flows */}
        {step === "success" && (
          <div className="text-center py-6">
            <div className="size-16 mx-auto mb-4 rounded-full bg-success/10 flex items-center justify-center">
              <Icon name="check_circle" size={30} className="text-success" />
            </div>
            <h3 className="text-lg mb-2">{t("success")}</h3>
            <p className="text-sm text-text-muted mb-4">
              {t("successMessage", { providerName: providerInfo.name })}
            </p>
            <Button onClick={handleClose} fullWidth>
              {t("done")}
            </Button>
          </div>
        )}

        {/* LAN-IP loopback mismatch (#8046) — dedicated panel; retrying this origin cannot succeed. */}
        {step === "loopback-mismatch" && loopbackHint && !showPasteToken && (
          <OAuthLoopbackMismatchPanel
            providerName={providerInfo.name}
            hint={loopbackHint}
            onManualInput={() => void startOAuthFlow({ manualLoopback: true })}
            onClose={handleClose}
          />
        )}

        {step === "error" && !showPasteToken && (
          <OAuthErrorStep
            error={error}
            errorTitle={t("error")}
            tryAgainLabel={t("tryAgain")}
            cancelLabel={t("cancel")}
            returnToGitlabDuoSetup={provider === "gitlab-duo"}
            onReturnToGitlabDuoSetup={() => {
              setError(null);
              setStep("gitlab-duo-setup");
            }}
            onTryAgain={() => void startOAuthFlow()}
            onClose={handleClose}
          />
        )}
      </div>
    </Modal>
  );
}
