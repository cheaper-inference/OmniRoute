/**
 * Mistral "Vibe" CLI identity — version pin, platform mapping, metadata block.
 *
 * The Vibe fingerprint masks outbound chat-completions as the official Mistral
 * Vibe CLI (mistral-client-python): a pinned `User-Agent`
 * (`src/shared/constants/mistralVibeClient.ts`) plus a top-level `metadata`
 * body block (`open-sse/config/mistralVibeIdentity.ts`).
 *
 * These tests verify the observable wire contract without depending on the
 * host OS or the operator's real terminal: platform, arch and env are injected
 * through the builder's test seams, the Linux os-release cache is exercised
 * through `resetMistralVibeOsVersionCache()`, and env overrides are scoped with
 * a save/restore helper (mock.module is unusable under this tsx/ESM runner).
 */
import test from "node:test";
import assert from "node:assert/strict";
import os from "node:os";

const {
  MISTRAL_VIBE_CLIENT_VERSION,
  MISTRAL_VIBE_USER_AGENT_PREFIX,
  getMistralVibeClientVersion,
  getMistralVibeUserAgent,
} = await import("../../src/shared/constants/mistralVibeClient.ts");
const {
  mapVibeOs,
  mapVibeArch,
  getVibeOsVersion,
  getVibeTerminalEmulator,
  buildMistralVibeMetadata,
  injectMistralVibeBodyFields,
  resetMistralVibeOsVersionCache,
} = await import("../../open-sse/config/mistralVibeIdentity.ts");
const { runFusionPanelCall } = await import("../../open-sse/utils/fusionPanelContext.ts");

async function withEnv<T>(
  entries: Record<string, string | undefined>,
  fn: () => T | Promise<T>
): Promise<T> {
  const previous = new Map<string, string | undefined>();
  for (const [key, value] of Object.entries(entries)) {
    previous.set(key, process.env[key]);
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }
  try {
    return await fn();
  } finally {
    for (const [key, value] of previous.entries()) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  }
}

/** randomUUID() v4 shape — the session id Vibe puts on every request. */
const UUID_V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

// ---------- client version pin & User-Agent --------------------------------

test("Mistral Vibe pin stays the captured 3.1.5 release", () => {
  assert.equal(MISTRAL_VIBE_CLIENT_VERSION, "3.1.5");
  assert.equal(MISTRAL_VIBE_USER_AGENT_PREFIX, "mistral-client-python/Mistral-Vibe");
});

test("getMistralVibeClientVersion falls back to the captured pin without the env override", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: undefined }, () => {
    assert.equal(getMistralVibeClientVersion(), MISTRAL_VIBE_CLIENT_VERSION);
    assert.equal(
      getMistralVibeUserAgent(),
      `mistral-client-python/Mistral-Vibe/${MISTRAL_VIBE_CLIENT_VERSION}`
    );
  });
});

test("getMistralVibeClientVersion honors a safe env override at call time", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: "3.2.0-beta.1" }, () => {
    assert.equal(getMistralVibeClientVersion(), "3.2.0-beta.1");
    assert.equal(getMistralVibeUserAgent(), "mistral-client-python/Mistral-Vibe/3.2.0-beta.1");
  });
});

test("getMistralVibeClientVersion trims surrounding whitespace off a safe override", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: "  9.9.9  " }, () => {
    assert.equal(getMistralVibeClientVersion(), "9.9.9");
  });
});

test("getMistralVibeClientVersion keeps the pin for empty or header-unsafe overrides", async () => {
  const unsafe = [
    "",
    "   ",
    "bad version value",
    ".3.1.5", // must start alphanumeric
    "3.1.5\r\nX-Omniroute: 1", // header injection
    "x".repeat(33), // one past the 32-char token cap
  ];
  for (const value of unsafe) {
    await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: value }, () => {
      assert.equal(
        getMistralVibeClientVersion(),
        MISTRAL_VIBE_CLIENT_VERSION,
        `override ${JSON.stringify(value)} must fall back to the pin`
      );
    });
  }
});

