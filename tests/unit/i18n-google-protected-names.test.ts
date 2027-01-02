import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const google = await import("../../scripts/i18n/lib/google-translate.mjs");
const backend = await import("../../scripts/i18n/lib/translate-backend.mjs");

const PRODUCT_NAMES = [
  "Gemini",
  "Claude",
  "Antigravity",
  "Anthropic",
  "OpenAI",
  "OpenRouter",
  "OpenCode",
  "DeepSeek",
  "Perplexity",
  "Tailscale",
  "Hermes",
  "Crush",
  "Droid",
  "Jina",
  "Blackbox",
  "Opus",
  "Sonnet",
  "Haiku",
  "VACUUM",
];

const IDENTIFIERS = [
  "max_output_tokens",
  "tool_choice",
  "usage.prompt_tokens_details.cache_write_tokens",
  "X-OpenRouter-Cache-TTL",
  "X-RateLimit-Reset",
  "npm install",
  "npm install sqlite-vec",
  "npm run dev",
  "git fetch origin",
  "omniroute launch",
  "omniroute setup-crush",
  "omniroute radar star",
  "omniroute config lang list",
  "omniroute config set",
  "omniroute providers add",
  "omniroute combo create",
  "omniroute auth export",
];

// The keyless endpoint, answering each HTML segment with `answer`.
function scriptedGoogle(answer: (html: string) => string) {
  const asked: string[] = [];
  const fetchImpl = async (_url: string, init: { body: string }) => {
    const q = new URLSearchParams(init.body).getAll("q");
    asked.push(...q);
    return { ok: true, status: 200, json: async () => q.map(answer) };
  };
  return { fetchImpl, asked };
}

function leaves(node: unknown, out: string[] = []): string[] {
  if (typeof node === "string") out.push(node);
  else if (node && typeof node === "object") Object.values(node).forEach((v) => leaves(v, out));
  return out;
}

const word = (term: string) =>
  new RegExp(`(?<![\\w-])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`);

test("a product name reaches the user as it is, even when it is also a common word", async () => {
  const signs: Record<string, string> = { Gemini: "Zwillinge", Claude: "Klaus", Crush: "Schwarm" };
  const { fetchImpl } = scriptedGoogle((html) =>
    html.replace(/Gemini|Claude|Crush/g, (name) => signs[name])
  );
  const sources = ["Gemini", "Import Gemini Auth", "Claude Code", "Install Crush"];
  const out = await google.translateStringsWithGoogle(sources, "de", { fetchImpl, backoffMs: 1 });
  assert.deepEqual(out, sources);
});

test("no English text of the dashboard or the CLI shows a product name to the translator", () => {
  const texts = ["src/i18n/messages/en.json", "bin/cli/locales/en.json"].flatMap((file) =>
    leaves(JSON.parse(fs.readFileSync(new URL(`../../${file}`, import.meta.url), "utf8")))
  );
  const names = PRODUCT_NAMES.map((name) => ({ name, re: word(name) }));
  const used = new Set<string>();
  const shown: string[] = [];
  for (const text of texts) {
    const present = names.filter(({ re }) => re.test(text));
    if (!present.length) continue;
    const sent = google.maskInline(text).html.replace(/<[^>]*>/g, " ");
    for (const { name, re } of present) {
      used.add(name);
      if (re.test(sent)) shown.push(`${name}: ${text.slice(0, 60)}`);
    }
  }
  assert.deepEqual(shown, []);
  assert.ok(used.has("Gemini") && used.has("Claude"), "the catalogs still carry these names");
});

test("a product name of several words reaches the user whole", () => {
  for (const name of [
    "Claude Code",
    "Claude Desktop",
    "Claude Agent SDK",
    "Claude Fable",
    "Claude Web",
    "Gemini Web",
    "Gemini 2.5 Flash",
    "Gemini 4 Argon",
    "Gemini Flash",
    "Anthropic Messages",
    "Tailscale Funnel",
    "Hermes Agent",
    "Factory Droid",
    "Jina Reader",
    "Antigravity Manager",
    "Blackbox Enterprise",
  ]) {
    // next to a hyphen too: "Claude Code-compatible" has a word to translate, and it is not "Code"
    for (const source of [`${name} is ready.`, `${name}-compatible tools`]) {
      const { html, restore } = google.maskInline(source);
      const sent = html.replace(/<span[^>]*>[^<]*<\/span>/g, "").trim();
      assert.match(sent, /^(is ready\.|-compatible tools)$/, source);
      assert.equal(restore(html), source);
    }
  }
});

test("request fields, headers and commands stay verbatim without backticks", () => {
  for (const id of IDENTIFIERS) {
    const source = `Set ${id} before you start.`;
    const { html, tokens, restore } = google.maskInline(source);
    // one token: a command cut in two leaves its last word to the translator
    assert.deepEqual(
      tokens.map(({ raw }) => raw),
      [id]
    );
    assert.equal(restore(html), source, id);
  }
});

test("a name or a command does not cut the slash group that follows it", () => {
  const raws = (source: string) => google.maskInline(source).tokens.map(({ raw }) => raw);
  assert.deepEqual(raws("Use your Claude Pro/Max plan."), ["Claude", "Pro/Max"]);
  assert.deepEqual(raws("Use Gemini Flash/Pro today."), ["Gemini", "Flash/Pro"]);
  assert.deepEqual(raws("The npm install/update/uninstall steps."), ["install/update/uninstall"]);
});

test("words that only look like a command or a header are still translated", () => {
  for (const prose of [
    "The npm package is new.",
    "The omniroute entry is gone.",
    "Adds the omniroute provider to your settings.",
    "You need an omniroute account.",
    "The X-axis label",
  ]) {
    assert.deepEqual(google.maskInline(prose).tokens, [], prose);
  }
});

test("a protected name keeps the space before a word that starts with a period", () => {
  for (const source of [
    "Uses your Tailscale .ts.net address. Open Tailscale.",
    "Uses the Docker .internal host. Open Docker.",
  ]) {
    const { html, restore } = google.maskInline(source);
    assert.equal(restore(html), source);
    // the space the endpoint adds before a sentence end still goes away
    assert.equal(restore(html.replace(/<\/span>\.$/, "</span> .")), source);
  }
});

test("an Odia UI string ends with the danda, not with an escaped pipe", async () => {
  const { fetchImpl } = scriptedGoogle((html) => html.replace(/\.$/, " |"));
  const [out] = await google.translateStringsWithGoogle(["Cache is off."], "or", {
    fetchImpl,
    backoffMs: 1,
  });
  assert.equal(out, "Cache is off।");
});

test("the model prompt asks to keep product names", () => {
  const prompt = backend.TRANSLATION_SYSTEM("German", "Deutsch");
  for (const name of ["Gemini", "Claude", "Cursor", "Antigravity"])
    assert.match(prompt, word(name));
});
