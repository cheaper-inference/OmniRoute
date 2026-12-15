import { strict as assert } from "node:assert";
import { test, type TestContext } from "node:test";
import { mkdtemp, writeFile, open, rm, mkdir, readFile, symlink, realpath } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { mediaExamples, mp3Fixture, mp4Fixture } from "../../helpers/claude-media-fixtures";

async function home(t: TestContext) {
  const dir = await realpath(await mkdtemp(join(tmpdir(), "media test-")));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test("only the command parses quoted Windows and terminal paths, preserving question whitespace", async () => {
  const { parseOmniMediaArgs } = await import("../../../bin/cli/claude-media/args.mjs");
  assert.deepEqual(
    parseOmniMediaArgs("\"G:\\Media\\a -- b.mp4\" 'D:\\音 楽.mp3' -- Which?\n  -- when?"),
    {
      paths: ["G:\\Media\\a -- b.mp4", "D:\\音 楽.mp3"],
      question: "Which?\n  -- when?",
    }
  );
  assert.deepEqual(parseOmniMediaArgs("drag\\ and\\ drop.mp3 -- line one\nline two"), {
    paths: ["drag and drop.mp3"],
    question: "line one\nline two",
  });
  for (const input of [
    '"foo -- bar.mp3"',
    "-- question",
    "a.mp3 -- ",
    "a.mp3 b.mp4 c.mp3 -- ?",
    "a.mp3 -- !`date`",
    "a.mp3 -- [[omni-media:v1]]",
    "a.mp3 -- <command-args>",
  ]) {
    assert.throws(() => parseOmniMediaArgs(input));
  }
});

test("duration checks inspect MPEG frames after metadata and video tracks without modifying sources", async (t) => {
  const { inspectMedia } = await import("../../../bin/cli/claude-media/inspect.mjs");
  const file = join(await home(t), "fixture");
  async function inspect(bytes: Buffer, mime: string) {
    await writeFile(file, bytes);
    const handle = await open(file, "r");
    try {
      return await inspectMedia(handle, bytes.length, mime);
    } finally {
      await handle.close();
      assert.deepEqual(await readFile(file), bytes);
    }
  }
  assert.equal(await inspect(mp3Fixture(), "audio/mpeg"), 3456 / 44100);
  for (const tracks of [0, 1, 2]) assert.equal(await inspect(mp4Fixture(tracks), "video/mp4"), 1);
  await assert.rejects(inspect(mp3Fixture().subarray(0, -1), "audio/mpeg"));
  await assert.rejects(inspect(mp4Fixture().subarray(0, -1), "video/mp4"));
  await assert.rejects(inspect(mp3Fixture(), "video/mp4"));
  const invalid = mp4Fixture();
  invalid.write("soun", invalid.indexOf("vide"));
  await assert.rejects(inspect(invalid, "video/mp4"));
});

test("the selected profile retains its hooks, models and defaults across reinstallation, sync and removal", async (t) => {
  const { manageMediaProfile } = await import("../../../bin/cli/claude-media/profile.ts");
  const { syncClaudeProfilesFromModels } =
    await import("../../../bin/cli/commands/setup-claude.mjs");
  const root = await home(t);
  const opts = { claudeHome: root, baseUrl: "http://localhost:20128", providers: [] };
  const [model] = (await syncClaudeProfilesFromModels(["cx/gpt-6.2-astra"], opts)).profiles;
  const original = JSON.parse(await readFile(model.filePath, "utf8"));
  original.hooks = { UserPromptExpansion: [{ matcher: "other", hooks: [] }] };
  original.env.CLAUDE_CODE_GATEWAY_HINT_HEADERS = "0";
  original.custom = "日本";
  await writeFile(model.filePath, JSON.stringify(original), "utf8");
  const options = { ...opts, profile: model.name, verify: async () => true };
  const setup = (action: "enable" | "status" | "remove") =>
    manageMediaProfile({ ...options, action });
  assert.equal(await setup("status"), "disabled");
  await assert.rejects(
    manageMediaProfile({ ...options, action: "enable", verify: async () => false })
  );
  assert.deepEqual(JSON.parse(await readFile(model.filePath, "utf8")), original);
  assert.equal(await setup("enable"), "enabled");
  assert.equal(await setup("enable"), "enabled");
  await syncClaudeProfilesFromModels(["cx/gpt-6.2-astra"], opts);
  const configured = JSON.parse(await readFile(model.filePath, "utf8"));
  assert.equal(configured.hooks.UserPromptExpansion.length, 2);
  assert.equal(configured.hooks.UserPromptExpansion[1].hooks[0].onFailure, "block");
  assert.equal(configured.env.CLAUDE_CODE_GATEWAY_HINT_HEADERS, "1");
  assert.equal(await setup("status"), "enabled");
  assert.equal(await setup("remove"), "disabled");
  assert.equal(await setup("remove"), "disabled");
  assert.deepEqual(JSON.parse(await readFile(model.filePath, "utf8")), original);
  await assert.rejects(manageMediaProfile({ ...options, profile: "../bad", action: "enable" }));
  const custom = join(root, "profiles", model.name, "skills", "omni-media");
  await mkdir(custom, { recursive: true });
  await writeFile(join(custom, "SKILL.md"), "User content");
  await assert.rejects(setup("enable"));
  assert.equal(await readFile(join(custom, "SKILL.md"), "utf8"), "User content");
});

const model = "cx/gpt-6.2-astra";
const token = "test-only";
const url = "http://127.0.0.1:20128";
const limits = {
  maxFiles: 2,
  maxBytes: 2 ** 20,
  maxTotalBytes: 2 ** 21,
  maxEncodedBytes: 2 ** 21,
  maxDurationSeconds: 10,
  mimeTypes: ["audio/mpeg", "video/mp4"],
};
const operations = {
  inlineAudio: "verified",
  audioFile: "unverified",
  videoUpload: "verified",
  hostedVideo: "verified",
  mixed: "verified",
};
async function fixture(t: TestContext) {
  const cwd = await home(t);
  const audio = mp3Fixture(),
    video = mp4Fixture(2);
  await writeFile(join(cwd, "音 源.mp3"), audio);
  await writeFile(join(cwd, "movie.mp4"), video);
  const command_args = '"音 源.mp3" movie.mp4 -- When?\nand why?';
  const event = {
    cwd,
    command_args,
    session_id: randomUUID(),
    prompt_id: randomUUID(),
    hook_event_name: "UserPromptExpansion",
    expansion_type: "slash_command",
    command_name: "omni-media",
    command_source: "userSettings",
    prompt: "/omni-media " + command_args,
  };
  const selectionId = randomUUID();
  const requests: string[] = [];
  const uploads: Buffer[] = [];
  const messages: Record<string, unknown>[] = [];
  const config = {
    limits: { ...limits },
    operations: { ...operations },
    selectionId,
    decision: { version: 1, token: "x".repeat(43), validUntil: Date.now() + 30000 },
    expiresAt: Date.now() + 60000,
  };
  async function gateway(input: URL | string, init: RequestInit) {
    assert.equal(String(input), url + "/v1/native-media");
    const headers = new Headers(init.headers);
    assert.equal(headers.get("authorization"), "Bearer " + token);
    assert.equal(init.redirect, "error");
    if (init.method === "PUT") {
      requests.push("upload");
      assert.equal(headers.get("x-omni-selection-id"), selectionId);
      assert.equal(headers.get("x-omni-file-index"), String(uploads.length));
      uploads.push(Buffer.from(await new Response(init.body).arrayBuffer()));
    } else {
      const body = JSON.parse(String(init.body));
      messages.push(body);
      requests.push(body.action);
    }
    return Response.json(config);
  }
  return { cwd, event, selectionId, config, requests, uploads, messages, audio, video, gateway };
}

for (const [name, prompt] of Object.entries(mediaExamples)) {
  test("a leading " + name + " in prose stays ordinary and never stages files", async (t) => {
    const { recognizeMediaTurn } = await import("../../../bin/cli/claude-media/envelope.ts");
    const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
    const f = await fixture(t);
    await assert.rejects(
      stageTurn({ ...f.event, prompt }, { url, token, model, request: f.gateway }),
      { reason: "native_media_client_incompatible" }
    );
    assert.deepEqual(f.requests, []);
    const user = { role: "user", content: prompt };
    assert.equal(recognizeMediaTurn([user]), null);
    assert.equal(
      recognizeMediaTurn([
        user,
        { role: "assistant", content: "It is a literal." },
        { role: "user", content: "Continue." },
      ]),
      null
    );
  });
}

test("one authenticated selection carries the original ordered files, without exposing paths or tokens", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  const f = await fixture(t);
  const output = await stageTurn(f.event, { url, token, model, request: f.gateway });
  assert.deepEqual(f.requests, ["check", "prepare", "upload", "upload", "commit"]);
  assert.deepEqual(f.uploads, [f.audio, f.video]);
  assert.deepEqual(f.messages[1], {
    action: "prepare",
    decision: f.config.decision,
    sessionId: f.event.session_id,
    promptId: f.event.prompt_id,
    model,
    question: "When?\nand why?",
    files: [f.audio, f.video].map((bytes, i) => ({
      mime: i ? "video/mp4" : "audio/mpeg",
      size: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    })),
  });
  assert.equal(
    output.hookSpecificOutput.additionalContext,
    "[[omni-media:v1 count=2 selection=" + f.selectionId + "]]"
  );
  assert.doesNotMatch(JSON.stringify([f.messages, output]), /音 源|movie\.mp4|test-only/);
});