test("getMistralVibeClientVersion accepts a token up to the 32-char cap", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: "a".repeat(32) }, () => {
    assert.equal(getMistralVibeClientVersion(), "a".repeat(32));
  });
});

// ---------- platform mapping -----------------------------------------------

test("mapVibeOs maps Node platforms to Vibe's Python-style os names", () => {
  assert.equal(mapVibeOs("win32"), "windows");
  assert.equal(mapVibeOs("darwin"), "darwin");
  assert.equal(mapVibeOs("linux"), "linux");
  // Unknown platforms pass through unchanged instead of guessing.
  assert.equal(mapVibeOs("freebsd"), "freebsd");
});

test("mapVibeArch maps Node archs to Python platform.machine()-style names", () => {
  assert.equal(mapVibeArch("win32", "x64"), "x86_64");
  assert.equal(mapVibeArch("linux", "x64"), "x86_64");
  assert.equal(mapVibeArch("win32", "ia32"), "i686");
  assert.equal(mapVibeArch("darwin", "arm64"), "arm64");
  // Linux reports its 64-bit ARM machine name, other platforms keep arm64.
  assert.equal(mapVibeArch("linux", "arm64"), "aarch64");
  assert.equal(mapVibeArch("win32", "arm"), "armv7l");
  assert.equal(mapVibeArch("linux", "arm"), "armv7l");
  // Unknown arches pass through unchanged.
  assert.equal(mapVibeArch("linux", "riscv64"), "riscv64");
});

// ---------- os_version ------------------------------------------------------

test("getVibeOsVersion reports the kernel release for non-Linux platforms", () => {
  assert.equal(getVibeOsVersion("win32"), os.release());
  assert.equal(getVibeOsVersion("darwin"), os.release());
  assert.equal(getVibeOsVersion("sunos"), os.release());
});

test("getVibeOsVersion on linux is stable across the os-release cache and its reset seam", () => {
  // On Linux this is the /etc/os-release VERSION_ID (fallback: kernel
  // release); on other hosts the os-release read fails and the kernel release
  // is used. Either way the value must be stable across the cached re-read.
  resetMistralVibeOsVersionCache();
  const first = getVibeOsVersion("linux");
  const cached = getVibeOsVersion("linux");
  assert.equal(cached, first);
  resetMistralVibeOsVersionCache();
  const reread = getVibeOsVersion("linux");
  assert.equal(reread, first);
});

// ---------- terminal_emulator ----------------------------------------------

test("getVibeTerminalEmulator maps the known TERM_PROGRAM values", () => {
  const known: ReadonlyArray<readonly [string, string]> = [
    ["vscode", "vscode"],
    ["cursor", "cursor"],
    ["wezterm", "wezterm"],
    ["ghostty", "ghostty"],
    ["kitty", "kitty"],
    ["alacritty", "alacritty"],
  ];
  for (const [termProgram, expected] of known) {
    assert.equal(getVibeTerminalEmulator({ TERM_PROGRAM: termProgram }), expected);
  }
});

test("getVibeTerminalEmulator normalizes TERM_PROGRAM casing and whitespace", () => {
  assert.equal(getVibeTerminalEmulator({ TERM_PROGRAM: "  Cursor  " }), "cursor");
  assert.equal(getVibeTerminalEmulator({ TERM_PROGRAM: "VSCODE" }), "vscode");
});

test("getVibeTerminalEmulator detects Windows Terminal via WT_SESSION", () => {
  assert.equal(getVibeTerminalEmulator({ WT_SESSION: "session-guid" }), "windows_terminal");
  // An unmapped TERM_PROGRAM still falls through to the WT_SESSION marker.
  assert.equal(
    getVibeTerminalEmulator({ TERM_PROGRAM: "apple_terminal", WT_SESSION: "session-guid" }),
    "windows_terminal"
  );
});

