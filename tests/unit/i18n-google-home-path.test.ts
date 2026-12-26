import test from "node:test";
import assert from "node:assert/strict";

const google = await import("../../scripts/i18n/lib/google-translate.mjs");

// The Google engine used to mask `~` and `vibe/config.toml` apart and send the `/.` between them
// as prose, so the endpoint wrote words into the path: "~/ kaudu.vibe/config.toml" (et). This
// fake does the same to a slash left between two masked spans and echoes everything else.
const splitHomePrefix = async (_url: string, init: { body: string }) => ({
  ok: true,
  status: 200,
  json: async () =>
    new URLSearchParams(init.body)
      .getAll("q")
      .map((q) => q.replace(/<\/span>\/\.?(?=<span)/g, "</span>/ kaudu.")),
});

test("a path under the home directory comes back in one piece", async () => {
  const sources = [
    "Custom provider via ~/.vibe/config.toml",
    "Regenerate ~/.codex/*.config.toml after model discovery.",
    "Copies the token to ~/.zed.",
    "Profiles live in ~/.claude/profiles/<name>, one folder each",
    "Drop a folder into **~/.omniroute/plugins/** to add one",
  ];
  const out = await google.translateSegmentsWithGoogle(sources, "et", {
    fetchImpl: splitHomePrefix,
    backoffMs: 1,
  });
  assert.deepEqual(out, sources);
});

test("a string that is only a home path is not sent to the translator", async () => {
  const calls: string[] = [];
  const out = await google.translateSegmentsWithGoogle(["~/.vibe"], "et", {
    fetchImpl: async (url: string) => {
      calls.push(url);
      throw new Error("nothing to translate");
    },
    backoffMs: 1,
  });
  assert.deepEqual(out, ["~/.vibe"]);
  assert.deepEqual(calls, []);
});

test("each written form of a home path is masked as one token", () => {
  const forms: Array<[text: string, path: string]> = [
    ["Custom provider via ~/.vibe/config.toml", "~/.vibe/config.toml"],
    ["Set DATA_DIR=~/.omniroute before the start", "~/.omniroute"],
    [
      "Regenerate each ~/.claude/profiles/…/settings.json file",
      "~/.claude/profiles/…/settings.json",
    ],
    ["Edit ~/.claude/.../settings.json by hand", "~/.claude/.../settings.json"],
    ["Open ~/.claude/<name>/settings.json to check", "~/.claude/<name>/settings.json"],
    ["Copies the token to ~/.zed...", "~/.zed"],
  ];
  for (const [text, path] of forms) {
    const raws = google.maskInline(text).tokens.map(({ raw }) => raw);
    assert.deepEqual(
      raws.filter((raw) => raw.includes("~") || raw.includes("/")),
      [path],
      text
    );
  }
});

test("a UI string keeps a home path with a quoted or variable folder in one piece", async () => {
  const sources = [
    "Regenerate ~/.claude/profiles/'<name>'/settings.json after a sync",
    "Files are saved in ~/.omniroute/{folder}/cache on this machine",
    "Set DATA_DIR=~/.omniroute before the start",
  ];
  const out = await google.translateStringsWithGoogle(sources, "et", {
    fetchImpl: splitHomePrefix,
    backoffMs: 1,
  });
  assert.deepEqual(out, sources);
});

test("strikethrough and an approximate number are masked as before", () => {
  assert.deepEqual(
    google.maskInline("~~old/new~~ about ~5 files").tokens.map(({ raw }) => raw),
    ["~~", "old/new", "~~", "~"]
  );
});
