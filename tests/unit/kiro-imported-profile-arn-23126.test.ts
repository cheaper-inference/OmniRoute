/**
 * Regression test for #23126: a Kiro connection added through the manual token import
 * (POST /api/oauth/kiro/import) whose token took the social refresh path is stored as
 * `{ authMethod: "imported", provider: "Imported" }`. When the refresh response carried no
 * profileArn, inference sent none, and Kiro answers such GitHub/Google logins
 * 400 "profileArn is required for this request.". These connections now send the Kiro IDE's
 * fixed social profileArn, as device-flow GitHub/Google connections already do.
 *
 * DB handles are released in test.after (unreleased SQLite handles hang node:test).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kiro-23126-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/oauth/kiro/import/route.ts");
const { KiroService } = await import("../../src/lib/oauth/services/kiro.ts");
const { buildKiroPayload } = await import("../../open-sse/translator/request/openai-to-kiro.ts");
const { resolveKiroRegion } = await import("../../open-sse/executors/kiro.ts");
const { fixedKiroProfileArn, KIRO_BUILDER_ID_PROFILE_ARN, KIRO_SOCIAL_PROFILE_ARN } =
  await import("../../open-sse/services/kiroFixedProfile.ts");

const OWN_PROFILE_ARN = "arn:aws:codewhisperer:us-east-1:123456789012:profile/OWNPROFILE";

test.before(async () => {
  await settingsDb.updateSettings({ requireLogin: false });
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type ValidateImportToken = InstanceType<typeof KiroService>["validateImportToken"];

/** Run `fn` with KiroService.validateImportToken answering `result` (no network). */
async function withValidatedToken<T>(
  result: Awaited<ReturnType<ValidateImportToken>>,
  fn: () => Promise<T>
): Promise<T> {
  const original = KiroService.prototype.validateImportToken;
  KiroService.prototype.validateImportToken = (async () => result) as ValidateImportToken;
  try {
    return await fn();
  } finally {
    KiroService.prototype.validateImportToken = original;
  }
}

/** Import a token through the route and return the stored connection's providerSpecificData. */
async function importAndLoad(refreshToken: string): Promise<Record<string, unknown>> {
  const request = new Request("http://localhost:20128/api/oauth/kiro/import", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });
  const response = await route.POST(request);
  const body = await response.json();
  assert.equal(response.status, 200, JSON.stringify(body));
  const stored = await providersDb.getProviderConnectionById(body.connection.id);
  return (stored?.providerSpecificData ?? {}) as Record<string, unknown>;
}

function inferenceProfileArn(providerSpecificData: Record<string, unknown>) {
  const payload = buildKiroPayload(
    "claude-sonnet-4.5",
    { messages: [{ role: "user", content: "ping" }] },
    true,
    { providerSpecificData }
  ) as { profileArn?: string };
  return payload.profileArn;
}

test("a manually imported social login without a profileArn sends the social one (#23126)", async () => {
  // validateImportToken's social path: no cached Builder ID client, the social refresh worked
  // and its response held no profileArn.
  const psd = await withValidatedToken(
    {
      accessToken: "social-access-token",
      refreshToken: "aorAAAAAG-social-refresh",
      profileArn: undefined,
      expiresIn: 3600,
      authMethod: "imported",
      // validateImportToken registers an isolated OIDC client for social imports (#2328).
      clientId: "registered-client",
      clientSecret: "registered-secret",
    },
    () => importAndLoad("aorAAAAAG-social-refresh")
  );

  assert.equal(psd.authMethod, "imported");
  assert.equal(psd.provider, "Imported");
  assert.equal(psd.profileArn, null);
  assert.equal(psd.region, "us-east-1");
  assert.equal(inferenceProfileArn(psd), KIRO_SOCIAL_PROFILE_ARN);
});

test("a manually imported Builder ID login keeps the Builder ID profileArn", async () => {
  const psd = await withValidatedToken(
    {
      accessToken: "builder-access-token",
      refreshToken: "aorAAAAAG-builder-refresh",
      profileArn: undefined,
      expiresIn: 3600,
      authMethod: "builder-id",
      clientId: "cached-client",
      clientSecret: "cached-secret",
    },
    () => importAndLoad("aorAAAAAG-builder-refresh")
  );

  assert.equal(psd.authMethod, "builder-id");
  assert.equal(inferenceProfileArn(psd), KIRO_BUILDER_ID_PROFILE_ARN);
});

test("fixedKiroProfileArn reads the manual-import marker and leaves other logins alone", () => {
  const cases: Array<{ psd: Record<string, unknown>; expected: string | null }> = [
    { psd: { authMethod: "imported", provider: "Imported" }, expected: KIRO_SOCIAL_PROFILE_ARN },
    { psd: { authMethod: "imported", provider: "imported" }, expected: KIRO_SOCIAL_PROFILE_ARN },
    { psd: { authMethod: "imported", provider: "Github" }, expected: KIRO_SOCIAL_PROFILE_ARN },
    { psd: { authMethod: "imported", provider: "Google" }, expected: KIRO_SOCIAL_PROFILE_ARN },
    // The manual import stores region "us-east-1" by default; the social profile lives there.
    {
      psd: { authMethod: "imported", provider: "Imported", region: "us-east-1" },
      expected: KIRO_SOCIAL_PROFILE_ARN,
    },
    // A manual import pinned to another runtime region keeps its previous behavior, so the
    // catalog and the executor never pair the us-east-1 profile with an eu-central-1 host.
    {
      psd: { authMethod: "imported", provider: "Imported", region: "eu-central-1" },
      expected: null,
    },
    // The AWS SSO cache auto-import is not known to be a social login: unchanged.
    { psd: { authMethod: "imported", provider: "AWS SSO Cache" }, expected: null },
    { psd: { authMethod: "imported" }, expected: null },
    // "Imported" only marks a social login together with authMethod "imported".
    { psd: { authMethod: "idc", provider: "Imported" }, expected: null },
    {
      psd: { authMethod: "builder-id", provider: "Imported" },
      expected: KIRO_BUILDER_ID_PROFILE_ARN,
    },
  ];
  for (const { psd, expected } of cases) {
    assert.equal(fixedKiroProfileArn(psd), expected, JSON.stringify(psd));
  }
});

test("when a manual import gets the social profileArn, inference targets the profile's region", () => {
  for (const region of [undefined, "us-east-1", "eu-central-1", "eu-north-1"]) {
    const psd = { authMethod: "imported", provider: "Imported", profileArn: null, region };
    const arn = fixedKiroProfileArn(psd);
    if (!arn) continue;
    // The executor resolves its host from the stored data; it must match the fixed profile.
    assert.equal(resolveKiroRegion({ providerSpecificData: psd }), "us-east-1", String(region));
    assert.equal(arn.split(":")[3], "us-east-1");
  }
});

test("a stored profileArn still wins for a manually imported social login", () => {
  assert.equal(
    inferenceProfileArn({
      authMethod: "imported",
      provider: "Imported",
      profileArn: OWN_PROFILE_ARN,
    }),
    OWN_PROFILE_ARN
  );
});
