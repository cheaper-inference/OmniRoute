import { WEB_COOKIE_PROVIDERS, resolveProviderId } from "@/shared/constants/providers";
import { findWordPressLoggedInEntry } from "@omniroute/open-sse/utils/wordpressSessionKey.ts";

export type WebSessionCredentialRequirement =
  | {
      kind: "cookie" | "token";
      credentialName: string;
      placeholder: string;
      acceptsFullCookieHeader: boolean;
      storageKeys: readonly string[];
      /**
       * #5465 — Optional i18n key for a provider-specific credential hint that
       * REPLACES the generic "Required cookie: {credential}…" copy. Use when the
       * generic template is confusing (e.g. t3.chat needs a localStorage value
       * AND the Cookie header, so the one-line cookie hint reads circular).
       */
      hintKey?: string;
      hintFallback?: string;
      /**
       * Optional setup prerequisite surfaced before the credential steps, e.g. a
       * browser that must run on the OmniRoute host rather than the user's machine.
       */
      prerequisiteKey?: string;
      prerequisiteFallback?: string;
      /** Provider-specific replacement for the generic four-step DevTools guide. */
      guideSteps?: readonly string[];
      guideNote?: string;
      /** Provider-specific field label when the generic cookie/token label misdescribes the credential. */
      credentialLabel?: string;
      /** Provider-specific "Check ..." button label when the generic cookie/token label misdescribes the credential. */
      credentialCheckLabel?: string;
      /** Provider-specific modal title; `{provider}` is interpolated. */
      modalTitle?: string;
      /** Provider-specific required-credential line; `{credential}` is interpolated. */
      requiredCredentialLabel?: string;
      /** Provider-specific edit-flow hint; `{credential}` is interpolated. */
      editHintFallback?: string;
    }
  | {
      kind: "none";
      credentialName: "";
      placeholder: "";
      acceptsFullCookieHeader: false;
      storageKeys: readonly [];
    };

