import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import {
  buildGoogleLoopbackHint,
  resolveGoogleLoopbackRedirectUri,
} from "../../src/lib/oauth/utils/googleLoopbackHint";
import { PASTE_CREDENTIAL_PROVIDERS } from "../../src/lib/oauth/pasteCredentials";
const { resolveBrowserOAuthRedirectUri } = await import("../../src/lib/oauth/providers.ts");
const { resolvePublicCred } = await import("../../open-sse/utils/publicCreds.ts");

// Sibling of oauth-lan-loopback-guidance.test.ts, for the OTHER loopback family.
//
// Google providers (antigravity / agy) do not use a fixed foreign port like codex:
// OAuthModal builds `http://127.0.0.1:<dashboardPort>/callback`. On a LAN origin that
// 127.0.0.1 is the *browser's* machine, so Google's firstparty/nativeapp consent never
// releases the code — it does not even redirect. The screen just hangs.
//
// That makes the manual panel's advice actively wrong: it told the operator to wait for
// a redirect and paste the callback URL, but no redirect ever arrives and there is
// nothing to paste. The remedy is the local login helper (which emits a credential blob
// the Step 2 field DOES accept) or an SSH forward of the callback port.

const here = dirname(fileURLToPath(import.meta.url));
const readSrc = (rel: string) => readFileSync(resolve(here, "../../src", rel), "utf8");
const readCatalog = (locale: string) =>
  JSON.parse(readFileSync(resolve(here, `../../src/i18n/messages/${locale}.json`), "utf8"));

const LAN = { hostname: "192.168.0.15", port: "20128", protocol: "http:" };
const FAKE_GOOGLE_CLIENT_ID = ["fake", "custom", "client", "id"].join("-");
const FAKE_GOOGLE_CLIENT_SECRET = ["fake", "custom", "client", "secret"].join("-");

test("the callback rides the DASHBOARD port, not a fixed provider port", () => {
  const hint = buildGoogleLoopbackHint("antigravity", LAN);

  // Mirrors OAuthModal's GOOGLE_OAUTH_PROVIDERS redirectUri branch.
  assert.equal(hint.redirectUri, "http://127.0.0.1:20128/callback");
  assert.equal(hint.dashboardPort, "20128");
  assert.equal(hint.dashboardHost, "192.168.0.15");
});

test("a SINGLE forward is enough — unlike codex, there is no second port", () => {
  const hint = buildGoogleLoopbackHint("antigravity", LAN);

  assert.equal(hint.tunnelCommand, "ssh -L 20128:127.0.0.1:20128 <user>@192.168.0.15");
  assert.doesNotMatch(hint.tunnelCommand, /1455/);
  assert.equal(hint.localDashboardUrl, "http://localhost:20128");
});

test("antigravity gets the local login helper as the recommended path", () => {
  assert.equal(
    buildGoogleLoopbackHint("antigravity", LAN).helperCommand,
    "npx omniroute login antigravity"
  );
});

test("agy gets NO helper command — the CLI only mints antigravity blobs", () => {
  // bin/cli/commands/login.mjs pins PROVIDER = "antigravity", and
  // parsePastedCredentials() rejects a blob whose provider !== the route provider.
  // Offering `omniroute login antigravity` on the agy dialog would send the operator
  // to a blob that is guaranteed to be refused.
  const hint = buildGoogleLoopbackHint("agy", LAN);

  assert.equal(hint.helperCommand, null);
  // ...but agy IS still allowed to paste a blob, so the tunnel path must stay.
  assert.ok(PASTE_CREDENTIAL_PROVIDERS.has("agy"));
  assert.equal(hint.tunnelCommand, "ssh -L 20128:127.0.0.1:20128 <user>@192.168.0.15");
});

test("an empty location.port resolves the PUBLIC dashboard port from the protocol", () => {
  assert.equal(
    buildGoogleLoopbackHint("antigravity", { hostname: "10.0.0.9", port: "", protocol: "https:" })
      .dashboardPort,
    "443"
  );
  assert.equal(
    buildGoogleLoopbackHint("antigravity", { hostname: "10.0.0.9", port: "", protocol: "http:" })
      .dashboardPort,
    "80"
  );
});

