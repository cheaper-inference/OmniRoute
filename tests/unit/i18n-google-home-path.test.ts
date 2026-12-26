import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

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

test("every home path of the English catalog is masked as one token", () => {
  const catalog = JSON.parse(
    readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
  ) as unknown;
  const strings: string[] = [];
  const collect = (node: unknown) => {
    if (typeof node === "string") strings.push(node);
    else if (node && typeof node === "object") Object.values(node).forEach(collect);
  };
  collect(catalog);
  const paths = strings.flatMap((text) =>
    [...text.matchAll(/~\/[.\w][\w./-]*\w/g)].map(([path]) => ({ text, path }))
  );
  assert.ok(paths.length > 10, "expected home paths in the English catalog");
  assert.deepEqual(
    paths.filter(
      ({ text, path }) => !google.maskInline(text).tokens.some(({ raw }) => raw.includes(path))
    ),
    []
  );
});

test("strikethrough and an approximate number are masked as before", () => {
  assert.deepEqual(
    google.maskInline("~~old/new~~ about ~5 files").tokens.map(({ raw }) => raw),
    ["~~", "old/new", "~~", "~"]
  );
});
