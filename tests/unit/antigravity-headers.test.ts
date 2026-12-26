import assert from "node:assert/strict";
import test from "node:test";

import {
  ANTIGRAVITY_IDE_APP_VERSION,
  antigravityCliUserAgent,
  antigravityIdeNodeUserAgent,
  antigravityIdeUserAgent,
  getAntigravityContentHeaders,
  getAntigravityIdeNodeHeaders,
  getAntigravityLoadCodeAssistMetadata,
  getAntigravityOAuthUserAgent,
  resolveAntigravityCliChangelist,
  resolveAntigravityHubChangelist,
} from "../../open-sse/services/antigravityHeaders.ts";
import {
  clearAntigravityVersionCaches,
  seedAntigravityCliVersionCache,
  seedAntigravityIdeVersionCache,
} from "../../open-sse/services/antigravityVersion.ts";

test.afterEach(() => {
  clearAntigravityVersionCaches();
});

test("official IDE, IDE Node, and CLI User-Agent grammars match the native clients", () => {
  // The IDE sends through its hub (the CLI's Go binary in `--hub` mode). Captured live from
  // Antigravity IDE 2.10.0 on macOS arm64, hub 2.41.0.
  assert.equal(
    antigravityIdeUserAgent("2.41.0"),
    "antigravity/hub/2.41.0 (aidev_client; os_type=darwin; arch=arm64; cl=1044351596)"
  );
  assert.equal(resolveAntigravityHubChangelist("2.41.0"), "1044351596");
  assert.equal(resolveAntigravityHubChangelist("2.1.1"), null);
  // A hub version with no recorded build drops `cl=` instead of borrowing another build's.
  assert.equal(
    antigravityIdeUserAgent("2.1.1"),
    "antigravity/hub/2.1.1 (aidev_client; os_type=darwin; arch=arm64)"
  );
  assert.equal(
    antigravityIdeNodeUserAgent("2.1.1"),
    "antigravity/2.1.1 darwin/arm64 google-api-nodejs-client/10.3.0"
  );
  // The CLI is a Go binary: it reports the real host in GOOS/GOARCH dialect plus the
  // build changelist, both captured live from `agy 1.4.4` on Windows x64.
  assert.equal(
    antigravityCliUserAgent("1.4.4", "consumer", "1003595037", {
      osType: "windows",
      arch: "amd64",
    }),
    "antigravity/cli/1.4.4 (aidev_client; os_type=windows; arch=amd64; cl=1003595037; auth_method=consumer)"
  );
});

test("CLI User-Agent omits cl= instead of borrowing another version's changelist", () => {
  // `cl` is a per-build Piper changelist. Replaying 1.4.4's value on 1.4.5 would advertise
  // a build that does not exist, so an unknown version drops the token entirely.
  assert.equal(
    antigravityCliUserAgent("1.4.5", "consumer", undefined, { osType: "windows", arch: "amd64" }),
    "antigravity/cli/1.4.5 (aidev_client; os_type=windows; arch=amd64; auth_method=consumer)"
  );
  // Known builds resolve their changelists from the table.
  assert.equal(resolveAntigravityCliChangelist("1.5.31"), "1044443475");
  assert.equal(resolveAntigravityCliChangelist("1.4.4"), "1003595037");
  assert.equal(resolveAntigravityCliChangelist("1.4.5"), null);
});

test("User-Agent OS/arch token stays pinned to darwin/arm64 on the IDE path only", () => {
  // The upstream Antigravity backend expects the native macOS build for the IDE profile,
  // so OmniRoute presents that fingerprint no matter which platform it actually runs on
  // (#8098 protocol fidelity).
  assert.match(antigravityIdeUserAgent("2.1.1"), /os_type=darwin; arch=arm64\)$/);
  assert.match(antigravityIdeNodeUserAgent("2.1.1"), / darwin\/arm64 /);
  // The CLI profile is host-derived instead (Go binary), so pin the inputs here to keep
  // the assertion deterministic.
  assert.equal(
    antigravityCliUserAgent("1.4.4", "oauth", "1003595037", { osType: "windows", arch: "amd64" }),
    "antigravity/cli/1.4.4 (aidev_client; os_type=windows; arch=amd64; cl=1003595037; auth_method=oauth)"
  );
});

test("IDE and CLI content headers use independent cached versions", () => {
  seedAntigravityIdeVersionCache("2.2.0");
  seedAntigravityCliVersionCache("1.2.0");

  const ideHeaders = new Headers(getAntigravityContentHeaders("ide", "ide-token"));
  const cliHeaders = new Headers(getAntigravityContentHeaders("cli", "cli-token"));

  assert.match(ideHeaders.get("User-Agent") ?? "", /^antigravity\/hub\/2\.2\.0 /);
  assert.match(cliHeaders.get("User-Agent") ?? "", /^antigravity\/cli\/1\.2\.0 /);
  assert.equal(ideHeaders.get("Accept-Encoding"), "gzip");
  assert.equal(cliHeaders.get("Accept-Encoding"), "gzip");
  assert.equal(ideHeaders.get("Authorization"), "Bearer ide-token");
  assert.equal(cliHeaders.get("Authorization"), "Bearer cli-token");

  for (const headers of [ideHeaders, cliHeaders]) {
    for (const absent of [
      "x-client-name",
      "x-client-version",
      "x-machine-id",
      "x-vscode-sessionid",
      "X-Goog-Api-Client",
      "Client-Metadata",
    ]) {
      assert.equal(headers.get(absent), null, `${absent} must be absent from content headers`);
    }
  }
});