// Cross-check the hint against OAuthModal's actual Google redirect derivation. The modal
// requests `http://127.0.0.1:<location.port || 20128>/callback`; the server may resolve
// that to a configured public callback. The guidance must always describe that resolved
// callback, and must keep the public dashboard port separate from the backend listener.
const CROSS_CHECK_CASES = [
  {
    name: "default HTTPS dashboard",
    location: { hostname: "omni.example.com", port: "", protocol: "https:" },
    expectedRedirect: "http://127.0.0.1:20128/callback",
    expectedPublicPort: "443",
    expectedCallbackPort: "20128",
    expectedLocalUrl: "http://localhost:20128",
    expectedTunnel: "ssh -L 20128:127.0.0.1:20128 <user>@omni.example.com",
  },
  {
    name: "default HTTP dashboard",
    location: { hostname: "omni.example.com", port: "", protocol: "http:" },
    expectedRedirect: "http://127.0.0.1:20128/callback",
    expectedPublicPort: "80",
    expectedCallbackPort: "20128",
    expectedLocalUrl: "http://localhost:20128",
    expectedTunnel: "ssh -L 20128:127.0.0.1:20128 <user>@omni.example.com",
  },
  {
    name: "explicit dashboard port",
    location: { hostname: "192.168.0.15", port: "20128", protocol: "http:" },
    expectedRedirect: "http://127.0.0.1:20128/callback",
    expectedPublicPort: "20128",
    expectedCallbackPort: "20128",
    expectedLocalUrl: "http://localhost:20128",
    expectedTunnel: "ssh -L 20128:127.0.0.1:20128 <user>@192.168.0.15",
  },
  {
    name: "explicit HTTPS dashboard port",
    location: { hostname: "192.168.0.15", port: "8443", protocol: "https:" },
    expectedRedirect: "http://127.0.0.1:8443/callback",
    expectedPublicPort: "8443",
    expectedCallbackPort: "8443",
    expectedLocalUrl: "http://localhost:8443",
    expectedTunnel: "ssh -L 8443:127.0.0.1:8443 <user>@192.168.0.15",
  },
];

for (const testCase of CROSS_CHECK_CASES) {
  test(`cross-check: ${testCase.name} guidance follows the resolved callback`, () => {
    const modalRedirect = resolveGoogleLoopbackRedirectUri(testCase.location);
    assert.equal(modalRedirect, testCase.expectedRedirect, "modal redirect baseline");

    // The modal passes the authorize response's redirectUri (already resolved) to the hint.
    const hint = buildGoogleLoopbackHint("antigravity", testCase.location, {
      resolvedRedirectUri: modalRedirect,
    });

    assert.equal(hint.redirectUri, modalRedirect);
    assert.equal(hint.isLoopbackCallback, true);
    assert.equal(hint.dashboardPort, testCase.expectedPublicPort);
    assert.equal(hint.callbackPort, testCase.expectedCallbackPort);
    assert.equal(hint.tunnelCommand, testCase.expectedTunnel);
    assert.equal(hint.localDashboardUrl, testCase.expectedLocalUrl);
    // The tunnel forwards the plain-HTTP listener; it never turns HTTP into HTTPS.
    assert.doesNotMatch(hint.localDashboardUrl, /^https:/);

    // Without a resolved callback the hint falls back to the same shared derivation.
    const fallbackHint = buildGoogleLoopbackHint("antigravity", testCase.location);
    assert.equal(fallbackHint.redirectUri, modalRedirect);
    assert.equal(fallbackHint.tunnelCommand, testCase.expectedTunnel);
    assert.equal(fallbackHint.localDashboardUrl, testCase.expectedLocalUrl);
  });
}

test("configured public callback replaces loopback guidance", () => {
  const resolved = resolveBrowserOAuthRedirectUri(
    "antigravity",
    resolveGoogleLoopbackRedirectUri({
      hostname: "omni.example.com",
      port: "",
      protocol: "https:",
    }),
    {
      NEXT_PUBLIC_BASE_URL: "https://omniroute.example.com",
      ANTIGRAVITY_OAUTH_CLIENT_ID: FAKE_GOOGLE_CLIENT_ID,
      ANTIGRAVITY_OAUTH_CLIENT_SECRET: FAKE_GOOGLE_CLIENT_SECRET,
    }
  );
  assert.equal(resolved, "https://omniroute.example.com/callback");

  const hint = buildGoogleLoopbackHint(
    "antigravity",
    { hostname: "omni.example.com", port: "", protocol: "https:" },
    { resolvedRedirectUri: resolved }
  );

  assert.equal(hint.redirectUri, resolved);
  assert.equal(hint.isLoopbackCallback, false);
  assert.equal(hint.callbackPort, null);
  assert.equal(hint.tunnelCommand, null);
  assert.equal(hint.localDashboardUrl, null);
  assert.equal(hint.helperCommand, null);
});