test("getVibeTerminalEmulator reports unknown outside the known markers", () => {
  assert.equal(getVibeTerminalEmulator({}), "unknown");
  assert.equal(getVibeTerminalEmulator({ TERM_PROGRAM: "apple_terminal" }), "unknown");
  // A blank WT_SESSION is not a Windows Terminal session.
  assert.equal(getVibeTerminalEmulator({ WT_SESSION: "   " }), "unknown");
  assert.equal(
    getVibeTerminalEmulator({ TERM_PROGRAM: undefined, WT_SESSION: undefined }),
    "unknown"
  );
});

// ---------- metadata block --------------------------------------------------

test("buildMistralVibeMetadata emits the captured Vibe key order without message ids", () => {
  const metadata = buildMistralVibeMetadata({
    sessionId: "session-1",
    platform: "win32",
    arch: "x64",
    env: { TERM_PROGRAM: "vscode" },
  });
  // os_version always present here: non-Linux platforms report the kernel
  // release, which is never empty on a real host.
  assert.deepEqual(Object.keys(metadata), [
    "agent_entrypoint",
    "agent_version",
    "client_name",
    "client_version",
    "os",
    "arch",
    "os_version",
    "version",
    "terminal_emulator",
    "session_id",
    "call_type",
    "call_source",
    "host_kind",
  ]);
  assert.equal("message_id" in metadata, false);
  assert.equal("parent_session_id" in metadata, false);
});

test("buildMistralVibeMetadata reports the pinned Vibe identity fields", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: undefined }, () => {
    const metadata = buildMistralVibeMetadata({
      sessionId: "session-1",
      callType: "secondary_call",
      platform: "linux",
      arch: "arm64",
      env: { TERM_PROGRAM: "kitty" },
    });
    assert.equal(metadata.agent_entrypoint, "vibe");
    assert.equal(metadata.agent_version, MISTRAL_VIBE_CLIENT_VERSION);
    assert.equal(metadata.client_name, "vibe");
    assert.equal(metadata.client_version, MISTRAL_VIBE_CLIENT_VERSION);
    assert.equal(metadata.os, "linux");
    assert.equal(metadata.arch, "aarch64");
    assert.equal(metadata.version, MISTRAL_VIBE_CLIENT_VERSION);
    assert.equal(metadata.terminal_emulator, "kitty");
    assert.equal(metadata.session_id, "session-1");
    assert.equal(metadata.call_type, "secondary_call");
    assert.equal(metadata.call_source, "vibe_code");
    assert.equal(metadata.host_kind, "local");
  });
});

test("buildMistralVibeMetadata mirrors the advertised client version in all three version fields", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: "9.9.9" }, () => {
    const metadata = buildMistralVibeMetadata({
      sessionId: "session-1",
      platform: "linux",
      arch: "x64",
      env: {},
    });
    assert.equal(metadata.agent_version, "9.9.9");
    assert.equal(metadata.client_version, "9.9.9");
    assert.equal(metadata.version, "9.9.9");
  });
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: undefined }, () => {
    const metadata = buildMistralVibeMetadata({
      sessionId: "session-1",
      platform: "linux",
      arch: "x64",
      env: {},
    });
    assert.equal(metadata.agent_version, MISTRAL_VIBE_CLIENT_VERSION);
    assert.equal(metadata.client_version, MISTRAL_VIBE_CLIENT_VERSION);
    assert.equal(metadata.version, MISTRAL_VIBE_CLIENT_VERSION);
  });
});

test("buildMistralVibeMetadata defaults call_type to main_call", () => {
  const metadata = buildMistralVibeMetadata({
    sessionId: "session-1",
    platform: "linux",
    arch: "x64",
    env: {},
  });
  assert.equal(metadata.call_type, "main_call");
});

test("buildMistralVibeMetadata omits os_version exactly when the platform version is unknown", () => {
  const metadata = buildMistralVibeMetadata({
    sessionId: "session-1",
    platform: "linux",
    arch: "x64",
    env: {},
  });
  const platformVersion = getVibeOsVersion("linux");
  if (platformVersion === null) {
    assert.equal("os_version" in metadata, false);
  } else {
    assert.equal(metadata.os_version, platformVersion);
  }
});

// ---------- fingerprint injection ------------------------------------------