test("a failed or changed selection cannot commit and a refused combination never uploads", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  for (const failure of [
    "mixed",
    "over",
    "duration",
    "encoded",
    "changed",
    "second",
    "cancel",
    "rejected",
    "stale",
  ]) {
    const f = await fixture(t);
    const abort = new AbortController();
    if (failure === "mixed") f.config.operations.mixed = "unverified";
    if (failure === "over") f.config.limits.maxBytes = f.video.length - 1;
    if (failure === "duration") f.config.limits.maxDurationSeconds = 0.5;
    if (failure === "encoded")
      f.config.limits.maxEncodedBytes = Math.ceil(f.audio.length / 3) * 4 - 1;
    if (failure === "stale") f.config.expiresAt = Date.now() - 1;
    async function request(input: URL | string, init: RequestInit) {
      const response = await f.gateway(input, init);
      if (failure === "rejected")
        return Response.json(
          { error: { reason: "native_media_unsupported", message: "movie.mp4 test-only" } },
          { status: 403 }
        );
      if (f.requests.at(-1) === "prepare" && failure === "changed")
        await writeFile(join(f.cwd, "movie.mp4"), Buffer.alloc(f.video.length));
      if (failure === "second" && f.uploads.length === 2 && init.method === "PUT")
        throw Error("movie.mp4 test-only");
      if (failure === "cancel" && init.method === "PUT") abort.abort();
      return response;
    }
    await assert.rejects(
      stageTurn(f.event, { url, token, model, request, signal: abort.signal }),
      (error) => {
        assert.doesNotMatch(String(error), /movie\.mp4|test-only/);
        return true;
      }
    );
    if (["changed", "second", "cancel"].includes(failure))
      assert.equal(f.requests.at(-1), "release");
    else assert.equal(f.uploads.length, 0);
    assert.equal(f.requests.includes("commit"), false);
  }
});