export const WEB_SESSION_CREDENTIAL_REQUIREMENTS = {
  "chatgpt-web": {
    kind: "cookie",
    credentialName: "Playwright storage-state JSON",
    placeholder: '{"cookies":[...],"origins":[...]}',
    acceptsFullCookieHeader: false,
    storageKeys: ["storageState", "cookies", "origins"],
    hintFallback:
      "Export storageState from a browser context that is already signed in to chatgpt.com, then paste the complete JSON object. Raw Cookie headers are intentionally rejected.",
    guideSteps: [
      "Sign in to chatgpt.com in a dedicated browser profile.",
      "Export that profile's Playwright-compatible storageState object.",
      "Paste the complete JSON object here and validate it before saving.",
    ],
    guideNote: "The credential is encrypted at rest and is used only by the local browser context.",
  },
  "chatgpt-web-codex": {
    kind: "cookie",
    credentialName: "__Secure-next-auth.session-token",
    placeholder: "__Secure-next-auth.session-token=...; cf_clearance=...",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "sessionToken", "session-token", "__Secure-next-auth.session-token"],
    prerequisiteKey: "chatgptWebCodexBrowserPrerequisite",
    prerequisiteFallback:
      "ChatGPT Web (Codex) verifies the connection in Chrome or Chromium running on the machine that hosts OmniRoute. On a local install, sign in on the same machine and validate from the local dashboard. On a remotely hosted server, being signed in to ChatGPT in your local browser does not give the server a browser, and a remote dashboard session cannot launch a host browser: either validate from the local dashboard on the OmniRoute machine using its Chrome/Chromium (with a display or Xvfb), or configure a private CDP endpoint with CHATGPT_WEB_CODEX_CDP_URL (for example the bundled Docker browser sidecar) so remote validation can attach to that browser. Keep CDP on loopback or a private network and never expose a debugging port publicly. This is a setup prerequisite: re-copying cookies will not fix a missing browser or CDP endpoint.",
    hintKey: "chatgptWebCodexCookieHint",
    hintFallback:
      "Paste the full Cookie header from a signed-in chatgpt.com session (omit the Cookie: prefix). It must include the `__Secure-next-auth.session-token` cookie (and every numbered chunk if split), plus cf_clearance when present. Copy only chatgpt.com cookies. Browser verification runs on the OmniRoute host: remote dashboard validation requires a private CHATGPT_WEB_CODEX_CDP_URL endpoint, while validation with the host's own Chrome/Chromium must be started from the local dashboard on that host.",
  },
  "zenmux-free": {
    kind: "cookie",
    credentialName: "Cookie header (full)",
    placeholder: "paste the full Cookie header from zenmux.ai",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie"],
  },
  "grok-web": {
    kind: "cookie",
    credentialName: "sso + sso-rw",
    placeholder: "sso=...; sso-rw=...",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "sso", "sso-rw"],
    // #7567 — grok.com's cf_clearance cookie is pinned to IP + User-Agent + TLS
    // fingerprint of the browser that earned it, so pasting it from a different
    // machine/IP causes a 403 that is actually correct Cloudflare behavior. Point
    // users at the Custom User-Agent field under Advanced Settings + same IP/proxy,
    // instead of the generic (and here misleading) single-cookie hint.
    hintKey: "grokWebCookieHint",
    hintFallback:
      "grok.com's cf_clearance cookie is pinned to the IP, User-Agent, and TLS fingerprint of the browser where you copied it — pasting it from a different machine/IP causes a 403. Paste sso and sso-rw here, then open Advanced Settings and fill Custom User-Agent with the EXACT User-Agent string of that same browser, and use the same IP/proxy for this connection.",
  },
  "gemini-web": {
    kind: "cookie",
    credentialName: "__Secure-1PSID (optional: __Secure-1PSIDTS)",
    placeholder: "__Secure-1PSID=...; __Secure-1PSIDTS=...",
    hintKey: "geminiWebCookieHint",
    hintFallback:
      'Accepted formats: full Cookie header without the "Cookie:" prefix, a single __Secure-1PSID value, or browser-export JSON such as {"cookies":{"__Secure-1PSID":"...","__Secure-1PSIDTS":"...","__Secure-1PSIDCC":"..."}}.',
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "__Secure-1PSID", "__Secure-1PSIDTS"],
  },
  "notion-web": {
    kind: "cookie",
    credentialName: "token_v2 (optional: space_id, notion_browser_id)",
    placeholder: "token_v2=...; space_id=...; notion_browser_id=...",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "token_v2", "space_id", "notion_browser_id"],
  },
  "perplexity-web": {
    kind: "cookie",
    credentialName:
      "__Secure-pplx.session.<UUID> and pplx.session-id (legacy: __Secure-next-auth.session-token)",
    placeholder: "__Secure-pplx.session.<UUID>=...; pplx.session-id=...",
    acceptsFullCookieHeader: true,
    storageKeys: [
      "cookie",
      "sessionToken",
      "session-token",
      "pplx.session-id",
      "__Secure-next-auth.session-token",
    ],
  },
  hyperagent: {
    kind: "cookie",
    credentialName: "Session Cookie",
    placeholder: "Paste full Cookie header from hyperagent.com",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "sessionCookie", "authCookie"],
  },
  chatplayground: {
    kind: "cookie",
    credentialName: "Clerk Session / __client Cookie or JWT",
    placeholder: "__client=...; __session=... or Clerk Bearer JWT",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "__client", "__session", "sessionToken", "jwt", "apiKey"],
  },
  "blackbox-web": {
    kind: "cookie",
    credentialName: "__Secure-authjs.session-token",
    placeholder: "__Secure-authjs.session-token=...; other=value",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "sessionToken", "__Secure-authjs.session-token"],
  },
  "muse-spark-web": {
    kind: "cookie",
    // #9502: the WS protocol (#7528) needs both the ecto_1_sess cookie (GraphQL
    // warmup/mode-switch) and a separate ecto1:... WS auth token (Authorization
    // query param on wss://gateway.meta.ai/ws/clippy). The executor extracts the
    // ecto1: token from the apiKey field via /ecto1:[^\s;]+/i.
    credentialName: "ecto_1_sess + ecto1: WS auth token",
    placeholder:
      "ecto_1_sess=...; ecto1:... (WS auth token from meta.ai DevTools → Network → WS → clippy)",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "ecto_1_sess", "abra_sess"],
    credentialLabel: "ecto_1_sess cookie + ecto1: WS auth token",
    credentialCheckLabel: "Check credential",
    modalTitle: "Add {provider} session credential",
    requiredCredentialLabel: "Required credential: {credential}",
    editHintFallback:
      "Leave blank to keep the current ecto_1_sess cookie + ecto1: WS auth token. Required credential: {credential}.",
    hintKey: "museSparkWebCredentialHint",
    hintFallback:
      "Paste the Meta AI session cookie together with the WebSocket auth token: ecto_1_sess=<value>; ecto1:<token>. Copy ecto_1_sess from DevTools → Application → Cookies → https://www.meta.ai, and the ecto1: token from DevTools → Network → WS → the clippy request → Authorization query parameter. A generic Cookie header export alone omits the ecto1: token.",
    guideSteps: [
      "Sign in at https://www.meta.ai.",
      "Open DevTools → Application → Cookies → https://www.meta.ai and copy the ecto_1_sess value (or the full Cookie header containing it).",
      "Open DevTools → Network → WS, select the clippy WebSocket request, and copy the Authorization query parameter value starting with ecto1:.",
      "Paste both together as ecto_1_sess=<value>; ecto1:<token> (or the full Cookie header containing ecto_1_sess followed by the ecto1: token). OmniRoute uses the cookie for GraphQL warmup and the ecto1: token for the WebSocket.",
      "Click Check credential. OmniRoute refreshes the WebSocket token through its browser pool when available; if it fails, sign in again and copy fresh values.",
    ],
    guideNote:
      "Paste the combined credential, not a generic browser cookie export. Meta AI's WebSocket requires the ecto1: token in addition to the ecto_1_sess cookie.",
  },
  "claude-web": {
    kind: "cookie",
    credentialName: "sessionKey",
    placeholder: "sessionKey=... or full Cookie header from claude.ai",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "sessionKey"],
  },
  "deepseek-web": {
    kind: "token",
    credentialName: "userToken",
    placeholder: 'Paste userToken from Local Storage (raw value or {"value":"…"} JSON)',
    acceptsFullCookieHeader: false,
    storageKeys: ["token", "userToken"],
    hintKey: "deepseekWebCredentialHint",
    hintFallback:
      'Copy the "userToken" value from chat.deepseek.com Local Storage (raw value or the {"value":"…"} JSON). Do not copy a Cookie header.',
    guideSteps: [
      "Open chat.deepseek.com and sign in.",
      "Open DevTools → Application → Local Storage → https://chat.deepseek.com.",
      'Find the row named "userToken" and copy its value (either the whole {"value":"…"} JSON or only the inner value). Do not copy a Cookie header.',
      "Paste it below and check the connection. If it stops working, sign in again and paste a fresh userToken.",
    ],
  },
  "copilot-web": {
    kind: "token",
    credentialName: "access_token",
    placeholder: "access_token=... or a DevTools HAR export",
    acceptsFullCookieHeader: false,
    storageKeys: ["token", "access_token", "accessToken"],
  },
  "copilot-m365-web": {
    kind: "token",
    credentialName: "access_token + chathubPath",
    placeholder: "access_token=...; chathubPath=redacted",
    acceptsFullCookieHeader: false,
    storageKeys: ["token", "access_token", "accessToken", "chathubPath", "userTenant"],
  },
  "t3-web": {
    kind: "cookie",
    credentialName: "convex-session-id + Cookie header",
    placeholder: "convex-session-id=abc123...; Cookie: ...",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "convex-session-id", "convexSessionId"],
    // #5465 — the generic cookie hint reads circular for t3.chat (needs a
    // localStorage value AND the Cookie header); use the step-by-step DevTools
    // copy that already ships translated in every locale.
    hintKey: "t3ChatWebCookieHint",
  },
  "adapta-web": {
    kind: "cookie",
    credentialName: "__client",
    placeholder: "__client=... or full Cookie header from agent.adapta.one",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "__client"],
  },
  "inner-ai": {
    kind: "cookie",
    credentialName: "token + email",
    placeholder: "token_value user@example.com",
    acceptsFullCookieHeader: false,
    storageKeys: ["token", "cookie", "email"],
  },
  huggingchat: {
    kind: "cookie",
    credentialName: "full Cookie header (hf-chat + token)",
    placeholder:
      "hf-chat=...; token=...; aws-waf-token=... (full Cookie header from huggingface.co)",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "hf-chat"],
  },
  "yuanbao-web": {
    kind: "cookie",
    credentialName: "full Cookie header (hy_user + hy_token)",
    placeholder: "hy_user=...; hy_token=... (full Cookie header from yuanbao.tencent.com)",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "hy_user", "hy_token"],
  },
  "notrack-web": {
    kind: "cookie",
    credentialName: "full Cookie header (uid + si_usr_id + si_ses_id)",
    placeholder: "uid=...; si_usr_id=...; si_ses_id=... (full Cookie header from notrack.ai)",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "uid", "si_usr_id", "si_ses_id", "nt_session"],
  },
  "poe-web": {
    kind: "cookie",
    credentialName: "p-b",
    placeholder: "p-b=... or full Cookie header from poe.com",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "p-b"],
  },
  "venice-web": {
    kind: "cookie",
    credentialName: "__client",
    placeholder: "__client=... or full Cookie header from clerk.venice.ai",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "__client"],
  },
  "v0-vercel-web": {
    kind: "cookie",
    credentialName: "__vercel_session",
    placeholder: "__vercel_session=... or full Cookie header from v0.dev",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "__vercel_session"],
  },
  "kimi-web": {
    kind: "token",
    credentialName: "access_token",
    placeholder:
      "access_token value from www.kimi.ai Local Storage (raw token, access_token=… pair, or JSON object)",
    acceptsFullCookieHeader: true,
    storageKeys: ["token", "access_token", "accessToken", "cookie", "kimi-auth"],
    hintKey: "kimiWebCredentialHint",
    hintFallback:
      'Copy the "access_token" value from www.kimi.ai Local Storage (raw token, access_token=… pair, or a JSON object containing access_token). The legacy kimi-auth cookie value is also accepted; a generic page-cookie export without it does not contain the access_token.',
    guideSteps: [
      "Sign in at https://www.kimi.ai.",
      "Open DevTools → Application → Local Storage → https://www.kimi.ai.",
      'Find the "access_token" row and copy its value (raw token, the access_token=… pair, or the whole JSON object containing access_token). A legacy kimi-auth cookie value is also accepted.',
      "Paste it below and click Check token. If it stops working, sign in again and copy a fresh access_token.",
    ],
  },
  "doubao-web": {
    kind: "cookie",
    credentialName: "full Cookie header (sessionid + ttwid + s_v_web_id)",
    placeholder:
      "sessionid=...; ttwid=...; s_v_web_id=... (or fp=verify_... fallback from www.dola.com)",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "sessionid", "ttwid", "s_v_web_id", "fp"],
  },
  "duckduckgo-web": {
    kind: "cookie",
    credentialName: "duckai",
    placeholder: "duckai=... or full Cookie header from duckduckgo.com",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "duckai"],
  },
  "t3-chat-web": {
    kind: "token",
    credentialName: "token",
    placeholder: "Paste your T3 Chat token from t3.chat (Local Storage → token)",
    acceptsFullCookieHeader: false,
    storageKeys: ["token"],
  },
  "chatglm-web": {
    kind: "cookie",
    credentialName: "chatglm_session",
    placeholder: "chatglm_session=... or full Cookie header from chatglm.cn",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "chatglm_session"],
  },
  "xiaomimimo-web": {
    kind: "cookie",
    credentialName: "session",
    placeholder: "session=... or full Cookie header from aistudio.xiaomimimo.com",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "session"],
  },
  "manus-web": {
    kind: "cookie",
    credentialName: "manus_session",
    placeholder: "manus_session=... or full Cookie header from manus.im",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "manus_session"],
  },
  "zai-web": {
    kind: "token",
    credentialName: 'Local Storage value named "token"',
    placeholder: "eyJ... (chat.z.ai → DevTools → Application → Local Storage → token)",
    acceptsFullCookieHeader: false,
    storageKeys: ["token"],
    hintKey: "zaiWebCredentialHint",
    hintFallback:
      'Copy only the "token" value from chat.z.ai Local Storage. Do not copy a Cookie header. OmniRoute uses its browser transport to obtain the per-request CAPTCHA proof.',
    guideSteps: [
      "Open chat.z.ai and sign in.",
      "Open DevTools → Application → Local Storage → https://chat.z.ai.",
      'Find the row named "token" and copy only its value. Do not copy any Cookie header.',
      "Paste the token below and check the connection. OmniRoute handles the per-request CAPTCHA through its browser transport.",
    ],
    guideNote:
      "Treat the token like a password. Browser transport is enabled by default; do not set OMNIROUTE_BROWSER_POOL=off for this connection. If Z.ai signs you out or the token expires, repeat these steps with the new value.",
  },
  lmarena: {
    kind: "cookie",
    // arena.ai's auth cookie is `arena-auth-prod-v1` (the legacy hint said `session`,
    // which never matched the real cookie name and confused users). #3810
    //
    // #4271: LMArena migrated to Supabase SSR chunked cookies — the single
    // `arena-auth-prod-v1` cookie is now empty and the session is split across
    // `arena-auth-prod-v1.0`, `arena-auth-prod-v1.1`, … Users must paste the FULL
    // Cookie header so the executor can reconstruct the single cookie from chunks.
    credentialName: "full Cookie header (arena-auth-prod-v1.0 + arena-auth-prod-v1.1)",
    placeholder:
      "arena-auth-prod-v1.0=...; arena-auth-prod-v1.1=...; other=value (full Cookie header from arena.ai)",
    acceptsFullCookieHeader: true,
    storageKeys: [
      "cookie",
      "arena-auth-prod-v1",
      "arena-auth-prod-v1.0",
      "arena-auth-prod-v1.1",
      "session",
    ],
    hintKey: "lmarenaWebCookieHint",
    hintFallback:
      "Open arena.ai, sign in, then copy the full Cookie header from a Network request. Include arena-auth-prod-v1.0 and arena-auth-prod-v1.1 (and further chunks if present), preferably with cf_clearance. Do not paste only the empty arena-auth-prod-v1 cookie. Optional: providerSpecificData.recaptchaV3Token if create-evaluation still returns 403.",
  },
  promptql: {
    kind: "token",
    credentialName: "Bearer JWT (optional: projectId, session Cookie)",
    placeholder: "eyJ...  (Authorization Bearer from prompt.ql.app)",
    acceptsFullCookieHeader: false,
    storageKeys: ["token", "jwt", "apiKey", "projectId", "project_id", "cookie"],
  },
  "adobe-firefly": {
    // Prefer IMS access_token JWT (Bearer). Cookie from firefly.adobe.com alone
    // only mints a guest IMS token. Kind stays "cookie" for multi-account UX;
    // resolveAdobeAccessToken auto-detects JWT vs cookie and rejects guests.
    kind: "cookie",
    credentialName: "IMS access_token JWT (recommended) or multi-domain Cookie",
    placeholder:
      "Paste eyJ… JWT from Authorization: Bearer on firefly-3p generate request (not page Cookie alone)",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "token", "access_token", "accessToken"],
    credentialLabel: "Web session token (IMS JWT) or Cookie header",
    credentialCheckLabel: "Check token",
    modalTitle: "Add {provider} web token",
    requiredCredentialLabel: "Required credential: {credential}",
    editHintFallback:
      "Leave blank to keep the current Adobe IMS token or Cookie header. Required credential: {credential}.",
    hintKey: "adobeFireflyCredentialHint",
    hintFallback:
      'Copy the signed-in IMS access_token JWT: firefly.adobe.com → F12 → Network → click a firefly-3p.ff.adobe.io request (generate-async or models/discovery) → Request Headers → Authorization → copy the token after "Bearer " (starts eyJ…). Paste the raw JWT or the full "Authorization: Bearer eyJ…" value. Page cookies from firefly.adobe.com alone only mint a guest token and are rejected; a multi-domain Cookie header is accepted only when it includes the signed-in adobelogin.com IMS session cookies.',
    guideSteps: [
      "Sign in at https://firefly.adobe.com.",
      "Open DevTools → Network, trigger a Firefly action, then select a firefly-3p.ff.adobe.io request (generate-async or models/discovery) → Request Headers → Authorization.",
      'Copy the token after "Bearer " (starts with eyJ…) and paste the raw JWT or the full "Authorization: Bearer eyJ…" / "Bearer eyJ…" value below. Do not use a page-cookie export from firefly.adobe.com alone — page-only cookies mint a guest token and are rejected.',
      "Multi-domain Cookie fallback: only a full Cookie header that includes the signed-in adobelogin.com IMS session cookies can be exchanged for a user token; broad page-cookie exports are not equivalent.",
      "Click Check token. If it fails, sign in again and copy a fresh IMS JWT from a firefly-3p request.",
    ],
    guideNote:
      "Treat the IMS token like a password. Page cookies from firefly.adobe.com alone are not a signed-in credential and are rejected as guest tokens.",
  },
  "conol-web": {
    kind: "cookie",
    credentialName: "__Secure-better-auth.session_token",
    placeholder: "__Secure-better-auth.session_token=... or full Cookie header from conol.ai",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "__Secure-better-auth.session_token"],
  },
  twinmind: {
    kind: "token",
    credentialName: "Firebase stsTokenManager JSON (accessToken + refreshToken)",
    placeholder:
      'Paste stsTokenManager JSON: {"accessToken":"eyJ…","refreshToken":"AMf-…"} (or a current Bearer JWT)',
    acceptsFullCookieHeader: false,
    storageKeys: ["token", "refreshToken", "refresh_token", "apiKey", "accessToken"],
    hintKey: "twinmindWebCredentialHint",
    hintFallback:
      'Paste the Firebase stsTokenManager JSON from app.twinmind.com IndexedDB ({"accessToken":"eyJ…","refreshToken":"AMf-…"}), or a current Bearer JWT. A Cookie header is not a Twinmind token.',
    guideSteps: [
      "Sign in at https://app.twinmind.com.",
      "Open DevTools → Application → IndexedDB → app.twinmind.com → expand the Firebase auth entry and copy its stsTokenManager object (accessToken + refreshToken).",
      "Paste the stsTokenManager JSON (or the current accessToken JWT) below and click Check token. A Cookie header is not used.",
      "If the session expired, sign in again and paste a fresh stsTokenManager JSON.",
    ],
  },
  syntx: {
    kind: "token",
    credentialName: "SYNTX.ai Bearer JWT",
    placeholder:
      "Paste the eyJ… JWT from syntx.ai → DevTools → Network → api.syntx.ai → Authorization (raw token or Bearer …)",
    acceptsFullCookieHeader: false,
    storageKeys: ["token", "apiKey", "accessToken"],
    hintKey: "syntxWebCredentialHint",
    hintFallback:
      'Copy the Authorization Bearer JWT from a signed-in request to api.syntx.ai (syntx.ai → DevTools → Network → api.syntx.ai → Request Headers → Authorization). Paste the JWT after "Bearer " or the full "Bearer eyJ…" value — not a Cookie header.',
    guideSteps: [
      "Sign in at https://syntx.ai and open DevTools → Network.",
      "Trigger any chat or models request to api.syntx.ai (for example reload the page or open the Models/Limits view).",
      'Select an api.syntx.ai request → Request Headers → Authorization and copy the value after "Bearer " (starts with eyJ…). A raw JWT or the full "Bearer …" value is accepted.',
      "Paste it below and click Check token. If it fails, copy a fresh Authorization Bearer from a signed-in request.",
    ],
  },
  maxai: {
    kind: "token",
    credentialName: "MaxAI access token (Bearer) + device id",
    placeholder:
      "Use browser sign-in — OmniRoute mints the MaxAI access token, device id, and user id for you",
    acceptsFullCookieHeader: false,
    storageKeys: [
      "accessToken",
      "access_token",
      "maxaiAccessToken",
      "deviceId",
      "maxaiDeviceId",
      "userId",
      "maxaiUserId",
    ],
  },
  uc: {
    // UC (uncensored.com) persona: auth is the durable Clerk `__client` cookie
    // (a JWT with no exp) plus the session id + user id, all stored in
    // providerSpecificData. The executor mints a short-lived `__session` JWT per
    // connect from `__client`; it never reads `apiKey`. Storage keys mirror the
    // aliases resolveUcCredential() accepts (ucClientCookie/clientCookie/__client,
    // ucSid/sid, ucUid/uid, ucCookies/cookies).
    kind: "cookie",
    credentialName: "Clerk __client cookie + session id + user id",
    placeholder: "__client=...; then set session id (sid) and user id (uid)",
    acceptsFullCookieHeader: true,
    storageKeys: [
      "cookie",
      "cookies",
      "ucCookies",
      "ucClientCookie",
      "clientCookie",
      "__client",
      "ucSid",
      "sid",
      "ucUid",
      "uid",
    ],
  },
  "veoaifree-web": {
    kind: "cookie",
    credentialName: "wordpress_logged_in cookie",
    placeholder: "wordpress_logged_in_...=... or full Cookie header from veoaifree.com",
    acceptsFullCookieHeader: true,
    storageKeys: ["cookie", "wordpress_logged_in"],
  },
} satisfies Record<string, WebSessionCredentialRequirement> &
  Record<keyof typeof WEB_COOKIE_PROVIDERS, WebSessionCredentialRequirement>;

