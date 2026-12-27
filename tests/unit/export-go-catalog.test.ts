import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { encodePublicCred } from "../../open-sse/utils/publicCreds.ts";
import { sanitizeRegistryEntry } from "../../scripts/dev/export-go-catalog.ts";

test("omits env-only oauth defaults for gitlab-duo while preserving env names", () => {
  const unsetResult = sanitizeRegistryEntry(
    "gitlab-duo",
    {
      id: "gitlab-duo",
      urlBuilder: () => "https://example.invalid",
      oauth: {
        clientIdEnv: "GITLAB_DUO_OAUTH_CLIENT_ID",
        clientIdDefault: "",
        clientSecretEnv: "GITLAB_DUO_OAUTH_CLIENT_SECRET",
        clientSecretDefault: "",
        tokenUrl: "https://gitlab.com/oauth/token",
      },
    },
    {}
  );
  assert.equal("urlBuilder" in unsetResult, false);
  const unsetOAuth = unsetResult.oauth as Record<string, unknown>;
  assert.equal("clientIdDefault" in unsetOAuth, false);
  assert.equal("clientSecretDefault" in unsetOAuth, false);
  assert.equal(unsetOAuth.clientIdEnv, "GITLAB_DUO_OAUTH_CLIENT_ID");
  assert.equal(unsetOAuth.clientSecretEnv, "GITLAB_DUO_OAUTH_CLIENT_SECRET");
  assert.equal(unsetOAuth.tokenUrl, "https://gitlab.com/oauth/token");

  const originalOAuth = {
    clientIdEnv: "GITLAB_DUO_OAUTH_CLIENT_ID",
    clientIdDefault: "env-gitlab-id",
    clientSecretEnv: "GITLAB_DUO_OAUTH_CLIENT_SECRET",
    clientSecretDefault: "env-gitlab-secret",
    tokenUrl: "https://gitlab.com/oauth/token",
  };
  const setResult = sanitizeRegistryEntry(
    "gitlab-duo",
    { id: "gitlab-duo", oauth: originalOAuth },
    {
      GITLAB_OAUTH_CLIENT_ID: "env-gitlab-id",
      GITLAB_OAUTH_CLIENT_SECRET: "env-gitlab-secret",
    }
  );
  const setOAuth = setResult.oauth as Record<string, unknown>;
  assert.equal("clientIdDefault" in setOAuth, false);
  assert.equal("clientSecretDefault" in setOAuth, false);
  assert.equal(setOAuth.clientIdEnv, "GITLAB_DUO_OAUTH_CLIENT_ID");
  assert.equal(setOAuth.clientSecretEnv, "GITLAB_DUO_OAUTH_CLIENT_SECRET");
  // Must not mutate the source registry object.
  assert.equal(originalOAuth.clientIdDefault, "env-gitlab-id");
  assert.equal(originalOAuth.clientSecretDefault, "env-gitlab-secret");
});

test("omits env-resolved grok-cli/xai-oauth clientIdDefault only when resolved from env", () => {
  const literalId = "b1a00492-073a-47ea-816f-4c329264a828";
  for (const providerId of ["grok-cli", "xai-oauth"]) {
    const unset = sanitizeRegistryEntry(
      providerId,
      {
        id: providerId,
        oauth: {
          clientIdEnv: "GROK_OAUTH_CLIENT_ID",
          clientIdDefault: literalId,
        },
      },
      {}
    ).oauth as Record<string, unknown>;
    assert.equal(unset.clientIdDefault, literalId);
    assert.equal(unset.clientIdEnv, "GROK_OAUTH_CLIENT_ID");

    const rawEnv = sanitizeRegistryEntry(
      providerId,
      {
        id: providerId,
        oauth: {
          clientIdEnv: "GROK_OAUTH_CLIENT_ID",
          clientIdDefault: "custom-grok-id",
        },
      },
      { GROK_OAUTH_CLIENT_ID: "custom-grok-id" }
    ).oauth as Record<string, unknown>;
    assert.equal("clientIdDefault" in rawEnv, false);
    assert.equal(rawEnv.clientIdEnv, "GROK_OAUTH_CLIENT_ID");

    const maskedEnv = sanitizeRegistryEntry(
      providerId,
      {
        id: providerId,
        oauth: {
          clientIdEnv: "GROK_OAUTH_CLIENT_ID",
          clientIdDefault: "decoded-grok-id",
        },
      },
      { GROK_OAUTH_CLIENT_ID: encodePublicCred("decoded-grok-id") }
    ).oauth as Record<string, unknown>;
    assert.equal("clientIdDefault" in maskedEnv, false);
    assert.equal(maskedEnv.clientIdEnv, "GROK_OAUTH_CLIENT_ID");
  }
});

test("retains literal defaults for providers not resolved from env", () => {
  const codex = sanitizeRegistryEntry(
    "codex",
    {
      id: "codex",
      oauth: {
        clientIdEnv: "CODEX_OAUTH_CLIENT_ID",
        clientIdDefault: "app_EMoamEEZ73f0CkXaXp7hrann",
        clientSecretEnv: "CODEX_OAUTH_CLIENT_SECRET",
        clientSecretDefault: "",
      },
    },
    {
      CODEX_OAUTH_CLIENT_ID: "different-env-id",
      CODEX_OAUTH_CLIENT_SECRET: "different-env-secret",
    }
  ).oauth as Record<string, unknown>;
  assert.equal(codex.clientIdDefault, "app_EMoamEEZ73f0CkXaXp7hrann");
  assert.equal(codex.clientSecretDefault, "");
  assert.equal(codex.clientIdEnv, "CODEX_OAUTH_CLIENT_ID");
  assert.equal(codex.clientSecretEnv, "CODEX_OAUTH_CLIENT_SECRET");

  const customEnvProvider = sanitizeRegistryEntry(
    "future-provider",
    {
      id: "future-provider",
      oauth: {
        clientIdEnv: "FUTURE_CLIENT_ID",
        clientIdDefault: "env-id-value",
        clientSecretEnv: "FUTURE_CLIENT_SECRET",
        clientSecretDefault: "literal-secret-default",
      },
    },
    { FUTURE_CLIENT_ID: "env-id-value" }
  ).oauth as Record<string, unknown>;
  assert.equal("clientIdDefault" in customEnvProvider, false);
  assert.equal(customEnvProvider.clientIdEnv, "FUTURE_CLIENT_ID");
  assert.equal(customEnvProvider.clientSecretDefault, "literal-secret-default");
});

test("committed provider-registry.json omits gitlab-duo env-resolved defaults", () => {
  const registryPath = join(process.cwd(), "internal", "config", "embed", "provider-registry.json");
  const parsed = JSON.parse(readFileSync(registryPath, "utf8")) as Record<
    string,
    { oauth?: Record<string, unknown> }
  >;
  const gitlabDuoOAuth = parsed["gitlab-duo"]?.oauth;
  assert.ok(gitlabDuoOAuth, "gitlab-duo.oauth must exist");
  assert.equal("clientIdDefault" in gitlabDuoOAuth, false);
  assert.equal("clientSecretDefault" in gitlabDuoOAuth, false);
  assert.equal(gitlabDuoOAuth.clientIdEnv, "GITLAB_DUO_OAUTH_CLIENT_ID");
  assert.equal(gitlabDuoOAuth.clientSecretEnv, "GITLAB_DUO_OAUTH_CLIENT_SECRET");
  assert.equal(parsed.codex?.oauth?.clientIdDefault, "app_EMoamEEZ73f0CkXaXp7hrann");
  assert.equal(parsed.codex?.oauth?.clientSecretDefault, "");
});