test("arbitrary prompts, remote paths, symlinks, missing IDs and untrusted gateways cannot select files", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  const f = await fixture(t);
  const opts = { url, token, model, request: f.gateway };
  const invalid = [
    "https://invalid.invalid/a.mp3",
    "\\\\host\\a.mp3",
    "\\\\.\\aux.mp3",
    "NUL.mp3",
    "file:///a.mp3",
    "//server/file.mp3",
  ];
  if (process.platform !== "win32") {
    await symlink(join(f.cwd, "movie.mp4"), join(f.cwd, "link.mp4"));
    invalid.push("link.mp4");
  }
  for (const file of invalid) {
    const command_args = file + " -- why?";
    await assert.rejects(
      stageTurn({ ...f.event, command_args, prompt: "/omni-media " + command_args }, opts)
    );
  }
  for (const wrong of [
    { prompt_id: "" },
    { session_id: "" },
    { command_name: "other" },
    { command_source: "projectSettings" },
    { hook_event_name: "UserPromptSubmit" },
    { prompt: "Describe movie.mp4" },
  ]) {
    await assert.rejects(stageTurn({ ...f.event, ...wrong }, opts));
  }
  for (const wrong of [
    { url: "http://example.invalid" },
    { url: "https://key@example.invalid" },
    { token: "omniroute-no-auth" },
  ]) {
    await assert.rejects(stageTurn(f.event, { ...opts, ...wrong }));
  }
  assert.deepEqual(f.requests, []);
});

test("an HTTP peer can acknowledge the last byte before undici requests another chunk", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  const f = await fixture(t);
  async function request(input: string, init: RequestInit) {
    if (init.method !== "PUT") return f.gateway(input, init);
    assert.ok(init.body instanceof ReadableStream);
    const reader = init.body.getReader();
    const { value } = await reader.read();
    assert.equal(value.length, Number(new Headers(init.headers).get("content-length")));
    await reader.cancel();
    return Response.json({ selectionId: f.selectionId });
  }
  await stageTurn(f.event, { url, token, model, request });
  assert.equal(f.requests.at(-1), "commit");
});

test("an available or unverified operation never opens a user file", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  const { default: fs } = await import("node:fs/promises");
  const { syncBuiltinESMExports } = await import("node:module");
  const opened = t.mock.method(fs, "open");
  syncBuiltinESMExports();
  t.after(() => {
    opened.mock.restore();
    syncBuiltinESMExports();
  });
  for (const result of ["available", "unsupported", "unverified"]) {
    const f = await fixture(t);
    f.config.operations.hostedVideo = result;
    await assert.rejects(stageTurn(f.event, { url, token, model, request: f.gateway }), {
      reason: result === "unsupported" ? "native_media_unsupported" : "native_media_unverified",
    });
    assert.deepEqual(f.requests, ["check"]);
    assert.equal(opened.mock.callCount(), 0);
    assert.equal(f.uploads.length, 0);
  }
});