export function getWebSessionCredentialRequirement(
  providerId: unknown
): WebSessionCredentialRequirement | null {
  if (typeof providerId !== "string") return null;
  const canonical = resolveProviderId(providerId);
  return (
    WEB_SESSION_CREDENTIAL_REQUIREMENTS[
      canonical as keyof typeof WEB_SESSION_CREDENTIAL_REQUIREMENTS
    ] ??
    WEB_SESSION_CREDENTIAL_REQUIREMENTS[
      providerId as keyof typeof WEB_SESSION_CREDENTIAL_REQUIREMENTS
    ] ??
    null
  );
}

export function canUpdateProviderApiKey(authType: unknown, providerId: unknown): boolean {
  if (authType === "apikey") return true;
  if (authType !== "cookie") return false;
  return getWebSessionCredentialRequirement(providerId)?.kind === "token";
}

export function requiresWebSessionCredential(providerId: unknown): boolean {
  const requirement = getWebSessionCredentialRequirement(providerId);
  return !!requirement && requirement.kind !== "none";
}

function hasNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function hasUsableWebSessionCredential(
  providerId: unknown,
  providerSpecificData: unknown
): boolean {
  const requirement = getWebSessionCredentialRequirement(providerId);
  if (!requirement || requirement.kind === "none") return false;
  if (!providerSpecificData || typeof providerSpecificData !== "object") return false;

  const data = providerSpecificData as Record<string, unknown>;
  return (
    requirement.storageKeys.some((key) => hasNonEmptyString(data[key])) ||
    findWordPressLoggedInEntry(data) !== null
  );
}

/**
 * Resolve the value that a web-session import must store in the connection's
 * `apiKey` column.
 *
 * `token`-kind providers (deepseek-web, copilot-web, copilot-m365-web,
 * t3-chat-web, …) are authenticated from `apiKey`: both the connection
 * validator (`validateDeepSeekWebProvider({ apiKey })`) and the executor
 * (`extractUserToken` → `credentials.apiKey`) read the token there — never from
 * `providerSpecificData`. The bulk web-session import used to leave `apiKey`
 * null and stash the token only in `providerSpecificData`, so imported token-kind
 * connections were never recognized. Return the credential for token-kind so the
 * import stores it where those readers look.
 *
 * `cookie`-kind providers keep `apiKey` null — their executors read the full
 * cookie from `providerSpecificData.cookie`.
 */
export function resolveWebSessionImportApiKey(
  requirement: WebSessionCredentialRequirement | null,
  credential: string
): string | null {
  if (!requirement || requirement.kind !== "token") return null;
  const trimmed = typeof credential === "string" ? credential.trim() : "";
  return trimmed.length > 0 ? trimmed : null;
}