test("IDE Node OAuth and onboarding headers stay pinned to the IDE app version, not the hub version", () => {
  seedAntigravityIdeVersionCache("2.41.0");
  const headers = new Headers(getAntigravityIdeNodeHeaders("token"));

  assert.equal(
    headers.get("User-Agent"),
    `antigravity/${ANTIGRAVITY_IDE_APP_VERSION} darwin/arm64 google-api-nodejs-client/10.3.0`
  );
  assert.equal(headers.get("X-Goog-Api-Client"), "gl-node/22.21.1");
  assert.equal(headers.get("Authorization"), "Bearer token");
  assert.equal(headers.get("Client-Metadata"), null);
});

test("the OAuth User-Agent of the IDE profile reports the IDE application, not the hub", () => {
  seedAntigravityIdeVersionCache("2.41.0");
  seedAntigravityCliVersionCache("1.5.31");

  assert.equal(
    getAntigravityOAuthUserAgent("ide"),
    `antigravity/${ANTIGRAVITY_IDE_APP_VERSION} darwin/arm64 google-api-nodejs-client/10.3.0`
  );
  assert.match(getAntigravityOAuthUserAgent("cli"), /^antigravity\/cli\/1\.5\.31 /);
});

test("loadCodeAssist body metadata sends numeric protobuf-JSON enums, not a bare ideType string", () => {
  // Google's backend 403s loadCodeAssist/onboardUser when the IDE profile sends ideType
  // as the string "ANTIGRAVITY" with platform/pluginType omitted — verified via a live
  // side-by-side against 9router (same account, same host) using the full enum shape
  // below, which succeeded. See antigravityHeaders.ts for the full incident note.
  // The CLI profile is the exception: its native Go binary sends the bare string form.
  const metadata = getAntigravityLoadCodeAssistMetadata("ide");
  assert.deepEqual(metadata, { ideType: 9, platform: metadata.platform, pluginType: 2 });
  assert.equal(typeof metadata.platform, "number");
});

function withEnv(name: string, value: string, run: () => void): void {
  const previous = process.env[name];
  process.env[name] = value;
  try {
    run();
  } finally {
    if (previous === undefined) delete process.env[name];
    else process.env[name] = previous;
  }
}

test("ANTIGRAVITY_CLI_CL changes the CLI changelist only, and ANTIGRAVITY_HUB_CL the hub one", () => {
  withEnv("ANTIGRAVITY_CLI_CL", "1111111111", () => {
    assert.equal(resolveAntigravityCliChangelist("1.5.31"), "1111111111");
    assert.equal(resolveAntigravityCliChangelist("9.9.9"), "1111111111");
    // The hub User-Agent keeps the changelist of its own build.
    assert.equal(resolveAntigravityHubChangelist("2.41.0"), "1044351596");
    assert.equal(
      antigravityIdeUserAgent("2.41.0"),
      "antigravity/hub/2.41.0 (aidev_client; os_type=darwin; arch=arm64; cl=1044351596)"
    );
  });
  withEnv("ANTIGRAVITY_HUB_CL", "2222222222", () => {
    assert.equal(resolveAntigravityHubChangelist("2.99.0"), "2222222222");
    assert.equal(resolveAntigravityCliChangelist("1.5.31"), "1044443475");
  });
});

test("a changelist override that is not digits is ignored with one warning", (t) => {
  const warnings: unknown[][] = [];
  t.mock.method(console, "warn", (...args: unknown[]) => {
    warnings.push(args);
  });
  for (const malformed of ["12a45", "1044351596; auth_method=gcp", "cl=1044351596", "1.5"]) {
    withEnv("ANTIGRAVITY_HUB_CL", malformed, () => {
      assert.equal(resolveAntigravityHubChangelist("2.41.0"), "1044351596", malformed);
      assert.equal(resolveAntigravityHubChangelist("2.99.0"), null, malformed);
    });
  }
  assert.equal(warnings.length, 1);
  assert.equal(JSON.stringify(warnings[0]).includes("auth_method"), false);
});

test("profile contracts keep the public defaults, aliases and UI choices", async () => {
  const ui = await import("../../src/shared/constants/antigravityClientProfile.ts");
  const engine = await import("../../open-sse/services/antigravityClientProfile.ts");
  assert.equal(engine.ANTIGRAVITY_CLIENT_PROFILE_VALUES, ui.ANTIGRAVITY_CLIENT_PROFILE_VALUES);
  assert.deepEqual(engine.ANTIGRAVITY_CLIENT_PROFILE_VALUES, ["ide", "cli"]);
  assert.equal(engine.DEFAULT_ANTIGRAVITY_CLIENT_PROFILE, "ide");
  assert.equal(ui.DEFAULT_ANTIGRAVITY_CLIENT_PROFILE, "ide");
  assert.equal(
    engine.normalizeAntigravityClientProfile,
    ui.normalizeAntigravityClientProfileSetting
  );
  assert.equal(ui.normalizeAntigravityClientProfile, ui.normalizeAntigravityClientProfileSetting);
  assert.deepEqual(ui.ANTIGRAVITY_CLIENT_PROFILE_OPTIONS, [
    { value: "ide", labelKey: "antigravityClientProfileIde" },
    { value: "cli", labelKey: "antigravityClientProfileCli" },
  ]);
  assert.equal(engine.getAntigravityClientProfile(), "ide");
  for (const clientProfile of [" Cli ", "SDK", " harness "]) {
    assert.equal(
      engine.getAntigravityClientProfile({ providerSpecificData: { clientProfile } }),
      "cli"
    );
  }
});