test("default credentials + public base URL still resolve to the loopback callback", () => {
  const resolved = resolveBrowserOAuthRedirectUri(
    "antigravity",
    resolveGoogleLoopbackRedirectUri({
      hostname: "omni.example.com",
      port: "",
      protocol: "https:",
    }),
    {
      NEXT_PUBLIC_BASE_URL: "https://omniroute.example.com",
      ANTIGRAVITY_OAUTH_CLIENT_ID: resolvePublicCred("antigravity_id"),
      ANTIGRAVITY_OAUTH_CLIENT_SECRET: FAKE_GOOGLE_CLIENT_SECRET,
    }
  );
  assert.equal(resolved, "http://127.0.0.1:20128/callback");

  const hint = buildGoogleLoopbackHint(
    "antigravity",
    { hostname: "omni.example.com", port: "", protocol: "https:" },
    { resolvedRedirectUri: resolved }
  );

  assert.equal(hint.redirectUri, resolved);
  assert.equal(hint.isLoopbackCallback, true);
  assert.equal(hint.callbackPort, "20128");
  assert.equal(hint.localDashboardUrl, "http://localhost:20128");
});

test("non-HTTP resolved callbacks are ignored in favor of the loopback fallback", () => {
  const hint = buildGoogleLoopbackHint(
    "antigravity",
    { hostname: "omni.example.com", port: "", protocol: "https:" },
    { resolvedRedirectUri: "ftp://localhost/callback" }
  );

  assert.equal(hint.redirectUri, "http://127.0.0.1:20128/callback");
  assert.equal(hint.isLoopbackCallback, true);
  assert.equal(hint.callbackPort, "20128");
  assert.equal(hint.localDashboardUrl, "http://localhost:20128");
});

test("OAuthModal threads the resolved Google redirect into the manual panel", () => {
  const modal = readSrc("shared/components/OAuthModal.tsx");

  assert.match(modal, /buildGoogleLoopbackHint/, "the modal must build the Google hint");
  assert.match(
    modal,
    /resolveGoogleLoopbackRedirectUri\(loopbackLocation\)/,
    "the modal's Google redirect must use the same derivation the hint cross-checks"
  );
  assert.match(
    modal,
    /resolvedRedirectUri:/,
    "the hint must be built from the actual returned redirect, not a separate calculation"
  );
  assert.match(
    modal,
    /googleHint=\{/,
    "the manual panel must receive the hint so it can render the real commands"
  );
});

test("the notice replaces the stale paste-the-URL advice with the two remedies", () => {
  const panels = readSrc("shared/components/OAuthModalPanels.tsx");

  assert.match(
    panels,
    /googleLoopbackWhatHappens/,
    "the notice must state that the consent hangs (no redirect to copy)"
  );
  assert.match(panels, /helperCommand/, "the helper command must be rendered when available");
  assert.match(panels, /tunnelCommand/, "the tunnel command must be rendered");
  assert.match(
    panels,
    /googlePublicCallbackNotice/,
    "configured public callbacks must not fall through to the localhost-error remote copy"
  );
});

const LOCALES = readdirSync(resolve(here, "../../src/i18n/messages"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.slice(0, -5));

test("the stale googleOAuthWarning key is GONE from every locale", () => {
  // Its EN value was corrected when the login helper shipped (#5203), but a changed
  // English value does not invalidate existing translations and `i18n:sync-ui` only
  // fills keys that are ABSENT — so 39 locales kept the original "copy the full URL
  // and paste it below" text, advice that cannot work for this provider family.
  // The key's meaning changed, so it is renamed rather than edited: a new key cannot
  // inherit a stale translation.
  const survivors = LOCALES.filter(
    (l) => readCatalog(l).oauthModal?.googleOAuthWarning !== undefined
  );
  assert.deepEqual(
    survivors,
    [],
    `these locales still carry the renamed-away key: ${survivors.join(", ")}`
  );
});

test("en + pt-BR carry real copy for every new googleLoopback key; the rest are pending", () => {
  const panels = readSrc("shared/components/OAuthModalPanels.tsx");
  const used = [
    ...new Set(
      [...panels.matchAll(/t(?:\.rich)?\("(googleLoopback[A-Za-z0-9]*)"/g)].map((m) => m[1])
    ),
  ];
  assert.ok(used.length >= 5, `expected several new keys, saw ${used.length}`);

  for (const locale of LOCALES) {
    const cat = readCatalog(locale).oauthModal ?? {};
    for (const key of used) {
      const v = cat[key];
      assert.equal(typeof v, "string", `${locale}.json is missing oauthModal.${key}`);
      if (locale === "en" || locale === "pt-BR") {
        assert.doesNotMatch(
          v,
          /^__MISSING__:/,
          `${locale}.${key} must be hand-written, not a pending sentinel`
        );
      }
    }
  }
});

test("the hand-written copy never tells the operator to copy a callback URL", () => {
  for (const locale of ["en", "pt-BR"]) {
    const cat = readCatalog(locale).oauthModal ?? {};
    const blob = Object.entries(cat)
      .filter(([k]) => k.startsWith("googleLoopback"))
      .map(([, v]) => String(v))
      .join(" ");
    assert.doesNotMatch(
      blob,
      /copie o URL completo|copy the full URL|copy that full URL/i,
      `${locale} still instructs copying a callback URL that never arrives`
    );
  }
});