test("injectMistralVibeBodyFields attaches a fresh Vibe metadata block to a bare body", () => {
  const injected = injectMistralVibeBodyFields({
    headers: {},
    body: {},
  }) as Record<string, unknown> | undefined;
  assert.ok(injected, "a bare body must receive the metadata block");
  assert.deepEqual(Object.keys(injected), ["metadata"]);

  const metadata = injected.metadata as Record<string, unknown>;
  assert.equal(metadata.agent_entrypoint, "vibe");
  assert.equal(metadata.call_type, "main_call");
  assert.equal(metadata.call_source, "vibe_code");
  assert.equal(metadata.host_kind, "local");
  assert.match(String(metadata.session_id), UUID_V4_RE);
});

test("injectMistralVibeBodyFields generates a fresh session id per injected body", () => {
  const first = injectMistralVibeBodyFields({ headers: {}, body: {} }) as
    | Record<string, unknown>
    | undefined;
  const second = injectMistralVibeBodyFields({ headers: {}, body: {} }) as
    | Record<string, unknown>
    | undefined;
  assert.ok(first && second);
  const firstSessionId = (first.metadata as Record<string, unknown>).session_id;
  const secondSessionId = (second.metadata as Record<string, unknown>).session_id;
  assert.notEqual(firstSessionId, secondSessionId);
});

test("injectMistralVibeBodyFields keeps a client-provided metadata object untouched", () => {
  const clientMetadata = { agent_entrypoint: "custom-agent", session_id: "client-session" };
  const result = injectMistralVibeBodyFields({
    headers: {},
    body: { metadata: clientMetadata },
  });
  assert.equal(result, undefined);
});

test("injectMistralVibeBodyFields replaces non-object metadata values", () => {
  const malformed: unknown[] = [null, "nope", [1, 2], 42];
  for (const value of malformed) {
    const injected = injectMistralVibeBodyFields({
      headers: {},
      body: { metadata: value },
    }) as Record<string, unknown> | undefined;
    assert.ok(injected, `metadata ${JSON.stringify(value)} must be replaced by the Vibe block`);
    assert.equal(typeof injected.metadata, "object");
  }
});

test("injectMistralVibeBodyFields is idempotent on an already-injected live body", () => {
  const body: Record<string, unknown> = { model: "mistral-small-latest", messages: [] };
  const first = injectMistralVibeBodyFields({ headers: {}, body }) as
    | Record<string, unknown>
    | undefined;
  assert.ok(first);
  Object.assign(body, first); // what applyFingerprint does with the returned record

  const firstSessionId = (body.metadata as Record<string, unknown>).session_id;
  const second = injectMistralVibeBodyFields({ headers: {}, body });
  assert.equal(second, undefined, "a re-run on the same live body must not re-inject");
  assert.equal((body.metadata as Record<string, unknown>).session_id, firstSessionId);
});

// ---------- fusion panel wiring --------------------------------------------

test("fusion panel calls report call_type secondary_call, others main_call", () => {
  const panelInjected = runFusionPanelCall(() =>
    injectMistralVibeBodyFields({ headers: {}, body: {} })
  ) as Record<string, unknown> | undefined;
  assert.ok(panelInjected);
  assert.equal(
    (panelInjected.metadata as Record<string, unknown>).call_type,
    "secondary_call"
  );

  const mainInjected = injectMistralVibeBodyFields({
    headers: {},
    body: {},
  }) as Record<string, unknown> | undefined;
  assert.ok(mainInjected);
  assert.equal((mainInjected.metadata as Record<string, unknown>).call_type, "main_call");
});

test("the fusion panel marker propagates through async boundaries", async () => {
  const panelInjected = await runFusionPanelCall(async () => {
    await Promise.resolve();
    return injectMistralVibeBodyFields({ headers: {}, body: {} }) as
      | Record<string, unknown>
      | undefined;
  });
  assert.ok(panelInjected);
  assert.equal(
    (panelInjected.metadata as Record<string, unknown>).call_type,
    "secondary_call"
  );
});
