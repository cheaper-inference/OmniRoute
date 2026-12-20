import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  forgetVibeSignIn,
  peekVibeSignIn,
  rememberVibeSignIn,
} from "../../src/lib/oauth/utils/vibeSignInStore.ts";
import {
  parseVibeEnv,
  readVibeEnvImport,
  resolveVibeEnvPath,
  resolveVibeHome,
} from "../../src/lib/oauth/utils/vibeAuthImport.ts";
import { mistralVibe } from "../../src/lib/oauth/providers/mistral-vibe.ts";
import { OAUTH_PROVIDERS } from "../../src/shared/constants/providers/oauth.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";

test("vibeSignInStore stores, prunes expired entries, caps at 32, and forgets", () => {
  try {
    const now = Date.now();
    rememberVibeSignIn("proc-expired", "https://console.mistral.ai/api/vibe/poll/exp", now - 1000);
    assert.equal(peekVibeSignIn("proc-expired"), null);

    for (let i = 0; i < 36; i++) {
      rememberVibeSignIn(
        `proc-${i}`,
        `https://console.mistral.ai/api/vibe/poll/${i}`,
        now + 60_000 + i
      );
    }
    // Oldest 4 evicted when cap=32
    assert.equal(peekVibeSignIn("proc-0"), null);
    assert.equal(peekVibeSignIn("proc-3"), null);
    assert.equal(peekVibeSignIn("proc-35")?.pollUrl, "https://console.mistral.ai/api/vibe/poll/35");

    forgetVibeSignIn("proc-35");
    assert.equal(peekVibeSignIn("proc-35"), null);
  } finally {
    forgetVibeSignIn("proc-expired");
    for (let i = 0; i < 36; i++) forgetVibeSignIn(`proc-${i}`);
  }
});