test("an explicit profile pin reaches every POST and PUT and no unrelated custom headers leak", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  const f = await fixture(t);
  const opts = {
    url,
    token,
    model,
    customHeaders: "example: private\r\nX-OmniRoute-Connection: B",
    request: async (input: string, init: RequestInit) => {
      const sent = new Headers(init.headers);
      assert.equal(sent.get("x-omniroute-connection"), "B");
      assert.equal(sent.has("example"), false);
      return f.gateway(input, init);
    },
  };
  await stageTurn(f.event, opts);
  assert.deepEqual(f.requests, ["check", "prepare", "upload", "upload", "commit"]);
});

test("the inline ceiling includes the data URL prefix and is skipped only for a verified file route", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  for (const result of ["exact", "one-over", "file"]) {
    const f = await fixture(t);
    f.config.operations.inlineAudio = "verified";
    f.config.operations.audioFile = result === "file" ? "verified" : "available";
    f.config.limits.maxEncodedBytes =
      Buffer.byteLength("data:audio/mpeg;base64," + f.audio.toString("base64")) -
      (result === "exact" ? 0 : 1);
    const attempt = stageTurn(f.event, { url, token, model, request: f.gateway });
    if (result !== "one-over") {
      await attempt;
      assert.deepEqual(f.uploads, [f.audio, f.video]);
    } else {
      await assert.rejects(attempt, { reason: "native_media_too_large" });
      assert.deepEqual(f.requests, ["check"]);
    }
  }
});

test("catalog refresh serializes the actual write with setup and respects a late lock", async (t) => {
  const { syncClaudeProfilesFromModels } =
    await import("../../../bin/cli/commands/setup-claude.mjs");
  const { writeFileSync } = await import("node:fs");
  const opts = { claudeHome: await home(t), baseUrl: "http://localhost:20128", providers: [] };
  const [entry] = (await syncClaudeProfilesFromModels([model], opts)).profiles;
  const before = await readFile(entry.filePath, "utf8");
  const lock = join(opts.claudeHome, "profiles", entry.name, ".omni-media.lock");
  const incoming = {
    id: model,
    get max_input_tokens() {
      writeFileSync(lock, "other process", { encoding: "utf8", flag: "wx" });
      return 50000;
    },
  };
  const refreshed = await syncClaudeProfilesFromModels([incoming], {
    ...opts,
    baseUrl: "https://other.example.invalid",
  });
  assert.equal(refreshed.skipped, 1);
  assert.equal(refreshed.written, 0);
  assert.equal(await readFile(entry.filePath, "utf8"), before);
  assert.equal(await readFile(lock, "utf8"), "other process");
});

test("a shared auto-sync caller cannot start a media probe or enable a profile", async (t) => {
  const { syncClaudeProfilesFromModels } =
    await import("../../../bin/cli/commands/setup-claude.mjs");
  const { manageMediaProfile } = await import("../../../bin/cli/claude-media/profile.ts");
  const opts = { claudeHome: await home(t), baseUrl: url, providers: [] };
  const [entry] = (await syncClaudeProfilesFromModels([model], opts)).profiles;
  const before = await readFile(entry.filePath, "utf8");
  await assert.rejects(
    manageMediaProfile({ ...opts, profile: entry.name, action: "enable" }),
    /native_media_client_incompatible/
  );
  assert.equal(await readFile(entry.filePath, "utf8"), before);
});

test("missing, expired or ambiguous preflight evidence cannot open the originals", async (t) => {
  const { stageTurn } = await import("../../../bin/cli/claude-media/stage.ts");
  const { default: fs } = await import("node:fs/promises");
  const { syncBuiltinESMExports } = await import("node:module");
  const opened = t.mock.method(fs, "open");
  syncBuiltinESMExports();
  t.after(() => {
    opened.mock.restore();
    syncBuiltinESMExports();
  });
  for (const failure of ["missing", "expired", "ambiguous", "mixed", "cancelled"]) {
    const f = await fixture(t);
    const cancelled = new AbortController();
    const request = async (input: string, init: RequestInit) => {
      const response = await f.gateway(input, init);
      if (failure === "cancelled") cancelled.abort();
      if (failure === "missing") return Response.json({ limits, operations });
      return response;
    };
    if (failure === "expired") f.config.decision.validUntil = Date.now() - 1;
    if (failure === "mixed") f.config.operations.mixed = "available";
    await assert.rejects(
      stageTurn(f.event, {
        url,
        token,
        model,
        request,
        signal: cancelled.signal,
        customHeaders:
          failure === "ambiguous" ? "x-omniroute-connection: B\nx-omniroute-connection: A" : "",
      })
    );
    assert.equal(opened.mock.callCount(), 0);
    assert.equal(f.uploads.length, 0);
    assert.ok(f.requests.length <= 1);
  }
});
