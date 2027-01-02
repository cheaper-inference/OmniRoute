// #24354 — the ChatGPT Web (Codex) add-connection dialog handed users the generic
// cookie-export steps and asked them to find a descriptive "ChatGPT Cookie header (full)"
// label as though it were a cookie name. It also omitted that browser verification runs on
// the OmniRoute host, so a hosted install failed with a prerequisite error after users
// re-copied cookies. The dialog now states that prerequisite (local browser or private CDP)
// before asking for credential export and names the real cookie.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..", "..");

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-codex-prereq-"));
process.env.DATA_DIR = TEST_DATA_DIR;

// The remote-validation branch checks CHATGPT_WEB_CODEX_CDP_URL directly; clear
// operator browser/CDP env vars so an exported shell does not bypass it or launch
// a real browser, matching tests/unit/browser-executable-boundary.test.ts.
const ENV_KEYS = ["CHROME_PATH", "CHATGPT_WEB_CODEX_CHROME_PATH", "CHATGPT_WEB_CODEX_CDP_URL"];
const savedEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));
for (const key of ENV_KEYS) delete process.env[key];

const { getWebSessionCredentialHint } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/providerCredentialText.ts");
const { WEB_SESSION_CREDENTIAL_REQUIREMENTS, getWebSessionCredentialRequirement } =
  await import("../../src/shared/providers/webSessionCredentials.ts");
const { validateChatGptWebCodexProvider } =
  await import("../../src/lib/providers/validation/chatgptWebCodex.ts");
const { closeDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  for (const key of ENV_KEYS) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
  closeDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Translator = {
  (key: string, values?: Record<string, unknown>): string;
  has?: (key: string) => boolean;
};

function makeTranslator(messages: Record<string, string>): Translator {
  const t = ((key: string, values?: Record<string, unknown>) => {
    const raw = messages[key];
    if (raw === undefined) return key;
    return values
      ? Object.entries(values).reduce(
          (acc, [name, value]) => acc.replaceAll(`{${name}}`, String(value)),
          raw
        )
      : raw;
  }) as Translator;
  t.has = (key: string) => key in messages;
  return t;
}

test("chatgpt-web-codex names the real cookie instead of a full-header label", () => {
  const requirement = getWebSessionCredentialRequirement("chatgpt-web-codex");
  assert.ok(requirement && requirement.kind === "cookie");
  assert.equal(requirement.credentialName, "__Secure-next-auth.session-token");
  assert.doesNotMatch(requirement.credentialName, /header/i);
  assert.equal(requirement.prerequisiteKey, "chatgptWebCodexBrowserPrerequisite");
  assert.equal(requirement.hintKey, "chatgptWebCodexCookieHint");
});

test("chatgpt-web-codex prerequisite explains local host browser, hosted servers, and secure CDP", () => {
  const requirement = WEB_SESSION_CREDENTIAL_REQUIREMENTS["chatgpt-web-codex"] as {
    prerequisiteFallback?: string;
    hintFallback?: string;
  };
  const prerequisite = requirement.prerequisiteFallback ?? "";
  assert.match(prerequisite, /Chrome|Chromium/i);
  assert.match(prerequisite, /hosts OmniRoute/i);
  assert.match(prerequisite, /local install/i);
  assert.match(prerequisite, /remotely hosted server/i);
  assert.match(prerequisite, /signed in to ChatGPT in your local browser/i);
  assert.match(prerequisite, /does not give the server a browser/i);
  assert.match(prerequisite, /remote dashboard session cannot launch a host browser/i);
  assert.match(prerequisite, /validate from the local dashboard on the OmniRoute machine/i);
  assert.match(prerequisite, /so remote validation can attach to that browser/i);
  assert.match(prerequisite, /Xvfb/i);
  assert.match(prerequisite, /CHATGPT_WEB_CODEX_CDP_URL/);
  assert.match(prerequisite, /loopback or a private network/i);
  assert.match(prerequisite, /never expose a debugging port publicly/i);
  assert.match(prerequisite, /setup prerequisite/i);
  assert.match(prerequisite, /re-copying cookies will not fix/i);

  const hint = requirement.hintFallback ?? "";
  assert.match(hint, /__Secure-next-auth\.session-token/);
  assert.match(hint, /cf_clearance/);
  assert.match(hint, /only chatgpt\.com cookies/i);
  assert.match(hint, /remote dashboard validation requires a private CHATGPT_WEB_CODEX_CDP_URL/i);
  assert.match(hint, /must be started from the local dashboard/i);
});

test("chatgpt-web-codex hint uses the provider-specific override instead of generic copy", () => {
  const t = makeTranslator({
    chatgptWebCodexCookieHint:
      "Paste the full Cookie header from a signed-in chatgpt.com session (omit the Cookie: prefix). It must include the `__Secure-next-auth.session-token` cookie (and every numbered chunk if split), plus cf_clearance when present. Copy only chatgpt.com cookies. Browser verification runs on the OmniRoute host: remote dashboard validation requires a private CHATGPT_WEB_CODEX_CDP_URL endpoint, while validation with the host's own Chrome/Chromium must be started from the local dashboard on that host.",
    webCookieCredentialHint:
      "Required cookie: {credential}. Paste the Cookie header value from your own signed-in {provider} web session. Do not include the Cookie: prefix.",
  });

  const hint = getWebSessionCredentialHint(
    t,
    WEB_SESSION_CREDENTIAL_REQUIREMENTS["chatgpt-web-codex"],
    "ChatGPT Web (Codex)",
    false
  );

  assert.ok(hint);
  assert.match(hint, /__Secure-next-auth\.session-token/);
  assert.match(hint, /CHATGPT_WEB_CODEX_CDP_URL/);
  assert.match(hint, /remote dashboard validation requires/i);
  assert.doesNotMatch(hint, /^Required cookie:/);
});

test("English catalog carries the new chatgpt-web-codex copy keys", () => {
  const en = JSON.parse(
    fs.readFileSync(path.join(repoRoot, "src/i18n/messages/en.json"), "utf8")
  ) as { providers?: Record<string, string> };
  const providers = en.providers ?? {};

  const requirement = WEB_SESSION_CREDENTIAL_REQUIREMENTS["chatgpt-web-codex"] as {
    prerequisiteKey?: string;
    prerequisiteFallback?: string;
    hintKey?: string;
    hintFallback?: string;
  };
  assert.ok(requirement.prerequisiteKey);
  assert.equal(providers[requirement.prerequisiteKey], requirement.prerequisiteFallback);
  assert.ok(requirement.hintKey);
  assert.equal(providers[requirement.hintKey], requirement.hintFallback);
  assert.ok(providers.webSessionPrerequisiteTitle);
});

test("remote codex validation reports the missing host prerequisite, not a cookie problem", async () => {
  const result = await validateChatGptWebCodexProvider({
    apiKey: "__Secure-next-auth.session-token=test-cookie",
    allowLocalSpawn: false,
  });
  assert.equal(result.valid, false);
  const error = String(result.error);
  assert.match(error, /host prerequisite/i);
  assert.match(error, /CHATGPT_WEB_CODEX_CDP_URL/);
  assert.match(error, /re-copying the cookie will not help/i);
  assert.match(error, /local/i);
});