test("vibeAuthImport resolves VIBE_HOME, parses strict KEY=VALUE lines, and reads MISTRAL_API_KEY", () => {
  const prevVibeHome = process.env.VIBE_HOME;
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-vibe-home-"));
  try {
    process.env.VIBE_HOME = `  ${tmpRoot}  `;
    assert.equal(resolveVibeHome(), tmpRoot);
    assert.equal(resolveVibeEnvPath(), path.join(tmpRoot, ".env"));

    assert.equal(readVibeEnvImport(), null);

    const parsed = parseVibeEnv(
      [
        "# comment",
        'export MISTRAL_API_KEY="vk-quoted-1"',
        "OTHER_VAR='hello'",
        "123INVALID=skip",
        "NO_EQUALS_LINE",
      ].join("\n")
    );
    assert.equal(parsed.MISTRAL_API_KEY, "vk-quoted-1");
    assert.equal(parsed.OTHER_VAR, "hello");
    assert.equal(parsed["123INVALID"], undefined);

    fs.writeFileSync(
      path.join(tmpRoot, ".env"),
      "MISTRAL_API_KEY='vk-disk-1'\nVIBE_PROFILE=work\n",
      "utf8"
    );
    const imported = readVibeEnvImport();
    assert.ok(imported);
    assert.equal(imported.apiKey, "vk-disk-1");
    assert.equal(imported.envPath, path.join(tmpRoot, ".env"));
  } finally {
    if (prevVibeHome === undefined) delete process.env.VIBE_HOME;
    else process.env.VIBE_HOME = prevVibeHome;
    fs.rmSync(tmpRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

// The page the official client opens, read in mistralai/mistral-vibe at c4b1c91aad74:
// tests/browser_sign_in/stubs.py (fragment form) and
// client-e2e/scenarios/onboarding/onboarding_browser_sign_in_copy.py (query form).
const CONSOLE_SIGN_IN_PAGE = "https://console.mistral.ai/codestral/cli/authenticate";

test("the browser sign-in accepts the console page the official client opens, and no other page", async () => {
  const originalFetch = globalThis.fetch;
  const pollUrl = "https://console.mistral.ai/api/vibe/sign-in/p-page";
  const start = (signInUrl: string, poll = pollUrl) => {
    globalThis.fetch = (async () =>
      Response.json({
        process_id: "p-page",
        sign_in_url: signInUrl,
        poll_url: poll,
        expires_at: new Date(Date.now() + 300_000).toISOString(),
      })) as typeof fetch;
    return mistralVibe.requestDeviceCode(undefined, "challenge-page");
  };
  try {
    for (const signInUrl of [
      `${CONSOLE_SIGN_IN_PAGE}#process_id=p-page&state=s1`,
      `${CONSOLE_SIGN_IN_PAGE}?process_id=p-page`,
    ]) {
      const started = await start(signInUrl);
      assert.equal(started.verification_uri, signInUrl);
      assert.equal(started.verification_uri_complete, signInUrl);
    }

    for (const signInUrl of [
      "https://evil.test/codestral/cli/authenticate?process_id=p-page",
      "https://console.mistral.ai.evil.test/codestral/cli/authenticate",
      "https://console.mistral.ai@evil.test/codestral/cli/authenticate",
      "https://user:pw@console.mistral.ai/codestral/cli/authenticate",
      "https://console.mistral.ai:8443/codestral/cli/authenticate",
      "http://console.mistral.ai/codestral/cli/authenticate",
      "https://console.mistral.ai/",
      "https://console.mistral.ai/codestral/cli/authenticate-other",
      "https://console.mistral.ai/codestral/cli/authenticate/../../../logout",
    ]) {
      await assert.rejects(() => start(signInUrl), /outside console\.mistral\.ai/i, signInUrl);
    }

    // The server itself calls the poll URL, so that one stays below the console API.
    await assert.rejects(
      () => start(CONSOLE_SIGN_IN_PAGE, CONSOLE_SIGN_IN_PAGE),
      /outside console\.mistral\.ai/i
    );
  } finally {
    globalThis.fetch = originalFetch;
    forgetVibeSignIn("p-page");
  }
});

test("mistral-vibe OAuth registration and PKCE requestDeviceCode / pollToken / importToken", async () => {
  assert.ok(OAUTH_PROVIDERS["mistral-vibe"]);

  const originalFetch = globalThis.fetch;
  try {
    // 1. Missing code challenge rejected
    await assert.rejects(
      () => mistralVibe.requestDeviceCode(undefined, ""),
      /PKCE code challenge/i
    );

    // 2. Untrusted redirect / poll URL rejected (SSRF guard)
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          process_id: "p-evil",
          sign_in_url: "https://evil.test/api/vibe/sign-in",
          poll_url: "https://console.mistral.ai/api/vibe/poll/p-evil",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )) as typeof fetch;

    await assert.rejects(
      () => mistralVibe.requestDeviceCode(undefined, "challenge-123"),
      /outside console\.mistral\.ai/i
    );

    // 3. Valid sign-in start -> pending -> completed -> exchange + whoami -> mapTokens
    let pollStep = 0;
    globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
      const url =
        typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      if (url === "https://console.mistral.ai/api/vibe/sign-in" && init?.method === "POST") {
        return new Response(
          JSON.stringify({
            process_id: "proc-ok-1",
            sign_in_url:
              "https://console.mistral.ai/codestral/cli/authenticate#process_id=proc-ok-1",
            poll_url: "https://console.mistral.ai/api/vibe/poll/proc-ok-1",
            expires_at: new Date(Date.now() + 300_000).toISOString(),
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url === "https://console.mistral.ai/api/vibe/poll/proc-ok-1") {
        pollStep++;
        if (pollStep === 1) {
          return new Response(JSON.stringify({ status: "pending" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        return new Response(JSON.stringify({ status: "completed", exchange_token: "exch-tok-1" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url === "https://console.mistral.ai/api/vibe/sign-in/proc-ok-1/exchange") {
        const body = JSON.parse(String(init?.body || "{}"));
        assert.equal(body.exchange_token, "exch-tok-1");
        assert.equal(body.code_verifier, "verifier-123");
        return new Response(JSON.stringify({ api_key: "vk-minted-999" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url === "https://console.mistral.ai/api/vibe/whoami") {
        const headers = (init?.headers || {}) as Record<string, string>;
        const auth = headers.Authorization || headers.authorization;
        if (auth === "Bearer vk-invalid") {
          return new Response(JSON.stringify({ message: "unauthorized" }), {
            status: 401,
            headers: { "Content-Type": "application/json" },
          });
        }
        return new Response(
          JSON.stringify({
            plan_type: "chat",
            plan_name: "Mistral Pro",
            workspace_name: "Acme Vibe",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      throw new Error(`Unexpected URL: ${url}`);
    }) as typeof fetch;

    const started = await mistralVibe.requestDeviceCode(undefined, "challenge-ok");
    assert.equal(started.device_code, "proc-ok-1");
    assert.equal(started.user_code, "proc-ok-1");
    assert.equal(
      started.verification_uri,
      "https://console.mistral.ai/codestral/cli/authenticate#process_id=proc-ok-1"
    );

    const pendingRes = await mistralVibe.pollToken(undefined, "proc-ok-1", "verifier-123");
    assert.equal(pendingRes.ok, false);
    assert.equal(pendingRes.data.error, "authorization_pending");

    const completedRes = await mistralVibe.pollToken(undefined, "proc-ok-1", "verifier-123");
    assert.equal(completedRes.ok, true);
    assert.equal(completedRes.data.access_token, "vk-minted-999");
    assert.equal(completedRes.data.plan_type, "chat");
    assert.equal(peekVibeSignIn("proc-ok-1"), null);

    const mapped = mistralVibe.mapTokens(completedRes.data);
    assert.equal(mapped.accessToken, "vk-minted-999");
    assert.equal(mapped.displayName, "Acme Vibe");
    assert.equal(mapped.providerSpecificData.vibeKeySource, "browser-sign-in");
    assert.equal(mapped.providerSpecificData.vibePlanType, "chat");

    // 4. importToken enriches via whoami and handles best-effort 401 + empty rejection
    const imported = await mistralVibe.importToken("vk-imported-1", {
      vibeKeySource: "env-import",
    });
    assert.equal(imported.accessToken, "vk-imported-1");
    assert.equal(imported.providerSpecificData.vibeKeySource, "env-import");
    assert.equal(imported.providerSpecificData.vibeWorkspaceName, "Acme Vibe");

    const unknownPlan = await mistralVibe.importToken("vk-invalid");
    assert.equal(unknownPlan.providerSpecificData.vibePlanType, "unknown");
    await assert.rejects(() => mistralVibe.importToken("  "), /required/i);

    // 5. Workspace 9004 error on exchange surfaces clear message
    rememberVibeSignIn(
      "proc-9004",
      "https://console.mistral.ai/api/vibe/poll/proc-9004",
      Date.now() + 60_000
    );
    globalThis.fetch = (async (input: string | URL | Request) => {
      const url =
        typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      if (url.endsWith("/poll/proc-9004")) {
        return new Response(JSON.stringify({ status: "completed", exchange_token: "ex-9004" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error_code: 9004 }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }) as typeof fetch;

    const denied = await mistralVibe.pollToken(undefined, "proc-9004", "ver-9004");
    assert.equal(denied.ok, false);
    assert.equal(denied.data.error, "access_denied");
    assert.match(String(denied.data.error_description || ""), /workspace/i);
  } finally {
    forgetVibeSignIn("proc-ok-1");
    forgetVibeSignIn("proc-9004");
    globalThis.fetch = originalFetch;
  }
});

test("validateProviderApiKey sends Mistral-Vibe User-Agent extraHeaders for mistral-vibe and mvibe", async () => {
  const originalFetch = globalThis.fetch;
  const seenUserAgents: string[] = [];

  globalThis.fetch = (async (_input: string | URL | Request, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    seenUserAgents.push(headers.get("User-Agent") || "");
    return new Response(JSON.stringify({ data: [{ id: "devstral-2" }] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  try {
    const res1 = await validateProviderApiKey({ provider: "mistral-vibe", apiKey: "vk-test-1" });
    const res2 = await validateProviderApiKey({ provider: "mvibe", apiKey: "vk-test-2" });
    assert.equal(res1.valid, true);
    assert.equal(res2.valid, true);
    assert.equal(seenUserAgents.length, 2);
    for (const ua of seenUserAgents) {
      assert.match(ua, /^Mistral-Vibe\//);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});
